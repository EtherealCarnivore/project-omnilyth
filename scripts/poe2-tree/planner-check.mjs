#!/usr/bin/env node
/*
 * planner-check.mjs — checks the planner's own modules (src/lib/poe2Tree/*,
 * src/lib/poe2BuildFile.js) against known answers and against the
 * independent oracle (tree-check.mjs).
 *
 *   node scripts/poe2-tree/planner-check.mjs [--version 1.0.1] [--runs 20] [--clicks 12]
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
import { buildTree, classContext, findPath, isAllocatable, isRevealed, removeNode, removeWithSets, initialAllocation, pointsSpent, pointTotals, nodeCost, validate } from '../../src/lib/poe2Tree/graph.js';
import { decodeTreeCode, encodeTreeCode, codeToState, stateToCode, extractCode, readLink, linkHash, isOldLink } from '../../src/lib/poe2Tree/treeLink.js';
import { buildStages, lostChoices, parseBuildFile, passivesAt, serializeBuildFile, unknownPassives } from '../../src/lib/poe2BuildFile.js';
import { checkBuildFile } from '../../src/lib/poe2BuildCheck.js';
import { gemName, isKnownGem, slotName } from '../../src/lib/poe2BuildNames.js';
import { parseMarkup, plainText } from '../../src/lib/poe2Markup.js';
import { buildGraph, makeRules, validateAllocation, pointsUsed, shortestPath } from './tree-check.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const argv = process.argv.slice(2);
const opt = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const version = opt('version', '1.0.1');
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
{
  const stamped = readLink(`https://omnilyth.app/poe2/build/passive-tree#${linkHash(tree, 'AAAABwoAAAA=')}`);
  ok(stamped.code === 'AAAABwoAAAA=' && stamped.treeVersion === tree.version && !isOldLink(tree, stamped), 'a stamped Omnilyth link is read and opens');
  ok(isOldLink(tree, readLink('https://omnilyth.app/poe2/build/passive-tree#AAAABwoAAAA=')), 'an Omnilyth link with no tree version is old');
  ok(isOldLink(tree, readLink('#1.0.0:AAAABwoAAAA=')), 'an Omnilyth link from another tree is old');
  ok(!isOldLink(tree, readLink('https://pathofexile2.com/game/passive-skill-tree/AAAABwoAAAA=')), 'an official link is never refused');
  ok(readLink('#1.0.1%3AAAAABwoAAAA=').treeVersion === '1.0.1', 'an encoded colon still reads');
}
if (tree.byStringId.has('AscendancyRanger3Notable8_1')) {
  // Files written on 1.0.0 name a Pathfinder door as a choice on Path Seeker.
  const door = tree.byStringId.get('AscendancyRanger3Notable8_1');
  const old = { name: 'x', ascendancy: 'Ranger3', passives: [{ id: 'AscendancyRanger3Notable8_Choice_', additional_text: 'Choice: Path of the Sorceress' }] };
  ok(passivesAt(tree, old, 100).allocated.has(door), 'a 1.0.0 "Choice:" door is read as the passive it became');
  ok(lostChoices(tree, old).length === 0, 'and is not reported as lost');
  const gone = { ...old, passives: [{ id: 'AscendancyRanger3Notable8_Choice_', additional_text: 'Choice: Path of Nobody' }] };
  ok(lostChoices(tree, gone).length === 1, 'a choice that names nothing is reported');
  const traps = parseBuildFile(tree, JSON.stringify({ name: 'x', passives: ['trap18'] }));
  ok(traps.warnings.some((w) => w.includes('Explosives Expert')), 'a file using a reused id is warned about');
}
{
  const reward = [...tree.nodes.values()].find((n) => /^QuestFlagRewardPassive/.test(n.i || ''));
  if (reward) {
    ok(!isRevealed(tree, reward, new Set()), 'campaign-reward passives stay off the tree');
    ok(isRevealed(tree, reward, new Set([reward.hash])), 'unless a loaded build has them');
  }
}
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
const finalTree = passivesAt(tree, edited, 100).allocated;
for (const r of removed) ok(!finalTree.has(r), `removed passive ${tree.nodes.get(r).i} still in the final tree`);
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

  // Edits change the last stage and nothing before it.
  const load = (doc) => parseBuildFile(tree, JSON.stringify(doc));
  const save = (p, change) => JSON.parse(serializeBuildFile(tree, { ...p, ...change }, { doc: p.doc }));
  const without = (p, id) => new Set([...p.allocated].filter((h) => h !== hash(id)));
  const at = (doc, level) => passivesAt(tree, doc, level);
  const span = load({ ...base, passives: [{ id: ids[0], additional_text: 'keep me' }, { id: ids[1], level_interval: [30, 100] }] });
  const cut = save(span, { allocated: without(span, ids[0]) });
  ok(at(cut, 10).allocated.has(hash(ids[0])) && !at(cut, 100).allocated.has(hash(ids[0])), 'removing a passive from the final tree keeps it in earlier stages');
  ok(cut.passives[0].additional_text === 'keep me', 'and keeps its note there');
  const twice = load({ ...base, passives: [{ id: ids[0], level_interval: [30, 100], weapon_set: 1 }, { id: ids[0], level_interval: [1, 100], weapon_set: 1 }] });
  const moved = save(twice, { weaponSets: new Map([[hash(ids[0]), 2]]) });
  ok(at(moved, 10).weaponSets.get(hash(ids[0])) === 1 && at(moved, 100).weaponSets.get(hash(ids[0])) === 2, 'a weapon-set change stays in the final stage');

  const long = load({ ...base, passives: [{ id: ids[0], level_interval: [1, 100], weapon_set: 1 }, { id: ids[1], level_interval: [30, 100] }] });
  const split = save(long, { weaponSets: new Map([[hash(ids[0]), 2]]) });
  ok(at(split, 10).weaponSets.get(hash(ids[0])) === 1 && at(split, 100).weaponSets.get(hash(ids[0])) === 2, 'also when one entry covers every level');
  const short = save(load({ ...base, passives: [ids[0], { id: ids[1], level_interval: [30, 90] }] }), { weaponSets: new Map([[hash(ids[0]), 1]]) });
  ok(at(short, 95).allocated.has(hash(ids[0])), 'a plan that stops early does not shorten the others');
  const noted = save(load({ ...base, passives: [{ id: ids[0], additional_text: 'first' }, { id: ids[0], additional_text: 'second' }] }), { weaponSets: new Map([[hash(ids[0]), 1]]) });
  ok(noted.passives.length === 1 && noted.passives[0].additional_text === 'first\n\nsecond', 'merging repeated entries keeps every note');

  // Switching ascendancy inside a class leaves nothing of the old one.
  const sorc = tree.classes.findIndex((c) => c.name === 'Sorceress');
  const [from, to] = [0, 1].map((i) => tree.classes[sorc].ascendancies[i]);
  const oldAsc = [...tree.nodes.values()].filter((n) => n.a === from.area && n.i).map((n) => n.i);
  const sp = load({ name: 'Case', ascendancy: from.id, passives: oldAsc });
  const toCtx = classContext(tree, sorc, 2);
  const onlyNew = save(sp, { classIndex: sorc, ascIndex: 2, allocated: initialAllocation(toCtx) });
  ok(onlyNew.ascendancy === to.id && onlyNew.passives.length === 0, 'an ascendancy switch leaves no old ascendancy passives');

  // Attribute picks and the author's own words.
  const attrId = [...tree.nodes.values()].find((n) => n.t === 'attribute' && n.i).i;
  const note = (text) => load({ ...base, passives: [{ id: attrId, additional_text: text }] });
  const pick = (p, attr) => save(p, { attributes: attr ? new Map([[hash(attrId), tree.attributeChoices[attr]]]) : new Map() });
  ok(note('Take Strength +5 until level 50, then respec').attributes.size === 0, 'a sentence about Strength is not a pick');
  ok(note('+5 Dexterity').attributes.get(hash(attrId)) === tree.attributeChoices.dex, 'a bare attribute is a pick');
  const mine = pick(note('My note: swap at 20'), 'dex');
  ok(/My note: swap at 20/.test(mine.passives[0].additional_text) && load(mine).attributes.get(hash(attrId)) === tree.attributeChoices.dex, 'picking an attribute keeps the note');
  ok(pick(load(mine), null).passives[0].additional_text === 'My note: swap at 20', 'clearing the pick gives the note back');

  // Multiple choice: the parent outlives its option.
  const option = [...tree.nodes.values()].find((n) => n.f?.mco && n.i && tree.nodes.get(Number(n.f.p))?.i);
  const oc = tree.classes.findIndex((c) => c.ascendancies.some((a) => a?.area === option.a));
  const oa = tree.classes[oc].ascendancies.find((a) => a?.area === option.a);
  const lone = load({ name: 'Case', ascendancy: oa.id, passives: [option.i] });
  const kept = save(lone, { allocated: new Set([...lone.allocated].filter((h) => h !== option.hash)) });
  ok(load(kept).allocated.has(Number(option.f.p)), 'removing only the option keeps its parent');

  // Changing class: nothing of the old class is left behind.
  const other = tree.classes.findIndex((c) => c.ascendancies.some(Boolean) && c.start !== tree.classes[ci].start);
  const swapped = save(staged, { classIndex: other, ascIndex: 1, allocated: initialAllocation(classContext(tree, other, 1)), order: [] });
  ok(swapped.passives.length === 0 && swapped.ascendancy === tree.classes[other].ascendancies[0].id, 'a switch to another start clears the old passives');

  // Classes share starts; one this tree can't play never wins the tie.
  for (const c of tree.classes) {
    if (!c.ascendancies.some(Boolean)) continue;
    const near = tree.adj.get(c.start).map((h) => tree.nodes.get(h)).find((n) => n.t !== 'start' && !n.a && n.i);
    const p = load({ name: 'Case', passives: [near.i] });
    ok(tree.classes[p.classIndex].ascendancies.some(Boolean) && tree.classes[p.classIndex].start === c.start, `${c.name} without an ascendancy opens as a playable class`);
  }

  // Passives that were never connected survive unrelated removals.
  const set = new Set([...initialAllocation(ctx), hash(ids[0]), 1e9]);
  set.delete(1e9);
  const island = [...tree.nodes.values()].filter((n) => n.t === 'small' && !n.a && n.x !== undefined).find((n) => !findPath(tree, ctx, set, n.hash) || findPath(tree, ctx, set, n.hash).length > 8).hash;
  set.add(island);
  ok(removeNode(tree, ctx, set, hash(ids[0])).allocated.has(island), 'removing one passive leaves unconnected ones alone');
  const toIsland = findPath(tree, ctx, set, tree.adj.get(island).find((h) => !set.has(h) && tree.nodes.get(h).t !== 'mastery' && !tree.nodes.get(h).a));
  ok(!toIsland || validate(tree, ctx, new Set([...set, ...toIsland])).every((x) => x.hash === island), 'a path never starts at an unconnected passive');
}

// Pathfinder's "Path of the …" options open a second class start.
for (const n of tree.nodes.values()) {
  // Ascendancy options only: since 1.0.1 the export also has campaign reward
  // passives with options, which sit in the main tree and open nothing.
  const doors = n.f?.mco && n.a ? (tree.adj.get(n.hash) || []).filter((h) => !tree.nodes.get(h).a) : [];
  if (!doors.length) continue;
  const c = tree.classes.findIndex((x) => x.ascendancies.some((a) => a?.area === n.a));
  const ctx = classContext(tree, c, tree.classes[c].ascendancies.findIndex((a) => a?.area === n.a) + 1);
  const start = initialAllocation(ctx);
  const taken = new Set([...start, ...findPath(tree, ctx, start, n.hash)]);
  ok(findPath(tree, ctx, start, doors[0]).length > 1 && findPath(tree, ctx, taken, doors[0]).length === 1, `${n.n} opens ${doors[0]}`);
  const all = new Set([...taken, doors[0]]);
  ok(validate(tree, ctx, all).length === 0 && validateAllocation(oracle, makeRules(oracle, ctx.cls.name, ctx.asc.name), new Set([...all].map(String))).length === 0, `${n.n}: planner and oracle accept it`);
}

// Weapon Master turns points into weapon-set points; it takes none away.
{
  const wm = [...tree.nodes.values()].find((n) => n.f?.wpts);
  if (wm) ok(pointTotals(tree, new Set([wm.hash]), new Map()).max === 123, 'Weapon Master leaves the passive limit alone');
}

// 1.0: options inside a passive, Warband unlocks, the third weapon set.
{
  const ci = tree.classes.findIndex((c) => c.name === 'Duelist');
  const ctx = classContext(tree, ci, 1);
  const oracleRules = makeRules(oracle, 'Duelist', 'Master at Arms');
  const agree = (set, label) => ok(validate(tree, ctx, set).length === 0 && validateAllocation(oracle, oracleRules, new Set([...set].map(String))).length === 0, `${label}: planner and oracle accept it`);
  const named = (name) => [...tree.nodes.values()].find((n) => n.n === name && n.a === ctx.ascArea).hash;
  const take = (set, hash) => new Set([...set, ...findPath(tree, ctx, set, hash)]);
  const [lessons, forge, tempest, gated, standIn, manifold] = ['Lessons in War', 'Forge of the Molten One', 'Tempest of the Snowy Peaks', 'Molten Offering', 'Warband: Introduction', 'Manifold Master'].map(named);

  let set = take(initialAllocation(ctx), lessons);
  const spent = pointsSpent(tree, set).asc;
  ok(findPath(tree, ctx, set, gated) === null && !isRevealed(tree, tree.nodes.get(gated), set), 'a Warband passive waits for its option');
  ok(findPath(tree, ctx, set, standIn) === null && isRevealed(tree, tree.nodes.get(standIn), set), 'its stand-in shows but cannot be taken');
  set = take(set, forge);
  ok(pointsSpent(tree, set).asc === spent, 'an option costs nothing');
  ok(findPath(tree, ctx, set, tempest) === null, 'one option per passive');
  ok(!isRevealed(tree, tree.nodes.get(standIn), set), 'the stand-in leaves once an option is taken');
  set = take(set, gated);
  agree(set, 'Warband passive');
  ok(!removeNode(tree, ctx, set, forge).allocated.has(gated), 'removing the option removes what it unlocked');

  // .build: the option travels as a line in its parent's note.
  const state = { classIndex: ci, ascIndex: 1, allocated: set, weaponSets: new Map(), attributes: new Map(), order: [...set] };
  const text = serializeBuildFile(tree, state, { name: 'Case' });
  ok(/Choice: Forge of the Molten One/.test(text) && JSON.parse(text).passives.every((p) => p && (typeof p === 'string' || p.id)), 'the option is written as a note, every entry has an id');
  const back = parseBuildFile(tree, text);
  ok([...set].every((h) => back.allocated.has(h) || ['start', 'ascStart'].includes(tree.nodes.get(h).t)), 'and read back');
  ok(serializeBuildFile(tree, back, { doc: back.doc }) === text, 'unedited export is identical');
  const swapped = new Set([...removeNode(tree, ctx, set, forge).allocated, tempest]);
  const again = parseBuildFile(tree, serializeBuildFile(tree, { ...state, allocated: swapped }, { doc: back.doc }));
  ok(again.allocated.has(tempest) && !again.allocated.has(forge), 'changing the option changes the note');
  for (const n of tree.nodes.values()) {
    if (!n.f?.vo) continue;
    const c = tree.classes.findIndex((x) => x.ascendancies.some((a) => a?.area === n.a));
    const a = tree.classes[c].ascendancies.findIndex((x) => x?.area === n.a) + 1;
    const doc = serializeBuildFile(tree, { classIndex: c, ascIndex: a, allocated: new Set([n.f.p, n.hash]) }, { name: 'Case' });
    ok(parseBuildFile(tree, doc).allocated.has(n.hash), `option ${n.n} survives a .build file`);
  }

  // Third weapon set.
  let m = take(initialAllocation(ctx), manifold);
  const masteries = [...tree.nodes.values()].filter((n) => n.f?.fm).map((n) => n.hash);
  for (const h of masteries.slice(0, 3)) m = take(m, h);
  ok(masteries.length === 7, `${masteries.length} Weapon Masteries`);
  ok(findPath(tree, ctx, m, masteries[3]) === null, 'three Weapon Masteries at most');
  agree(m, 'Manifold Master');
  const near = tree.adj.get(ctx.startHash).find((h) => findPath(tree, ctx, m, h)?.length === 1 && !tree.nodes.get(h).a);
  m.add(near);
  const weaponSets = new Map([[near, 3]]);
  const totals = pointTotals(tree, m, weaponSets); // the way to Manifold Master grants one passive point
  ok(totals.set3 === 1 && totals.set3Max === 31 && totals.used === 1 && totals.max === 124, `third set points ${JSON.stringify(totals)}`);
  const code = stateToCode(tree, { classIndex: ci, ascIndex: 1, allocated: m, weaponSets });
  ok(decodeTreeCode(code).nodes.find((n) => n.hash === near).type === 4 && codeToState(tree, decodeTreeCode(code)).weaponSets.get(near) === 3, 'third set in a share link');
  ok(!removeWithSets(tree, ctx, m, weaponSets, manifold).allocated.has(near), 'closing the third set removes its passives');
  const file = JSON.parse(serializeBuildFile(tree, { classIndex: ci, ascIndex: 1, allocated: m, weaponSets }, { name: 'Case' }));
  ok(!file.passives.some((p) => (p.id || p) === tree.nodes.get(near).i), 'third set passives are left out of a .build file');
  const odd = { name: 'Case', ascendancy: 'Duelist1', passives: [{ id: tree.nodes.get(near).i, weapon_set: 3 }] };
  const p3 = parseBuildFile(tree, JSON.stringify(odd));
  ok(JSON.stringify(JSON.parse(serializeBuildFile(tree, p3, { doc: p3.doc }))) === JSON.stringify(odd), 'a file that has a third set keeps it');
}

// ─── hostile files ──────────────────────────────────────────────────────────
section('Hostile .build files');
{
  const names = JSON.parse(readFileSync(path.join(ROOT, 'src/data/poe2/buildFileNames.json'), 'utf8'));
  for (const id of ['__proto__', 'constructor', 'toString', null, 7, {}, { toString: 0 }, [], undefined]) {
    ok(typeof gemName(names, id) === 'string' && typeof gemName(names, `Metadata/Items/Gems/${typeof id === 'string' ? id : 'x'}`) === 'string', `gem name for ${typeof id}`);
    ok(typeof slotName(id) === 'string', `slot name for ${typeof id}`);
  }
  ok(!isKnownGem(names, 'constructor'), '"constructor" is not a known gem');

  const timed = (label, fn) => {
    const t = Date.now();
    let out;
    try {
      out = fn();
    } catch (e) {
      ok(false, `${label}: ${e.message}`);
      return;
    }
    ok(Date.now() - t < 1000, `${label} took ${Date.now() - t} ms`);
    return out;
  };
  for (const [label, text] of [
    ['nested tags', `${'<b>{'.repeat(50000)}x${'}'.repeat(50000)}`],
    ['nested tags within the length limit', `${'<b>{'.repeat(3900)}x${'}'.repeat(3900)}`],
    ['unclosed tags', '<b>{'.repeat(100000)],
    ['unclosed brackets', '<a('.repeat(100000)],
    ['unknown tags', '<q>'.repeat(33000)],
  ]) {
    timed(label, () => plainText(text));
    const res = timed(`checking ${label}`, () => checkBuildFile(JSON.stringify({ name: 'x', description: text }), { tree, names }));
    ok(res && res.issues.length < 20, `${label}: few issues reported (${res?.issues.length})`);
  }
  ok(JSON.stringify(parseMarkup('a<b>{c<red>{d}}e')) === '["a",{"style":"b","children":["c",{"color":"#f87171","children":["d"]}]},"e"]', 'ordinary markup still parses');

  const rejects = (label, text) => {
    let threw = false;
    try {
      parseBuildFile(tree, text);
    } catch {
      threw = true;
    }
    ok(threw, `${label} is refused`);
    ok(timed(`checking ${label}`, () => checkBuildFile(text, { tree, names }))?.counts.error > 0, `${label} is reported`);
  };
  rejects('deep nesting', `{"name":"x","z":${'['.repeat(5000)}${']'.repeat(5000)}}`);
  rejects('an oversized file', JSON.stringify({ name: 'x'.repeat(2_100_000) }));
  ok(parseBuildFile(tree, '{"name":"[[[[ \\"{{{{","passives":[]}').doc.name === '[[[[ "{{{{', 'brackets in text do not count as nesting');

  const newer = checkBuildFile(JSON.stringify({ name: 'x', ascendancy: 'Duelist9', passives: ['new_passive_1', tree.nodes.get(tree.classes[0].start) ? [...tree.nodes.values()].find((n) => n.t === 'keystone' && n.i).i : ''] }), { tree, names });
  ok(!newer.issues.some((i) => /not connected/.test(i.message)), 'a file from a newer patch is not called disconnected');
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

// Placeholder nodes (no GGG id and no name: spots kept for unreleased
// passives) can't be exported to a .build, so no path may take one and no
// link may bring one in. Options that are effects of their parent also have
// no id, but a name; those stay pickable and ride along in links.
const placeholders = [...tree.nodes.values()].filter((n) => !n.i && !n.n && n.x !== undefined);
const options = [...tree.nodes.values()].filter((n) => !n.i && n.n);
ok(placeholders.length > 0 && options.length > 0 && options.every((n) => n.f?.vo), `${placeholders.length} placeholders, ${options.length} id-less options, all options are variant effects`);
for (const [ci, ai] of specs) {
  const c = classContext(tree, ci, ai);
  const r = makeRules(oracle, c.cls.name, c.asc?.name);
  const base = initialAllocation(c);
  for (const { hash: h } of placeholders) {
    ok(findPath(tree, c, base, h) === null, `${c.cls.name}${c.asc ? '/' + c.asc.name : ''}: planner paths to placeholder ${h}`);
    ok(shortestPath(oracle, r, new Set([...base].map(String)), h) === null, `${c.cls.name}${c.asc ? '/' + c.asc.name : ''}: oracle paths to placeholder ${h}`);
  }
}
{
  // Not only because no ascendancy on offer has their area: the area itself
  // (Duelist3 etc.) would still refuse them if it were opened.
  const n = placeholders.find((p) => p.a && p.t !== 'ascStart');
  const c = { ...classContext(tree, 0, 0), ascArea: n.a };
  ok(!isAllocatable(tree, c, n, initialAllocation(c)), `placeholder ${n.hash} is allocatable once its area (${n.a}) is open`);
}
console.log(`  ${placeholders.length} placeholder nodes unreachable for every combination`);
{
  // A link naming a placeholder (old or hand-made) drops it, so the export never writes `{}`.
  const ci = tree.classes.findIndex((c) => c.name === 'Sorceress');
  const real = (tree.adj.get(tree.classes[ci].start) || []).find((h) => tree.nodes.get(h).i && !tree.nodes.get(h).a);
  const ph = placeholders.find((p) => p.t !== 'ascStart').hash;
  const st = codeToState(tree, decodeTreeCode(encodeTreeCode({ classIndex: ci, ascIndex: 1, nodes: [{ hash: real }, { hash: ph, type: 1 }] })));
  ok(!st.allocated.has(ph) && st.allocated.has(real), `link keeps placeholder ${ph}: ${[...st.allocated]}`);
  ok(st.warnings.some((w) => /skipped/.test(w)), 'link with a placeholder says it was skipped');
  const state = { ...st, allocated: new Set([...initialAllocation(classContext(tree, ci, 1)), ...st.allocated]) };
  const passives = JSON.parse(serializeBuildFile(tree, state)).passives;
  ok(passives.length === 1 && passives.every((e) => typeof e === 'string' && tree.byStringId.has(e)), `link with a placeholder exports passives ${JSON.stringify(passives)}`);
  ok(!JSON.parse(serializeBuildFile(tree, { ...state, allocated: new Set([...state.allocated, ph]) })).passives.some((e) => !(typeof e === 'string' ? e : e?.id)), 'a placeholder in state is never written without an id');
  // A file that already holds those `{}` entries says so on import and loses them on export.
  const id = tree.nodes.get(real).i;
  const p = parseBuildFile(tree, JSON.stringify({ name: 'x', ascendancy: tree.classes[ci].ascendancies[0].id, passives: [id, {}, { level_interval: [1, 10] }] }));
  ok(p.warnings.some((w) => /2 passive entries name no passive.*left out when you export/.test(w)) && !p.warnings.some((w) => /kept in the file/.test(w)), `empty entries warned on import: ${p.warnings}`);
  const re = JSON.parse(serializeBuildFile(tree, p, { doc: p.doc })).passives;
  ok(JSON.stringify(re) === JSON.stringify([id]), `empty entries dropped on export: ${JSON.stringify(re)}`);
  ok(p.stages.length === 1 && p.stages[0].to === 100, `an empty entry's level range shapes no stage: ${JSON.stringify(p.stages)}`);

  // An entry with no id but something of the user's in it, or one that isn't an object, stays exactly.
  const note = { additional_text: 'Respec here at 40', level_interval: [40, 40] };
  const kept = { name: 'x', ascendancy: tree.classes[ci].ascendancies[0].id, passives: [id, note, 123, null, []] };
  const pk = parseBuildFile(tree, JSON.stringify(kept));
  ok(pk.warnings.some((w) => /^4 passive entries have no id; kept in the file/.test(w)) && !pk.warnings.some((w) => /left out when you export/.test(w)), `kept id-less entries warned on import: ${pk.warnings}`);
  ok(JSON.stringify(JSON.parse(serializeBuildFile(tree, pk, { doc: pk.doc }))) === JSON.stringify(kept), 'id-less entries with content are written back as they were');
  ok(pk.stages.length === 1, `a kept id-less entry shapes no stage: ${JSON.stringify(pk.stages)}`);

  // Removing a passive whose range an id-less entry would have split: it goes entirely.
  const next = (tree.adj.get(real) || []).find((h) => h !== tree.classes[ci].start && tree.nodes.get(h).i && !tree.nodes.get(h).a && tree.nodes.get(h).t !== 'start');
  const split = parseBuildFile(tree, JSON.stringify({ name: 'x', ascendancy: kept.ascendancy, passives: [id, { id: tree.nodes.get(next).i, level_interval: [1, 100] }, { level_interval: [1, 40] }] }));
  const gone = new Set([...split.allocated].filter((h) => h !== next));
  const out = JSON.parse(serializeBuildFile(tree, { ...split, allocated: gone }, { doc: split.doc })).passives;
  ok(JSON.stringify(out) === JSON.stringify([id]), `a removed passive leaves no stub behind an id-less range: ${JSON.stringify(out)}`);
}
{
  // isAllocatable judges the base node, not the class's overridePairs swap.
  // That is only safe while no swap turns a placeholder into a passive or back.
  let bad = 0;
  for (const cls of tree.classes) {
    for (const o of [cls, ...cls.ascendancies.filter(Boolean)]) {
      for (const [h, swap] of Object.entries(o.overrides || {})) {
        const n = tree.nodes.get(Number(h));
        if ((n && !n.i && !n.n) || !tree.overrides[swap]?.n) bad++; // a pair for a node the tree lacks never applies
      }
    }
  }
  ok(bad === 0, `${bad} overridePairs swap a placeholder for a passive or the other way`);
}
{
  // Options stay: a link with a parent and its id-less option keeps both and
  // the .build carries the option as a "Choice:" note on the parent.
  const o = options[0];
  const ci = tree.classes.findIndex((c) => c.ascendancies.some((a) => a && a.area === o.a));
  const ai = tree.classes[ci].ascendancies.findIndex((a) => a && a.area === o.a) + 1;
  const c = classContext(tree, ci, ai);
  const p = Number(o.f.p);
  ok(isAllocatable(tree, c, o, new Set([...initialAllocation(c), p])), `option ${o.n} is allocatable once its parent is taken`);
  const st = codeToState(tree, decodeTreeCode(encodeTreeCode({ classIndex: ci, ascIndex: ai, nodes: [{ hash: p, type: 1 }, { hash: o.hash, type: 1 }] })));
  ok(st.allocated.has(o.hash) && st.allocated.has(p), `link drops option ${o.n}`);
  const passives = JSON.parse(serializeBuildFile(tree, { ...st, allocated: new Set([...initialAllocation(c), ...st.allocated]) })).passives;
  ok(passives.length === 1 && typeof passives[0] === 'object' && passives[0].id === tree.nodes.get(p).i && /^Choice: /m.test(passives[0].additional_text), `option exports as ${JSON.stringify(passives)}`);
}

console.log(`\n${fail ? 'FAILED' : 'ALL PASSED'}: ${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
