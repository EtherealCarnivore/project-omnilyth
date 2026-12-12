#!/usr/bin/env node
/*
 * builds-check.mjs — checks the creator portal's build editor endpoints
 * (workers/creatorBuilds.js through workers/creatorPortal.js) against an
 * in-memory fake of the GitHub API (refs and file contents). Every submit
 * commits straight to master.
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
      if (file !== FILE && !file.startsWith('src/data/builds/creators/')) throw new Error(`wrote outside the creator folder: ${file}`);
      if (gh.raceNext) {
        // Someone else commits to the file between our read and our write.
        gh.raceNext = false;
        const other = JSON.parse(gh.files.get(gh.refs.get(body.branch))[file]);
        other.builds.push({ ...other.builds[0], slug: 'iva-raced-in' });
        gh.files.set('craced', { ...gh.files.get(gh.refs.get(body.branch)), [file]: JSON.stringify(other) });
        gh.refs.set(body.branch, 'craced');
      }
      if (body.sha && body.sha !== `blob-${gh.refs.get(body.branch)}`) return json({ message: 'sha mismatch' }, 409);
      gh.writes.push({ file, branch: body.branch, author: body.author });
      const sha = `c${++shaN}`;
      gh.files.set(sha, { ...gh.files.get(gh.refs.get(body.branch)), [file]: unb64(body.content) });
      gh.refs.set(body.branch, sha);
      return json({ commit: { sha } });
    }
  }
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
const masterFile = () => JSON.parse(gh.files.get(gh.refs.get('master'))[FILE]);

const good = {
  videoUrl: 'https://youtu.be/dQw4w9WgXcQ', title: 'Lightning Spear Amazon', description: 'Fast mapper.\n\nBudget friendly.',
  guides: ['https://mobalytics.gg/poe-2/profile/iva/builds/2'], ascendancy: 'Amazon',
};

let r = await call('GET', '/api/builds');
check('list: one live build', r.status === 200 && r.body.builds.length === 1 && r.body.builds[0].live.title === 'Stormweaver Spark CoC Comet', JSON.stringify(r.body));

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
check('one commit: only the creator file, straight to master, as the repo identity',
  gh.writes.length === writesBefore + 1 && gh.writes.slice(writesBefore).every((w) => w.file === FILE && w.branch === 'master' && w.author.name === 'EtherealCarnivore'));
check('the build is on master', masterFile().builds.length === 2);
const added = masterFile().builds.find((b) => b.slug === 'iva-lightning-spear-amazon');
const today = new Date().toISOString().slice(0, 10);
check('stored record: hidden fields set by the server', added && added.patch === '1.0' && added.featured === false && added.addedAt === today && added.updatedAt === today && added.buildFile === null && added.videoId === 'dQw4w9WgXcQ' && added.summary.length === 2, JSON.stringify(added));

r = await call('POST', '/api/builds', { body: { ...good, title: 'Lightning Spear Amazon' } });
check('same title again gets a new, unique slug', r.body.slug === 'iva-lightning-spear-amazon-2', JSON.stringify(r.body));


r = await call('POST', '/api/builds', { body: { ...good, slug: 'iva-stormweaver-spark-coc-comet', title: 'Stormweaver Spark CoC Comet', description: 'One.\n\nTwo.', guides: ['https://mobalytics.gg/poe-2/profile/iva/builds/1'] } });
const edited = masterFile().builds.find((b) => b.slug === 'iva-stormweaver-spark-coc-comet');
check('edit keeps slug, featured, patch, the added date and the unchanged SEO title', r.status === 200 && edited.featured === true && edited.patch === '0.5' && edited.addedAt === '2026-12-09' && edited.updatedAt === today && edited.seoTitle === 'SEO title', JSON.stringify(edited));
r = await call('POST', '/api/builds', { body: { ...good, slug: 'iva-stormweaver-spark-coc-comet', title: 'Stormweaver Comet v2' } });
const retitled = masterFile().builds.find((b) => b.slug === 'iva-stormweaver-spark-coc-comet');
check('retitling drops the hand-tuned SEO title', !retitled.seoTitle && retitled.slug === 'iva-stormweaver-spark-coc-comet');

r = await call('POST', '/api/builds/remove', { body: { slug: 'iva-lightning-spear-amazon-2', confirmTitle: 'wrong' } });
check('take down needs the exact title', r.status === 400 && masterFile().builds.some((b) => b.slug === 'iva-lightning-spear-amazon-2'));
r = await call('POST', '/api/builds/remove', { body: { slug: 'iva-lightning-spear-amazon-2', confirmTitle: 'lightning spear amazon' } });
check('take down removes it and reserves the address', r.status === 200 && !masterFile().builds.some((b) => b.slug === 'iva-lightning-spear-amazon-2') && masterFile().retired.includes('iva-lightning-spear-amazon-2'));
r = await call('POST', '/api/builds', { body: { ...good, title: 'Lightning Spear Amazon' } });
check('a reserved address is never reused', r.body.slug === 'iva-lightning-spear-amazon-3', JSON.stringify(r.body));

r = await call('GET', '/api/builds');
check('list shows what is on master', r.status === 200 && r.body.builds.some((b) => b.slug === 'iva-lightning-spear-amazon-3') && r.body.reserved.includes('iva-lightning-spear-amazon-2'), JSON.stringify(r.body));

gh.raceNext = true;
r = await call('POST', '/api/builds', { body: { ...good, title: 'Race Build' } });
check('a submit that races another commit re-reads and keeps both', r.status === 200 && masterFile().builds.some((b) => b.slug === 'iva-raced-in') && masterFile().builds.some((b) => b.slug === r.body.slug), JSON.stringify(r.body));

const nWrites = gh.writes.length;
r = await call('POST', '/api/builds', { body: { ...good, description: 'x'.repeat(17_000) } });
check('a body over 16 KB is refused', r.status === 400 && gh.writes.length === nWrites);
r = await call('POST', '/api/builds', { body: { ...good, guides: ['javascript:alert(1)'] } });
check('a javascript: guide link is refused', r.status === 400 && /Mobalytics/.test(r.body.error));
r = await call('POST', '/api/builds', { body: { ...good, guides: ['data:text/html,x'] } });
check('a data: guide link is refused', r.status === 400);
r = await call('POST', '/api/builds', { body: { ...good, title: 'Bidi‮test​ Build' } });
const bidi = masterFile().builds.find((b) => b.slug === r.body.slug);
check('bidi and zero-width characters are stripped from the title', r.status === 200 && bidi?.title === 'Biditest Build', JSON.stringify(bidi?.title));
gh.failNext = true;
r = await call('GET', '/api/builds');
check('a GitHub error gives a generic message with no detail', r.status === 502 && !JSON.stringify(r.body).includes('internal detail'), JSON.stringify(r.body));
r = await call('GET', '/api/video?id=../../evil');
check('/api/video refuses a bad id', r.status === 400);

r = await call('GET', '/api/builds', { email: 'bob@example.com' });
check('another creator sees only their own (empty) file', r.status === 200 && r.body.builds.length === 0, JSON.stringify(r.body));

// Guide-only builds, as the second creator (the first is near the hourly submit limit).
const BOB = 'bob@example.com';
const bobFile = () => JSON.parse(gh.files.get(gh.refs.get('master'))['src/data/builds/creators/bob.json']);
r = await call('POST', '/api/builds', { email: BOB, body: { ...good, videoUrl: '', title: 'Infernalist League Start', leagueStart: true } });
const guideOnly = bobFile().builds.find((b) => b.slug === r.body.slug);
check('a guide-only league starter is accepted with no video', r.status === 200 && r.body.slug === 'bob-infernalist-league-start' && guideOnly?.videoId === null && guideOnly.leagueStart === true, JSON.stringify(guideOnly));
r = await call('GET', '/api/builds', { email: BOB });
check('the list returns leagueStart and a null video', r.body.builds.some((b) => b.slug === 'bob-infernalist-league-start' && b.live.leagueStart === true && b.live.videoId === null));
r = await call('POST', '/api/builds', { email: BOB, body: { ...good, slug: 'bob-infernalist-league-start', title: 'Infernalist League Start', leagueStart: true } });
const withVideo = bobFile().builds.find((b) => b.slug === 'bob-infernalist-league-start');
check('adding a video later keeps the slug and the added date', r.status === 200 && r.body.slug === 'bob-infernalist-league-start' && withVideo.videoId === 'dQw4w9WgXcQ' && withVideo.addedAt === guideOnly.addedAt, JSON.stringify(withVideo));
r = await call('POST', '/api/builds', { email: BOB, body: { ...good, slug: 'bob-infernalist-league-start', title: 'Infernalist League Start' } });
check('unticking league start clears it', bobFile().builds.find((b) => b.slug === 'bob-infernalist-league-start').leagueStart === false);
r = await call('POST', '/api/builds', { email: BOB, body: { ...good, videoUrl: '', guides: [] } });
check('a guide-only build still needs the Mobalytics guide', r.status === 400 && /Mobalytics/.test(r.body.error));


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
