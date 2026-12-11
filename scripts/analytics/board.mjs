#!/usr/bin/env node
/*
 * board.mjs — build a local HTML analytics board from the page-analytics
 * dataset and open it in the browser.
 *
 * Usage: node scripts/analytics/board.mjs [--days 30] [--no-open]
 *
 * Writes scripts/.cache/analytics/board.html (gitignored). The page is one
 * self-contained file: the data, D3 and Observable Plot are written into it,
 * so it opens offline and never sees the token. The two libraries are
 * downloaded once into scripts/.cache/analytics/vendor/.
 *
 * Token and dataset layout: see lib.mjs.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DATASET, TOKEN, runSql, parseUtc, normRoute, num } from './lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(HERE, '../.cache/analytics');
const VENDOR_DIR = join(OUT_DIR, 'vendor');
const VENDOR = [
  ['d3.min.js', 'https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js'],
  ['plot.umd.min.js', 'https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6.16/dist/plot.umd.min.js'],
];
const ROW_LIMIT = 10000;

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const days = Number.parseInt(opt('--days', '30'), 10);
const open = !args.includes('--no-open');

async function vendor(file, url) {
  const path = join(VENDOR_DIR, file);
  if (existsSync(path)) return readFile(path, 'utf8');
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Downloading ${url} -> HTTP ${res.status}`);
  const text = await res.text();
  await mkdir(VENDOR_DIR, { recursive: true });
  await writeFile(path, text);
  return text;
}

const inWindow = (from, to = 0) =>
  `timestamp > NOW() - INTERVAL '${from}' DAY${to ? ` AND timestamp <= NOW() - INTERVAL '${to}' DAY` : ''}`;

async function fetchData() {
  const [events, leaves, prev] = await Promise.all([
    runSql(`
SELECT toStartOfInterval(timestamp, INTERVAL '1' HOUR) AS hour,
  blob1 AS route, blob2 AS event, blob3 AS game, blob4 AS viewport, blob5 AS country,
  blob6 AS target, blob7 AS placement, blob8 AS referrer, blob9 AS campaign, blob10 AS build, SUM(_sample_interval) AS w
FROM ${DATASET}
WHERE ${inWindow(days)}
GROUP BY hour, route, event, game, viewport, country, target, placement, referrer, campaign, build
ORDER BY hour
LIMIT ${ROW_LIMIT}
FORMAT JSON`),
    runSql(`
SELECT timestamp, blob1 AS route, blob3 AS game, double1 AS ms, _sample_interval AS w
FROM ${DATASET}
WHERE ${inWindow(days)} AND blob2 = 'leave'
ORDER BY timestamp DESC
LIMIT ${ROW_LIMIT}
FORMAT JSON`),
    days * 2 <= 90
      ? runSql(`
SELECT blob2 AS event, blob3 AS game, blob4 AS viewport, blob8 AS referrer, SUM(_sample_interval) AS w
FROM ${DATASET}
WHERE ${inWindow(days * 2, days)}
GROUP BY event, game, viewport, referrer
FORMAT JSON`)
      : null,
  ]);

  const now = new Date();
  return {
    days,
    from: new Date(now.getTime() - days * 86400000).toISOString(),
    to: now.toISOString(),
    truncated: events.length >= ROW_LIMIT || leaves.length >= ROW_LIMIT,
    events: events.map((r) => ({
      t: parseUtc(r.hour).toISOString(),
      route: normRoute(r.route),
      event: r.event,
      game: r.game,
      viewport: r.viewport,
      country: r.country,
      target: r.target,
      placement: r.placement,
      referrer: r.referrer,
      campaign: r.campaign,
      build: r.build,
      w: num(r.w),
    })),
    leaves: leaves.map((r) => ({
      t: parseUtc(r.timestamp).toISOString(),
      route: normRoute(r.route),
      game: r.game,
      ms: num(r.ms),
      w: num(r.w),
    })),
    prev: prev && prev.map((r) => ({ event: r.event, game: r.game, viewport: r.viewport, referrer: r.referrer, w: num(r.w) })),
  };
}

/** Country flags as data URIs (flagcdn.com PNGs, cached), so the page works offline. */
async function flagImages(countries) {
  const dir = join(VENDOR_DIR, 'flags');
  await mkdir(dir, { recursive: true });
  const out = {};
  await Promise.all([...countries].filter((c) => /^[A-Z]{2}$/.test(c) && c !== 'XX').map(async (c) => {
    const path = join(dir, `${c.toLowerCase()}.png`);
    try {
      if (!existsSync(path)) {
        const res = await fetch(`https://flagcdn.com/w40/${c.toLowerCase()}.png`);
        if (!res.ok) return;
        await writeFile(path, Buffer.from(await res.arrayBuffer()));
      }
      out[c] = `data:image/png;base64,${(await readFile(path)).toString('base64')}`;
    } catch {
      // No flag: the board shows a globe instead.
    }
  }));
  return out;
}

