#!/usr/bin/env node
/*
 * query.mjs — read the page-analytics dataset written by the Worker's
 * POST /beacon (workers/poe-ninja-proxy.js handleBeacon).
 *
 * Per route over the last N days: views, visits with a measured stay,
 * average and median visible time, and the mobile share. Sorted by views.
 *
 * Env: OMNILYTH_ANALYTICS_TOKEN (needs "Account Analytics: Read"; kept apart
 *      from CLOUDFLARE_API_TOKEN so wrangler never picks up a read-only token).
 *      On Windows it is also read from the user environment, so a terminal
 *      opened before the variable was set still finds it.
 *      CLOUDFLARE_API_TOKEN is used as a fallback.
 *      CLOUDFLARE_ACCOUNT_ID (defaults to the account in wrangler.toml).
 *
 * Usage: node scripts/analytics/query.mjs [--days 7] [--game poe1|poe2] [--json] [--clicks]
 *
 * --clicks: count promo / outbound link clicks instead (featured creator,
 * featured build), by link target, where it sat, and the page it was on.
 *
 * Analytics Engine samples at high volume; every aggregate below is weighted
 * by _sample_interval so the numbers stay unbiased.
 */

import { execFileSync } from 'node:child_process';

const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || 'de762c1447c2671cda02a6d5412acf1c';
const TOKEN = process.env.OMNILYTH_ANALYTICS_TOKEN || userEnvToken() || process.env.CLOUDFLARE_API_TOKEN;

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
const DATASET = 'omnilyth_pageviews';

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const days = Number.parseInt(opt('--days', '7'), 10);
const game = opt('--game', null);
const asJson = args.includes('--json');
const clicks = args.includes('--clicks');

if (!TOKEN) {
  console.error('OMNILYTH_ANALYTICS_TOKEN is not set (needs Account Analytics: Read).');
  process.exit(1);
}
if (!Number.isInteger(days) || days < 1 || days > 90) {
  console.error('--days must be 1-90 (Analytics Engine keeps 90 days).');
  process.exit(1);
}
if (game && !['poe1', 'poe2'].includes(game)) {
  console.error('--game must be poe1 or poe2.');
  process.exit(1);
}

const gameFilter = game ? `AND blob3 = '${game}'` : '';

const sql = `
SELECT
  blob1 AS route,
  SUM(IF(blob2 = 'view', _sample_interval, 0)) AS views,
  SUM(IF(blob2 = 'leave', _sample_interval, 0)) AS stays,
  SUM(IF(blob2 = 'leave', _sample_interval * double1, 0.0))
    / IF(SUM(IF(blob2 = 'leave', _sample_interval, 0)) = 0, 1, SUM(IF(blob2 = 'leave', _sample_interval, 0))) AS avg_ms,
  quantileExactWeighted(0.5)(double1, IF(blob2 = 'leave', _sample_interval, 0)) AS median_ms,
  SUM(IF(blob2 = 'view' AND blob4 = 'mobile', _sample_interval, 0)) AS mobile_views
FROM ${DATASET}
WHERE timestamp > NOW() - INTERVAL '${days}' DAY ${gameFilter}
GROUP BY route
ORDER BY views DESC
LIMIT 200
FORMAT JSON`;

async function runSql(query) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/analytics_engine/sql`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: query,
  });
  const text = await res.text();
  if (!res.ok) {
    console.error(`Analytics Engine SQL API -> HTTP ${res.status}\n${text}`);
    process.exit(1);
  }
  return JSON.parse(text).data;
}

if (clicks) {
  const clickRows = (await runSql(`
SELECT
  blob6 AS target,
  blob7 AS source,
  blob1 AS route,
  SUM(_sample_interval) AS clicks
FROM ${DATASET}
WHERE timestamp > NOW() - INTERVAL '${days}' DAY AND blob2 = 'click' ${gameFilter}
GROUP BY target, source, route
ORDER BY clicks DESC
LIMIT 200
FORMAT JSON`)).map((r) => ({ target: r.target, source: r.source, route: r.route, clicks: Math.round(Number(r.clicks)) }));

  if (asJson) {
    console.log(JSON.stringify({ days, game: game || 'all', fetchedAt: new Date().toISOString(), rows: clickRows }, null, 2));
  } else {
    console.log(`Link clicks, last ${days} day(s), game: ${game || 'all'}\n`);
    console.log('| Link | Placed in | Page | Clicks |');
    console.log('|---|---|---|---:|');
    for (const r of clickRows) console.log(`| ${r.target} | ${r.source || '-'} | ${r.route} | ${r.clicks} |`);
    if (!clickRows.length) console.log('| (no clicks yet) | | | |');
    const total = clickRows.reduce((n, r) => n + r.clicks, 0);
    console.log(`\nTotal: ${total}`);
  }
} else {
  await printPages();
}

// Ends by falling off the script rather than process.exit(): exiting while
// fetch's sockets are still closing trips a libuv assertion on Windows
// (exit code 9), which breaks `npm run analytics`'s `&&` chain.
async function printPages() {
const data = await runSql(sql);
const rows = data.map((r) => ({
  route: r.route,
  views: Math.round(Number(r.views)),
  stays: Math.round(Number(r.stays)),
  avgSec: Math.round(Number(r.avg_ms) / 100) / 10,
  medianSec: r.median_ms == null ? null : Math.round(Number(r.median_ms) / 100) / 10,
  mobilePct: Number(r.views) ? Math.round((100 * Number(r.mobile_views)) / Number(r.views)) : 0,
}));

if (asJson) {
  console.log(JSON.stringify({ days, game: game || 'all', fetchedAt: new Date().toISOString(), rows }, null, 2));
} else {
  console.log(`Page analytics, last ${days} day(s), game: ${game || 'all'}\n`);
  console.log('| Route | Views | Stays | Avg stay (s) | Median stay (s) | Mobile % |');
  console.log('|---|---:|---:|---:|---:|---:|');
  for (const r of rows) {
    console.log(`| ${r.route} | ${r.views} | ${r.stays} | ${r.avgSec} | ${r.medianSec ?? '-'} | ${r.mobilePct} |`);
  }
  if (!rows.length) console.log('| (no data yet) | | | | | |');
}
}
