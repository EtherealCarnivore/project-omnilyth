#!/usr/bin/env node
/*
 * query.mjs — read the page-analytics dataset written by the Worker's
 * POST /beacon (workers/poe-ninja-proxy.js handleBeacon).
 *
 * Env: OMNILYTH_ANALYTICS_TOKEN (needs "Account Analytics: Read"; kept apart
 *      from CLOUDFLARE_API_TOKEN so wrangler never picks up a read-only token).
 *      On Windows it is also read from the user environment, so a terminal
 *      opened before the variable was set still finds it.
 *      CLOUDFLARE_API_TOKEN is used as a fallback.
 *      CLOUDFLARE_ACCOUNT_ID (defaults to the account in wrangler.toml).
 *
 * Usage: node scripts/analytics/query.mjs [report] [--days 7] [--game poe1|poe2] [--json]
 *
 * Reports (default --pages):
 *   --pages      per route: views, measured stays, avg / median visible time, mobile share
 *   --clicks     promo / outbound link clicks by link, where it sat, and page
 *   --sources    referring sites and landing pages (first view of each visit)
 *   --countries  views by country
 *   --times      views by hour of day and weekday (UTC)
 *   --all        every report above
 *
 * Dataset columns: blob1 path, blob2 event (view/leave/click), blob3 game,
 * blob4 viewport, blob5 country, blob6 click target, blob7 click placement,
 * blob8 referrer domain ('direct' when none; set on landing views only),
 * double1 visible ms.
 *
 * Analytics Engine samples at high volume; every aggregate is weighted by
 * _sample_interval so the numbers stay unbiased.
 *
 * The script ends by falling off the end rather than process.exit(): exiting
 * while fetch's sockets are still closing trips a libuv assertion on Windows
 * (exit code 9).
 */

import { execFileSync } from 'node:child_process';

const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || 'de762c1447c2671cda02a6d5412acf1c';
const TOKEN = process.env.OMNILYTH_ANALYTICS_TOKEN || userEnvToken() || process.env.CLOUDFLARE_API_TOKEN;
const DATASET = 'omnilyth_pageviews';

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

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const days = Number.parseInt(opt('--days', '7'), 10);
const game = opt('--game', null);
const asJson = args.includes('--json');

const REPORTS = ['pages', 'clicks', 'sources', 'countries', 'times'];
const picked = args.includes('--all') ? REPORTS : REPORTS.filter((r) => args.includes(`--${r}`));
const reports = picked.length ? picked : ['pages'];

function fail(msg) {
  console.error(msg);
  process.exitCode = 1;
}

async function runSql(query) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/analytics_engine/sql`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: query,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Analytics Engine SQL API -> HTTP ${res.status}\n${text}`);
  return JSON.parse(text).data;
}

const n = (v) => Math.round(Number(v) || 0);
const where = (extra = '') =>
  `WHERE timestamp > NOW() - INTERVAL '${days}' DAY ${game ? `AND blob3 = '${game}'` : ''} ${extra}`;

function table(title, headers, rows, emptyNote = 'no data yet') {
  console.log(`\n${title}, last ${days} day(s), game: ${game || 'all'}\n`);
  console.log(`| ${headers.map((h) => h[0]).join(' | ')} |`);
  console.log(`|${headers.map((h) => (h[1] ? '---:' : '---')).join('|')}|`);
  for (const r of rows) console.log(`| ${r.join(' | ')} |`);
  if (!rows.length) console.log(`| (${emptyNote}) |${' |'.repeat(headers.length - 1)}`);
}

const pct = (part, whole) => (whole ? `${Math.round((100 * part) / whole)}%` : '-');

