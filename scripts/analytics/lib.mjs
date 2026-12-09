/*
 * lib.mjs — shared access to the page-analytics dataset (Analytics Engine),
 * used by query.mjs (terminal tables) and board.mjs (HTML board).
 *
 * Token: OMNILYTH_ANALYTICS_TOKEN (needs "Account Analytics: Read"; kept apart
 * from CLOUDFLARE_API_TOKEN so wrangler never picks up a read-only token). On
 * Windows it is also read from the user environment, so a terminal opened
 * before the variable was set still finds it. CLOUDFLARE_API_TOKEN is the
 * fallback. CLOUDFLARE_ACCOUNT_ID defaults to the account in wrangler.toml.
 *
 * Dataset columns: blob1 path, blob2 event (view/leave/click), blob3 game,
 * blob4 viewport, blob5 country, blob6 click target, blob7 click placement,
 * blob8 referrer domain ('direct' when none; set on landing views only),
 * blob9 campaign tag from ?ref= (landing views only), blob10 build slug (clicks),
 * double1 visible ms. Analytics Engine samples at high volume, so every
 * aggregate is weighted by _sample_interval.
 */

import { execFileSync } from 'node:child_process';

export const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || 'de762c1447c2671cda02a6d5412acf1c';
export const DATASET = 'omnilyth_pageviews';
export const TOKEN = process.env.OMNILYTH_ANALYTICS_TOKEN || userEnvToken() || process.env.CLOUDFLARE_API_TOKEN;

function userEnvToken() {
  if (process.platform !== 'win32') return null;
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'OMNILYTH_ANALYTICS_TOKEN'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const m = out.match(/OMNILYTH_ANALYTICS_TOKEN\s+REG_\w+\s+(\S+)/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

export async function runSql(query) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/analytics_engine/sql`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: query,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Analytics Engine SQL API -> HTTP ${res.status}\n${text}`);
  return JSON.parse(text).data;
}

/** Parse the timestamps the SQL API returns ('2026-12-09 18:00:00', UTC). */
export const parseUtc = (v) => new Date(`${String(v).replace(' ', 'T')}Z`);

/** '/x/' and '/x' are the same page (the Worker strips the slash from 2026-12-09 on). */
export const normRoute = (r) => (typeof r === 'string' && r.length > 1 ? r.replace(/\/+$/, '') : r);

export const num = (v) => Math.round(Number(v) || 0);
