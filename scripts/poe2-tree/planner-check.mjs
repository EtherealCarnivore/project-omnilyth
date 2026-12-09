#!/usr/bin/env node
/*
 * planner-check.mjs — checks the planner's own modules (src/lib/poe2Tree/*,
 * src/lib/poe2BuildFile.js) against known answers and against the
 * independent oracle (tree-check.mjs).
 *
 *   node scripts/poe2-tree/planner-check.mjs [--version 0.5.5] [--runs 20] [--clicks 12]
 *
 * 1. Share codes: the three links verified against GGG's own encoder decode
 *    to their documented contents and re-encode byte-identically, through
 *    the raw codec and through the planner state (codeToState/stateToCode).
 * 2. .build: the reference file parses, exports unchanged when nothing is
 *    edited, and after an edit changes only the passives.
 * 3. Pathing: random click walks using the planner's findPath / removeNode
 *    for every class and ascendancy; after every click and every removal the
 *    oracle validates the allocation and the point count.
 */

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildTree, classContext, findPath, removeNode, initialAllocation, pointsSpent, nodeCost } from '../../src/lib/poe2Tree/graph.js';
import { decodeTreeCode, encodeTreeCode, codeToState, stateToCode, extractCode } from '../../src/lib/poe2Tree/treeLink.js';
import { buildStages, parseBuildFile, passivesAt, serializeBuildFile, unknownPassives } from '../../src/lib/poe2BuildFile.js';
import { buildGraph, makeRules, validateAllocation, pointsUsed } from './tree-check.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const argv = process.argv.slice(2);
const opt = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const version = opt('version', '0.5.5');
const runs = Number(opt('runs', 20));
const clicks = Number(opt('clicks', 12));

const tree = buildTree(JSON.parse(readFileSync(path.join(ROOT, `src/data/poe2/passive-tree/tree-${version}.json`), 'utf8')));
const oracle = buildGraph(JSON.parse(readFileSync(path.join(ROOT, `scripts/.cache/poe2-tree/${version}.json`), 'utf8')));

let pass = 0;
let fail = 0;
const ok = (cond, msg) => {
  if (cond) pass++;
  else {
    fail++;
    console.log(`FAIL ${msg}`);
  }
};
const section = (t) => console.log(`\n== ${t}`);

// ─── 1. share codes ─────────────────────────────────────────────────────────
section('Share codes');
const LINKS = [
  { code: 'AAAABwoAAAA=', cls: 10, asc: 0, nodes: [] },
  {
    code: 'AAAABwoCAAPv_gAC3r4dxQABAQ9gAAEC',
    cls: 10,
    asc: 2,
    nodes: [
      { hash: 61438, type: 0, override: 57022 },
      { hash: 7621, type: 1, override: null },
      { hash: 3936, type: 2, override: null },
    ],
  },
  {
    code: 'AAAABwkCABLqCwAACZcAAL3MAAAzGQAAoPoAAN5OAAC7hgABA-mDAAClbgACZrnv_gAAqHsAAQHxyQABAYbFAAEBUV4AAQHyFQABAZbJAAEBGxcAAQGQ1gABAQ==',
    cls: 9,
    asc: 2,
    count: 18,
  },
];
for (const L of LINKS) {
  const d = decodeTreeCode(L.code);
  ok(d.classIndex === L.cls && d.ascIndex === L.asc, `${L.code}: class/asc ${d.classIndex}/${d.ascIndex}, expected ${L.cls}/${L.asc}`);
  ok(d.warnings.length === 0, `${L.code}: unexpected warnings ${d.warnings}`);
  if (L.nodes) ok(JSON.stringify(d.nodes) === JSON.stringify(L.nodes), `${L.code}: nodes ${JSON.stringify(d.nodes)}`);
  if (L.count) ok(d.nodes.length === L.count, `${L.code}: ${d.nodes.length} nodes, expected ${L.count}`);
  ok(encodeTreeCode(d) === L.code, `${L.code}: raw re-encode gave ${encodeTreeCode(d)}`);
  const st = codeToState(tree, d);
  const again = stateToCode(tree, { ...st, order: d.nodes.map((n) => n.hash) });
  ok(again === L.code, `${L.code}: state round trip gave ${again}`);
  ok(st.warnings.length === 0, `${L.code}: state warnings ${st.warnings}`);
}
ok(extractCode('https://pathofexile2.com/game/passive-skill-tree/AAAABwoAAAA=') === 'AAAABwoAAAA=', 'extract official link');
ok(extractCode('https://www.pathofexile2.com/de/game/fullscreen-passive-skill-tree/AAAABwoAAAA=/') === 'AAAABwoAAAA=', 'extract localized fullscreen link');
ok(extractCode('https://omnilyth.app/poe2/build/passive-tree#AAAABwoAAAA=') === 'AAAABwoAAAA=', 'extract Omnilyth link');
ok(extractCode('AAAABwoAAAA') === 'AAAABwoAAAA', 'bare code without padding');
ok(decodeTreeCode('AAAABwoAAAA').classIndex === 10, 'decode tolerates missing padding');
let threw = false;
try {
  decodeTreeCode('not a code!');
} catch {
  threw = true;
}
ok(threw, 'garbage input throws');
console.log(`  ${LINKS.length} verified links checked`);

