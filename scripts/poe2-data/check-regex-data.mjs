#!/usr/bin/env node
/*
 * check-regex-data.mjs — independent check of itemMods.json, waystoneMods.json and tabletMods.json.
 *
 *   node scripts/poe2-data/check-regex-data.mjs [--cache <PoB src/Data dir>]
 *        [--mods <repoe mods.min.json>] [--prev-items <file>] [--prev-waystones <file>]
 *
 * Reads the generated files as the site does and tests them against tooltip
 * lines rebuilt here from the source tables. It shares no parsing or sampling
 * code with the builders: lines come from each row's `tradeHashes` text (the
 * builders read the stat strings), and values are sampled at low, middle and
 * high rolls, with and without the hidden range ("33(30-40)%").
 *
 * Asserts, and exits 1 on any failure:
 *   - every `regex` hits all samples of its own line and no other line
 *   - every `min` pair, with a number put in, does the same, and really filters
 *     by value on the number it is tied to
 *   - generateRegex() output for "all mods of a type" stays within 250 characters
 * Reports against --prev-* files: fragments changed, mod texts added or removed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pobReader, SOURCE_REF } from './pob-source.mjs';
import { generateRegex, regexForMin, DEFAULT_MAX_LEN } from '../../src/lib/poe2Regex.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const json = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const pob = pobReader(opt('--cache'));

const failures = [];
const fail = (msg) => failures.push(msg);

// ---- sampling ----
const RANGE = /\((-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)\)/g;
const toTemplate = (line) => line.replace(RANGE, '#').replace(/\d+(?:\.\d+)?/g, '#');
const decimals = (s) => (s.split('.')[1] ?? '').length;
/** A line with rolls at 0, 0.5 and 1 of each range, plain and with the range shown. */
function samplesOf(line) {
  const out = new Set();
  for (const at of [0, 0.5, 1]) {
    for (const ranged of [false, true]) {
      out.add(line.replace(RANGE, (all, a, b) => {
        const value = (Number(a) + (Number(b) - Number(a)) * at).toFixed(Math.max(decimals(a), decimals(b)));
        return ranged ? value + all : value;
      }));
    }
  }
  return [...out];
}

/**
 * Stat lines from the `tradeHashes = { [id] = { "line", … }, … }` part of a mod
 * table, as [line, jewel]. `jewel` marks a row whose spawn tags are all jewel tags.
 */
function tradeLines(lua) {
  const out = [];
  for (const row of lua.split('\n')) {
    const tags = [...(row.match(/weightKey = \{([^}]*)/)?.[1] ?? '').matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((t) => t !== 'default');
    const jewel = tags.length > 0 && tags.every((t) => /jewel/.test(t));
    for (const m of row.matchAll(/tradeHashes = \{((?:[^{}]|\{[^{}]*\})*)\}/g)) {
      for (const s of m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
        for (const line of s[1].split('\\n')) if (line) out.push([line, jewel]);
      }
    }
  }
  return out;
}

// ---- item mods ----
const items = json(path.join(ROOT, 'src/data/poe2/itemMods.json'));
const types = Object.keys(items).filter((k) => !k.startsWith('_'));
const rows = new Map(); // text → row (patterns are the same on every type)
for (const t of types) {
  for (const row of items[t]) {
    const seen = rows.get(row.text);
    // The same line can be a prefix on one type and a suffix on another; its patterns may not differ.
    if (seen && (seen.regex !== row.regex || JSON.stringify(seen.min) !== JSON.stringify(row.min))) fail(`"${row.text}" has different patterns on different item types`);
    rows.set(row.text, row);
  }
}

const corpus = new Map(); // template → Set(sample)
const sources = {};
const onGear = new Set(rows.keys()); // templates a pattern must never hit
for (const file of ['ModItem.lua', 'ModVeiled.lua', 'ModRunes.lua', 'ModCorrupted.lua']) {
  const lines = tradeLines(await pob.read(file));
  sources[file] = lines.length;
  for (const [l, jewel] of lines) {
    const key = toTemplate(l);
    if (!corpus.has(key)) corpus.set(key, new Set());
    samplesOf(l).forEach((s) => corpus.get(key).add(s));
    // Desecrated, socketed and corruption lines on gear all count. Outside the
    // builder's promise, so noted and not failed: a ModItem.lua line that no
    // listed item type rolls, and jewel-only rows (no jewel table is covered).
    if (file !== 'ModItem.lua' && !jewel) onGear.add(key);
  }
}

// The game's own mod table (repoe-fork), when given: samples for a line the
// builder added from it because PoB does not list it yet.
const gameTable = opt('--mods') ? json(opt('--mods')) : null;
const plainText = (t) => (t ?? '').replace(/\[([^\]|]*\|)?([^\]]*)\]/g, '$2');
const fromGameTable = [];
if (gameTable) {
  const missing = new Set([...rows.keys()].filter((t) => !corpus.has(t)));
  for (const [id, mod] of Object.entries(gameTable)) {
    if (!missing.size) break;
    if (mod.domain !== 'item' || !['prefix', 'suffix'].includes(mod.generation_type)) continue;
    if (!(mod.spawn_weights ?? []).some((w) => w.weight > 0)) continue;
    for (const l of plainText(mod.text).split('\n').map((x) => x.trim()).filter(Boolean)) {
      const key = toTemplate(l);
      if (!missing.has(key)) continue;
      if (!corpus.has(key)) corpus.set(key, new Set());
      samplesOf(l).forEach((s) => corpus.get(key).add(s));
      fromGameTable.push(`${id}: ${l}`);
    }
  }
}
const corpusLines = [...corpus].flatMap(([key, set]) => [...set].map((s) => [key, s]));

