#!/usr/bin/env node
/*
 * build-data.mjs — turn GGG's PoE 2 passive tree export into the planner's
 * trimmed data file.
 *
 *   node scripts/poe2-tree/build-data.mjs --version 1.0.0 [--ref 1.0.0] [--refresh]
 *
 * Downloads grindinggear/poe2-skilltree-export data.json at --ref (a tag,
 * branch or commit; default main) into scripts/.cache/poe2-tree/<version>.json
 * (gitignored; the test oracle reads it from there too), then writes
 * src/data/poe2/passive-tree/tree-<version>.json.
 *
 * Output shape (short keys keep the file small):
 *   version, source { repo, ref, commit, fetched }
 *   bounds  { minX, minY, maxX, maxY }
 *   classes [{ name, start, base: {str,dex,int}, overrides: {hash: hash},
 *              ascendancies: [{ id, name, area, start, overrides }] }]
 *             Array order = GGG's class index (the share link stores it).
 *             Ascendancy order = GGG's order; placeholders (no name) are kept
 *             as null so 1-based link indexes stay right.
 *   nodes   { hash: { i: string id, n: name, s: [stats], x, y, t: type,
 *             a?: ascendancy area, r?: anoint recipe, f?: flags,
 *             ic?: icon (index into `icons`), fx?: mastery art (same table) } }
 *             t: start | ascStart | keystone | notable | jewel | mastery |
 *                attribute | small
 *             f: free, mc (multiple-choice parent), mco (option; p = parent),
 *                vo (option the export lists as an effect of its parent, see
 *                variantOptions below; 2 = it has a name of its own),
 *                ph (stands in for these unlockable passives at its spot),
 *                fm (free Weapon Mastery; value = the passive that grants it),
 *                ws3 (opens a third weapon set),
 *                uc (unlockConstraint {nodes, ascendancy}), hide (no line drawn),
 *                pts (passive points granted), wpts (weapon-set points granted)
 *   edges   [[from, to] | [from, to, cx, cy]]  — with cx,cy the line is an arc
 *             around that centre.
 *   icons   [GGG art paths] — the keys used by the sprite sheets on
 *             web.poecdn.com (see src/lib/poe2Tree/art.js)
 *   overrides { hash: { i, n, s, t?, a?, ic? } }  — skillOverrides (attribute
 *             choices, class / ascendancy node swaps)
 *   attributeChoices { str, dex, int }  — override hashes for "+5 to any Attribute"
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const REPO = 'grindinggear/poe2-skilltree-export';

const argv = process.argv.slice(2);
const opt = (name, fallback = null) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : fallback;
};
const version = opt('version');
if (!version || !/^\d+\.\d+(\.\d+)?$/.test(version)) {
  console.error('Usage: build-data.mjs --version <x.y.z> [--ref <tag|branch|sha>] [--refresh]');
  process.exit(2);
}
const ref = opt('ref', 'main');

const cacheDir = path.join(ROOT, 'scripts/.cache/poe2-tree');
const cacheFile = path.join(cacheDir, `${version}.json`);
const outDir = path.join(ROOT, 'src/data/poe2/passive-tree');
const outFile = path.join(outDir, `tree-${version}.json`);

let commit = null;
try {
  commit = execFileSync('gh', ['api', `repos/${REPO}/commits/${ref}`, '-q', '.sha'], { encoding: 'utf8' }).trim();
} catch {
  console.warn(`(could not resolve ${ref} to a commit with gh; recording the ref only)`);
}

if (!existsSync(cacheFile) || argv.includes('--refresh')) {
  mkdirSync(cacheDir, { recursive: true });
  const url = `https://raw.githubusercontent.com/${REPO}/${commit || ref}/data.json`;
  console.log(`Downloading ${url}`);
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`Download failed: HTTP ${res.status}`);
    process.exit(1);
  }
  writeFileSync(cacheFile, await res.text());
}

const raw = JSON.parse(readFileSync(cacheFile, 'utf8'));
const round = (v) => Math.round(v * 10) / 10;

function nodeType(n) {
  if (n.classStartIndex != null) return 'start';
  if (n.isAscendancyStart) return 'ascStart';
  if (n.isKeystone) return 'keystone';
  if (n.isJewelSocket) return 'jewel';
  if (n.isMastery) return 'mastery';
  if (n.isNotable) return 'notable';
  if (n.isGenericAttribute) return 'attribute';
  return 'small';
}

const icons = [];
const iconIndex = new Map();
function iconRef(file) {
  if (!iconIndex.has(file)) {
    iconIndex.set(file, icons.length);
    icons.push(file);
  }
  return iconIndex.get(file);
}

function compactNode(n) {
  const out = { i: n.id, n: n.name, s: n.stats || [] };
  if (n.x !== undefined) {
    out.x = round(n.x);
    out.y = round(n.y);
  }
  out.t = nodeType(n);
  if (n.ascendancyId) out.a = n.ascendancyId;
  if (n.recipe) out.r = n.recipe;
  if (n.isMastery) {
    if (n.activeEffectImage) out.fx = iconRef(n.activeEffectImage);
  } else if (n.icon) out.ic = iconRef(n.icon);
  const f = {};
  if (n.isFree) f.free = 1;
  if (n.isMultipleChoice) f.mc = 1;
  if (n.isMultipleChoiceOption) {
    f.mco = 1;
    f.p = n.multipleChoiceParent;
  }
  if (n.unlockConstraint) f.uc = n.unlockConstraint;
  if (n.hideConnection) f.hide = 1;
  // Not passivePointsGranted: Weapon Master's -100 there says its points become
  // weapon-set points, which doesn't change how many there are.
  if (n.grantedPassivePoints) f.pts = n.grantedPassivePoints;
  if (n.weaponPassivePointsGranted) f.wpts = n.weaponPassivePointsGranted;
  if (n.isBlighted) f.sinister = 1;
  if (Object.keys(f).length) out.f = f;
  return out;
}

const nodes = {};
for (const [hash, n] of Object.entries(raw.nodes)) {
  if (hash === 'root') continue;
  nodes[hash] = compactNode(n);
}

// Links are in `out`; `connections` adds the arc centre for the curved ones.
const edges = [];
for (const [from, n] of Object.entries(raw.nodes)) {
  if (from === 'root') continue;
  const arcs = new Map((n.connections || []).filter((c) => c.orbitX !== undefined).map((c) => [String(c.to), c]));
  for (const to of n.out || []) {
    if (!nodes[to]) continue;
    const arc = arcs.get(String(to));
    edges.push(arc ? [Number(from), Number(to), round(arc.orbitX), round(arc.orbitY)] : [Number(from), Number(to)]);
  }
}

const plain = (s) =>
  s
    .replace(/\[([^\]|]+)\|([^\]]+)\]/g, '$2')
    .replace(/\[([^\]]+)\]/g, '$1')
    .replace(/<\w+>\{([^}]*)\}/g, '$1');

/*
 * Since 1.0 most multiple-choice options aren't passives of their own but
 * effects of their parent (variantEffects). Other passives still name them in
 * unlockConstraint, and share links made before 1.0 hold them, so each becomes
 * an option passive under its effect hash, placed next to its parent.
 */