// ─── 2. .build ──────────────────────────────────────────────────────────────
section('.build files');
const sampleText = readFileSync(path.join(ROOT, 'public/builds/shield-wall-mercenary-reference.build'), 'utf8');
const sample = JSON.parse(sampleText);
const parsed = parseBuildFile(tree, sampleText);
ok(tree.classes[parsed.classIndex].name === 'Mercenary' && parsed.ascIndex === 2, `sample class ${tree.classes[parsed.classIndex].name}/${parsed.ascIndex}`);
console.log(`  sample: ${parsed.allocated.size} passives shown, warnings: ${parsed.warnings.length ? parsed.warnings.join(' | ') : 'none'}`);
const unchanged = JSON.parse(serializeBuildFile(tree, parsed, { doc: parsed.doc }));
ok(JSON.stringify(unchanged) === JSON.stringify(sample), 'unedited export differs from the original');

// Edit: remove one shown passive, add one new reachable node.
const ctx = classContext(tree, parsed.classIndex, parsed.ascIndex);
const alloc = new Set([...initialAllocation(ctx), ...parsed.allocated]);
const victim = [...parsed.allocated].find((h) => !tree.nodes.get(h).a);
const { allocated: afterRemove, removed } = removeNode(tree, ctx, alloc, victim);
let added = null;
for (const h of afterRemove) {
  for (const nb of tree.adj.get(h) || []) {
    const p = findPath(tree, ctx, afterRemove, nb);
    if (p && p.length === 1) {
      added = nb;
      break;
    }
  }
  if (added) break;
}
afterRemove.add(added);
const edited = JSON.parse(serializeBuildFile(tree, { ...parsed, allocated: afterRemove }, { doc: parsed.doc }));
const strip = (o) => JSON.stringify({ ...o, passives: undefined });
ok(strip(edited) === strip(sample), 'edit changed something other than passives');
const ids = edited.passives.map((e) => (typeof e === 'string' ? e : e.id));
ok(ids.includes(tree.nodes.get(added).i), 'added passive missing from export');
for (const r of removed) ok(!ids.includes(tree.nodes.get(r).i), `removed passive ${tree.nodes.get(r).i} still exported`);
const keptOriginal = sample.passives.filter((e) => !removed.map((r) => tree.nodes.get(r).i).includes(typeof e === 'string' ? e : e.id));
ok(keptOriginal.every((e) => edited.passives.some((x) => JSON.stringify(x) === JSON.stringify(e))), 'an untouched entry changed form');
console.log(`  edit: removed ${removed.length}, added 1, other fields unchanged`);

const fresh = JSON.parse(serializeBuildFile(tree, { classIndex: 7, ascIndex: 1, allocated: new Set([...initialAllocation(classContext(tree, 7, 1))]), order: [] }));
ok(fresh.name && fresh.ascendancy === 'Sorceress1' && Array.isArray(fresh.passives) && fresh.passives.length === 0, `fresh export ${JSON.stringify(fresh)}`);

