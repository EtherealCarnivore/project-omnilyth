// SPDX-License-Identifier: MIT
// Copyright (c) 2024-2026 EtherealCarnivore

/**
 * Link shortener — omnilyth.app/s/*
 *
 *   GET  /s/<code>  → 302 to the stored URL. Public.
 *   GET  /s/        → password form, or the create form with a valid session.
 *   POST /s/        → `password` field logs in, `url` field creates a link.
 *
 * A code is the row id written in base62, so two links can never share one.
 * Ids come from AUTOINCREMENT and are never handed out twice, so an expired
 * code is not recycled onto another destination.
 *
 * D1 binding: LINKS (schema in workers/shortener.sql).
 * Secret: SHORTENER_PASSWORD (`wrangler secret put SHORTENER_PASSWORD`).
 */

const ALLOWED_HOSTS = ['pathofexile.com', 'pathofexile2.com', 'poe.ninja', 'mobalytics.gg', 'youtube.com'];
const LINK_TTL_MS = 90 * 24 * 60 * 60 * 1000;
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_URL_LENGTH = 2048;
const MAX_BODY_BYTES = 8192;
const COOKIE = '__Secure-omnilyth-short';
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const CODE_RE = /^[0-9a-zA-Z]{1,8}$/;

// ─── Rate limiting (in-memory, per isolate) ────────────────────────────────

const LIMITS = {
  // One IP opening the same link.
  link:   { limit: 5,  window: 60_000,  map: new Map() },
  // One IP opening any links (also slows walking the id space).
  go:     { limit: 60, window: 60_000,  map: new Map() },
  login:  { limit: 5,  window: 600_000, map: new Map() },
  create: { limit: 30, window: 60_000,  map: new Map() },
};

function allow(bucket, key) {
  const cfg = LIMITS[bucket];
  const now = Date.now();
  const recent = (cfg.map.get(key) || []).filter(t => now - t < cfg.window);
  if (recent.length >= cfg.limit) return false;
  recent.push(now);
  cfg.map.set(key, recent);
  if (Math.random() < 0.05) {
    for (const [k, v] of cfg.map) {
      const valid = v.filter(t => now - t < cfg.window);
      valid.length ? cfg.map.set(k, valid) : cfg.map.delete(k);
    }
  }
  return true;
}

// ─── Codes ─────────────────────────────────────────────────────────────────

export function encodeId(id) {
  let n = id;
  let code = '';
  do {
    code = ALPHABET[n % 62] + code;
    n = Math.floor(n / 62);
  } while (n > 0);
  return code;
}

/** The id for a code, or null. Only the canonical spelling counts ("01" is not "1"). */
export function decodeCode(code) {
  if (!CODE_RE.test(code)) return null;
  let n = 0;
  for (const ch of code) n = n * 62 + ALPHABET.indexOf(ch);
  return n > 0 && encodeId(n) === code ? n : null;
}

/** The normalised destination, or null unless it is https on an allowed host. */
export function cleanDestination(raw) {
  if (typeof raw !== 'string') return null;
  const value = raw.trim();
  if (!value || value.length > MAX_URL_LENGTH) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.port || url.username || url.password) return null;
  const host = url.hostname.toLowerCase();
  if (!ALLOWED_HOSTS.some(h => host === h || host.endsWith(`.${h}`))) return null;
  return url.href.length <= MAX_URL_LENGTH ? url.href : null;
}

// ─── Session ───────────────────────────────────────────────────────────────

const enc = new TextEncoder();

function b64url(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(s) {
  try {
    return Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  } catch {
    return null;
  }
}

// Keyed from the password, so changing the password ends every session.
async function sessionKey(password) {
  const raw = await crypto.subtle.digest('SHA-256', enc.encode(`omnilyth-short-session|${password}`));
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function issueSession(password) {
  const exp = String(Date.now() + SESSION_TTL_MS);
  const sig = await crypto.subtle.sign('HMAC', await sessionKey(password), enc.encode(exp));
  return `${exp}.${b64url(sig)}`;
}

async function hasSession(request, password) {
  const cookies = request.headers.get('cookie') || '';
  const match = cookies.split(';').map(c => c.trim()).find(c => c.startsWith(`${COOKIE}=`));
  if (!match) return false;
  const [exp, sig] = match.slice(COOKIE.length + 1).split('.');
  if (!/^\d{1,16}$/.test(exp || '') || Number(exp) < Date.now()) return false;
  const sigBytes = fromB64url(sig || '');
  if (!sigBytes) return false;
  return crypto.subtle.verify('HMAC', await sessionKey(password), sigBytes, enc.encode(exp));
}

async function passwordMatches(given, expected) {
  const [a, b] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(given)),
    crypto.subtle.digest('SHA-256', enc.encode(expected)),
  ]);
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

