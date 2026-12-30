/**
 * seoMeta.js — Single source of truth for per-route SEO metadata.
 *
 * Two consumers:
 *   - Runtime: <RouteHead /> renders React 19 native <title>/<meta>/JSON-LD
 *     based on the current pathname.
 *   - Build time: scripts/prerender-meta.js (commit 4) reads this same
 *     module and emits per-route dist/<route>/index.html shells with the
 *     full <head> baked in.
 *
 * Both must produce identical output so hydration doesn't fight over the
 * head. Keep this file pure data + pure helpers — no React imports, no
 * Node-only imports. Plain ESM.
 *
 * Title formula: `<Tool/Page> — <Value Prop> | Omnilyth`, ≤60 chars.
 * Description: 140–160 chars, include most-likely search query verbatim.
 */
import { FEATURED_CREATORS } from '../config/featuredCreators.js';
import { creatorBuildRecords, creatorBuildSeo } from '../data/builds/creators/index.js';

export const SITE = {
  name: 'Omnilyth',
  url: 'https://omnilyth.app',
  defaultOgImage: '/banner.png',
  locale: 'en_US',
};

// Fallback for any route not in ROUTE_META.
export const DEFAULT_META = {
  title: 'Omnilyth — Path of Exile Crafting & Atlas Toolkit',
  description: 'Free in-browser PoE toolkit: chromatic, fusing, socket calculators, regex generators for items/maps/scarabs, atlas tree planner, leveling guides.',
  noindex: false,
};

// Display labels for breadcrumb segments. Keyed by pathname OR by segment
// (single-token). Single-token entries cover common path roots.
const BREADCRUMB_LABELS = {
  '/': 'Home',
  '/crafting': 'Crafting',
  '/atlas': 'Atlas',
  '/build': 'Build Planning',
  '/leveling': 'Leveling',
  '/tools/watcher': 'Watcher',
  '/trade': 'Trade',
  '/trade/mercenary-search': 'Mercenary Search',
  '/library': 'Regex Library',
  '/privacy': 'About & Privacy',
  '/poe2': 'Path of Exile 2',
  '/poe2/runes-of-aldur': 'Runes of Aldur',
  // PoE 2 category-segment labels. These are intermediate path segments
  // (no route of their own) — without them the breadcrumb falls back to
  // the raw lowercase segment ("crafting", "atlas", "build").
  '/poe2/crafting': 'Crafting',
  '/poe2/atlas': 'Atlas',
  '/poe2/build': 'Build Planning',
  '/poe2/builds': 'Builds',
  '/poe2/leveling': 'Leveling',
};

