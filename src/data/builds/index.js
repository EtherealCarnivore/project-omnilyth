/**
 * Featured build registry. Each entry is the metadata that drives both
 * the /poe2/builds index card and the /poe2/builds/:slug detail page.
 *
 * Adding a build:
 *   1. Drop a {slug}.build file in public/builds/
 *   2. Add an entry below with a unique slug
 *   3. Add a static seoMeta.js entry for /poe2/builds/{slug} (until the
 *      dynamic resolver lands in Phase 2)
 *
 * `lastVerifiedPatch` is mandatory — it surfaces on the detail page
 * and on the card so visitors can spot stale content at a glance. The
 * league-refresh skill flow re-checks all builds at every patch bump.
 *
 * Creator builds also carry: `featured` (at most one true; the sidebar and
 * home tiles link to it), `videoId` (YouTube id; the page shows a thumbnail
 * that opens YouTube), `guides` (external guide links), `patch` (badge),
 * `staleAfter` (ISO date; after it the page says the build predates the
 * current patch) and a nullable `buildFile` (download shown greyed out
 * while null).
 */
import { IVA } from '../../config/featuredCreators';

const builds = [
  {
    slug: 'iva-stormweaver-spark-coc-comet',
    title: 'Stormweaver Spark CoC Comet',
    subtitle: "Iva's Stormweaver Sorceress",
    games: ['poe2'],
    featured: true,
    creator: { ...IVA, channelUrl: IVA.url, kind: 'creator' },
    videoId: 'KDogQoTI3yY',
    video: 'https://www.youtube.com/watch?v=KDogQoTI3yY',
    guides: [
      {
        kind: 'mobalytics',
        label: 'Full guide on Mobalytics',
        url: 'https://mobalytics.gg/poe-2/profile/iva-y4jdda/builds/1b820cf0-b4a5-4aff-ac9f-837615e59f27?weaponSet=set1&ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C3afeb2e9-5f5b-4b1d-8c3b-964ffe936f23',
      },
    ],
    ascendancy: 'Stormweaver (Sorceress)',
    primarySkill: 'Spark · Cast on Critical · Comet',
    levelBand: null,
    patch: '0.5',
    staleAfter: '2026-12-11',
    lastVerifiedPatch: '0.5',
    summary: [
      'A Stormweaver Sorceress that uses Spark to land critical strikes and Cast on Critical to trigger Comet.',
      'The video walks through the build; the Mobalytics guide has the gear, passive tree and gem setup.',
    ],
    buildFile: null,
    tags: ['sorceress', 'stormweaver', 'spark', 'comet', 'cast-on-crit', 'iva'],
    sourceUrl: null,
  },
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

export function featuredBuild() {
  return builds.find((b) => b.featured) || null;
}

export function buildsForGame(game = 'poe1') {
  return builds.filter((b) => b.games.includes(game));
}
