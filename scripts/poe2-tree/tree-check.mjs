#!/usr/bin/env node
/*
 * tree-check.mjs — independent test oracle for the PoE 2 passive tree.
 *
 * Works straight from GGG's export (grindinggear/poe2-skilltree-export
 * data.json) with its own graph code, so it can judge the planner's pathing
 * and allocations instead of trusting them. Shares no code with src/.
 *
 * Usage:
 *   node scripts/poe2-tree/tree-check.mjs data  [--tree <data.json>]
 *       Data integrity: dangling links, one-way links, missing positions,
 *       a start node for every class, every ascendancy has a start.
 *
 *   node scripts/poe2-tree/tree-check.mjs walk  --class Sorceress [--asc Stormweaver]
 *       [--clicks 5] [--seed 1] [--runs 1] [--max-dist 8] [--quiet] [--tree <file>]
 *       Simulates a player: start node allocated, then N clicks on random
 *       nodes a few steps away. Each click allocates the shortest path to the
 *       clicked node. After every click it asserts the allocation is still one
 *       connected piece rooted at the class start, that the path only used
 *       nodes that may be allocated, and that the point count matches.
 *       With --asc it does the same inside that ascendancy.
 *
 *   node scripts/poe2-tree/tree-check.mjs check <allocation.json> [--tree <file>]
 *       Validates an allocation the planner (or a decoded .build / tree link)
 *       produced: { "class": "Sorceress", "ascendancy": "Stormweaver",
 *       "nodes": [ids...] }. Same rules as walk, plus reports orphans.
 *
 *   node scripts/poe2-tree/tree-check.mjs path --class Sorceress --to <id> [--from-alloc <file>]
 *       Prints the oracle's shortest path (ids, names, length) so a tester
 *       can compare it with what the planner highlighted.
 *
 * Exit code 0 = all checks passed, 1 = a check failed, 2 = bad input.
 *
 * Graph rules (PoE 2, as encoded in the export):
 *   - Links are undirected: in ∪ out.
 *   - Main tree and each ascendancy are separate areas; a path never crosses
 *     between them (the ascendancy start is entered only from within).
 *   - Another class's start node can't be passed through.
 *   - Mastery nodes (isMastery) are art, not allocatable.
 *   - Nodes with no id and no name are placeholders for unreleased passives
 *     (no icon or stats either), not allocatable. Options listed as
 *     variantEffects have no id but do have a name.
 *   - Nodes with unlockConstraint are only allocatable when their constraint
 *     (an ascendancy and/or other allocated nodes) is met.
 *   - A multiple-choice parent takes at most one of its options. Options listed
 *     as variantEffects count as passives linked to their parent; "Can Allocate
 *     Passive Skills from the X's starting point" links to that start's passives.
 *   - Free passives without a drawn line (Weapon Masteries): three at most, one
 *     per weapon set.
 *   - A passive whose spot is shared with unlockable ones is only a stand-in.
 *   - Class start and ascendancy start cost no points; isFree nodes cost none.
 *     A multiple-choice option costs none either: its parent holds the point.
 */

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
// GGG's full export, cached by build-data.mjs (newest version first).
const CACHE_DIR = path.resolve(HERE, '../.cache/poe2-tree');
const cachedExports = () => {
  try {
    return readdirSync(CACHE_DIR)
      .filter((f) => /^\d[\d.]*\.json$/.test(f))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
      .map((f) => path.join(CACHE_DIR, f));
  } catch {
    return [];
  }
};
const DEFAULT_TREE_CANDIDATES = [...cachedExports(), path.resolve(HERE, 'data.json')];

// ─── tiny arg parser ────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const cmd = argv[0];
const opt = (name, fallback = null) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : fallback;
};
const flag = (name) => argv.includes(`--${name}`);

function die(msg, code = 2) {
  console.error(msg);
  process.exit(code);
}

// ─── load ───────────────────────────────────────────────────────────────────
function loadTree() {
  const file = opt('tree') || DEFAULT_TREE_CANDIDATES.find((f) => existsSync(f));
  if (!file || !existsSync(file)) {
    die(`No tree data found. Pass --tree <data.json> (GGG poe2-skilltree-export). Looked in:\n  ${DEFAULT_TREE_CANDIDATES.join('\n  ')}`);
  }
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  return buildGraph(raw, file);
}