// ─── Responses ─────────────────────────────────────────────────────────────

const BASE_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
};

function text(status, body, extra = {}) {
  return new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...BASE_HEADERS, ...extra } });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const STYLE = `
  :root { color-scheme: dark; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #09090b; color: #fff; font: 15px/1.5 system-ui, sans-serif; }
  main { width: min(32rem, calc(100vw - 2rem)); padding: 1.25rem; background: #18181b; border: 1px solid #27272a; border-radius: .5rem; }
  h1 { margin: 0 0 1rem; font-size: 1.1rem; }
  label { display: block; margin-bottom: .35rem; color: #a1a1aa; font-size: .85rem; }
  input { box-sizing: border-box; width: 100%; padding: .6rem .7rem; background: #09090b; color: #fff; border: 1px solid #3f3f46; border-radius: .375rem; font: inherit; }
  button { margin-top: .75rem; padding: .55rem 1rem; background: #0e7490; color: #fff; border: 0; border-radius: .375rem; font: inherit; cursor: pointer; }
  input:focus-visible, button:focus-visible { outline: 2px solid #22d3ee; outline-offset: 2px; }
  .row { display: flex; gap: .5rem; }
  .row button { margin-top: 0; white-space: nowrap; }
  .error { margin: 0 0 1rem; color: #fca5a5; }
  .result { margin: 0 0 1.25rem; padding-bottom: 1.25rem; border-bottom: 1px solid #27272a; }
  .hint { margin: .75rem 0 0; color: #71717a; font-size: .8rem; }
`;

function page(status, body, { nonce = '', headers = {} } = {}) {
  const csp = `default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'${nonce ? `; script-src 'nonce-${nonce}'` : ''}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Short links</title>
<style>${STYLE}</style>
</head>
<body><main>${body}</main></body>
</html>`;
  return new Response(html, {
    status,
    // Not no-referrer here: under that policy browsers send "Origin: null" with
    // the form POST, which the same-origin check in handlePost would refuse.
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': csp, ...BASE_HEADERS, 'Referrer-Policy': 'same-origin', ...headers },
  });
}

function loginPage(status, error = '') {
  return page(status, `
<h1>Short links</h1>
${error ? `<p class="error" role="alert">${escapeHtml(error)}</p>` : ''}
<form method="post" action="/s/">
  <label for="password">Password</label>
  <input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
  <button type="submit">Open</button>
</form>`);
}

function createPage(status, { error = '', shortUrl = '', destination = '', headers = {} } = {}) {
  const nonce = shortUrl ? b64url(crypto.getRandomValues(new Uint8Array(16))) : '';
  const result = shortUrl ? `
<div class="result">
  <label for="short">Short link, valid for 90 days</label>
  <div class="row">
    <input id="short" type="text" readonly value="${escapeHtml(shortUrl)}">
    <button type="button" id="copy">Copy</button>
  </div>
  <p class="hint">Goes to ${escapeHtml(destination)}</p>
</div>
<script nonce="${nonce}">
  const field = document.getElementById('short');
  const button = document.getElementById('copy');
  field.select();
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(field.value); button.textContent = 'Copied'; }
    catch { field.select(); button.textContent = 'Press Ctrl+C'; }
  });
</script>` : '';
  return page(status, `
<h1>Short links</h1>
${result}
${error ? `<p class="error" role="alert">${escapeHtml(error)}</p>` : ''}
<form method="post" action="/s/">
  <label for="url">Link to shorten</label>
  <input id="url" name="url" type="url" inputmode="url" placeholder="https://www.pathofexile.com/trade2/search/…" required ${shortUrl ? '' : 'autofocus'}>
  <button type="submit">Shorten</button>
  <p class="hint">Allowed sites: ${ALLOWED_HOSTS.join(', ')}.</p>
</form>`, { nonce, headers });
}

