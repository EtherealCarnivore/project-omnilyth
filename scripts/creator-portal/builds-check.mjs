#!/usr/bin/env node
/*
 * builds-check.mjs — checks the creator portal's build editor endpoints
 * (workers/creatorBuilds.js through workers/creatorPortal.js) against an
 * in-memory fake of the GitHub API: branches, file contents and pull requests.
 * Run: node scripts/creator-portal/builds-check.mjs
 */

const TEAM = 'testteam.cloudflareaccess.com';
const AUD = 'a'.repeat(64);
const REPO = 'owner/repo';
const FILE = 'src/data/builds/creators/iva.json';
const env = {
  ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD, CF_ACCOUNT_ID: 'acct', ANALYTICS_TOKEN: 't',
  FEATURED_CREATOR: 'iva', CURRENT_POE2_PATCH: '1.0', GITHUB_REPO: REPO, GITHUB_PR_TOKEN: 'gh',
  CREATORS: JSON.stringify({ 'iva@example.com': 'iva', 'bob@example.com': 'bob' }),
};

// ─── Access token signing (as in access-check.mjs) ──────────────────────────
const enc = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const pair = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };
const now = Math.floor(Date.now() / 1000);
async function token(email) {
  const h = enc({ alg: 'RS256', kid: 'k1' });
  const b = enc({ aud: [AUD], iss: `https://${TEAM}`, email, exp: now + 3600, iat: now });
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, new TextEncoder().encode(`${h}.${b}`));
  return `${h}.${b}.${Buffer.from(sig).toString('base64url')}`;
}

// ─── Fake GitHub ────────────────────────────────────────────────────────────
const seed = {
  creator: 'iva',
  builds: [{
    slug: 'iva-stormweaver-spark-coc-comet', title: 'Stormweaver Spark CoC Comet', subtitle: "Iva's Stormweaver Sorceress",
    featured: true, addedAt: '2026-12-09', updatedAt: '2026-12-09', videoId: 'KDogQoTI3yY', guides: [{ kind: 'mobalytics', label: 'Full guide on Mobalytics', url: 'https://mobalytics.gg/poe-2/profile/iva/builds/1' }],
    ascendancy: 'Stormweaver (Sorceress)', primarySkill: 'Spark', patch: '0.5', staleAfter: '2026-12-11', lastVerifiedPatch: '0.5',
    summary: ['One.', 'Two.'], buildFile: null, tags: ['iva'], seoTitle: 'SEO title', seoDescription: 'SEO description',
  }],
};
let shaN = 0;
const gh = {
  refs: new Map([['master', 'c0']]),
  files: new Map([['c0', { [FILE]: JSON.stringify(seed) }]]),
  pulls: [],
  reviews: new Map(),
  writes: [],
};
const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');
const unb64 = (s) => Buffer.from(s, 'base64').toString('utf8');

