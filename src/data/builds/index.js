/**
 * Featured build registry. Each entry is the metadata that drives both
 * the /poe2/builds index card and the /poe2/builds/:slug detail page.
 *
 * Creator builds live in creators/<id>.json (edited through the creator
 * portal) and are merged in below with their creator profile; their SEO
 * entries are generated in seoMeta.js. Other builds (reference examples):
 *   1. Drop a {slug}.build file in public/builds/
 *   2. Add an entry below with a unique slug
 *   3. Add a static seoMeta.js entry for /poe2/builds/{slug}
 *
 * `lastVerifiedPatch` is mandatory — it surfaces on the detail page
 * and on the card so visitors can spot stale content at a glance. The
 * league-refresh skill flow re-checks all builds at every patch bump.
 *
 * Creator builds also carry: `featured` (an owner-only pin for the sidebar
 * and home slot; see spotlightBuild), `addedAt` / `updatedAt` (ISO dates,
 * stamped by the Worker), `videoId` (YouTube id; the page shows a thumbnail
 * that opens YouTube; null for a guide-only build, whose page leads with the
 * guide instead), `leagueStart` (badge while current), `guides` (external guide links), `patch` (badge),
 * `staleAfter` (ISO date; after it the build counts as made for an earlier
 * patch) and a nullable `buildFile` (download shown greyed out while null).
 */
import { FEATURED_CREATORS } from '../../config/featuredCreators';
import { creatorBuildRecords } from './creators/index.js';

const creatorProfile = (id) => Object.values(FEATURED_CREATORS).find((c) => c?.id === id) || null;

const creatorBuilds = creatorBuildRecords().map(({ creatorId, seoTitle, seoDescription, ...b }) => {
  const profile = creatorProfile(creatorId);
  return {
    ...b,
    games: ['poe2'],
    featured: !!b.featured,
    creator: profile ? { ...profile, channelUrl: profile.url, kind: 'creator' } : null,
    video: b.videoId ? `https://www.youtube.com/watch?v=${b.videoId}` : null,
    levelBand: null,
    sourceUrl: null,
  };
});

const builds = [
  ...creatorBuilds,
  {
    slug: 'shield-wall-mercenary-reference',
    title: 'Shield Wall Mercenary',
    subtitle: 'GGG Official Reference Example',
    games: ['poe2'],
    creator: {
      name: 'Grinding Gear Games',
      handle: null,
      channelUrl: null,
      avatar: null,
      kind: 'official',
    },
    video: null,
    ascendancy: 'Witchhunter (Mercenary)',
    primarySkill: 'Shield Wall',
    weaponSet: 'One-hand mace + shield (level 22+); Crossbow (1–21)',
    levelBand: 'Acts → mapping',
    lastVerifiedPatch: '0.5 announcement (2026-05-08)',
    summary: [
      'The reference Shield Wall build published by GGG alongside the official .build file format spec on 2026-05-16. A worked example for build authors writing their first .build file. The checker flags one passive that is not connected at the final level.',
      'Leveling band: Permafrost Bolts + High Velocity Rounds + Fragmentation Rounds with a Crossbow until level 22. Transition to Shield Wall once the gem is available; Resonating Shield + Fortifying Cry as detonators. Reserves Spirit on Scavenged Plating and Magma Barrier for defence.',
      'Treat this as a starting point, not a finished build — the GGG example does not include passive-tree pathing notes, item bases, or boss-fight rotations.',
    ],
    buildFile: '/builds/shield-wall-mercenary-reference.build',
    tags: ['mercenary', 'shield-wall', 'physical', 'armour', 'reference'],
    sourceUrl: 'https://www.pathofexile.com/developer/docs/game',
  },
];

export default builds;

export function getBuildBySlug(slug) {
  return builds.find((b) => b.slug === slug) || null;
}

/** True once a build's `staleAfter` date has passed: it was made for an earlier patch. */
export function isStale(build, now = Date.now()) {
  return !!build.staleAfter && now >= Date.parse(build.staleAfter);
}

/** Newest first by `addedAt`; on the same day, the one added later to the file first. */
function newestFirst(list) {
  return list
    .map((b, i) => ({ b, i }))
    .sort((x, y) => (y.b.addedAt || '').localeCompare(x.b.addedAt || '') || y.i - x.i)
    .map(({ b }) => b);
}

/**
 * The creator's builds split for the /poe2/builds page: `current` (made for
 * the current patch), `earlier` (stale, made for an earlier patch), both
 * newest first, and `reference` (the official example builds).
 */
export function buildSections(now = Date.now()) {
  const own = creatorBuilds;
  return {
    current: newestFirst(own.filter((b) => !isStale(b, now))),
    earlier: newestFirst(own.filter((b) => isStale(b, now))),
    reference: builds.filter((b) => b.creator?.kind === 'official'),
  };
}

/**
 * The one build the sidebar and home slot show: the owner's pin
 * (`featured: true`) while it's current, otherwise the newest current build.
 * A build made for an earlier patch is never shown here; null when none.
 */
export function spotlightBuild(now = Date.now()) {
  const { current } = buildSections(now);
  return current.find((b) => b.featured) || current[0] || null;
}

export function buildsForGame(game = 'poe1') {
  return builds.filter((b) => b.games.includes(game));
}