// Per-route metadata. Drawn from the SEO bridge §7 drafts (2026-05-07);
// title formula: `<Tool/Page> — <Value Prop> | Omnilyth`, ≤60 chars.
//
// `kind` field controls programmatic JSON-LD:
//   'app'       → WebSite + SearchAction + SoftwareApplication (homepage)
//   'tool'      → SoftwareApplication
//   'howto'     → SoftwareApplication + HowTo
//   'overview'  → CollectionPage
//   'doc'       → WebPage
// All routes get a BreadcrumbList in addition.
export const ROUTE_META = {
  // ─── Home + manually-routed surfaces ───────────────────────────────────
  '/': {
    title: 'Omnilyth — Path of Exile Crafting & Atlas Toolkit',
    description: 'Free in-browser PoE toolkit: chromatic, fusing, socket calculators, regex generators for items/maps/scarabs, atlas tree planner, leveling guides.',
    kind: 'app',
  },
  '/crafting': {
    title: 'PoE Crafting Calculators — Coloring, Linking, Sockets',
    description: "Calculate the cheapest path through Chromatic, Fusing, Jeweller's, Tainted, and Blanching crafting on any Path of Exile item.",
    kind: 'overview',
  },
  '/atlas': {
    title: 'PoE Atlas Tools — Map Mods, Scarabs, Atlas Tree',
    description: 'Filter dangerous map mods, find cheap scarabs, plan and diff your atlas passive tree. Free tools for Path of Exile mappers.',
    kind: 'overview',
  },
  '/build': {
    title: 'PoE Build Planning — Cluster Jewels, Passive Trees',
    description: 'Build-planning calculators for Path of Exile: large cluster notable compatibility, full passive tree planner with import/export.',
    kind: 'overview',
  },
  '/leveling': {
    title: 'PoE Leveling Tools — Guides, Gems, Vendor Regex',
    description: 'League-start leveling tools: a step-by-step playbook, gem availability lookup, vendor regex, and a planner.',
    kind: 'overview',
  },
  '/privacy': {
    title: 'About, Privacy & Open Source — Omnilyth',
    description: 'Omnilyth is a fan-made PoE toolkit. No tracking, no accounts, no ads. Open source under GPL-3.0. Full third-party attribution and legal info.',
    kind: 'doc',
  },

  // ─── Crafting tools ─────────────────────────────────────────────────────
  '/crafting/chromatic': {
    title: 'PoE Chromatic Calculator — Vorici vs Chromatic Orbs',
    description: 'Cheapest path to a target socket-color combo on any item. Compares Vorici bench crafts against raw Chromatic Orb spam, with live league prices.',
    kind: 'tool',
  },
  '/crafting/tainted': {
    title: 'PoE Tainted Chromatic Calculator — Corrupted Items',
    description: 'Tainted Chromatic Orb math for corrupted Path of Exile gear. Probability and expected-cost bands for off-color targets.',
    kind: 'tool',
  },
  '/crafting/blanching': {
    title: 'PoE Omen of Blanching — White Socket Crafting',
    description: 'Calculate Omens of Blanching needed to hit one to six white sockets, with realistic per-attempt distributions.',
    kind: 'tool',
  },
  '/crafting/jeweller': {
    title: "PoE Jeweller's Method — Lock In Socket Colors",
    description: "Plan an off-color craft using the Jeweller's Method: add/remove sockets to anchor desired colors before chromatic spam.",
    kind: 'tool',
  },
  '/crafting/fusing': {
    title: 'PoE Fusing Calculator — Orbs of Fusing for a 6-Link',
    description: 'Expected Fusings to roll a 6-link, with quality and Hillock vendor recipe modeled. Live division/chaos prices included.',
    kind: 'tool',
  },
  '/crafting/socketing': {
    title: "PoE Socket Calculator — Jeweller's Orbs by Item Slot",
    description: "Expected Jeweller's Orbs to hit a target socket count on body armour, weapons, gloves, helmets, and boots.",
    kind: 'tool',
  },
  '/crafting/item-regex': {
    title: 'PoE Item Mod Regex Generator — Stash Search Patterns',
    description: "Build precise stash-tab regex from the live mod pool. Combines suffixes/prefixes into a single pattern under PoE's 250-char limit.",
    kind: 'tool',
  },

  // ─── Atlas tools ────────────────────────────────────────────────────────
  '/atlas/map-mods': {
    title: 'PoE Map Mod Regex — Filter Dangerous Map Modifiers',
    description: "Pick the mods you can't run, get a stash-tab regex that highlights or excludes them. Updated for the current league.",
    kind: 'tool',
  },
  '/atlas/scarab-regex': {
    title: 'PoE Scarab Regex — Find Cheap Stash Scarabs Fast',
    description: "Generate a stash-tab pattern that surfaces underpriced scarabs. Optional split output for PoE's 250-character search limit.",
    kind: 'tool',
  },
  '/atlas/dust': {
    title: 'PoE Dust Calculator — Best Uniques to Disenchant',
    description: 'Rank uniques by Thaumaturgic Dust per chaos for Kingsmarch. Live poe.ninja prices, refreshed automatically.',
    kind: 'tool',
  },
  '/atlas/tree': {
    title: 'PoE Atlas Tree Planner — Plan Your Atlas Passives',
    description: 'Plan an atlas passive tree, import a code from in-game, and compare your plan against your live allocation.',
    kind: 'tool',
  },
  '/atlas/diff': {
    title: 'PoE Atlas Tree Diff — Compare Two Atlas Trees',
    description: 'Paste two atlas tree codes and see exactly which nodes differ. Useful for guide-following and respec planning.',
    kind: 'tool',
  },

  // ─── Build planning ────────────────────────────────────────────────────
  '/build/cluster-jewel': {
    title: 'PoE Cluster Jewel Calculator — Compatible Notables',
    description: 'Find compatible Large Cluster Jewel notables for any base type. League-aware data with annotated notable effects.',
    kind: 'tool',
  },
  '/build/passive-tree': {
    // Pre-launch WIP: page renders a friendly under-construction placeholder
    // (PassiveTreeWipPage). noindex keeps Google from caching the placeholder
    // as the canonical answer for "PoE passive tree planner". kind: 'doc'
    // suppresses the SoftwareApplication JSON-LD — there is no functioning
    // SoftwareApplication to advertise yet. Flip back to `kind: 'tool'` and
    // remove `noindex` when the rebuilt planner ships.
    title: 'PoE Passive Tree Planner — Under Construction | Omnilyth',
    description: "Omnilyth's PoE passive tree planner is being rebuilt with class and ascendancy support. No ETA yet — check the changelog for progress.",
    kind: 'doc',
    noindex: true,
  },

  // ─── Leveling tools ────────────────────────────────────────────────────
  '/leveling/playbook': {
    title: 'PoE Leveling Playbook — Speedrunner Strategies',
    description: 'Step-by-step Path of Exile leveling playbook for league start: act-by-act decisions, power spikes, and gem-buy checklists.',
    kind: 'howto',
  },
  '/leveling/mode': {
    title: 'PoE Leveling Guide — Quest, Zone & Gem Tracker',
    description: 'Interactive PoE leveling guide that tracks acts, zones, quest rewards, and gem progression as you play.',
    kind: 'howto',
  },
  '/leveling/planner': {
    title: 'PoE Gem Planner — Build Your Leveling Gem List',
    description: 'Plan a leveling gem buy-list before league start. Shows when and where every gem becomes available.',
    kind: 'tool',
  },
  '/leveling/gems': {
    title: 'PoE Gem Browser — Filter by Class, Act, Availability',
    description: 'Browse every Path of Exile skill and support gem with filters for class, act gating, and quest reward availability.',
    kind: 'tool',
  },
  '/leveling/gem-lookup': {
    title: 'PoE Gem Lookup — Where to Get Gems by Act',
    description: 'Look up where to get any specific gem during the campaign — quest rewards, vendor rotations, and act gating.',
    kind: 'tool',
  },
  '/leveling/gem-regex': {
    title: 'PoE Gem Regex — Stash Search for Skill Gems',
    description: 'Generate a stash-tab regex for the gems you actually want. Supports level/quality thresholds and corrupted variants.',
    kind: 'tool',
  },
  '/leveling/vendor-regex': {
    title: 'PoE Vendor Leveling Regex — Movement, Sockets, Stats',
    description: 'Build a vendor-window regex covering movement speed, link/socket targets, life, resists, and class-specific leveling stats.',
    kind: 'tool',
  },

  // ─── Tools ─────────────────────────────────────────────────────────────
  '/tools/watcher': {
    title: 'Omnilyth Watcher — Live PoE Trade Notifications',
    description: 'Free desktop app for Path of Exile that streams real-time trade-search results over WebSocket. Windows installer.',
    kind: 'tool',
  },
  '/trade/mercenary-search': {
    title: 'PoE Mercenary Warrant Search — Filter by Skills & Links',
    description: 'Build a pathofexile.com trade search for Mercenary Warrants: pick an archetype, require skills and linked supports, exclude Wrath or support families.',
    kind: 'tool',
  },
  '/library': {
    title: 'Regex Library — Suggested and Saved Patterns',
    description: "Ready-made Path of Exile 2 searches for leveling and waystones, plus every regex pattern you've saved from any Omnilyth tool.",
    kind: 'tool',
  },

  // ─── PoE 2 surfaces ────────────────────────────────────────────────────
  '/poe2': {
    title: 'Path of Exile 2 Tools — 1.0 Conquerors of Wraeclast',
    description: 'Omnilyth tools for Path of Exile 2 1.0 and the Conquerors of Wraeclast league: item and waystone regex, a passive tree planner, Liquid Emotion anointing and an act-by-act leveling tracker.',
    kind: 'doc',
  },
  '/poe2/runes-of-aldur': {
    title: 'Runes of Aldur — PoE 2 Patch 0.5 Summary (Archived)',
    description: 'Archived summary of Path of Exile 2 patch 0.5 "Return of the Ancients": the Runes of Aldur league mechanic, two new ascendancies, Runic Ward and Kalguuran skill gems. Superseded by 1.0.',
    kind: 'doc',
  },
  '/poe2/crafting/item-regex': {
    title: 'PoE 2 Item Regex — Vendor and Stash Search',
    description: 'Find Path of Exile 2 gear at vendors or in your stash: ready-made leveling searches, or build your own from every mod with minimum values, item type and rarity.',
    kind: 'tool',
  },
  '/poe2/atlas/waystone-regex': {
    title: 'PoE 2 Waystone Mod Regex — Filter Waystone Mods',
    description: "PoE 2's equivalent of Map Mod Regex. Pick the waystone mods you want, get a stash-search pattern under PoE's 250-character limit.",
    kind: 'tool',
  },
  '/poe2/atlas/tablet-regex': {
    title: 'PoE 2 Tablet Regex — Find Precursor Tablets by Mod',
    description: 'Build a stash search for Path of Exile 2 Precursor Tablets: pick Breach, Ritual, Delirium, Expedition, Abyss, Temple or Overseer and the mods you want, with minimum values.',
    kind: 'tool',
  },
  '/poe2/build/passive-tree': {
    title: 'PoE 2 Passive Tree Planner — Free .build Import & Export | Omnilyth',
    description: 'Plan your Path of Exile 2 passive tree, load and export .build files for free, and open or share official passive tree links.',
    kind: 'tool',
  },
  '/poe2/build/anointing': {
    // Data-mined anoint table (ordered recipes, incl. Potent emotions); see anointing/_meta.
    title: 'PoE 2 Liquid Emotion Anointing — Amulet Notables | Omnilyth',
    description: 'Look up which 3 Liquid Emotions anoint any passive-tree notable onto your Path of Exile 2 amulet. Forward and reverse search across every ordered anoint recipe, current for patch 1.0.1.',
    kind: 'tool',
  },
  '/poe2/leveling/mode': {
    title: 'PoE 2 Leveling Mode — Speedrun Campaign Route',
    description: 'Speedrun campaign route — steps, town visits, permanent bonuses',
    kind: 'howto',
  },
  '/poe2/build/file-lint': {
    title: 'PoE 2 .build File Checker — Validate Build Planner Files',
    description: 'Check a Path of Exile 2 .build file in your browser: format errors, passives that do not connect, unknown gems, and how the notes look in game.',
    kind: 'tool',
  },
  '/poe2/builds': {
    title: 'PoE 2 Creator Builds — Guides and Video Walkthroughs',
    description: 'Path of Exile 2 builds by YouTube creator Iva, including league starters: the full gear, passive tree and gem guide on Mobalytics, most with a video walkthrough.',
    kind: 'overview',
  },
  // Creator builds (src/data/builds/creators/*.json) are added below ROUTE_META.
  '/poe2/builds/shield-wall-mercenary-reference': {
    // Per-build detail page (Phase 0). Manual seoMeta entry per build
    // until the dynamic resolver lands in Phase 2 (target: ~10 builds).
    // kind: 'doc' until a per-build JSON-LD shape (HowTo + VideoObject)
    // is worked out — that lands in Phase 1.
    title: 'Shield Wall Mercenary — GGG Reference Build for PoE 2',
    description: "GGG's official Shield Wall Mercenary reference build from the .build format spec. Downloadable .build file, leveling notes, and gem progression for Path of Exile 2 0.5.",
    kind: 'doc',
  },
};

