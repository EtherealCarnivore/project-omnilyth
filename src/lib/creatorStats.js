/**
 * creatorStats.js — turns the rows from creators.omnilyth.app/api/stats into
 * the numbers the creator portal shows. Pure functions, no React.
 *
 * Rows: events { t, route, event ('view'|'click'), game, viewport, country,
 * target, placement, referrer, campaign, build, w } and leaves { t, route,
 * ms, w }. `w` is the Analytics Engine sample weight.
 */

/** The featured links, in words a creator understands. */
export const LINKS = {
  'yt-subscribe': { label: '"Subscribe on YouTube" button', dest: 'youtube' },
  'yt-channel': { label: 'Link to your YouTube channel', dest: 'youtube' },
  'yt-video': { label: 'Your build video (plays on YouTube)', dest: 'youtube' },
  'mob-guide': { label: '"Read the guide on Mobalytics" button', dest: 'mobalytics' },
  'mob-profile': { label: 'Your Mobalytics profile', dest: 'mobalytics' },
  'featured-build': { label: 'Card that opens your build page', dest: 'omnilyth' },
  'build-card': { label: 'Your build card on the Builds page', dest: 'omnilyth' },
  'builds-index': { label: '"All builds" link to the Builds page', dest: 'omnilyth' },
};

export const PLACES = {
  'build-page': 'on your build page',
  sidebar: 'in the side menu, shown on every page',
  dashboard: 'on the home page',
  'builds-index': 'on the Builds page',
};

const sumW = (rows) => rows.reduce((s, r) => s + (r.w || 0), 0);
const isExternal = (ref) => !!ref && ref !== 'direct';
export const isYouTube = (ref) => /(^|\.)youtube\.com$|^youtu\.be$/.test(ref || '');

export function weightedMedian(rows) {
  if (!rows.length) return null;
  const s = [...rows].sort((a, b) => a.ms - b.ms);
  const total = sumW(s);
  let acc = 0;
  for (const r of s) {
    acc += r.w;
    if (acc >= total / 2) return r.ms;
  }
  return s[s.length - 1].ms;
}

function groupSum(rows, keyFn) {
  const m = new Map();
  for (const r of rows) {
    const k = keyFn(r);
    m.set(k, (m.get(k) || 0) + (r.w || 0));
  }
  return [...m].sort((a, b) => b[1] - a[1]);
}

/**
 * Summarise one creator's stats.
 * @param data   the /api/stats response
 * @param builds the creator's builds [{ slug, title, videoId }]
 */
export function summarise(data, builds) {
  const routeOf = (slug) => `/poe2/builds/${slug}`;
  const buildByRoute = new Map(builds.map((b) => [routeOf(b.slug), b]));
  const views = data.events.filter((r) => r.event === 'view');
  const clicks = data.events.filter((r) => r.event === 'click' && LINKS[r.target]);
  const destOf = (r) => LINKS[r.target].dest;

  const yt = sumW(clicks.filter((r) => destOf(r) === 'youtube'));
  const subs = sumW(clicks.filter((r) => r.target === 'yt-subscribe'));
  const mob = sumW(clicks.filter((r) => destOf(r) === 'mobalytics'));
  const cards = sumW(clicks.filter((r) => destOf(r) === 'omnilyth'));
  const opens = sumW(views);
  const landed = views.filter((r) => r.referrer);
  const fromYouTube = sumW(landed.filter((r) => isYouTube(r.referrer)));
  const typicalMs = weightedMedian(data.leaves);

  // Each link and where it sat; the build is named once there is more than one.
  const named = builds.length > 1;
  const linkRows = groupSum(clicks, (r) => `${r.target}|${r.placement}|${named ? r.build : ''}`).map(([k, n]) => {
    const [target, placement, slug] = k.split('|');
    const build = builds.find((b) => b.slug === slug);
    return {
      label: LINKS[target].label,
      sub: [PLACES[placement] || placement, build?.title].filter(Boolean).join(' · '),
      dest: LINKS[target].dest,
      value: n,
    };
  });

  // How the build pages were reached.
  const direct = sumW(landed.filter((r) => r.referrer === 'direct'));
  const inside = Math.max(0, opens - sumW(landed));
  const found = [
    ...groupSum(landed.filter((r) => isExternal(r.referrer)), (r) => r.referrer).map(([ref, n]) => ({
      label: `From ${ref}`, sub: 'a link on another site', kind: isYouTube(ref) ? 'youtube' : 'site', value: n,
    })),
    { label: 'Clicked through inside Omnilyth', sub: cards ? `including ${cards} from your card in the menu or on the home page` : 'side menu, home page or another page', kind: 'inside', value: inside },
    { label: 'Opened the link directly', sub: 'typed, bookmarked, or shared in Discord / chat apps', kind: 'direct', value: direct },
  ].filter((r) => r.value);

  // Tagged links (?ref=), named after the build's video when the tag is its id.
  const videoTitle = new Map(builds.filter((b) => b.videoId).map((b) => [b.videoId, `${b.title} video`]));
  const tagged = groupSum(views.filter((r) => r.campaign), (r) => r.campaign).map(([tag, n]) => ({
    tag, label: videoTitle.get(tag) || tag, value: n,
  }));

  const perBuild = builds.map((b) => {
    const route = routeOf(b.slug);
    const bv = views.filter((r) => r.route === route);
    const bc = clicks.filter((r) => r.build === b.slug || (!r.build && r.route === route));
    return {
      ...b,
      opens: sumW(bv),
      typicalMs: weightedMedian(data.leaves.filter((r) => r.route === route)),
      youtube: sumW(bc.filter((r) => destOf(r) === 'youtube')),
      mobalytics: sumW(bc.filter((r) => destOf(r) === 'mobalytics')),
    };
  });

  const countries = groupSum(views, (r) => r.country).map(([country, n]) => ({ country, value: n }));

  // Clicks per day, oldest first, every day of the window present.
  const days = [];
  const start = new Date(data.from);
  start.setUTCHours(0, 0, 0, 0);
  for (let d = new Date(start); d <= new Date(data.to); d.setUTCDate(d.getUTCDate() + 1)) {
    days.push({ day: d.toISOString().slice(0, 10), youtube: 0, mobalytics: 0, omnilyth: 0 });
  }
  const dayIndex = new Map(days.map((d, i) => [d.day, i]));
  for (const r of clicks) {
    const i = dayIndex.get(r.t.slice(0, 10));
    if (i !== undefined) days[i][destOf(r)] += r.w;
  }

  return {
    totals: { opens, yt, subs, mob, cards, fromYouTube, typicalMs, clicks: sumW(clicks) },
    linkRows, found, tagged, perBuild, countries, days,
    unknownBuild: [...new Set(views.map((r) => r.route))].filter((r) => !buildByRoute.has(r)),
  };
}

export function formatDuration(ms) {
  if (ms == null) return '–';
  if (ms < 60_000) return `${Math.max(1, Math.round(ms / 1000))}s`;
  return `${Math.floor(ms / 60_000)}m ${Math.round((ms % 60_000) / 1000)}s`;
}

export const times = (n) => `${n.toLocaleString('en')} time${n === 1 ? '' : 's'}`;
