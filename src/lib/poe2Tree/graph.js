/*
 * graph.js — PoE 2 passive tree model for the planner.
 *
 * Takes the trimmed tree file written by scripts/poe2-tree/build-data.mjs
 * and answers the questions the planner asks: which nodes this class can
 * take, the shortest path to a clicked node, what falls off when a node is
 * removed, and how many points are spent.
 *
 * Pure functions, no React. The test oracle (scripts/poe2-tree/tree-check.mjs)
 * implements the same rules independently; keep them in step when a game
 * rule changes, and let the oracle judge this file, not the other way round.
 *
 * Rules:
 *   - Links are two-way. Main tree and each ascendancy are separate areas;
 *     a path never crosses between them.
 *   - Only your class's start node can be passed through; other starts can't.
 *   - Mastery nodes are art. Nodes with neither a GGG id nor a name are
 *     placeholders for unreleased passives (no icon or stats either) and
 *     can't be taken; options that are effects of their parent have no id
 *     but do have a name. unlockConstraint nodes need their ascendancy and
 *     listed nodes. A multiple-choice parent takes at most one option.
 *   - Manifold Master opens a third weapon set and gives one free Weapon
 *     Mastery per set, so three in all.
 *   - Start nodes, ascendancy starts and isFree nodes cost no points, nor do
 *     multiple-choice options (the parent holds the point).
 */

export function buildTree(data) {
  const nodes = new Map();
  for (const [hash, n] of Object.entries(data.nodes)) {
    nodes.set(Number(hash), { hash: Number(hash), ...n });
  }
  const adj = new Map();
  const link = (a, b) => {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a).push(b);
  };
  for (const [a, b] of data.edges) {
    link(a, b);
    link(b, a);
  }
  const byStringId = new Map();
  for (const n of nodes.values()) if (n.i) byStringId.set(n.i, n.hash);

  // The area in use: the export's own bounds also take in the ascendancies,
  // which it parks around the tree but the planner draws in the middle.
  let [minX, minY, maxX, maxY] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const n of nodes.values()) {
    if (n.a || n.x === undefined || !adj.has(n.hash)) continue;
    minX = Math.min(minX, n.x);
    maxX = Math.max(maxX, n.x);
    minY = Math.min(minY, n.y);
    maxY = Math.max(maxY, n.y);
  }
  return {
    version: data.version,
    source: data.source,
    data,
    nodes,
    adj,
    byStringId,
    classes: data.classes,
    overrides: data.overrides,
    attributeChoices: data.attributeChoices,
    bounds: { minX, minY, width: maxX - minX, height: maxY - minY },
  };
}

/** Context for one class (+ optional ascendancy). */
export function classContext(tree, classIndex, ascIndex = 0) {
  const cls = tree.classes[classIndex];
  if (!cls) throw new Error(`No class at index ${classIndex}`);
  const asc = ascIndex > 0 ? cls.ascendancies[ascIndex - 1] : null;
  return {
    classIndex,
    ascIndex: asc ? ascIndex : 0,
    cls,
    asc,
    startHash: cls.start,
    ascArea: asc ? asc.area : null,
    ascStartHash: asc ? asc.start : null,
  };
}

export const areaOf = (n) => n.a || 'main';

const WEAPON_MASTERIES = 3;

/** Is the third weapon set open? */
export const hasThirdSet = (tree, allocated) => {
  for (const h of allocated) if (tree.nodes.get(h)?.f?.ws3) return true;
  return false;
};

/** Are the passives (or the option) that reveal this one taken? */
const unlocked = (n, allocated) => !n.f?.uc?.nodes || n.f.uc.nodes.every((h) => allocated.has(Number(h)));

/**
 * Passives behind an unlock aren't on the tree until it's met, and a stand-in
 * leaves once a passive that belongs in its spot is there.
 */
export function isRevealed(tree, n, allocated) {
  if (allocated.has(n.hash)) return true;
  if (isCampaignReward(tree, n)) return false;
  if (n.f?.ph) return !n.f.ph.some((h) => allocated.has(h) || unlocked(tree.nodes.get(h), allocated));
  return unlocked(n, allocated);
}

/**
 * Passives the campaign hands out (and their options). The export puts them
 * on a ring away from the tree with no links, so they can't be planned; they
 * show only when a loaded build has them.
 */
const CAMPAIGN_ID = /^QuestFlagRewardPassive/;
export function isCampaignReward(tree, n) {
  if (CAMPAIGN_ID.test(n.i || '')) return true;
  const parent = n.f?.p != null ? tree.nodes.get(Number(n.f.p)) : null;
  return Boolean(parent && CAMPAIGN_ID.test(parent.i || ''));
}

