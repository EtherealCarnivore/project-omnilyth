/*
 * creatorPortal.js — the API behind creators.omnilyth.app (featured creators
 * see their own statistics; later, submit builds).
 *
 * Who may call it: creators.omnilyth.app sits behind a Cloudflare Access
 * application (email one-time code). Access signs a JWT for every request it
 * lets through and passes it as the Cf-Access-Jwt-Assertion header. Every
 * route here verifies that JWT itself — signature against the team's public
 * keys, audience, issuer, expiry — and refuses the request otherwise, so the
 * API cannot be reached by skipping the login page (e.g. calling the Worker
 * route directly, or a misconfigured Access policy that forwards without a
 * token). It fails closed: missing configuration means every request is 401.
 *
 * Config (wrangler.toml [vars]): ACCESS_TEAM_DOMAIN ("<team>.cloudflareaccess.com"),
 * ACCESS_AUD (the Access application's AUD tag), CF_ACCOUNT_ID, FEATURED_CREATOR
 * (the creator id whose channel links sit in the side menu and on the home page).
 * Secrets (wrangler secret put): CREATORS — JSON object mapping a login email
 * to a creator id (lowercase letters and digits, no '-'), e.g.
 * {"someone@example.com":"iva"} (emails stay out of the public repo);
 * ANALYTICS_TOKEN — Cloudflare token with Account Analytics: Read.
 *
 * Routes (same-origin only, never cached):
 *   GET  /api/me              who is signed in and which creator they are
 *   GET  /api/stats?days=30   page-analytics rows for that creator's build pages
 *                             and featured links (same shape the local board uses)
 *   GET  /api/builds          their builds, pending changes and review status
 *   POST /api/builds          add or edit a build (opens/updates a review)
 *   POST /api/builds/remove   take a build down (through review)
 * POSTs must come from the portal page itself: Origin is checked and the body
 * must be JSON (see creatorBuilds.js).
 */
import { listBuilds, submitBuild, removeBuild, InputError } from './creatorBuilds.js';

const PORTAL_ORIGIN = 'https://creators.omnilyth.app';
// Submissions per creator per hour (in memory, per isolate).
const SUBMIT_LIMIT = 20;
// Build-list reads per creator per hour; each one costs several GitHub calls.
const READ_LIMIT = 300;
const submits = new Map();
const reads = new Map();
function allowWithin(map, creator, limit) {
  const now = Date.now();
  const recent = (map.get(creator) || []).filter((t) => now - t < 3600_000);
  if (recent.length >= limit) return false;
  recent.push(now);
  map.set(creator, recent);
  return true;
}
const allowSubmit = (creator) => allowWithin(submits, creator, SUBMIT_LIMIT);
const allowRead = (creator) => allowWithin(reads, creator, READ_LIMIT);

const CERTS_TTL_MS = 60 * 60_000;
const CLOCK_SKEW_S = 60;
// No '-' in creator ids: build slugs are '<id>-<name>', so `LIKE '<id>-%'`
// can never also match another creator's builds (e.g. 'iva' vs 'iva-x').
const CREATOR_ID_RE = /^[a-z0-9]{1,32}$/;
// An unknown key id forces a certs refetch at most this often.
const FORCED_REFRESH_MS = 60_000;
let lastForcedRefresh = 0;
const DATASET = 'omnilyth_pageviews';

// ─── Access JWT ────────────────────────────────────────────────────────────

let certsCache = { team: '', at: 0, keys: new Map() };