async function fakeGitHub(url, init = {}) {
  const u = new URL(url);
  const method = init.method || 'GET';
  const body = init.body ? JSON.parse(init.body) : null;
  if (init.headers.Authorization !== 'Bearer gh') return new Response('', { status: 401 });
  if (gh.failNext) { gh.failNext = false; return new Response('{"message":"internal detail"}', { status: 500 }); }
  const path = u.pathname.replace(`/repos/${REPO}`, '');
  const json = (o, status = 200) => Response.json(o, { status });

  let m;
  if (method === 'GET' && (m = path.match(/^\/git\/ref\/heads\/(.+)$/))) {
    const sha = gh.refs.get(decodeURIComponent(m[1]));
    return sha ? json({ object: { sha } }) : new Response('', { status: 404 });
  }
  if (method === 'POST' && path === '/git/refs') {
    gh.refs.set(body.ref.replace('refs/heads/', ''), body.sha);
    return json({}, 201);
  }
  if (method === 'PATCH' && (m = path.match(/^\/git\/refs\/heads\/(.+)$/))) {
    gh.refs.set(decodeURIComponent(m[1]), body.sha);
    return json({});
  }
  if ((m = path.match(/^\/contents\/(.+)$/))) {
    const file = decodeURIComponent(m[1]);
    if (method === 'GET') {
      const ref = u.searchParams.get('ref');
      const content = gh.files.get(gh.refs.get(ref))?.[file];
      return content ? json({ content: b64(content), sha: `blob-${gh.refs.get(ref)}` }) : new Response('', { status: 404 });
    }
    if (method === 'PUT') {
      gh.writes.push({ file, branch: body.branch, author: body.author });
      if (file !== FILE && !file.startsWith('src/data/builds/creators/')) throw new Error(`wrote outside the creator folder: ${file}`);
      const sha = `c${++shaN}`;
      gh.files.set(sha, { ...gh.files.get(gh.refs.get(body.branch)), [file]: unb64(body.content) });
      gh.refs.set(body.branch, sha);
      return json({ commit: { sha } });
    }
  }
  if (path === '/pulls' && method === 'GET') {
    const head = u.searchParams.get('head').split(':')[1];
    return json(gh.pulls.filter((p) => p.head === head && p.state === u.searchParams.get('state')).map((p) => ({ ...p, head: { sha: 'h1' } })));
  }
  if (path === '/pulls' && method === 'POST') {
    const pr = { number: gh.pulls.length + 1, head: body.head, headSha: 'h1', state: 'open', created_at: new Date().toISOString(), updated_at: new Date().toISOString(), merged_at: null };
    gh.pulls.push(pr);
    return json(pr, 201);
  }
  if (path.match(/^\/commits\/[^/]+$/)) return json({ commit: { committer: { date: '2026-01-01T00:00:00Z' } } });
  if ((m = path.match(/^\/issues\/(\d+)\/comments$/))) return json(gh.reviews.get(Number(m[1])) || []);
  throw new Error(`unhandled GitHub call ${method} ${path}`);
}

globalThis.fetch = async (url, init) => {
  if (String(url) === `https://${TEAM}/cdn-cgi/access/certs`) return Response.json({ keys: [jwk] });
  if (String(url).startsWith('https://api.github.com/')) return fakeGitHub(String(url), init);
  throw new Error(`unexpected fetch ${url}`);
};

const { default: worker } = await import('../../workers/poe-ninja-proxy.js');
let callN = 0;
async function call(method, path, { email = 'iva@example.com', body, origin = 'https://creators.omnilyth.app', type = 'application/json', e = env } = {}) {
  // A fresh client address per call, so the per-IP limit (30/min) doesn't mask the per-creator one.
  const headers = { 'Cf-Access-Jwt-Assertion': await token(email), 'cf-connecting-ip': `10.0.0.${++callN}` };
  if (origin) headers.Origin = origin;
  if (body !== undefined) headers['Content-Type'] = type;
  const res = await worker.fetch(new Request(`https://creators.omnilyth.app${path}`, { method, headers, body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)) }), e, {});
  return { status: res.status, body: await res.json().catch(() => null) };
}

let failed = 0;
function check(name, ok, detail = '') {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  ${detail}`}`);
}
const branchFile = () => JSON.parse(gh.files.get(gh.refs.get('creator/iva'))[FILE]);
const masterFile = () => JSON.parse(gh.files.get(gh.refs.get('master'))[FILE]);

const good = {
  videoUrl: 'https://youtu.be/dQw4w9WgXcQ', title: 'Lightning Spear Amazon', description: 'Fast mapper.\n\nBudget friendly.',
  guides: ['https://mobalytics.gg/poe-2/profile/iva/builds/2'], ascendancy: 'Amazon',
};

let r = await call('GET', '/api/builds');
check('list: one live build, no review', r.status === 200 && r.body.builds.length === 1 && r.body.builds[0].status === 'live' && r.body.review === null, JSON.stringify(r.body));

r = await call('POST', '/api/builds', { body: good, origin: 'https://evil.example' });
check('POST from another origin is refused', r.status === 403 && gh.writes.length === 0, JSON.stringify(r));
r = await call('POST', '/api/builds', { body: good, origin: null });
check('POST without an Origin is refused', r.status === 403 && gh.writes.length === 0);
r = await call('POST', '/api/builds', { body: 'videoUrl=x', type: 'application/x-www-form-urlencoded' });
check('form-encoded POST is refused', r.status === 400 && gh.writes.length === 0);