const REPORT_FNS = {
  async pages() {
    const rows = (await runSql(`
SELECT
  blob1 AS route,
  SUM(IF(blob2 = 'view', _sample_interval, 0)) AS views,
  SUM(IF(blob2 = 'leave', _sample_interval, 0)) AS stays,
  SUM(IF(blob2 = 'leave', _sample_interval * double1, 0.0))
    / IF(SUM(IF(blob2 = 'leave', _sample_interval, 0)) = 0, 1, SUM(IF(blob2 = 'leave', _sample_interval, 0))) AS avg_ms,
  quantileExactWeighted(0.5)(double1, IF(blob2 = 'leave', _sample_interval, 0)) AS median_ms,
  SUM(IF(blob2 = 'view' AND blob4 = 'mobile', _sample_interval, 0)) AS mobile_views
FROM ${DATASET}
${where("AND blob2 IN ('view', 'leave')")}
GROUP BY route
ORDER BY views DESC
LIMIT 200
FORMAT JSON`)).map((r) => ({
      route: r.route,
      views: n(r.views),
      stays: n(r.stays),
      avgSec: Math.round(Number(r.avg_ms) / 100) / 10,
      medianSec: r.median_ms == null ? null : Math.round(Number(r.median_ms) / 100) / 10,
      mobilePct: Number(r.views) ? Math.round((100 * Number(r.mobile_views)) / Number(r.views)) : 0,
    }));
    if (asJson) return rows;
    table(
      'Page analytics',
      [['Route'], ['Views', 1], ['Stays', 1], ['Avg stay (s)', 1], ['Median stay (s)', 1], ['Mobile %', 1]],
      rows.map((r) => [r.route, r.views, r.stays, r.avgSec, r.medianSec ?? '-', r.mobilePct]),
    );
    return rows;
  },

  async clicks() {
    const rows = (await runSql(`
SELECT blob6 AS target, blob7 AS source, blob1 AS route, SUM(_sample_interval) AS clicks
FROM ${DATASET}
${where("AND blob2 = 'click'")}
GROUP BY target, source, route
ORDER BY clicks DESC
LIMIT 200
FORMAT JSON`)).map((r) => ({ target: r.target, source: r.source, route: r.route, clicks: n(r.clicks) }));
    if (asJson) return rows;
    table(
      'Link clicks',
      [['Link'], ['Placed in'], ['Page'], ['Clicks', 1]],
      rows.map((r) => [r.target, r.source || '-', r.route, r.clicks]),
      'no clicks yet',
    );
    console.log(`\nTotal: ${rows.reduce((s, r) => s + r.clicks, 0)}`);
    return rows;
  },

  async sources() {
    const landing = "AND blob2 = 'view' AND blob8 != ''";
    const [refs, pages] = await Promise.all([
      runSql(`
SELECT blob8 AS referrer, SUM(_sample_interval) AS visits
FROM ${DATASET}
${where(landing)}
GROUP BY referrer
ORDER BY visits DESC
LIMIT 100
FORMAT JSON`),
      runSql(`
SELECT blob1 AS route, SUM(_sample_interval) AS visits,
  SUM(IF(blob8 = 'direct', 0, _sample_interval)) AS referred
FROM ${DATASET}
${where(landing)}
GROUP BY route
ORDER BY visits DESC
LIMIT 50
FORMAT JSON`),
    ]);
    const refRows = refs.map((r) => ({ referrer: r.referrer, visits: n(r.visits) }));
    const pageRows = pages.map((r) => ({ route: r.route, visits: n(r.visits), referred: n(r.referred) }));
    if (asJson) return { referrers: refRows, landingPages: pageRows };
    const total = refRows.reduce((s, r) => s + r.visits, 0);
    table(
      'Where visitors came from',
      [['Source'], ['Visits', 1], ['Share', 1]],
      refRows.map((r) => [r.referrer === 'direct' ? 'direct / no referrer' : r.referrer, r.visits, pct(r.visits, total)]),
    );
    table(
      'Landing pages',
      [['Page'], ['Visits', 1], ['From another site', 1]],
      pageRows.map((r) => [r.route, r.visits, r.referred]),
    );
    return { referrers: refRows, landingPages: pageRows };
  },

  async countries() {
    const rows = (await runSql(`
SELECT blob5 AS country, SUM(_sample_interval) AS views
FROM ${DATASET}
${where("AND blob2 = 'view'")}
GROUP BY country
ORDER BY views DESC
LIMIT 100
FORMAT JSON`)).map((r) => ({ country: r.country, views: n(r.views) }));
    if (asJson) return rows;
    const total = rows.reduce((s, r) => s + r.views, 0);
    table(
      'Views by country',
      [['Country'], ['Views', 1], ['Share', 1]],
      rows.map((r) => [r.country === 'XX' ? 'unknown' : r.country, r.views, pct(r.views, total)]),
    );
    return rows;
  },

  async times() {
    const buckets = await runSql(`
SELECT toStartOfInterval(timestamp, INTERVAL '1' HOUR) AS hour, SUM(_sample_interval) AS views
FROM ${DATASET}
${where("AND blob2 = 'view'")}
GROUP BY hour
ORDER BY hour
FORMAT JSON`);
    const byHour = Array(24).fill(0);
    const byDay = Array(7).fill(0);
    for (const b of buckets) {
      const d = new Date(`${String(b.hour).replace(' ', 'T')}Z`);
      if (Number.isNaN(d.getTime())) continue;
      byHour[d.getUTCHours()] += n(b.views);
      byDay[(d.getUTCDay() + 6) % 7] += n(b.views);
    }
    if (asJson) return { byHourUtc: byHour, byWeekdayUtc: byDay };
    const total = byHour.reduce((s, v) => s + v, 0);
    const bar = (v, all) => '█'.repeat(total ? Math.round((20 * v) / Math.max(...all)) : 0);
    table(
      'Views by hour (UTC)',
      [['Hour'], ['Views', 1], ['']],
      byHour.map((v, h) => [`${String(h).padStart(2, '0')}:00`, v, bar(v, byHour)]).filter((r) => total && r[1]),
    );
    const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    table(
      'Views by weekday (UTC)',
      [['Day'], ['Views', 1], ['']],
      total ? byDay.map((v, i) => [names[i], v, bar(v, byDay)]) : [],
    );
    return { byHourUtc: byHour, byWeekdayUtc: byDay };
  },
};

async function main() {
  const out = {};
  try {
    for (const r of reports) out[r] = await REPORT_FNS[r]();
  } catch (err) {
    fail(err.message);
    return;
  }
  if (asJson) {
    console.log(JSON.stringify({ days, game: game || 'all', fetchedAt: new Date().toISOString(), ...out }, null, 2));
  }
}

if (!TOKEN) fail('OMNILYTH_ANALYTICS_TOKEN is not set (needs Account Analytics: Read).');
else if (!Number.isInteger(days) || days < 1 || days > 90) fail('--days must be 1-90 (Analytics Engine keeps 90 days).');
else if (game && !['poe1', 'poe2'].includes(game)) fail('--game must be poe1 or poe2.');
else await main();