/** A spot GGG's export keeps for an unreleased passive: no id, no name. */
export const isPlaceholder = (n) => !n.i && !n.n;

export function nodeCost(n) {
  if (n.t === 'start' || n.t === 'ascStart' || n.f?.free || n.f?.mco) return 0;
  return 1;
}

/** Could this node ever be allocated by this class (ignoring connectivity)? */
export function isAllocatable(tree, ctx, n, allocated) {
  if (!n || isPlaceholder(n) || n.t === 'mastery' || n.x === undefined || n.f?.ph) return false;
  if (n.t === 'start') return n.hash === ctx.startHash;
  const area = areaOf(n);
  if (area !== 'main' && area !== ctx.ascArea) return false;
  const uc = n.f?.uc;
  if (uc) {
    if (uc.ascendancy && (!ctx.asc || (uc.ascendancy !== ctx.asc.id && uc.ascendancy !== ctx.ascArea))) return false;
    if (!unlocked(n, allocated)) return false;
  }
  if (n.f?.fm) {
    let others = 0;
    for (const h of tree.adj.get(n.f.fm) || []) if (h !== n.hash && allocated.has(h) && tree.nodes.get(h).f?.fm) others++;
    if (others >= WEAPON_MASTERIES) return false;
  }
  if (n.f?.mco) {
    // One option per multiple-choice parent.
    const parent = Number(n.f.p);
    for (const h of tree.adj.get(parent) || []) {
      if (h !== n.hash && allocated.has(h) && tree.nodes.get(h)?.f?.mco) return false;
    }
  }
  return true;
}

/**
 * Paths stay inside one area, with one exception: Pathfinder's "Path of the
 * Sorceress / Warrior" options, once taken, open the passives next to that
 * class's start. The tree file links those options straight to them.
 */
const linked = (a, b, taken) => areaOf(a) === areaOf(b) || Boolean(a.f?.mco && !b.a && taken.has(a.hash));

function canStep(tree, ctx, from, to, allocated) {
  const a = tree.nodes.get(from);
  const b = tree.nodes.get(to);
  if (!a || !b || !linked(a, b, allocated)) return false;
  return isAllocatable(tree, ctx, b, allocated);
}

/** The roots every allocation hangs from. */
export function rootsOf(ctx) {
  return [ctx.startHash, ctx.ascStartHash].filter((h) => h != null);
}

/** Shortest path (new nodes only, in order, ending at target) or null. */
export function findPath(tree, ctx, allocated, target) {
  if (allocated.has(target)) return [];
  const tn = tree.nodes.get(target);
  if (!isAllocatable(tree, ctx, tn, allocated)) return null;

  // Grow from what hangs on a start. Files can hold passives that don't; a
  // path may run through those but not begin there.
  const reach = connectedSet(tree, ctx, allocated);
  const prev = new Map();
  const queue = [];
  for (const h of reach) {
    prev.set(h, null);
    queue.push(h);
  }
  for (let qi = 0; qi < queue.length; qi++) {
    const h = queue[qi];
    if (h === target) break;
    for (const nb of tree.adj.get(h) || []) {
      if (prev.has(nb) || !canStep(tree, ctx, h, nb, allocated)) continue;
      prev.set(nb, h);
      queue.push(nb);
    }
  }
  if (!prev.has(target)) return null;
  const path = [];
  for (let h = target; h !== null; h = prev.get(h)) if (!allocated.has(h)) path.unshift(h);
  return path;
}

/** Nodes still connected to a root through allocated nodes. */
export function connectedSet(tree, ctx, allocated) {
  const seen = new Set();
  const queue = [];
  for (const r of rootsOf(ctx)) {
    if (allocated.has(r)) {
      seen.add(r);
      queue.push(r);
    }
  }
  for (let qi = 0; qi < queue.length; qi++) {
    const h = queue[qi];
    const n = tree.nodes.get(h);
    for (const nb of tree.adj.get(h) || []) {
      if (seen.has(nb) || !allocated.has(nb)) continue;
      if (!linked(n, tree.nodes.get(nb), allocated)) continue;
      seen.add(nb);
      queue.push(nb);
    }
  }
  return seen;
}

/**
 * Remove a node and everything that loses its connection because of it.
 * Passives that weren't connected to begin with (imported files have them) stay.
 */
