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
 *   GET  /s/?stats  → clicks per link, country and day. Needs the session.
 *
 * Each opened link writes one Analytics Engine record: the code, the country
 * Cloudflare saw, mobile or desktop, whether it looked like a link-preview
 * bot, and the clicker's hour of day and offset from UTC (taken from
 * Cloudflare's time zone for the request; the zone's name is not kept). No IP,
 * cookie or user agent is stored, and nothing is written for a browser that
 * sends Global Privacy Control or Do Not Track.
 *
 * D1 binding: LINKS (schema in workers/shortener.sql).
 * Analytics Engine binding: SHORT_ANALYTICS. The statistics page reads it with
 * the ANALYTICS_TOKEN secret the creator portal already uses.
 * Secret: SHORTENER_PASSWORD (`wrangler secret put SHORTENER_PASSWORD`).
 */

import { runSql } from './creatorPortal.js';

const ALLOWED_HOSTS = ['pathofexile.com', 'pathofexile2.com', 'poe.ninja', 'mobalytics.gg', 'youtube.com'];
const LINK_TTL_MS = 90 * 24 * 60 * 60 * 1000;
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_URL_LENGTH = 2048;
const MAX_BODY_BYTES = 8192;
const COOKIE = '__Secure-omnilyth-short';
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const CODE_RE = /^[0-9a-zA-Z]{1,8}$/;
const CLICK_DATASET = 'omnilyth_shortlinks';
const STATS_DAYS = [7, 30, 90];
const RECENT_CLICKS = 50;
// Times on the statistics page are shown in the owner's time zone.
const HOME_ZONE = 'Europe/Sofia';
const HOME_ZONE_LABEL = 'Bulgarian time';
// Discord, Slack and the like fetch a posted link to build its preview.
const PREVIEW_UA_RE = /bot|crawl|spider|preview|slurp|facebookexternalhit|whatsapp|telegram|slack|embed|curl|wget|python|http-?client|headless/i;
const MOBILE_UA_RE = /Mobi|Android|iPhone|iPad/i;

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
  main.wide { width: min(64rem, calc(100vw - 2rem)); margin: 1rem 0; }
  h1 { margin: 0 0 1rem; font-size: 1.1rem; }
  h2 { margin: 1.5rem 0 .5rem; font-size: .95rem; }
  a { color: #22d3ee; }
  nav { display: flex; flex-wrap: wrap; gap: .25rem 1rem; margin-bottom: 1rem; font-size: .85rem; }
  nav [aria-current] { color: #fff; font-weight: 600; text-decoration: none; }
  .tiles { display: flex; flex-wrap: wrap; gap: .75rem; }
  .tiles div { flex: 1 1 8rem; padding: .6rem .75rem; background: #09090b; border: 1px solid #27272a; border-radius: .375rem; }
  .tiles b { display: block; font-size: 1.4rem; }
  .tiles span { color: #a1a1aa; font-size: .8rem; }
  .scroll { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: .85rem; }
  th, td { padding: .35rem .6rem .35rem 0; text-align: left; border-bottom: 1px solid #27272a; white-space: nowrap; }
  th { color: #a1a1aa; font-weight: 500; }
  td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
  td.dest { max-width: 22rem; overflow: hidden; text-overflow: ellipsis; }
  tr.sel td { background: #0e74902e; }
  tr.sel td:first-child { box-shadow: inset 3px 0 #22d3ee; padding-left: .5rem; }
  .showing { margin: 1.5rem 0 .75rem; padding: .6rem .75rem; background: #09090b; border: 1px solid #27272a; border-radius: .375rem; overflow-wrap: anywhere; }
  .showing b { font-size: 1.05rem; }
  details { margin-top: .5rem; }
  summary { color: #22d3ee; cursor: pointer; font-size: .85rem; }
  td.bar { width: 40%; }
  td.bar i { display: block; height: .6rem; min-width: 2px; background: #0e7490; border-radius: 2px; }
  .days { display: flex; align-items: flex-end; gap: 1px; height: 5rem; padding: .25rem 0; border-bottom: 1px solid #27272a; }
  .days i { flex: 1; min-height: 1px; background: #0e7490; }
  .days i.none { background: #27272a; }
  .two { display: grid; grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); gap: 0 2rem; }
  .axis { display: flex; justify-content: space-between; color: #71717a; font-size: .7rem; }
  img.flag { width: 20px; height: auto; margin-right: .4rem; vertical-align: -2px; border-radius: 1px; }
  .tops span { margin-right: .75rem; }
  .tops img.flag { margin-right: .25rem; }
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

function page(status, body, { nonce = '', headers = {}, wide = false } = {}) {
  const csp = `default-src 'none'; style-src 'unsafe-inline'; img-src https://flagcdn.com; form-action 'self'; base-uri 'none'; frame-ancestors 'none'${nonce ? `; script-src 'nonce-${nonce}'` : ''}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Short links</title>
<style>${STYLE}</style>
</head>
<body><main${wide ? ' class="wide"' : ''}>${body}</main></body>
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
<nav aria-label="Sections"><a href="/s/" aria-current="page">New link</a><a href="/s/?stats">Statistics</a></nav>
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

const clockFormats = new Map();

/** Wall-clock date, hour and minute of a moment in an IANA time zone. Throws on an unknown zone. */
function wallClock(zone, ms) {
  let format = clockFormats.get(zone);
  if (!format) {
    format = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    });
    if (clockFormats.size < 600) clockFormats.set(zone, format);
  }
  const p = Object.fromEntries(format.formatToParts(ms).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour), minute: Number(p.minute) };
}

/** The clicker's hour of day and minutes ahead of UTC, from Cloudflare's zone for the request. */
function clickerClock(request, now) {
  const zone = request.cf && request.cf.timezone;
  if (typeof zone !== 'string' || !zone) return { hour: 0, offset: 0, known: 0 };
  try {
    const local = wallClock(zone, now);
    const [y, m, d] = local.date.split('-').map(Number);
    const offset = Math.round((Date.UTC(y, m - 1, d, local.hour, local.minute) - Math.floor(now / 60_000) * 60_000) / 60_000);
    return { hour: local.hour, offset, known: 1 };
  } catch {
    return { hour: 0, offset: 0, known: 0 };
  }
}

function recordClick(request, env, code) {
  if (!env.SHORT_ANALYTICS || request.method !== 'GET') return;
  if (request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1') return;
  const ua = request.headers.get('user-agent') || '';
  const cfCountry = request.cf && request.cf.country;
  const country = typeof cfCountry === 'string' && /^[A-Z][A-Z0-9]$/.test(cfCountry) ? cfCountry : 'XX';
  const clock = clickerClock(request, Date.now());
  try {
    env.SHORT_ANALYTICS.writeDataPoint({
      indexes: [code],
      blobs: [code, country, MOBILE_UA_RE.test(ua) ? 'mobile' : 'desktop', !ua || PREVIEW_UA_RE.test(ua) ? 'preview' : 'visit'],
      // double3 says whether the clock is known: records from before 2026-12-31 have none.
      doubles: [1, clock.hour, clock.known, clock.offset],
    });
  } catch (err) {
    console.error('Short link click not recorded:', err.message);
  }
}

async function redirect(code, ip, env, request) {
  const id = decodeCode(code);
  if (id === null) return text(404, 'Link not found');
  if (!allow('go', ip) || !allow('link', `${ip}|${id}`)) {
    return text(429, 'Too many requests. Try again in a minute.', { 'Retry-After': '60' });
  }
  if (!env.LINKS) return text(503, 'Short links are not set up');
  const row = await env.LINKS.prepare('SELECT url FROM links WHERE id = ? AND expires_at > ?').bind(id, Date.now()).first();
  if (!row) return text(404, 'Link not found or expired');
  recordClick(request, env, code);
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

// ─── Statistics ────────────────────────────────────────────────────────────

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

function countryName(code) {
  if (code === 'XX') return 'Unknown';
  if (code === 'T1') return 'Tor';
  try {
    return regionNames.of(code) || code;
  } catch {
    return code;
  }
}

const pad2 = n => String(n).padStart(2, '0');
const parseUtc = v => Date.parse(`${String(v).replace(' ', 'T')}Z`);

function flag(code) {
  if (!/^[A-Z]{2}$/.test(code) || code === 'XX') return '';
  return `<img class="flag" src="https://flagcdn.com/w40/${code.toLowerCase()}.png" alt="" width="20" loading="lazy">`;
}

function utcOffsetLabel(minutes) {
  const abs = Math.abs(minutes);
  return `UTC${minutes < 0 ? '−' : '+'}${Math.floor(abs / 60)}${abs % 60 ? `:${pad2(abs % 60)}` : ''}`;
}

/**
 * { rows, recent }, or null when the records can't be read. rows are hourly
 * totals { code, country, device, kind, at, localHour, known, w }; recent are
 * the latest single clicks { at, code, country, device, known, offset }.
 */
async function loadClicks(env, days, only) {
  if (!env.ANALYTICS_TOKEN || !env.CF_ACCOUNT_ID) return null;
  try {
    // days is one of STATS_DAYS and only is a checked base62 code, so both are safe in SQL.
    const [rows, recent] = await Promise.all([
      runSql(env, `
SELECT blob1 AS code, blob2 AS country, blob3 AS device, blob4 AS kind,
  toStartOfInterval(timestamp, INTERVAL '1' HOUR) AS hour, double2 AS local_hour, double3 AS known,
  SUM(_sample_interval) AS w
FROM ${CLICK_DATASET}
WHERE timestamp > NOW() - INTERVAL '${days}' DAY
GROUP BY code, country, device, kind, hour, local_hour, known
ORDER BY hour DESC
LIMIT 10000
FORMAT JSON`),
      runSql(env, `
SELECT timestamp, blob1 AS code, blob2 AS country, blob3 AS device, double3 AS known, double4 AS offset
FROM ${CLICK_DATASET}
WHERE timestamp > NOW() - INTERVAL '${days}' DAY AND blob4 = 'visit'${only ? ` AND blob1 = '${only}'` : ''}
ORDER BY timestamp DESC
LIMIT ${RECENT_CLICKS}
FORMAT JSON`),
    ]);
    return {
      rows: rows.map(r => ({
        code: r.code, country: r.country, device: r.device, kind: r.kind, at: parseUtc(r.hour),
        localHour: Math.round(Number(r.local_hour) || 0), known: Number(r.known) === 1, w: Math.round(Number(r.w) || 0),
      })),
      recent: recent.map(r => ({
        at: parseUtc(r.timestamp), code: r.code, country: r.country, device: r.device,
        known: Number(r.known) === 1, offset: Math.round(Number(r.offset) || 0),
      })),
    };
  } catch (err) {
    // The dataset does not exist until the first click is recorded.
    console.error('Short link statistics:', err.message);
    return null;
  }
}

function hourChart(counts, label) {
  const max = Math.max(1, ...counts);
  const total = counts.reduce((x, y) => x + y, 0);
  const peak = counts.indexOf(Math.max(...counts));
  const bars = counts.map((n, h) =>
    `<i${n ? '' : ' class="none"'} style="height:${n ? Math.max(4, Math.round((n / max) * 100)) : 1}%" title="${pad2(h)}:00 to ${pad2(h)}:59: ${n}"></i>`).join('');
  const busiest = total ? `Busiest hour ${pad2(peak)}:00 to ${pad2(peak)}:59, with ${counts[peak]} of ${total} clicks.` : 'No clicks to show.';
  return `<div class="days" role="img" aria-label="${label}. ${busiest}">${bars}</div>
<div class="axis" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
<p class="hint">${busiest}</p>`;
}

function tally(map, key, n) {
  map.set(key, (map.get(key) || 0) + n);
}

const byCount = (a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]));

async function statsPage(url, env) {
  const asked = Number(url.searchParams.get('days'));
  const days = STATS_DAYS.includes(asked) ? asked : 30;
  const askedCode = url.searchParams.get('code') || '';
  const only = decodeCode(askedCode) === null ? '' : askedCode;
  const now = Date.now();

  const [linkRows, clicks] = await Promise.all([
    env.LINKS.prepare('SELECT id, url, expires_at FROM links WHERE expires_at > ? ORDER BY id DESC LIMIT 500').bind(now).run(),
    loadClicks(env, days, only),
  ]);
  const links = linkRows.results.map(r => ({ code: encodeId(r.id), url: r.url, daysLeft: Math.ceil((r.expires_at - now) / 86400_000) }));

  const perLink = new Map(); // code -> { visits, mobile, countries }
  const countries = new Map();
  const perDay = new Map();
  const homeHours = new Array(24).fill(0);
  const localHours = new Array(24).fill(0);
  let localKnown = 0;
  let visits = 0;
  let previews = 0;
  for (const r of clicks ? clicks.rows : []) {
    const shown = !only || r.code === only;
    if (r.kind !== 'visit') {
      if (shown) previews += r.w;
      continue;
    }
    const link = perLink.get(r.code) || { visits: 0, mobile: 0, countries: new Map() };
    link.visits += r.w;
    if (r.device === 'mobile') link.mobile += r.w;
    tally(link.countries, r.country, r.w);
    perLink.set(r.code, link);
    if (!shown) continue;
    visits += r.w;
    tally(countries, r.country, r.w);
    const home = wallClock(HOME_ZONE, r.at);
    tally(perDay, home.date, r.w);
    homeHours[home.hour] += r.w;
    if (r.known) {
      localHours[r.localHour % 24] += r.w;
      localKnown += r.w;
    }
  }

  const query = (d, code) => `/s/?stats&amp;days=${d}${code ? `&amp;code=${code}` : ''}`;
  const periods = STATS_DAYS.map(d => `<a href="${query(d, only)}"${d === days ? ' aria-current="true"' : ''}>${d} days</a>`).join('');

  const dayKeys = [];
  for (let i = days - 1; i >= 0; i--) dayKeys.push(wallClock(HOME_ZONE, now - i * 86400_000).date);
  const dayMax = Math.max(1, ...dayKeys.map(d => perDay.get(d) || 0));
  const dayBars = dayKeys.map(d => {
    const n = perDay.get(d) || 0;
    return `<i${n ? '' : ' class="none"'} style="height:${n ? Math.max(4, Math.round((n / dayMax) * 100)) : 1}%" title="${d}: ${n}"></i>`;
  }).join('');

  const countryList = [...countries].sort(byCount);
  const countryMax = countryList.length ? countryList[0][1] : 1;
  const countryRow = ([code, n]) => `
<tr><td>${flag(code)}${escapeHtml(countryName(code))}</td><td class="num">${n}</td><td class="num">${Math.round((n / Math.max(1, visits)) * 100)}%</td><td class="bar"><i style="width:${Math.round((n / countryMax) * 100)}%"></i></td></tr>`;
  const countryTable = list => `<div class="scroll"><table>
<thead><tr><th scope="col">Country</th><th scope="col" class="num">Clicks</th><th scope="col" class="num">Share</th><th scope="col"><span hidden>Share bar</span></th></tr></thead>
<tbody>${list.map(countryRow).join('')}</tbody></table></div>`;
  const moreCountries = countryList.slice(10);
  const countriesHtml = !countryList.length
    ? '<p class="hint">No clicks in this period.</p>'
    : countryTable(countryList.slice(0, 10)) + (moreCountries.length
      ? `<details><summary>${moreCountries.length} more ${moreCountries.length === 1 ? 'country' : 'countries'}</summary>${countryTable(moreCountries)}</details>`
      : '');

  const linkRowsHtml = links.map(l => {
    const s = perLink.get(l.code) || { visits: 0, mobile: 0, countries: new Map() };
    const top = [...s.countries].sort(byCount).slice(0, 3).map(([c, n]) => `<span title="${escapeHtml(countryName(c))}">${flag(c)}${escapeHtml(c)} ${n}</span>`).join('');
    return `
<tr${l.code === only ? ' class="sel"' : ''}><td><a href="${query(days, l.code)}"${l.code === only ? ' aria-current="true"' : ''}>/s/${l.code}</a></td><td class="dest" title="${escapeHtml(l.url)}">${escapeHtml(l.url.replace(/^https:\/\/(www\.)?/, ''))}</td><td class="num">${s.visits}</td><td class="tops">${top || '–'}</td><td class="num">${s.visits ? `${Math.round((s.mobile / s.visits) * 100)}%` : '–'}</td><td class="num">${l.daysLeft} d</td></tr>`;
  }).join('');

  const homeTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: HOME_ZONE, hourCycle: 'h23', weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  });
  const recentRows = (clicks ? clicks.recent : []).map(r => {
    const theirs = new Date(r.at + r.offset * 60_000);
    const clickerTime = r.known
      ? `${pad2(theirs.getUTCHours())}:${pad2(theirs.getUTCMinutes())} <span class="hint">${utcOffsetLabel(r.offset)}</span>`
      : '–';
    return `
<tr><td>${escapeHtml(homeTime.format(r.at))}</td><td>${clickerTime}</td><td>${flag(r.country)}${escapeHtml(countryName(r.country))}</td><td><a href="${query(days, r.code)}">/s/${escapeHtml(r.code)}</a></td><td>${r.device === 'mobile' ? 'Phone' : 'Computer'}</td></tr>`;
  }).join('');

  const shownLink = links.find(l => l.code === only);
  const showing = only
    ? `<b>/s/${only}</b>${shownLink ? ` goes to ${escapeHtml(shownLink.url)}` : ' (expired or removed)'} · <a href="${query(days, '')}">Show all links</a>`
    : '<b>All links together</b> · select a link above to see only its clicks';

  const notice = clicks === null
    ? '<p class="hint">No click records can be read yet. They appear after the first link is opened.</p>'
    : '';

  return page(200, `
<h1>Short links</h1>
<nav aria-label="Sections"><a href="/s/">New link</a><a href="/s/?stats" aria-current="page">Statistics</a></nav>
<nav aria-label="Period">${periods}</nav>
${notice}
<h2>Links</h2>
${linkRowsHtml ? `<div class="scroll"><table>
<thead><tr><th scope="col">Link</th><th scope="col">Goes to</th><th scope="col" class="num">Clicks</th><th scope="col">Top countries</th><th scope="col" class="num">Mobile</th><th scope="col" class="num">Expires in</th></tr></thead>
<tbody>${linkRowsHtml}</tbody></table></div>` : '<p class="hint">No active links.</p>'}
<p class="showing">${showing}</p>
<div class="tiles">
  <div><b>${visits}</b><span>Clicks${only ? ` on /s/${only}` : ''}, last ${days} days</span></div>
  <div><b>${countryList.length}</b><span>Countries</span></div>
  <div><b>${previews}</b><span>Link previews and bots</span></div>
</div>
<h2>Clicks per day${only ? ` for /s/${only}` : ''} (${HOME_ZONE_LABEL})</h2>
<div class="days" role="img" aria-label="Clicks per day over the last ${days} days, ${visits} in total">${dayBars}</div>
<div class="two">
  <div>
    <h2>Time of day, ${HOME_ZONE_LABEL}</h2>
    ${hourChart(homeHours, `Clicks by hour of day in ${HOME_ZONE_LABEL}`)}
  </div>
  <div>
    <h2>Time of day, the clicker's own clock</h2>
    ${hourChart(localHours, "Clicks by hour of day on the clicker's own clock")}
    ${localKnown < visits ? `<p class="hint">${visits - localKnown} of ${visits} clicks have no clicker time: it has been recorded since 31 December 2026.</p>` : ''}
  </div>
</div>
<h2>Latest clicks${only ? ` for /s/${only}` : ''}</h2>
${recentRows ? `<div class="scroll"><table>
<thead><tr><th scope="col">${HOME_ZONE_LABEL}</th><th scope="col">Clicker's time</th><th scope="col">Country</th><th scope="col">Link</th><th scope="col">Device</th></tr></thead>
<tbody>${recentRows}</tbody></table></div>` : '<p class="hint">No clicks in this period.</p>'}
<h2>Countries${only ? ` for /s/${only}` : ''}</h2>
${countriesHtml}
<p class="hint">Clicks leave out link previews (Discord, Slack and other bots, counted separately above) and browsers that send Do Not Track or Global Privacy Control.</p>`, { wide: true });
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
      return await redirect(rest, ip, env, request);
    }
    if (!env.LINKS || !env.SHORTENER_PASSWORD) return text(503, 'Short links are not set up');
    if (method === 'POST') return await handlePost(request, url, ip, env);
    if (method !== 'GET' && method !== 'HEAD') return text(405, 'Method not allowed', { Allow: 'GET, HEAD, POST' });
    if (!(await hasSession(request, env.SHORTENER_PASSWORD))) return loginPage(200);
    return url.searchParams.has('stats') ? await statsPage(url, env) : createPage(200);
  } catch (err) {
    console.error('Shortener error:', err.message);
    return text(500, 'Internal server error');
  }
}