for (const [name, patch, want] of [
  ['bad YouTube link', { videoUrl: 'https://evil.com/watch?v=dQw4w9WgXcQ' }, /YouTube/],
  ['non-Mobalytics guide', { guides: ['https://mobalytics.gg.evil.com/poe-2/x'] }, /Mobalytics/],
  ['no guide', { guides: [] }, /Mobalytics/],
  ['title too long', { title: 'x'.repeat(71) }, /70/],
  ['four paragraphs', { description: 'a\n\nb\n\nc\n\nd' }, /three/],
  ['unknown slug edit', { slug: 'iva-nope' }, /wasn't found/],
  ['another creator\'s slug', { slug: 'bob-something' }, /wasn't found/],
]) {
  r = await call('POST', '/api/builds', { body: { ...good, ...patch } });
  check(`refused: ${name}`, r.status === 400 && want.test(r.body.error), JSON.stringify(r.body));
}

const writesBefore = gh.writes.length;
r = await call('POST', '/api/builds', { body: good });
check('add a build: 200 with a derived slug', r.status === 200 && r.body.slug === 'iva-lightning-spear-amazon', JSON.stringify(r.body));
check('one pull request opened from creator/iva', gh.pulls.length === 1 && gh.pulls[0].head === 'creator/iva');
check('only the creator file was written, on creator/iva, as the repo identity',
  gh.writes.slice(writesBefore).every((w) => w.file === FILE && w.branch === 'creator/iva' && w.author.name === 'EtherealCarnivore'));
check('master is untouched', masterFile().builds.length === 1);
const added = branchFile().builds.find((b) => b.slug === 'iva-lightning-spear-amazon');
const today = new Date().toISOString().slice(0, 10);
check('stored record: hidden fields set by the server', added && added.patch === '1.0' && added.featured === false && added.addedAt === today && added.updatedAt === today && added.buildFile === null && added.videoId === 'dQw4w9WgXcQ' && added.summary.length === 2, JSON.stringify(added));

r = await call('POST', '/api/builds', { body: { ...good, title: 'Lightning Spear Amazon' } });
check('same title again gets a new, unique slug', r.body.slug === 'iva-lightning-spear-amazon-2', JSON.stringify(r.body));
check('still one pull request', gh.pulls.length === 1);

r = await call('POST', '/api/builds', { body: { ...good, slug: 'iva-stormweaver-spark-coc-comet', title: 'Stormweaver Spark CoC Comet', description: 'One.\n\nTwo.', guides: ['https://mobalytics.gg/poe-2/profile/iva/builds/1'] } });
const edited = branchFile().builds.find((b) => b.slug === 'iva-stormweaver-spark-coc-comet');
check('edit keeps slug, featured, patch, the added date and the unchanged SEO title', r.status === 200 && edited.featured === true && edited.patch === '0.5' && edited.addedAt === '2026-12-09' && edited.updatedAt === today && edited.seoTitle === 'SEO title', JSON.stringify(edited));
r = await call('POST', '/api/builds', { body: { ...good, slug: 'iva-stormweaver-spark-coc-comet', title: 'Stormweaver Comet v2' } });
const retitled = branchFile().builds.find((b) => b.slug === 'iva-stormweaver-spark-coc-comet');
check('retitling drops the hand-tuned SEO title', !retitled.seoTitle && retitled.slug === 'iva-stormweaver-spark-coc-comet');

r = await call('POST', '/api/builds/remove', { body: { slug: 'iva-lightning-spear-amazon-2', confirmTitle: 'wrong' } });
check('take down needs the exact title', r.status === 400 && branchFile().builds.some((b) => b.slug === 'iva-lightning-spear-amazon-2'));
r = await call('POST', '/api/builds/remove', { body: { slug: 'iva-lightning-spear-amazon-2', confirmTitle: 'lightning spear amazon' } });
check('take down removes it and reserves the address', r.status === 200 && !branchFile().builds.some((b) => b.slug === 'iva-lightning-spear-amazon-2') && branchFile().retired.includes('iva-lightning-spear-amazon-2'));
r = await call('POST', '/api/builds', { body: { ...good, title: 'Lightning Spear Amazon' } });
check('a reserved address is never reused', r.body.slug === 'iva-lightning-spear-amazon-3', JSON.stringify(r.body));

r = await call('GET', '/api/builds');
const st = Object.fromEntries(r.body.builds.map((b) => [b.slug, b.status]));
check('list shows live-with-changes, new builds and waiting review',
  st['iva-stormweaver-spark-coc-comet'] === 'changed' && st['iva-lightning-spear-amazon'] === 'new' && r.body.review?.state === 'waiting', JSON.stringify(st));

gh.reviews.set(1, [{ created_at: '2025-12-01T00:00:00Z', body: 'old note' }, { created_at: '2026-02-01T00:00:00Z', body: 'Please add the ascendancy.' }]);
r = await call('GET', '/api/builds');
check('the owner\'s latest comment after the last submit is the note', r.body.review?.state === 'changesRequested' && r.body.review.note === 'Please add the ascendancy.', JSON.stringify(r.body.review));
gh.reviews.set(1, [{ created_at: '2025-12-01T00:00:00Z', body: 'old note' }]);
r = await call('GET', '/api/builds');
check('a comment from before the last submit is not shown', r.body.review?.state === 'waiting' && r.body.review.note === null);

const nWrites = gh.writes.length;
r = await call('POST', '/api/builds', { body: { ...good, description: 'x'.repeat(17_000) } });
check('a body over 16 KB is refused', r.status === 400 && gh.writes.length === nWrites);
r = await call('POST', '/api/builds', { body: { ...good, guides: ['javascript:alert(1)'] } });
check('a javascript: guide link is refused', r.status === 400 && /Mobalytics/.test(r.body.error));
r = await call('POST', '/api/builds', { body: { ...good, guides: ['data:text/html,x'] } });
check('a data: guide link is refused', r.status === 400);
r = await call('POST', '/api/builds', { body: { ...good, title: 'Bidi‮test​ Build' } });
const bidi = branchFile().builds.find((b) => b.slug === r.body.slug);
check('bidi and zero-width characters are stripped from the title', r.status === 200 && bidi?.title === 'Biditest Build', JSON.stringify(bidi?.title));
gh.failNext = true;
r = await call('GET', '/api/builds');
check('a GitHub error gives a generic message with no detail', r.status === 502 && !JSON.stringify(r.body).includes('internal detail'), JSON.stringify(r.body));
r = await call('GET', '/api/video?id=../../evil');
check('/api/video refuses a bad id', r.status === 400);

// After a review is merged, the next submit restarts the branch from master.
gh.files.set('cm', { [FILE]: gh.files.get(gh.refs.get('creator/iva'))[FILE] });
gh.refs.set('master', 'cm');
gh.pulls.forEach((p) => { p.state = 'closed'; p.merged_at = new Date().toISOString(); });
r = await call('POST', '/api/builds', { body: { ...good, title: 'After Merge Build' } });
check('after a merge a new review opens from master', r.status === 200 && gh.pulls.filter((p) => p.state === 'open').length === 1 && branchFile().builds.length === masterFile().builds.length + 1, JSON.stringify(r.body));

r = await call('GET', '/api/builds', { email: 'bob@example.com' });
check('another creator sees only their own (empty) file', r.status === 200 && r.body.builds.length === 0, JSON.stringify(r.body));

r = await call('GET', '/api/builds', { e: { ...env, GITHUB_PR_TOKEN: '' } });
check('no GitHub token: 503, nothing attempted', r.status === 503);

r = await call('PUT', '/api/builds', { body: good });
check('PUT is refused', r.status === 405, JSON.stringify(r));

// Last: the per-creator submit limit (20 an hour) answers 429.
let limited = null;
for (let i = 0; i < 25 && !limited; i++) {
  const res = await call('POST', '/api/builds', { body: { ...good, title: `Limit ${i}` } });
  if (res.status === 429) limited = i;
}
check('submits are rate-limited per creator', limited !== null, `no 429 after 25`);

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exitCode = failed ? 1 : 0;