export function buildGraph(raw, file = '(memory)') {
  const nodes = new Map();
  for (const [key, n] of Object.entries(raw.nodes)) nodes.set(String(key), { key: String(key), ...n });

  const adj = new Map();
  const link = (a, b) => {
    if (!nodes.has(a) || !nodes.has(b) || a === b) return;
    if (!adj.has(a)) adj.set(a, new Set());
    if (!adj.has(b)) adj.set(b, new Set());
    adj.get(a).add(b);
    adj.get(b).add(a);
  };
  for (const n of nodes.values()) {
    for (const o of n.out || []) link(n.key, String(o));
    for (const i of n.in || []) link(n.key, String(i));
  }

  // Options that only exist as effects of their parent.
  for (const n of [...nodes.values()]) {
    for (const v of n.variantEffects || []) {
      const key = String(v.effect);
      nodes.set(key, { key, name: n.name, ascendancyId: n.ascendancyId, isMultipleChoiceOption: true, multipleChoiceParent: n.key, stats: v.stats, x: n.x, y: n.y });
      link(n.key, key);
      const opens = /from the (\w+)'s starting point/.exec((v.stats || []).join(' '));
      if (!opens) continue;
      const idx = raw.classes.findIndex((c) => c.name === opens[1]);
      const start = [...nodes.values()].find((s) => [].concat(s.classStartIndex ?? []).includes(idx));
      for (const nb of adj.get(start.key)) if (nb !== 'root' && !nodes.get(nb).ascendancyId) link(key, nb);
    }
  }
  const locked = [...nodes.values()].filter((n) => n.ascendancyId && n.unlockConstraint);
  const standIns = new Set(
    [...nodes.values()]
      .filter((n) => n.ascendancyId && !n.unlockConstraint && locked.some((u) => u.ascendancyId === n.ascendancyId && Math.abs(u.x - n.x) < 10 && Math.abs(u.y - n.y) < 10))
      .map((n) => n.key),
  );

  // classStartIndex holds the indexes of the classes that start there.
  const classes = raw.classes.map((c, index) => ({ index, name: c.name, ascendancies: c.ascendancies || [] }));
  const startByClass = new Map();
  for (const n of nodes.values()) {
    for (const idx of [].concat(n.classStartIndex ?? [])) startByClass.set(idx, n.key);
  }
  const ascStart = new Map();
  for (const n of nodes.values()) if (n.isAscendancyStart && n.ascendancyId) ascStart.set(n.ascendancyId, n.key);

  // A variant ascendancy (e.g. Witch3b Abyssal Lich) has no nodes of its own:
  // it reuses its base's area (Witch3 Lich) with node swaps from its
  // overridePairs. Map the variant to the base area.
  const ascArea = new Map();
  for (const c of classes) {
    for (const a of c.ascendancies) {
      const base = a.id.replace(/[a-z]$/, '');
      ascArea.set(a.id, ascStart.has(a.id) ? a.id : ascStart.has(base) ? base : a.id);
    }
  }
  // Unnamed ascendancies (Ranger2, Duelist3, Shadow3, Druid3 in 1.0.0) are placeholders.
  for (const c of classes) c.ascendancies = c.ascendancies.filter((a) => a.name);

  return { file, raw, nodes, adj, classes, startByClass, ascStart, ascArea, standIns };
}

// ─── rules ──────────────────────────────────────────────────────────────────
const areaOf = (n) => n.ascendancyId || 'main';
const isStart = (n) => n.classStartIndex != null;

export function makeRules(g, className, ascName) {
  const cls = g.classes.find((c) => c.name.toLowerCase() === String(className).toLowerCase());
  if (!cls) die(`Unknown class "${className}". Classes: ${g.classes.map((c) => c.name).join(', ')}`);
  const startKey = g.startByClass.get(cls.index);
  if (!startKey) die(`Class ${cls.name} has no start node in this export.`);
  let asc = null;
  if (ascName) {
    asc = cls.ascendancies.find((a) => a.name.toLowerCase() === String(ascName).toLowerCase() || a.id === ascName);
    if (!asc) die(`Unknown ascendancy "${ascName}" for ${cls.name}. Options: ${cls.ascendancies.map((a) => a.name).join(', ') || '(none)'}`);
  }
  const ascAreaId = asc ? g.ascArea.get(asc.id) : null;
  return { cls, startKey, asc, ascAreaId, ascStartKey: asc ? g.ascStart.get(ascAreaId) : null };
}