function b64urlToBytes(s) {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const b64urlJson = (s) => JSON.parse(new TextDecoder().decode(b64urlToBytes(s)));

async function loadCerts(team, force = false) {
  const now = Date.now();
  if (!force && certsCache.team === team && now - certsCache.at < CERTS_TTL_MS && certsCache.keys.size) {
    return certsCache.keys;
  }
  const res = await fetch(`https://${team}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error(`Access certs -> HTTP ${res.status}`);
  const { keys = [] } = await res.json();
  const map = new Map();
  for (const jwk of keys) {
    if (jwk.kty !== 'RSA' || !jwk.kid) continue;
    const key = await crypto.subtle.importKey(
      'jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'],
    );
    map.set(jwk.kid, key);
  }
  certsCache = { team, at: now, keys: map };
  return map;
}

/**
 * Verify the Cf-Access-Jwt-Assertion header. Returns the token's claims, or
 * null when anything is wrong (no reason is returned to the caller).
 */
export async function verifyAccessJwt(request, env) {
  const team = env.ACCESS_TEAM_DOMAIN;
  const aud = env.ACCESS_AUD;
  if (!team || !aud || !/^[a-z0-9-]+\.cloudflareaccess\.com$/.test(team)) return null;

  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token || token.length > 8192) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  let header, claims;
  try {
    header = b64urlJson(parts[0]);
    claims = b64urlJson(parts[1]);
  } catch {
    return null;
  }
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') return null;

  let keys;
  try {
    keys = await loadCerts(team);
    // A key Cloudflare rotated in since the last fetch: refresh once.
    // Throttled, so forged key ids can't make every request fetch the certs.
    if (!keys.has(header.kid) && Date.now() - lastForcedRefresh > FORCED_REFRESH_MS) {
      lastForcedRefresh = Date.now();
      keys = await loadCerts(team, true);
    }
  } catch {
    return null;
  }
  const key = keys.get(header.kid);
  if (!key) return null;

  let valid = false;
  try {
    valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5', key, b64urlToBytes(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
    );
  } catch {
    return null;
  }
  if (!valid) return null;

  const now = Math.floor(Date.now() / 1000);
  const auds = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!auds.includes(aud)) return null;
  if (claims.iss !== `https://${team}`) return null;
  if (typeof claims.exp !== 'number' || claims.exp + CLOCK_SKEW_S < now) return null;
  if (typeof claims.nbf === 'number' && claims.nbf - CLOCK_SKEW_S > now) return null;
  if (typeof claims.email !== 'string' || !claims.email.includes('@')) return null;
  return claims;
}

/** Test hook: forget cached Access keys. */
export function resetAccessCerts() {
  certsCache = { team: '', at: 0, keys: new Map() };
  lastForcedRefresh = 0;
}

// ─── Creators ──────────────────────────────────────────────────────────────

function creatorFor(email, env) {
  let map;
  try {
    map = JSON.parse(env.CREATORS || '{}');
  } catch {
    return null;
  }
  const want = email.trim().toLowerCase();
  for (const [mail, id] of Object.entries(map)) {
    if (mail.trim().toLowerCase() === want && typeof id === 'string' && CREATOR_ID_RE.test(id)) return id;
  }
  return null;
}

// ─── Stats ─────────────────────────────────────────────────────────────────

// Featured-creator links counted as the creator's (see usePageAnalytics trackClick).
const CREATOR_LINKS = ['yt-subscribe', 'yt-channel', 'yt-video', 'mob-guide', 'mob-profile', 'featured-build'];

async function runSql(env, query) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/analytics_engine/sql`, {
    method: 'POST',
    // Trimmed: a secret piped in from a shell can carry a trailing newline.
    headers: { Authorization: `Bearer ${String(env.ANALYTICS_TOKEN).trim()}` },
    body: query,
  });
  if (!res.ok) throw new Error(`Analytics SQL -> HTTP ${res.status}`);
  return (await res.json()).data;
}

const num = (v) => Math.round(Number(v) || 0);
const normRoute = (r) => (typeof r === 'string' && r.length > 1 ? r.replace(/\/+$/, '') : r);
const toIso = (v) => new Date(`${String(v).replace(' ', 'T')}Z`).toISOString();

async function creatorStats(env, creator, days) {
  // creator matches CREATOR_ID_RE and days is an integer 1-90, so both are safe in SQL.
  const pages = `blob1 LIKE '/poe2/builds/${creator}-%'`;
  const links = `blob6 IN (${CREATOR_LINKS.map((l) => `'${l}'`).join(', ')})`;
  // Clicks with no build slug (the featured creator's channel links in the side menu and on
  // the home page, and every click before 2026-12-10) belong to the featured creator only.
  const featured = env.FEATURED_CREATOR === creator;
  const clicks = `blob2 = 'click' AND ${links} AND (blob10 LIKE '${creator}-%'${featured ? " OR blob10 = ''" : ''})`;
  const window = `timestamp > NOW() - INTERVAL '${days}' DAY`;

  const [events, leaves] = await Promise.all([
    runSql(env, `
SELECT toStartOfInterval(timestamp, INTERVAL '1' HOUR) AS hour,
  blob1 AS route, blob2 AS event, blob3 AS game, blob4 AS viewport, blob5 AS country,
  blob6 AS target, blob7 AS placement, blob8 AS referrer, blob9 AS campaign, blob10 AS build,
  SUM(_sample_interval) AS w
FROM ${DATASET}
WHERE ${window} AND ((blob2 = 'view' AND ${pages}) OR (${clicks}))
GROUP BY hour, route, event, game, viewport, country, target, placement, referrer, campaign, build
ORDER BY hour
LIMIT 10000
FORMAT JSON`),
    runSql(env, `
SELECT timestamp, blob1 AS route, blob3 AS game, double1 AS ms, _sample_interval AS w
FROM ${DATASET}
WHERE ${window} AND blob2 = 'leave' AND ${pages}
ORDER BY timestamp DESC
LIMIT 10000
FORMAT JSON`),
  ]);

  const now = new Date();
  return {
    creator,
    days,
    from: new Date(now.getTime() - days * 86400_000).toISOString(),
    to: now.toISOString(),
    truncated: events.length >= 10000 || leaves.length >= 10000,
    events: events.map((r) => ({
      t: toIso(r.hour), route: normRoute(r.route), event: r.event, game: r.game, viewport: r.viewport,
      country: r.country, target: r.target, placement: r.placement, referrer: r.referrer,
      campaign: r.campaign, build: r.build, w: num(r.w),
    })),
    leaves: leaves.map((r) => ({ t: toIso(r.timestamp), route: normRoute(r.route), game: r.game, ms: num(r.ms), w: num(r.w) })),
  };
}

// ─── Routing ───────────────────────────────────────────────────────────────

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    },
  });
}

/** Handle a request to creators.omnilyth.app/api/*. */
export async function handleCreatorApi(request, env) {
  const claims = await verifyAccessJwt(request, env);
  if (!claims) return json(401, { error: 'Sign in through creators.omnilyth.app.' });

  if (request.method !== 'GET' && request.method !== 'POST') return json(405, { error: 'Method not allowed' });
  // Writes only from the portal page itself (the Access cookie is SameSite=Lax too).
  if (request.method === 'POST' && request.headers.get('Origin') !== PORTAL_ORIGIN) {
    return json(403, { error: 'Send this from creators.omnilyth.app.' });
  }

  const creator = creatorFor(claims.email, env);
  if (!creator) return json(403, { error: 'This account is not linked to a creator.' });

  const url = new URL(request.url);
  const route = `${request.method} ${url.pathname}`;

  if (url.pathname === '/api/builds' || url.pathname === '/api/builds/remove') {
    if (!env.GITHUB_PR_TOKEN || !env.GITHUB_REPO) return json(503, { error: 'Build editing is not switched on yet.' });
    try {
      if (route === 'GET /api/builds') {
        if (!allowRead(creator)) return json(429, { error: 'Too many requests. Try again in a while.' });
        return json(200, await listBuilds(env, creator));
      }
      if (!allowSubmit(creator)) return json(429, { error: 'That is a lot of changes in an hour. Try again later.' });
      if (route === 'POST /api/builds') return json(200, await submitBuild(request, env, creator));
      if (route === 'POST /api/builds/remove') return json(200, await removeBuild(request, env, creator));
      return json(405, { error: 'Method not allowed' });
    } catch (err) {
      if (err instanceof InputError) return json(400, { error: err.message });
      console.error('creator builds:', err.message);
      return json(502, { error: "Couldn't send. Nothing was lost. Try again." });
    }
  }

  if (request.method !== 'GET') return json(405, { error: 'Method not allowed' });
  if (url.pathname === '/api/me') return json(200, { email: claims.email, creator });

  // Video title for the editor's autofill (the page's CSP doesn't allow youtube.com).
  if (url.pathname === '/api/video') {
    const id = url.searchParams.get('id') || '';
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return json(400, { error: 'Not a video id' });
    try {
      const res = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`);
      if (!res.ok) return json(404, { error: 'Video not found' });
      const v = await res.json();
      return json(200, { title: String(v.title || '').slice(0, 200), channel: String(v.author_name || '').slice(0, 100) });
    } catch {
      return json(502, { error: 'YouTube did not answer' });
    }
  }

  if (url.pathname === '/api/stats') {
    const days = Number.parseInt(url.searchParams.get('days') || '30', 10);
    if (!Number.isInteger(days) || days < 1 || days > 90) return json(400, { error: 'days must be 1-90' });
    if (!env.ANALYTICS_TOKEN || !env.CF_ACCOUNT_ID) return json(503, { error: 'Statistics are not configured.' });
    try {
      return json(200, await creatorStats(env, creator, days));
    } catch (err) {
      console.error('creator stats:', err.message);
      return json(502, { error: 'Statistics are unavailable right now.' });
    }
  }

  return json(404, { error: 'Not found' });
}