let regexTests = 0;
let minTests = 0;
let noSamples = 0;
const foreign = []; // hits outside the builder's promise
const foreignLines = new Set();
const wrongHit = (key, msg) => {
  if (onGear.has(key)) return failures.push(msg);
  foreignLines.add(key);
  return foreign.push(msg);
};
for (const [text, row] of rows) {
  const own = [...(corpus.get(text) ?? [])];
  if (!own.length) {
    noSamples++;
    fail(`"${text}" is not in the source tables`);
    continue;
  }
  if (!row.regex) {
    fail(`"${text}" has no regex`);
    continue;
  }
  const re = new RegExp(row.regex, 'i');
  for (const s of own) {
    regexTests++;
    if (!re.test(s)) fail(`regex ${row.regex} misses its own line: ${s}`);
  }
  for (const [key, s] of corpusLines) {
    if (key === text) continue;
    regexTests++;
    if (re.test(s)) wrongHit(key, `regex ${row.regex} ("${text}") also hits: ${s}`);
  }
  if (row.min) {
    const any = new RegExp(`${row.min[0]}(\\d+)${row.min[1]}`, 'i');
    for (const s of own) {
      minTests++;
      // A value below 1 ("0.4") has no whole number to anchor on; rows with such tiers carry no min.
      if (!any.test(s)) fail(`min ${row.min.join('(N)')} misses its own line: ${s}`);
    }
    for (const [key, s] of corpusLines) {
      if (key === text) continue;
      minTests++;
      if (any.test(s)) wrongHit(key, `min ${row.min.join('(N)')} ("${text}") also hits: ${s}`);
    }
  }
}