// Creator builds: one entry per build in src/data/builds/creators/*.json, so a
// build submitted through the creator portal gets its page metadata (and a
// prerendered page + sitemap entry) with no hand-written entry here.
for (const build of creatorBuildRecords()) {
  const creator = Object.values(FEATURED_CREATORS).find((c) => c?.id === build.creatorId);
  ROUTE_META[`/poe2/builds/${build.slug}`] = { ...creatorBuildSeo(build, creator?.name || 'Creator'), kind: 'doc' };
}

/** Compute breadcrumb labels for a pathname. */
function breadcrumbsFor(pathname) {
  if (pathname === '/') return [{ name: 'Home', url: SITE.url + '/' }];
  const segments = pathname.split('/').filter(Boolean);
  const crumbs = [{ name: 'Home', url: SITE.url + '/' }];
  let acc = '';
  for (const seg of segments) {
    acc += '/' + seg;
    const label = BREADCRUMB_LABELS[acc] || ROUTE_META[acc]?.title?.split(' — ')[0] || seg;
    crumbs.push({ name: label, url: SITE.url + acc });
  }
  return crumbs;
}

/** BreadcrumbList JSON-LD for a pathname. */
function breadcrumbJsonLd(pathname) {
  const crumbs = breadcrumbsFor(pathname);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

/** SoftwareApplication JSON-LD for a tool route. */
function softwareApplicationJsonLd(meta, pathname) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: meta.title.split(' — ')[0],
    description: meta.description,
    url: SITE.url + pathname,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Web Browser',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

/** WebSite + SearchAction JSON-LD (homepage only). */
function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url + '/',
    description: DEFAULT_META.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: SITE.url + '/?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/** HowTo JSON-LD for the leveling guides. */
function howToJsonLd(meta, pathname) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: meta.title.split(' — ')[0],
    description: meta.description,
    url: SITE.url + pathname,
  };
}