/** May this node ever be allocated by this class/ascendancy (ignoring connectivity)? */
function allocatable(g, r, n, allocated) {
  // 'root' is a virtual hub joining the six starts; it has no position.
  if (n.isMastery || (!n.id && !n.name) || !Number.isFinite(n.x) || g.standIns.has(n.key)) return false;
  if (isStart(n)) return n.key === r.startKey;
  const area = areaOf(n);
  if (area !== 'main' && (!r.asc || area !== r.ascAreaId)) return false;
  const uc = n.unlockConstraint;
  if (uc) {
    if (uc.ascendancy && (!r.asc || (uc.ascendancy !== r.asc.id && uc.ascendancy !== r.ascAreaId))) return false;
    if (uc.nodes && !uc.nodes.every((k) => allocated.has(String(k)))) return false;
  }
  if (n.isFree && n.hideConnection) {
    const group = [...allocated].filter((k) => k !== n.key && g.nodes.get(k)?.isFree && g.nodes.get(k).hideConnection);
    if (group.length >= 3) return false;
  }
  // A multiple-choice parent takes one option.
  if (n.isMultipleChoiceOption) {
    const parent = String(n.multipleChoiceParent);
    for (const k of allocated) {
      const o = g.nodes.get(k);
      if (k !== n.key && o?.isMultipleChoiceOption && String(o.multipleChoiceParent) === parent) return false;
    }
  }
  return true;
}

/**
 * Same area, or out of a taken multiple-choice option into the main tree:
 * GGG's planner opens the second class start once Pathfinder's "Path of the
 * Sorceress / Warrior" is taken, and the export links those options to it.
 */
function sameGround(na, nb, allocated) {
  if (areaOf(na) === areaOf(nb)) return true;
  return Boolean(na.isMultipleChoiceOption) && areaOf(nb) === 'main' && allocated.has(na.key);
}

/** Can a path step from a to b? */
function canStep(g, r, a, b, allocated) {
  const na = g.nodes.get(a);
  const nb = g.nodes.get(b);
  if (!sameGround(na, nb, allocated)) return false;
  return allocatable(g, r, nb, allocated);
}

const cost = (n) => (isStart(n) || n.isAscendancyStart || n.isFree || n.isMultipleChoiceOption ? 0 : 1);

/** Nodes reachable from the area root through allocated nodes only. */
function connectedFromRoots(g, r, allocated) {
  const roots = [r.startKey, r.ascStartKey].filter(Boolean).filter((k) => allocated.has(k));
  const seen = new Set(roots);
  const queue = [...roots];
  while (queue.length) {
    const k = queue.shift();
    for (const nb of g.adj.get(k) || []) {
      if (seen.has(nb) || !allocated.has(nb)) continue;
      if (!sameGround(g.nodes.get(k), g.nodes.get(nb), allocated)) continue;
      seen.add(nb);
      queue.push(nb);
    }
  }
  return seen;
}

/** Shortest path from the allocated set to target, through unallocated nodes. */
export function shortestPath(g, r, allocated, target) {
  target = String(target);
  if (allocated.has(target)) return [];
  const tn = g.nodes.get(target);
  if (!tn) return null;
  if (!allocatable(g, r, tn, allocated)) return null;
  const prev = new Map();
  const queue = [];
  for (const k of allocated) {
    prev.set(k, null);
    queue.push(k);
  }
  while (queue.length) {
    const k = queue.shift();
    if (k === target) break;
    for (const nb of g.adj.get(k) || []) {
      if (prev.has(nb)) continue;
      if (!canStep(g, r, k, nb, allocated)) continue;
      prev.set(nb, k);
      queue.push(nb);
    }
  }
  if (!prev.has(target)) return null;
  const out = [];
  for (let k = target; k !== null && !allocated.has(k); k = prev.get(k)) out.unshift(k);
  return out;
}

/** Every rule an allocation must satisfy. Returns a list of problems. */
export function validateAllocation(g, r, allocated) {
  const problems = [];
  if (!allocated.has(r.startKey)) problems.push(`class start ${r.startKey} is not allocated`);
  for (const k of allocated) {
    const n = g.nodes.get(k);
    if (!n) {
      problems.push(`node ${k} does not exist in this tree`);
      continue;
    }
    if (!allocatable(g, r, n, allocated)) {
      problems.push(`node ${k} "${n.name}" may not be allocated by ${r.cls.name}${r.asc ? '/' + r.asc.name : ''} (area ${areaOf(n)}${n.unlockConstraint ? ', unlock constraint unmet' : ''})`);
    }
  }
  const hasAscNode = [...allocated].some((k) => g.nodes.get(k)?.ascendancyId);
  if (hasAscNode && r.ascStartKey && !allocated.has(r.ascStartKey)) {
    problems.push(`ascendancy nodes allocated but ascendancy start ${r.ascStartKey} is not`);
  }
  const reach = connectedFromRoots(g, r, allocated);
  for (const k of allocated) {
    if (!reach.has(k) && g.nodes.has(k)) problems.push(`orphan: ${k} "${g.nodes.get(k).name}" is not connected to its start`);
  }
  return problems;
}