// ─── Handlers ──────────────────────────────────────────────────────────────

async function redirect(code, ip, env) {
  const id = decodeCode(code);
  if (id === null) return text(404, 'Link not found');
  if (!allow('go', ip) || !allow('link', `${ip}|${id}`)) {
    return text(429, 'Too many requests. Try again in a minute.', { 'Retry-After': '60' });
  }
  if (!env.LINKS) return text(503, 'Short links are not set up');
  const row = await env.LINKS.prepare('SELECT url FROM links WHERE id = ? AND expires_at > ?').bind(id, Date.now()).first();
  if (!row) return text(404, 'Link not found or expired');
  return new Response(null, { status: 302, headers: { Location: row.url, ...BASE_HEADERS } });
}

async function createLink(destination, env) {
  const now = Date.now();
  const [, inserted] = await env.LINKS.batch([
    env.LINKS.prepare('DELETE FROM links WHERE expires_at <= ?').bind(now),
    // Shortening the same URL again returns its code and renews the 90 days.
    env.LINKS.prepare(
      'INSERT INTO links (url, created_at, expires_at) VALUES (?, ?, ?) ' +
      'ON CONFLICT(url) DO UPDATE SET expires_at = excluded.expires_at RETURNING id',
    ).bind(destination, now, now + LINK_TTL_MS),
  ]);
  return encodeId(inserted.results[0].id);
}

async function handlePost(request, url, ip, env) {
  // Browsers send Origin on every form POST; another site's form is refused.
  if (request.headers.get('origin') !== url.origin) return text(403, 'Forbidden');
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY_BYTES) return text(413, 'Too large');
  let form;
  try {
    form = await request.formData();
  } catch {
    return text(400, 'Bad request');
  }
  const password = env.SHORTENER_PASSWORD;

  const given = form.get('password');
  if (typeof given === 'string') {
    if (!allow('login', ip)) return loginPage(429, 'Too many attempts. Wait ten minutes.');
    if (given.length > 256 || !(await passwordMatches(given, password))) return loginPage(401, 'Wrong password.');
    const cookie = `${COOKIE}=${await issueSession(password)}; Path=/s; Max-Age=${SESSION_TTL_MS / 1000}; HttpOnly; Secure; SameSite=Strict`;
    return createPage(200, { headers: { 'Set-Cookie': cookie } });
  }

  if (!(await hasSession(request, password))) return loginPage(401, 'Session ended. Enter the password again.');
  if (!allow('create', ip)) return createPage(429, { error: 'Too many links at once. Wait a minute.' });
  const destination = cleanDestination(form.get('url'));
  if (!destination) {
    return createPage(400, { error: `Only https links to these sites can be shortened: ${ALLOWED_HOSTS.join(', ')}.` });
  }
  const code = await createLink(destination, env);
  return createPage(200, { shortUrl: `${url.origin}/s/${code}`, destination });
}

/** True for the paths this module answers. */
export function isShortenerPath(pathname) {
  return pathname === '/s' || pathname.startsWith('/s/');
}

export async function handleShortener(request, env, ip) {
  const url = new URL(request.url);
  const rest = url.pathname.slice(2).replace(/^\//, '').replace(/\/$/, '');
  const method = request.method;
  try {
    if (rest) {
      if (method !== 'GET' && method !== 'HEAD') return text(405, 'Method not allowed', { Allow: 'GET, HEAD' });
      return await redirect(rest, ip, env);
    }
    if (!env.LINKS || !env.SHORTENER_PASSWORD) return text(503, 'Short links are not set up');
    if (method === 'POST') return await handlePost(request, url, ip, env);
    if (method !== 'GET' && method !== 'HEAD') return text(405, 'Method not allowed', { Allow: 'GET, HEAD, POST' });
    return (await hasSession(request, env.SHORTENER_PASSWORD)) ? createPage(200) : loginPage(200);
  } catch (err) {
    console.error('Shortener error:', err.message);
    return text(500, 'Internal server error');
  }
}