/** Compute the full JSON-LD list for a route based on its `kind`. */
function buildJsonLd(meta, pathname) {
  const blocks = [breadcrumbJsonLd(pathname)];
  if (meta.kind === 'app') {
    blocks.push(webSiteJsonLd());
    blocks.push(softwareApplicationJsonLd(meta, pathname));
  } else if (meta.kind === 'tool') {
    blocks.push(softwareApplicationJsonLd(meta, pathname));
  } else if (meta.kind === 'howto') {
    blocks.push(softwareApplicationJsonLd(meta, pathname));
    blocks.push(howToJsonLd(meta, pathname));
  }
  return blocks;
}

/**
 * Resolve the meta object for a pathname. Falls back to DEFAULT_META plus
 * an automatic noindex flag for any unknown route — that catches the 404
 * surface (NotFoundPage at <Route path="*"> in App.jsx) without us having
 * to enumerate every possible junk URL.
 *
 * Always returns an object with title, description, canonical, ogImage,
 * noindex, and jsonLd[].
 */
export function resolveMeta(pathname) {
  const route = ROUTE_META[pathname];
  const isKnown = Boolean(route);
  const merged = {
    ...DEFAULT_META,
    ...route,
    noindex: isKnown ? Boolean(route.noindex) : true,
    title: isKnown ? route.title || DEFAULT_META.title : 'Page Not Found — Omnilyth',
    description: isKnown ? route.description || DEFAULT_META.description : 'That route is not a tool. Try the homepage or one of the category overviews.',
  };
  return {
    ...merged,
    canonical: SITE.url + pathname,
    ogImage: SITE.url + (merged.ogImage || SITE.defaultOgImage),
    jsonLd: isKnown ? buildJsonLd(merged, pathname) : [],
  };
}

/** All route keys in the meta table — for sitemap emit + iteration. */
export function allRoutes() {
  return Object.keys(ROUTE_META);
}

/** Indexable route keys (excludes noindex). */
export function indexableRoutes() {
  return allRoutes().filter((p) => !ROUTE_META[p].noindex);
}