export function pointsUsed(g, allocated) {
  let main = 0;
  let asc = 0;
  for (const k of allocated) {
    const n = g.nodes.get(k);
    if (!n) continue;
    if (n.ascendancyId) asc += cost(n);
    else main += cost(n);
  }
  return { main, asc };
}

// ─── seeded RNG ─────────────────────────────────────────────────────────────
function rng(seed) {
  let s = (Number(seed) >>> 0) || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 0x100000000;
  };
}

/** Candidate click targets: allocatable, unallocated, within maxDist steps. */
function nearbyTargets(g, r, allocated, area, maxDist) {
  const dist = new Map();
  const queue = [];
  for (const k of allocated) {
    if (areaOf(g.nodes.get(k)) !== area) continue;
    dist.set(k, 0);
    queue.push(k);
  }
  while (queue.length) {
    const k = queue.shift();
    const d = dist.get(k);
    if (d >= maxDist) continue;
    for (const nb of g.adj.get(k) || []) {
      if (dist.has(nb) || !canStep(g, r, k, nb, allocated)) continue;
      dist.set(nb, d + 1);
      queue.push(nb);
    }
  }
  return [...dist.entries()].filter(([k, d]) => d >= 1 && !allocated.has(k)).map(([k]) => k);
}

const label = (g, k) => {
  const n = g.nodes.get(k);
  const tag = n.isKeystone ? ' [keystone]' : n.isNotable ? ' [notable]' : n.isJewelSocket ? ' [jewel]' : '';
  return `${k} ${n.name || '(unnamed)'}${tag}`;
};

// ─── commands ───────────────────────────────────────────────────────────────
function cmdData(g) {
  const problems = [];
  for (const n of g.nodes.values()) {
    for (const o of [...(n.out || []), ...(n.in || [])]) {
      if (!g.nodes.has(String(o))) problems.push(`dangling link ${n.key} -> ${o}`);
    }
    if (n.key !== 'root' && !isStart(n) && n.group != null && (!Number.isFinite(n.x) || !Number.isFinite(n.y))) {
      problems.push(`no position: ${n.key} ${n.name}`);
    }
  }
  const warnings = [];
  for (const n of g.nodes.values()) {
    for (const o of n.out || []) {
      const t = g.nodes.get(String(o));
      if (t && !(t.in || []).map(String).includes(n.key)) warnings.push(`one-way link ${n.key} -> ${o} (treated as two-way)`);
    }
  }
  for (const c of g.classes) {
    if (!g.startByClass.has(c.index)) problems.push(`class ${c.name} has no start node`);
    for (const a of c.ascendancies) {
      if (!g.ascStart.has(g.ascArea.get(a.id))) problems.push(`ascendancy ${a.name} (${a.id}) has no start node`);
    }
  }
  const isolated = [...g.nodes.values()].filter((n) => !n.isMastery && !(g.adj.get(n.key)?.size));
  for (const n of isolated) warnings.push(`isolated node ${n.key} ${n.name}`);

  console.log(`Tree: ${g.file}`);
  console.log(`Nodes ${g.nodes.size}, classes ${g.classes.length}, ascendancies ${g.ascStart.size}`);
  for (const c of g.classes) {
    console.log(`  ${c.name.padEnd(10)} start ${g.startByClass.get(c.index) ?? '-'}  ascendancies: ${c.ascendancies.map((a) => a.name).join(', ') || '(none)'}`);
  }
  const placeholders = g.raw.classes.flatMap((c) => (c.ascendancies || []).filter((a) => !a.name).map((a) => a.id));
  if (placeholders.length) console.log(`  (unnamed placeholder ascendancies skipped: ${placeholders.join(', ')})`);
  for (const w of warnings.slice(0, 20)) console.log(`WARN ${w}`);
  if (warnings.length > 20) console.log(`WARN … ${warnings.length - 20} more`);
  for (const p of problems) console.log(`FAIL ${p}`);
  console.log(problems.length ? `\n${problems.length} problem(s).` : '\nData OK.');
  return problems.length ? 1 : 0;
}