export function removeNode(tree, ctx, allocated, hash) {
  if (rootsOf(ctx).includes(hash)) return { allocated, removed: [] };
  const loose = new Set(allocated);
  for (const h of connectedSet(tree, ctx, allocated)) loose.delete(h);
  loose.delete(hash);
  const next = new Set(allocated);
  next.delete(hash);
  const keep = connectedSet(tree, ctx, next);
  // Nodes whose unlock constraint no longer holds drop too, then reconnect.
  let changed = true;
  while (changed) {
    changed = false;
    for (const h of keep) {
      const n = tree.nodes.get(h);
      if (n.f?.uc && !isAllocatable(tree, ctx, n, keep)) {
        keep.delete(h);
        changed = true;
      }
    }
    if (changed) {
      const again = connectedSet(tree, ctx, keep);
      for (const h of [...keep]) if (!again.has(h)) keep.delete(h);
    }
  }
  for (const h of loose) {
    const f = tree.nodes.get(h).f;
    if (!f?.mco || keep.has(Number(f.p)) || loose.has(Number(f.p))) keep.add(h); // an option goes with its parent
  }
  const removed = [...allocated].filter((h) => !keep.has(h));
  return { allocated: keep, removed };
}

/** removeNode, plus the third weapon set's passives if the set closes with it. */
export function removeWithSets(tree, ctx, allocated, weaponSets, hash) {
  let next = removeNode(tree, ctx, allocated, hash).allocated;
  if (hasThirdSet(tree, allocated) && !hasThirdSet(tree, next)) {
    for (const [h, set] of weaponSets) if (set === 3 && next.has(h)) next = removeNode(tree, ctx, next, h).allocated;
  }
  return { allocated: next, removed: [...allocated].filter((h) => !next.has(h)) };
}

/** Start state for a class: its start node (+ ascendancy start). */
export function initialAllocation(ctx) {
  return new Set(rootsOf(ctx));
}

export function pointsSpent(tree, allocated, weaponSets = new Map()) {
  let main = 0;
  let asc = 0;
  let set1 = 0;
  let set2 = 0;
  let set3 = 0;
  for (const h of allocated) {
    const n = tree.nodes.get(h);
    if (!n) continue;
    const c = nodeCost(n);
    if (n.a) asc += c;
    else if (weaponSets.get(h) === 1) set1 += c;
    else if (weaponSets.get(h) === 2) set2 += c;
    else if (weaponSets.get(h) === 3) set3 += c;
    else main += c;
  }
  return { main, asc, set1, set2, set3 };
}

/**
 * Points spent against points available. The weapon sets draw on the same
 * points (only one set is active at a time), so the largest set counts.
 * The limits are the official planner's for this tree, plus what taken
 * passives grant; counting the largest set towards the total is ours (the
 * official planner only counts shared passives there).
 */
export const POINT_LIMITS = { passives: 123, weaponSet: 25, ascendancy: 8 };

export function pointTotals(tree, allocated, weaponSets) {
  const { main, asc, set1, set2, set3 } = pointsSpent(tree, allocated, weaponSets);
  let passives = POINT_LIMITS.passives;
  let weaponSet = POINT_LIMITS.weaponSet;
  for (const h of allocated) {
    const f = tree.nodes.get(h)?.f;
    passives += f?.pts || 0;
    weaponSet += f?.wpts || 0;
  }
  return { used: main + Math.max(set1, set2, set3), max: passives, asc, ascMax: POINT_LIMITS.ascendancy, set1, set2, set3, setMax: weaponSet, set3Max: hasThirdSet(tree, allocated) ? weaponSet : 0 };
}

/** Every rule an allocation must satisfy; [] when valid. */
export function validate(tree, ctx, allocated) {
  const problems = [];
  for (const h of allocated) {
    const n = tree.nodes.get(h);
    if (!n) problems.push({ hash: h, reason: 'unknown node' });
    else if (!isAllocatable(tree, ctx, n, allocated)) problems.push({ hash: h, reason: 'not allowed for this class / ascendancy' });
  }
  const reach = connectedSet(tree, ctx, allocated);
  for (const h of allocated) if (tree.nodes.has(h) && !reach.has(h)) problems.push({ hash: h, reason: 'not connected' });
  return problems;
}

/**
 * Display text for a node in this class context: the class / ascendancy
 * overridePairs swap some nodes for others, and an attribute choice swaps a
 * "+5 to any Attribute" node for its Str / Dex / Int version.
 */
export function displayNode(tree, ctx, n, attributeChoice = null) {
  if (!n) return null;
  const swap = (ctx.asc && ctx.asc.overrides?.[n.hash]) ?? ctx.cls.overrides?.[n.hash];
  let shown = swap != null && tree.overrides[swap] ? { ...n, ...tree.overrides[swap], hash: n.hash, overriddenBy: swap } : n;
  if (attributeChoice != null && tree.overrides[attributeChoice]) {
    shown = { ...shown, ...tree.overrides[attributeChoice], t: shown.t, hash: n.hash, attributeChoice };
  }
  return shown;
}