const classStart = (name) => Object.entries(raw.nodes).find(([, n]) => [].concat(n.classStartIndex ?? []).includes(raw.classes.findIndex((c) => c.name === name)))?.[0];
const neighbours = (hash) => edges.filter((e) => e[0] === Number(hash) || e[1] === Number(hash)).map((e) => (e[0] === Number(hash) ? e[1] : e[0]));

function optionName(v, siblings) {
  const skill = v.grantedSkill?.typeLine;
  if (skill && siblings.filter((s) => s.grantedSkill?.typeLine === skill).length === 1) return skill;
  const text = plain(v.stats[0] || '');
  const door = text.match(/from the (\w+)'s starting point/);
  if (door) return `Path of the ${door[1]}`;
  return text.match(/^Grants Item: (.+)$/)?.[1] || null;
}

const OPTION_DISTANCE = 150;
/** Angles for `count` options around a parent, as far as possible from its links and other passives. */
function freeAngles(parent, hash, count) {
  const around = neighbours(hash).flatMap((h) => {
    const n = nodes[h];
    const d = Math.hypot(n.x - parent.x, n.y - parent.y) || 1;
    return [0.5, 1, 1.5].map((k) => ({ x: parent.x + ((n.x - parent.x) / d) * OPTION_DISTANCE * k, y: parent.y + ((n.y - parent.y) / d) * OPTION_DISTANCE * k }));
  });
  for (const n of Object.values(nodes)) if (n.a === parent.a && n !== parent && n.x !== undefined) around.push(n);
  const step = Math.min(60, 300 / count);
  let best = null;
  for (let start = 0; start < 360; start += 5) {
    const angles = Array.from({ length: count }, (_, i) => ((start + i * step) * Math.PI) / 180);
    const room = Math.min(...angles.flatMap((a) => around.map((o) => Math.hypot(parent.x + Math.cos(a) * OPTION_DISTANCE - o.x, parent.y + Math.sin(a) * OPTION_DISTANCE - o.y))));
    if (!best || room > best.room + 1) best = { room, angles };
  }
  return best.angles;
}

for (const [hash, n] of Object.entries(raw.nodes)) {
  if (!n.variantEffects) continue;
  const parent = nodes[hash];
  parent.f = { ...parent.f, mc: 1 };
  const angles = freeAngles(parent, hash, n.variantEffects.length);
  n.variantEffects.forEach((v, i) => {
    if (nodes[v.effect]) throw new Error(`Option ${v.effect} of ${n.name} is also a passive; check the export's format.`);
    const name = optionName(v, n.variantEffects);
    nodes[v.effect] = {
      n: name || `${n.name}: option ${i + 1}`,
      s: v.stats || [],
      x: round(parent.x + Math.cos(angles[i]) * OPTION_DISTANCE),
      y: round(parent.y + Math.sin(angles[i]) * OPTION_DISTANCE),
      t: 'small',
      a: parent.a,
      ic: parent.ic,
      f: { mco: 1, p: Number(hash), vo: name ? 2 : 1 },
    };
    edges.push([Number(hash), v.effect]);
    // Pathfinder: the option opens the passives next to another class's start.
    const door = plain(v.stats?.[0] || '').match(/from the (\w+)'s starting point/);
    if (door) for (const h of neighbours(classStart(door[1]))) if (!nodes[h].a) edges.push([v.effect, h]);
  });
}

// "Warband" passives take the place of a stand-in once a Warband is chosen.
const unlockable = Object.entries(nodes).filter(([, n]) => n.a && n.f?.uc);
for (const n of Object.values(nodes)) {
  if (!n.a || n.f?.uc || n.t === 'mastery') continue;
  const instead = unlockable.filter(([, u]) => u.a === n.a && Math.hypot(u.x - n.x, u.y - n.y) < 10).map(([h]) => Number(h));
  if (instead.length) n.f = { ...n.f, ph: instead };
}

for (const [hash, n] of Object.entries(nodes)) {
  if (!n.s.some((s) => /^Gain an additional Weapon Set/.test(plain(s)))) continue;
  n.f = { ...n.f, ws3: 1 };
  for (const h of neighbours(hash)) if (nodes[h].f?.free && nodes[h].f?.hide) nodes[h].f.fm = Number(hash);
}

const ascStart = {};
for (const [hash, n] of Object.entries(raw.nodes)) if (n.isAscendancyStart) ascStart[n.ascendancyId] = Number(hash);

const startByClass = {};
for (const [hash, n] of Object.entries(raw.nodes)) {
  for (const idx of [].concat(n.classStartIndex ?? [])) startByClass[idx] = Number(hash);
}

const toNumMap = (pairs) => Object.fromEntries(Object.entries(pairs || {}).map(([k, v]) => [k, Number(v)]));

const classes = raw.classes.map((c, idx) => ({
  name: c.name,
  start: startByClass[idx] ?? null,
  base: { str: c.base_str, dex: c.base_dex, int: c.base_int },
  overrides: toNumMap(c.overridePairs),
  ascendancies: (c.ascendancies || []).map((a) => {
    if (!a.name) return null;
    const base = a.id.replace(/[a-z]$/, '');
    const area = ascStart[a.id] != null ? a.id : ascStart[base] != null ? base : a.id;
    return { id: a.id, name: a.name, area, start: ascStart[area] ?? null, overrides: toNumMap(a.overridePairs) };
  }),
}));

const overrides = {};
for (const [hash, o] of Object.entries(raw.skillOverrides || {})) {
  overrides[hash] = { i: o.id, n: o.name, s: o.stats || [] };
  if (o.isNotable) overrides[hash].t = 'notable';
  if (o.isKeystone) overrides[hash].t = 'keystone';
  if (o.ascendancyId) overrides[hash].a = o.ascendancyId;
  if (o.icon) overrides[hash].ic = iconRef(o.icon);
}

const findOverride = (name) => Number(Object.entries(raw.skillOverrides || {}).find(([, o]) => o.name === name)?.[0]) || null;

const data = {
  version,
  source: { repo: REPO, ref, commit, fetched: new Date().toISOString().slice(0, 10) },
  bounds: { minX: raw.min_x, minY: raw.min_y, maxX: raw.max_x, maxY: raw.max_y },
  classes,
  nodes,
  edges,
  icons,
  overrides,
  attributeChoices: { str: findOverride('Strength'), dex: findOverride('Dexterity'), int: findOverride('Intelligence') },
};

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JSON.stringify(data));
const kb = (f) => Math.round(statSync(f).size / 1024);
console.log(`Wrote ${path.relative(ROOT, outFile)}: ${Object.keys(nodes).length} nodes, ${edges.length} edges, ${classes.length} classes, ${kb(outFile)} KB (export ${kb(cacheFile)} KB)`);