/**
 * Titles for campaign tags that are YouTube video ids, from YouTube's public
 * oEmbed endpoint (no key). Cached; a tag that is not a video keeps its text.
 */
async function videoTitles(tags) {
  const path = join(VENDOR_DIR, 'videos.json');
  let cache = {};
  try { cache = JSON.parse(await readFile(path, 'utf8')); } catch { /* first run */ }
  const missing = [...tags].filter((t) => /^[A-Za-z0-9_-]{11}$/.test(t) && !(t in cache));
  await Promise.all(missing.map(async (id) => {
    try {
      const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`;
      const res = await fetch(url);
      cache[id] = res.ok ? (await res.json()).title : null;
    } catch {
      // Offline: try again next run.
    }
  }));
  if (missing.length) {
    await mkdir(VENDOR_DIR, { recursive: true });
    await writeFile(path, JSON.stringify(cache, null, 2));
  }
  return Object.fromEntries([...tags].filter((t) => cache[t]).map((t) => [t, cache[t]]));
}

/**
 * Readable page names from the site's own SEO titles ("Tool Name — tagline"),
 * and the featured creator with the build pages that belong to them.
 */
async function siteLabels(routes) {
  const [{ ROUTE_META }, { IVA }] = await Promise.all([
    import(pathToFileURL(resolve(HERE, '../../src/lib/seoMeta.js')).href),
    import(pathToFileURL(resolve(HERE, '../../src/config/featuredCreators.js')).href),
  ]);
  const creatorPages = [...new Set([...Object.keys(ROUTE_META), ...routes])]
    .filter((r) => r.startsWith(`/poe2/builds/${IVA.id}-`));
  const names = { '/': 'Home page (PoE 1)', '/poe2': 'Home page (PoE 2)' };
  for (const r of routes) {
    if (names[r]) continue;
    const title = ROUTE_META[r]?.title;
    if (!title) continue;
    const short = title.split(/ [—|] /)[0].trim();
    names[r] = creatorPages.includes(r) ? `${IVA.name}'s build page: ${short}` : short;
  }
  return {
    names,
    creator: { name: IVA.name, handle: IVA.handle, avatar: IVA.avatar, pages: creatorPages },
  };
}

// Inline scripts must not contain "</script"; JSON must not contain "<" either.
const safeScript = (s) => s.replace(/<\/script/gi, '<\\/script');
const safeJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c');

function openInBrowser(file) {
  const [cmd, cmdArgs] =
    process.platform === 'win32' ? ['cmd', ['/c', 'start', '""', file]]
      : process.platform === 'darwin' ? ['open', [file]]
        : ['xdg-open', [file]];
  spawn(cmd, cmdArgs, { detached: true, stdio: 'ignore', windowsVerbatimArguments: process.platform === 'win32' }).unref();
}

async function main() {
  const [template, d3, plot, data] = await Promise.all([
    readFile(join(HERE, 'board.template.html'), 'utf8'),
    ...VENDOR.map(([file, url]) => vendor(file, url)),
    fetchData(),
  ]);
  const routes = new Set([...data.events, ...data.leaves].map((r) => r.route));
  const countries = new Set(data.events.map((r) => r.country));
  const campaigns = new Set(data.events.map((r) => r.campaign).filter(Boolean));
  const [flags, labels, videos] = await Promise.all([flagImages(countries), siteLabels(routes), videoTitles(campaigns)]);
  Object.assign(data, { flags, videos }, labels);
  // Function replacers: the minified libraries contain "$&"-style sequences.
  const html = template
    .replace('/*__D3__*/', () => safeScript(d3))
    .replace('/*__PLOT__*/', () => safeScript(plot))
    .replace('/*__DATA__*/', () => safeJson(data));
  await mkdir(OUT_DIR, { recursive: true });
  const out = join(OUT_DIR, 'board.html');
  await writeFile(out, html);

  const views = data.events.filter((r) => r.event === 'view').reduce((s, r) => s + r.w, 0);
  console.log(`Board for the last ${days} days: ${views} page views, ${data.leaves.length} timed views.`);
  if (data.truncated) console.log(`Some rows were left out (over ${ROW_LIMIT}); narrow --days for exact totals.`);
  console.log(pathToFileURL(out).href);
  if (open) openInBrowser(out);
}

if (!TOKEN) {
  console.error('OMNILYTH_ANALYTICS_TOKEN is not set (needs Account Analytics: Read).');
  process.exitCode = 1;
} else if (!Number.isInteger(days) || days < 1 || days > 90) {
  console.error('--days must be 1-90 (Analytics Engine keeps 90 days).');
  process.exitCode = 1;
} else {
  try {
    await main();
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