function cmdWalk(g) {
  const className = opt('class') || die('walk needs --class');
  const r = makeRules(g, className, opt('asc'));
  const clicks = Number(opt('clicks', 5));
  const runs = Number(opt('runs', 1));
  const maxDist = Number(opt('max-dist', 8));
  const quiet = flag('quiet');
  let failed = 0;

  for (let run = 0; run < runs; run++) {
    const seed = Number(opt('seed', 1)) + run;
    const rand = rng(seed);
    const allocated = new Set([r.startKey]);
    if (r.ascStartKey) allocated.add(r.ascStartKey);
    const log = [];
    let ok = true;

    const areas = ['main', ...(r.asc ? [r.ascAreaId] : [])];
    for (let i = 0; i < clicks && ok; i++) {
      const area = areas[i % areas.length];
      const targets = nearbyTargets(g, r, allocated, area, maxDist);
      if (!targets.length) {
        log.push(`click ${i + 1}: no reachable target in ${area}`);
        continue;
      }
      const target = targets[Math.floor(rand() * targets.length)];
      const before = pointsUsed(g, allocated);
      const p = shortestPath(g, r, allocated, target);
      if (!p || !p.length) {
        log.push(`FAIL click ${i + 1}: no path to ${label(g, target)}`);
        ok = false;
        break;
      }
      for (const k of p) allocated.add(k);
      const after = pointsUsed(g, allocated);
      const spent = after.main + after.asc - before.main - before.asc;
      const expected = p.reduce((s, k) => s + cost(g.nodes.get(k)), 0);
      const problems = validateAllocation(g, r, allocated);
      if (spent !== expected) problems.push(`point count off: spent ${spent}, path costs ${expected}`);
      if (p[p.length - 1] !== target) problems.push('path does not end at the clicked node');
      log.push(`click ${i + 1}: ${label(g, target)}  (+${p.length} node${p.length === 1 ? '' : 's'}: ${p.map((k) => g.nodes.get(k).name || k).join(' → ')})`);
      if (problems.length) {
        ok = false;
        for (const pr of problems) log.push(`  FAIL ${pr}`);
      }
    }

    const pts = pointsUsed(g, allocated);
    if (!ok) failed++;
    if (!quiet || !ok) {
      console.log(`\n${ok ? 'PASS' : 'FAIL'} run ${run + 1} seed ${seed}: ${r.cls.name}${r.asc ? '/' + r.asc.name : ''}, ${clicks} clicks, ${allocated.size} nodes, points main ${pts.main} asc ${pts.asc}`);
      for (const l of log) console.log(`  ${l}`);
      if (!quiet) console.log(`  allocation: ${JSON.stringify({ class: r.cls.name, ascendancy: r.asc?.name ?? null, nodes: [...allocated].map(Number) })}`);
    }
  }
  console.log(`\n${runs - failed}/${runs} run(s) passed.`);
  return failed ? 1 : 0;
}

function readAllocation(file) {
  if (!file || !existsSync(file)) die(`Allocation file not found: ${file}`);
  const a = JSON.parse(readFileSync(file, 'utf8'));
  if (!a.class || !Array.isArray(a.nodes)) die('Allocation JSON needs "class" and "nodes" (array of node ids).');
  return a;
}

function cmdCheck(g) {
  const a = readAllocation(argv[1]);
  const r = makeRules(g, a.class, a.ascendancy);
  const allocated = new Set(a.nodes.map(String));
  const problems = validateAllocation(g, r, allocated);
  const pts = pointsUsed(g, allocated);
  console.log(`${r.cls.name}${r.asc ? '/' + r.asc.name : ''}: ${allocated.size} nodes, points main ${pts.main} asc ${pts.asc}`);
  for (const p of problems) console.log(`FAIL ${p}`);
  console.log(problems.length ? `${problems.length} problem(s).` : 'Allocation OK.');
  return problems.length ? 1 : 0;
}

function cmdPath(g) {
  const className = opt('class') || die('path needs --class');
  const to = opt('to') || die('path needs --to <node id>');
  let allocated;
  let r;
  if (opt('from-alloc')) {
    const a = readAllocation(opt('from-alloc'));
    r = makeRules(g, a.class, a.ascendancy ?? opt('asc'));
    allocated = new Set(a.nodes.map(String));
  } else {
    r = makeRules(g, className, opt('asc'));
    allocated = new Set([r.startKey, r.ascStartKey].filter(Boolean));
  }
  const p = shortestPath(g, r, allocated, to);
  if (p === null) {
    console.log(`No legal path to ${to}.`);
    return 1;
  }
  console.log(`Shortest path to ${label(g, String(to))}: ${p.length} node(s), ${p.reduce((s, k) => s + cost(g.nodes.get(k)), 0)} point(s)`);
  for (const k of p) console.log(`  ${label(g, k)}`);
  return 0;
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('tree-check.mjs')) {
  const commands = { data: cmdData, walk: cmdWalk, check: cmdCheck, path: cmdPath };
  if (!commands[cmd]) die('Usage: tree-check.mjs <data|walk|check|path> [options]  (see header)');
  process.exitCode = commands[cmd](loadTree());
}