// Shapes real files use that the reference file doesn't. Passives are taken
// from the tree itself, so the cases survive a new tree version.
{
  const ci = tree.classes.findIndex((c) => c.ascendancies.length > 1);
  const ctx = classContext(tree, ci, 1);
  const picked = [];
  const queue = [ctx.startHash];
  const seen = new Set(queue);
  while (picked.length < 6 && queue.length) {
    for (const nb of tree.adj.get(queue.shift()) || []) {
      const node = tree.nodes.get(nb);
      if (seen.has(nb) || node.a || node.t !== 'small') continue;
      seen.add(nb);
      queue.push(nb);
      picked.push(node.i);
    }
  }
  const ids = picked.slice(0, 6);
  ok(ids.length === 6, 'found passives to test with');
  const hash = (id) => tree.byStringId.get(id);
  const same = (doc, label) => {
    const p = parseBuildFile(tree, JSON.stringify(doc));
    const out = JSON.parse(serializeBuildFile(tree, p, { doc: p.doc }));
    ok(JSON.stringify(out) === JSON.stringify(doc), `${label}: unedited export is identical`);
    return p;
  };
  const base = { name: 'Case', ascendancy: ctx.asc.id };

  // The same passive listed for two level ranges, with an unrelated one between.
  same({ ...base, passives: [{ id: ids[0], level_interval: [1, 20] }, ids[1], { id: ids[0], level_interval: [21, 100] }] }, 'repeated passive');

  // Shared beats a weapon set; a set only when nothing else lists it.
  const sets = same({ ...base, passives: [ids[0], { id: ids[0], weapon_set: 1 }, { id: ids[1], weapon_set: 2 }] }, 'weapon sets');
  ok(!sets.weaponSets.get(hash(ids[0])), 'a passive also listed as shared is shared');
  ok(sets.weaponSets.get(hash(ids[1])) === 2, 'a passive listed only for set 2 is in set 2');

  // Stages.
  const staged = same(
    { ...base, passives: [ids[0], { id: ids[1], level_interval: [1, 29] }, { id: ids[2], level_interval: [30, 100] }] },
    'levelling plan',
  );
  const stages = buildStages(staged.doc);
  ok(stages.length === 2 && stages[0].to === 29 && stages[1].from === 30, `stages split at level 30 (got ${JSON.stringify(stages)})`);
  const early = passivesAt(tree, staged.doc, 10).allocated;
  ok(early.has(hash(ids[1])) && !early.has(hash(ids[2])), 'early stage shows the early passives');
  ok(staged.allocated.has(hash(ids[2])) && !staged.allocated.has(hash(ids[1])), 'a plan opens on its last stage');

  // Adding a passive to the final tree leaves the earlier stages alone.
  const grown = { ...staged, allocated: new Set([...staged.allocated, hash(ids[3])]), order: [...staged.order, hash(ids[3])] };
  const grownDoc = JSON.parse(serializeBuildFile(tree, grown, { doc: staged.doc }));
  ok(passivesAt(tree, grownDoc, 100).allocated.has(hash(ids[3])), 'a new passive is in the last stage');
  ok(!passivesAt(tree, grownDoc, 10).allocated.has(hash(ids[3])), 'a new passive is not in earlier stages');

  // Content from a newer game version survives.
  const odd = same({ ...base, passives: [ids[0], 'not_a_passive_yet'], future_section: { a: 1 } }, 'unknown passive and section');
  ok(unknownPassives(tree, odd.doc).join() === 'not_a_passive_yet', 'unknown passive is reported');
  same({ ...base, ascendancy: 'Duelist9', passives: [] }, 'unknown ascendancy');

  // A fresh tree, with no file behind it, exports and reads back.
  const fresh = { classIndex: ci, ascIndex: 1, allocated: new Set([...initialAllocation(ctx), hash(ids[0])]), weaponSets: new Map(), attributes: new Map(), order: [hash(ids[0])] };
  const back = parseBuildFile(tree, serializeBuildFile(tree, fresh, { doc: null, name: 'Fresh' }));
  ok(back.classIndex === ci && back.ascIndex === 1 && back.allocated.has(hash(ids[0])), 'fresh export reads back');
}

// ─── 3. pathing vs oracle ───────────────────────────────────────────────────
section('Planner pathing judged by the oracle');
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 0x100000000;
  };
}
const specs = [];
tree.classes.forEach((c, ci) => {
  specs.push([ci, 0]);
  c.ascendancies.forEach((a, ai) => a && specs.push([ci, ai + 1]));
});
for (const [ci, ai] of specs) {
  const c = classContext(tree, ci, ai);
  const r = makeRules(oracle, c.cls.name, c.asc?.name);
  let good = 0;
  for (let run = 0; run < runs; run++) {
    const rand = rng(1000 + run * 7 + ci * 31 + ai);
    let allocated = initialAllocation(c);
    let bad = null;
    for (let k = 0; k < clicks && !bad; k++) {
      // Click: a random node near the current allocation (planner decides the path).
      const frontier = [...allocated].flatMap((h) => tree.adj.get(h) || []);
      const cand = [...new Set(frontier.flatMap((h) => [h, ...(tree.adj.get(h) || [])]))].filter((h) => !allocated.has(h));
      const target = cand[Math.floor(rand() * cand.length)];
      const p = findPath(tree, c, allocated, target);
      if (p && p.length) {
        const before = pointsSpent(tree, allocated);
        allocated = new Set([...allocated, ...p]);
        const after = pointsSpent(tree, allocated);
        const spent = after.main + after.asc - before.main - before.asc;
        if (spent !== p.reduce((s, h) => s + nodeCost(tree.nodes.get(h)), 0)) bad = `points off after click ${k + 1}`;
        if (p[p.length - 1] !== target) bad = `path did not end at click ${k + 1}`;
      }
      // Every 4th click also removes a random allocated node.
      if (k % 4 === 3 && allocated.size > 2) {
        const list = [...allocated];
        allocated = removeNode(tree, c, allocated, list[Math.floor(rand() * list.length)]).allocated;
      }
      const problems = validateAllocation(oracle, r, new Set([...allocated].map(String)));
      if (problems.length) bad = `after click ${k + 1}: ${problems[0]}`;
      const o = pointsUsed(oracle, new Set([...allocated].map(String)));
      const pl = pointsSpent(tree, allocated);
      if (o.main !== pl.main || o.asc !== pl.asc) bad = `point totals differ: planner ${pl.main}/${pl.asc}, oracle ${o.main}/${o.asc}`;
    }
    if (bad) console.log(`FAIL ${c.cls.name}${c.asc ? '/' + c.asc.name : ''} run ${run}: ${bad}`);
    else good++;
    ok(!bad, `${c.cls.name} pathing`);
  }
  if (good !== runs) console.log(`  ${c.cls.name}${c.asc ? '/' + c.asc.name : ''}: ${good}/${runs}`);
}
console.log(`  ${specs.length} class/ascendancy combinations × ${runs} runs × ${clicks} clicks`);

console.log(`\n${fail ? 'FAILED' : 'ALL PASSED'}: ${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
