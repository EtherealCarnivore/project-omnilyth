#!/usr/bin/env node
/*
 * access-check.mjs — checks that the creator portal API (workers/creatorPortal.js)
 * only answers requests carrying a valid Cloudflare Access token.
 *
 * Signs real RS256 tokens with a throwaway key pair, serves that key as the
 * team's Access certs and fakes the Analytics Engine API, then calls the
 * Worker the way Cloudflare would. Run: node scripts/creator-portal/access-check.mjs
 */

const TEAM = 'testteam.cloudflareaccess.com';
const AUD = 'a'.repeat(64);
const env = {
  ACCESS_TEAM_DOMAIN: TEAM,
  ACCESS_AUD: AUD,
  CF_ACCOUNT_ID: 'acct',
  ANALYTICS_TOKEN: 'token',
  FEATURED_CREATOR: 'iva',
  CREATORS: JSON.stringify({
    'Creator@Example.com': 'iva',
    'evil@example.com': "iva' OR 1=1 --",
    'hyphen@example.com': 'iva-x',
    'second@example.com': 'bob',
  }),
};

const enc = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
const pair = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const other = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };

async function sign(claims, { key = pair.privateKey, kid = 'k1', alg = 'RS256' } = {}) {
  const head = enc({ alg, kid, typ: 'JWT' });
  const body = enc(claims);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${head}.${body}`));
  return `${head}.${body}.${Buffer.from(sig).toString('base64url')}`;
}

const now = Math.floor(Date.now() / 1000);
const good = { aud: [AUD], iss: `https://${TEAM}`, email: 'creator@example.com', exp: now + 3600, iat: now, nbf: now - 5 };

const sqlSeen = [];
globalThis.fetch = async (url, init) => {
  if (String(url) === `https://${TEAM}/cdn-cgi/access/certs`) return Response.json({ keys: [jwk] });
  if (String(url).includes('/analytics_engine/sql')) { sqlSeen.push(init.body); return Response.json({ data: [] }); }
  throw new Error(`unexpected fetch ${url}`);
};

const { default: worker } = await import('../../workers/poe-ninja-proxy.js');
const call = (path, token, { method = 'GET', host = 'creators.omnilyth.app', e = env } = {}) =>
  worker.fetch(new Request(`https://${host}${path}`, { method, headers: token ? { 'Cf-Access-Jwt-Assertion': token } : {} }), e, {});

const cases = [
  ['no token', () => call('/api/me'), 401],
  ['garbage token', () => call('/api/me', 'abc.def.ghi'), 401],
  ['valid token', async () => call('/api/me', await sign(good)), 200],
  ['email match is case-insensitive', async () => call('/api/me', await sign({ ...good, email: 'CREATOR@example.com' })), 200],
  ['signed by another key', async () => call('/api/me', await sign(good, { key: other.privateKey })), 401],
  ['unknown key id', async () => call('/api/me', await sign(good, { kid: 'nope' })), 401],
  ['alg none', async () => call('/api/me', `${enc({ alg: 'none', kid: 'k1' })}.${enc(good)}.`), 401],
  ['alg HS256 header', async () => call('/api/me', await sign(good, { alg: 'HS256' })), 401],
  ['wrong audience', async () => call('/api/me', await sign({ ...good, aud: ['b'.repeat(64)] })), 401],
  ['wrong issuer', async () => call('/api/me', await sign({ ...good, iss: 'https://evil.cloudflareaccess.com' })), 401],
  ['expired', async () => call('/api/me', await sign({ ...good, exp: now - 3600 })), 401],
  ['not yet valid', async () => call('/api/me', await sign({ ...good, nbf: now + 3600 })), 401],
  ['payload tampered after signing', async () => {
    const [h, , s] = (await sign(good)).split('.');
    return call('/api/me', `${h}.${enc({ ...good, email: 'other@example.com' })}.${s}`);
  }, 401],
  ['signed in but not a creator', async () => call('/api/me', await sign({ ...good, email: 'stranger@example.com' })), 403],
  ['creator id with SQL in it is refused', async () => call('/api/stats', await sign({ ...good, email: 'evil@example.com' })), 403],
  ['missing team config fails closed', async () => call('/api/me', await sign(good), { e: { ...env, ACCESS_AUD: '' } }), 401],
  ['POST without the portal Origin refused', async () => call('/api/me', await sign(good), { method: 'POST' }), 403],
  ['DELETE refused', async () => call('/api/me', await sign(good), { method: 'DELETE' }), 405],
  ['stats ok', async () => call('/api/stats?days=7', await sign(good)), 200],
  ['stats days out of range', async () => call('/api/stats?days=365', await sign(good)), 400],
  ['unknown route', async () => call('/api/nope', await sign(good)), 404],
  ['aud as a plain string', async () => call('/api/me', await sign({ ...good, aud: AUD })), 200],
  ['token without exp', async () => {
    const { exp, ...noExp } = good;
    return call('/api/me', await sign(noExp));
  }, 401],
  ['token without email (service token)', async () => {
    const { email, ...noEmail } = good;
    return call('/api/me', await sign(noEmail));
  }, 401],
  ['creator id with a hyphen is refused', async () => call('/api/me', await sign({ ...good, email: 'hyphen@example.com' })), 403],
  ['portal path on the public API host gets the origin gate', async () => call('/api/me', await sign(good), { host: 'api.omnilyth.app' }), 403],
  ['non-api path on creator host', async () => call('/index.html', await sign(good)), 404],
];

let failed = 0;
for (const [name, run, want] of cases) {
  const res = await run();
  const ok = res.status === want;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${res.status}${ok ? '' : ` (want ${want})`}`);
}

const me = await (await call('/api/me', await sign(good))).json();
const meOk = me.creator === 'iva' && me.email === 'creator@example.com';
if (!meOk) failed++;
console.log(`${meOk ? 'PASS' : 'FAIL'}  /api/me body: ${JSON.stringify(me)}`);

const scoped = sqlSeen.length === 2 && sqlSeen.every((q) => q.includes("LIKE '/poe2/builds/iva-%'") && q.includes("INTERVAL '7' DAY"));
if (!scoped) failed++;
console.log(`${scoped ? 'PASS' : 'FAIL'}  stats queries are scoped to the creator's pages and the 7-day window`);

// Clicks without a build slug count for the featured creator only.
sqlSeen.length = 0;
await call('/api/stats?days=7', await sign({ ...good, email: 'second@example.com' }));
const bobScoped = sqlSeen.length === 2 && sqlSeen.every((q) => q.includes("LIKE '/poe2/builds/bob-%'") && !q.includes("blob10 = ''"));
if (!bobScoped) failed++;
console.log(`${bobScoped ? 'PASS' : 'FAIL'}  a non-featured creator gets no unattributed clicks`);

// A forged key id refetches the certs at most once a minute.
let certFetches = 0;
const prevFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  if (String(url).endsWith('/cdn-cgi/access/certs')) certFetches++;
  return prevFetch(url, init);
};
for (let i = 0; i < 5; i++) await call('/api/me', await sign(good, { kid: `forged-${i}` }));
globalThis.fetch = prevFetch;
const throttled = certFetches <= 1;
if (!throttled) failed++;
console.log(`${throttled ? 'PASS' : 'FAIL'}  forged key ids trigger at most one certs refetch (${certFetches})`);

const headers = (await call('/api/me', await sign(good))).headers;
const noStore = headers.get('cache-control') === 'private, no-store' && !headers.get('access-control-allow-origin');
if (!noStore) failed++;
console.log(`${noStore ? 'PASS' : 'FAIL'}  responses are no-store and send no CORS header`);

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exitCode = failed ? 1 : 0;