// Minimums filter on the right number: build the pattern the page builds and
// test it on lines made from the template.
function minBehaviour(text, which, low, high, threshold) {
  const row = rows.get(text);
  if (!row?.min) return fail(`"${text}" has no min to test`);
  const [pattern] = generateRegex([{ ...row, minValue: threshold }], [...rows.values()]);
  const re = new RegExp(pattern.slice(1, -1), 'i');
  // The other numbers on the line: a 1 before the tested one, a 7 after it.
  const fill = (v, ranged) => {
    let i = 0;
    return text.replace(/#/g, () => {
      const at = i++;
      if (at === which) return v;
      return at < which ? (ranged ? '1(1-2)' : '1') : ranged ? '7(5-9)' : '7';
    });
  };
  for (const [value, want] of [[low, false], [high, true]]) {
    for (const ranged of [false, true]) {
      minTests++;
      const line = fill(ranged ? `${value}(${value - 2}-${value + 60})` : String(value), ranged);
      if (re.test(line) !== want) fail(`min ${threshold} via ${pattern} ${want ? 'misses' : 'hits'}: ${line}`);
    }
  }
  return pattern;
}
const lightning = [...rows.keys()].filter((t) => /^Adds # to # Lightning /.test(t));
const minExamples = lightning.map((t) => minBehaviour(t, 1, 12, 35, 30));
if (rows.has('+# to maximum Life')) minExamples.push(minBehaviour('+# to maximum Life', 0, 45, 120, 100));
if (rows.has('Allies in your Presence Regenerate # Life per second')) minExamples.push(minBehaviour('Allies in your Presence Regenerate # Life per second', 0, 4, 13, 9));

// 250-character cap, per item type, everything selected.
let longest = 0;
let chunkCount = 0;
function capCheck(label, selected, pool, options) {
  const chunks = generateRegex(selected, pool, options);
  for (const c of chunks) {
    chunkCount++;
    longest = Math.max(longest, c.length);
    if (c.length > DEFAULT_MAX_LEN) fail(`${label}: chunk of ${c.length} characters`);
    try {
      new RegExp(c.replace(/^"!?|"$/g, ''), 'i');
    } catch (e) {
      fail(`${label}: chunk does not compile (${e.message})`);
    }
  }
  return chunks.length;
}
const perType = {};
for (const t of types) {
  const plain = capCheck(`${t} any`, items[t], items[t], {});
  capCheck(`${t} none`, items[t], items[t], { exclude: true });
  // Every minimum set, with the longest number pattern regexForMin makes (three alternatives).
  const withMins = capCheck(`${t} any + minimums`, items[t].map((m) => (m.min ? { ...m, minValue: 155 } : m)), items[t], {});
  perType[t] = `${items[t].length} mods → ${plain} chunk${plain > 1 ? 's' : ''} (${withMins} with every minimum set)`;
}
if (regexForMin(155).length < 20) fail('regexForMin(155) is shorter than expected — cap test is too weak');

// ---- waystones ----
const way = json(path.join(ROOT, 'src/data/poe2/waystoneMods.json'));
let wayTests = 0;
const wayFill = (line) => [line.replace(/#/g, '25'), line.replace(/#/g, '25(20-30)'), line.replace(/#/g, '7'), line.replace(/#/g, '140(120-160)')];
let wayCorpus = null; // template → Set(sample), from the game table when given
if (gameTable) {
  wayCorpus = new Map();
  for (const mod of Object.values(gameTable)) {
    if (mod.domain !== 'area' && mod.domain !== 'desecrated') continue;
    for (const l of plainText(mod.text).split('\n').map((x) => x.trim()).filter(Boolean)) {
      const key = toTemplate(l);
      if (!wayCorpus.has(key)) wayCorpus.set(key, new Set());
      samplesOf(l).forEach((s) => wayCorpus.get(key).add(s));
    }
  }
}
for (const a of way.affixes) {
  if (!a.regex) {
    fail(`waystone "${a.lines[0]}" has no regex`);
    continue;
  }
  const re = new RegExp(a.regex, 'i');
  // An affix's lines roll together: the fragment has to hit one of them.
  const ownSets = a.lines.map((l) => [...(wayCorpus?.get(l) ?? []), ...wayFill(l)]);
  wayTests++;
  if (!ownSets.some((set) => set.every((s) => re.test(s)))) fail(`waystone regex ${a.regex} hits none of its own lines in every form`);
  for (const b of way.affixes) {
    // An affix holding every line of this one cannot be told apart, and is not meant to be.
    if (b === a || a.lines.every((l) => b.lines.includes(l))) continue;
    for (const l of b.lines) {
      if (a.lines.includes(l)) continue;
      for (const s of [...(wayCorpus?.get(l) ?? []), ...wayFill(l)]) {
        wayTests++;
        if (re.test(s)) fail(`waystone regex ${a.regex} ("${a.lines[0]}") also hits: ${s}`);
      }
    }
  }
}
const wayChunks = capCheck('Waystones any', way.affixes, way.affixes, {});
capCheck('Waystones none', way.affixes, way.affixes, { exclude: true });
capCheck('Waystones any + minimums', way.affixes.map((a) => (a.min ? { ...a, minValue: 155 } : a)), way.affixes, {});

// ---- tablets ----
const tab = json(path.join(ROOT, 'src/data/poe2/tabletMods.json'));
let tabTests = 0;
// Every other line a tablet can show: the other affixes, and with the game
// table also implicits and unique tablet lines (unless worded like an affix).
const tabOwn = new Set(tab.affixes.flatMap((x) => x.lines));
const tabOther = new Map(tab.affixes.flatMap((x) => x.lines.map((l) => [l, wayFill(l)])));
if (gameTable) {
  for (const mod of Object.values(gameTable)) {
    if (mod.domain !== 'tablet') continue;
    for (const l of plainText(mod.text).split('\n').map((x) => x.trim()).filter(Boolean)) {
      const key = toTemplate(l);
      if (tabOwn.has(key) || !tabOther.has(key)) tabOther.set(key, [...(tabOther.get(key) ?? []), ...samplesOf(l)]);
    }
  }
}
for (const x of tab.affixes) {
  if (!x.regex) {
    fail(`tablet "${x.lines[0]}" has no regex`);
    continue;
  }
  const re = new RegExp(x.regex, 'i');
  tabTests++;
  if (!x.lines.some((l) => tabOther.get(l).every((s) => re.test(s)))) fail(`tablet regex ${x.regex} hits none of its own lines in every form`);
  for (const [l, samples] of tabOther) {
    if (x.lines.includes(l)) continue;
    for (const s of samples) {
      tabTests++;
      if (re.test(s)) fail(`tablet regex ${x.regex} ("${x.lines[0]}") also hits: ${s}`);
    }
  }
  if (x.min) {
    const at = new RegExp(`${x.min[0]}(${regexForMin(20)})${x.min[1]}`, 'i');
    const line = x.lines.find((l) => new RegExp(`${x.min[0]}(\\d+)${x.min[1]}`, 'i').test(l.replace('#', '25')));
    tabTests++;
    if (!line) fail(`tablet minimum for "${x.lines[0]}" fits none of its lines`);
    else if (!at.test(line.replace('#', '25(20-30)')) || !at.test(line.replace('#', '140')) || at.test(line.replace('#', '19(10-30)')) || at.test(line.replace('#', '7'))) fail(`tablet minimum for "${line}" does not filter by value`);
    for (const [l, samples] of tabOther) {
      if (!x.lines.includes(l) && samples.some((smp) => at.test(smp))) fail(`tablet minimum for "${x.lines[0]}" also hits "${l}"`);
    }
  }
}
for (const t of tab.types) {
  const re = new RegExp(`${t.toLowerCase()} tab`, 'i');
  for (const [l, samples] of tabOther) if (samples.some((smp) => re.test(smp))) fail(`tablet type "${t}" also hits "${l}"`);
}
const tabChunks = capCheck('Tablets any', tab.affixes, tab.affixes, {});
capCheck('Tablets any + minimums', tab.affixes.map((x) => (x.min ? { ...x, minValue: 155 } : x)), tab.affixes, {});

// ---- report ----
console.log(`source ${opt('--cache') ? `cache of ${SOURCE_REF}` : SOURCE_REF}`);
console.log(`lines read from tradeHashes: ${Object.entries(sources).map(([f, n]) => `${f} ${n}`).join(', ')}; ${corpus.size} distinct, ${corpusLines.length} samples`);
console.log(`item mods: ${types.length} types, ${[...rows].length} distinct lines (${types.reduce((n, t) => n + items[t].length, 0)} rows), ${[...rows.values()].filter((r) => r.min).length} with a minimum`);
console.log(`  ${regexTests} fragment tests, ${minTests} minimum tests, ${noSamples} lines missing from the source`);
if (items._meta.addedFromGameTable) console.log(`  added by the builder from the game table: ${items._meta.addedFromGameTable}`);
for (const l of fromGameTable) console.log(`  sampled from the game table, not PoB: ${l}`);
console.log(`  longest fragment ${Math.max(...[...rows.values()].map((r) => r.regex.length))} characters`);
console.log(`  minimum examples: ${minExamples.join('  ')}`);
console.log(`waystones: ${way.affixes.length} affixes, ${wayTests} tests${wayCorpus ? ' (with game-table samples)' : ' (template samples only)'}, all selected → ${wayChunks} chunk(s)`);
console.log(`tablets: ${tab.affixes.length} affixes on ${tab.types.length} types, ${tabTests} tests${gameTable ? ' (with game-table samples)' : ' (template samples only)'}, all selected → ${tabChunks} chunk(s)`);
console.log(`250 cap: ${chunkCount} chunks built, longest ${longest}`);
for (const [t, s] of Object.entries(perType)) console.log(`  ${t}: ${s}`);
if (foreign.length) {
  console.log(`\nnote, not a failure: ${foreignLines.size} lines outside the covered text are hit (${foreign.length} sample hits).`);
  console.log(`They are regular affixes no listed item type can roll, or jewel-only desecrated rows:`);
  for (const l of [...foreignLines].sort()) console.log(`  ${l}`);
}

function compare(label, prevFile, current, list, keyOf) {
  if (!prevFile) return;
  const prev = json(prevFile);
  const before = new Map(list(prev).map((r) => [keyOf(r), r]));
  const after = new Map(list(current).map((r) => [keyOf(r), r]));
  const added = [...after.keys()].filter((k) => !before.has(k));
  const removed = [...before.keys()].filter((k) => !after.has(k));
  const both = [...after.keys()].filter((k) => before.has(k));
  const regexChanged = both.filter((k) => before.get(k).regex !== after.get(k).regex);
  const minChanged = both.filter((k) => JSON.stringify(before.get(k).min) !== JSON.stringify(after.get(k).min));
  console.log(`\n${label} vs ${path.basename(prevFile)} (patch ${prev._meta?.patch} → ${current._meta?.patch}):`);
  console.log(`  distinct lines ${before.size} → ${after.size}; added ${added.length}, removed ${removed.length}`);
  console.log(`  fragments changed ${regexChanged.length} of ${both.length}; minimums changed ${minChanged.length}`);
  for (const k of added) console.log(`  + ${k}`);
  for (const k of removed) console.log(`  - ${k}  (a saved pick keyed on this text is lost)`);
  for (const k of minChanged) console.log(`  min: ${k}: ${JSON.stringify(before.get(k).min)} → ${JSON.stringify(after.get(k).min)}`);
  if (prev._meta && label === 'item mods') {
    const prevTypes = Object.keys(prev).filter((k) => !k.startsWith('_'));
    console.log(`  item types ${prevTypes.length} → ${types.length}; new: ${types.filter((t) => !prevTypes.includes(t)).join(', ') || 'none'}; gone: ${prevTypes.filter((t) => !types.includes(t)).join(', ') || 'none'}`);
    for (const t of prevTypes.filter((x) => types.includes(x))) {
      const a = prev[t].map((m) => m.text);
      const b = items[t].map((m) => m.text);
      const gone = a.filter((x) => !b.includes(x));
      const fresh = b.filter((x) => !a.includes(x));
      if (gone.length || fresh.length) console.log(`  ${t}: +${fresh.length} ${JSON.stringify(fresh)} -${gone.length} ${JSON.stringify(gone)}`);
    }
  }
}
compare('item mods', opt('--prev-items'), items, (d) => Object.keys(d).filter((k) => !k.startsWith('_')).flatMap((t) => d[t]), (r) => r.text);
compare('waystones', opt('--prev-waystones'), way, (d) => d.affixes, (r) => r.lines.join(' / '));

if (failures.length) {
  console.error(`\n${failures.length} FAILURES`);
  for (const f of failures.slice(0, 60)) console.error(`  ${f}`);
  process.exit(1);
}
console.log('\nall checks passed');
