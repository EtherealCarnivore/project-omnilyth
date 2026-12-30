/**
 * build-item-regex.mjs — generates src/data/poe2/itemMods.json.
 *
 *   node scripts/poe2-data/build-item-regex.mjs [--cache <dir>] [--out <file>] [--dry]
 *
 * Source: Path of Building Community (PoE 2), src/Data/ModItem.lua and
 * src/Data/Bases/*.lua, at the commit in pob-source.mjs. PoB is MIT; the item
 * text is (c) Grinding Gear Games.
 *
 * For every item type this lists each stat line that can roll on it, plus:
 *   regex  short pattern that hits this line and no other text any gear shows
 *   min    [before, after] — wrapped around a number range for "at least N"
 *
 * "Text any gear shows" is: regular affixes of the listed types, their base
 * names and implicits, the fixed tooltip lines below, and the desecrated, rune /
 * soul core / idol and corruption lines (ModVeiled, ModRunes, ModCorrupted).
 * Not covered: jewels, flasks, charms, uniques, essence-only mods.
 *
 * After a rebuild run check-regex-data.mjs: it tests the written file against
 * lines it reads from the same tables by another route.
 *
 * The in-game search also reads the hidden roll range, so a tooltip line is
 * "+45(40-49) to maximum Life" (checked in-game 2026-12-10). Every pattern is
 * tested against both the plain and the ranged form of each line.
 *
 * Fails without writing if a pattern misses its own line or hits another.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findMin, findPattern, forms, template, minUsable } from './pattern-lib.mjs';
import { PATCH, SOURCE_REF, pobReader } from './pob-source.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const OUT = args.includes('--out') ? path.resolve(args[args.indexOf('--out') + 1]) : path.join(ROOT, 'src/data/poe2/itemMods.json');
// The source commit is pinned in pob-source.mjs. A --cache dir must hold
// src/Data from that same commit.
const { read } = pobReader(args.includes('--cache') ? args[args.indexOf('--cache') + 1] : null);

// Label → base files, and the PoB base type each holds. A label with several
// files is one in-game group of item classes (the three 1.0 shield classes).
const ITEM_TYPES = {
  'Body Armours': ['body', 'Body Armour'],
  Helmets: ['helmet', 'Helmet'],
  Gloves: ['gloves', 'Gloves'],
  Boots: ['boots', 'Boots'],
  Belts: ['belt', 'Belt'],
  Rings: ['ring', 'Ring'],
  Amulets: ['amulet', 'Amulet'],
  Quivers: ['quiver', 'Quiver'],
  Foci: ['focus', 'Focus'],
  Shields: [['towershield', 'Tower Shield'], ['crestshield', 'Crest Shield'], ['targe', 'Targe']],
  Bucklers: ['buckler', 'Buckler'],
  Bows: ['bow', 'Bow'],
  Crossbows: ['crossbow', 'Crossbow'],
  Quarterstaves: ['quarterstaff', 'Quarterstaff'],
  Staves: ['staff', 'Staff'],
  Traps: ['traptool', 'Trap'],
  Wands: ['wand', 'Wand'],
  Sceptres: ['sceptre', 'Sceptre'],
  Spears: ['spear', 'Spear'],
  Daggers: ['dagger', 'Dagger'],
  Talismans: ['talisman', 'Talisman'],
  Flails: ['flail', 'Flail'],
  Claws: ['claw', 'Claw'],
  'One Hand Maces': ['mace', 'One Hand Mace'],
  'Two Hand Maces': ['mace', 'Two Hand Mace'],
  'One Hand Swords': ['sword', 'One Hand Sword'],
  'Two Hand Swords': ['sword', 'Two Hand Sword'],
  'One Hand Axes': ['axe', 'One Hand Axe'],
  'Two Hand Axes': ['axe', 'Two Hand Axe'],
};

// Non-modifier tooltip text that a pattern must never hit.
const STATIC_LINES = [
  'Rarity: Normal', 'Rarity: Magic', 'Rarity: Rare', 'Rarity: Unique',
  'Quality: +20% (augmented)', 'Armour: 450 (augmented)', 'Evasion Rating: 312 (augmented)',
  'Energy Shield: 101 (augmented)', 'Block chance: 26%', 'Spirit: 100', 'Runic Ward: 80',
  'Physical Damage: 45-82 (augmented)', 'Fire Damage: 12-20', 'Cold Damage: 12-20',
  'Lightning Damage: 1-40', 'Chaos Damage: 10-15', 'Elemental Damage: 12-20 (augmented)',
  'Critical Hit Chance: 5.00%', 'Attacks per Second: 1.45', 'Reload Time: 0.80', 'Weapon Range: 1.5 metres',
  'Requires: Level 65, 55 Str, 55 Dex, 55 Int', 'Requires: Level 65, 121 (unmet) Str',
  'Sockets: S S', 'Item Level: 81', 'Corrupted', 'Mirrored', 'Unidentified', 'Sanctified', 'Fractured Item',
];

const strings = (s) => [...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);

/** Stat lines of one mod row: the bare strings before statOrder, not `key = "…"`. */
const rowLines = (body) => strings(body.slice(0, body.indexOf('statOrder')).replace(/\w+ = "(?:[^"\\]|\\.)*",?/g, '')).flatMap((s) => s.split('\\n'));

// Lines an ordinary rare can also carry without them being regular affixes. A
// pattern must not hit these either, or a search for a mod lights up items that
// only have its desecrated, socketed or corrupted look-alike.
const EXTRA_FILES = {
  'ModVeiled.lua': 200, // desecrated mods
  'ModRunes.lua': 500, // runes, soul cores, idols, abyssal eyes
  'ModCorrupted.lua': 100, // corruption enchants
};

/** A row that only rolls on jewels. Jewel text is not gear text; no jewel table is read. */
const jewelOnly = (body) => {
  const keys = strings(body.match(/weightKey = \{([^}]*)/)?.[1] ?? '');
  return keys.length > 0 && keys.every((k) => k === 'default' || k.includes('jewel'));
};

/** Every stat line in a mod table, whether rows are one-liners or nested blocks. */
function parseLines(lua) {
  const out = [];
  for (const row of lua.split('\n')) {
    const oneLine = row.match(/^\t\["[^"]+"\] = \{ (.*)/);
    if (oneLine && !jewelOnly(oneLine[1])) out.push(...rowLines(oneLine[1]));
    const bare = row.match(/^\t+"((?:[^"\\]|\\.)*)",\s*$/);
    if (bare) out.push(...bare[1].split('\\n'));
  }
  return out.filter(Boolean);
}

function parseMods(lua) {
  const mods = [];
  for (const row of lua.split('\n')) {
    const m = row.match(/^\t\["[^"]+"\] = \{ (.*)/);
    if (!m) continue;
    const body = m[1];
    const type = body.match(/type = "(\w+)"/)?.[1];
    if (type !== 'Prefix' && type !== 'Suffix') continue;
    const keys = strings(body.match(/weightKey = \{([^}]*)/)?.[1] ?? '');
    const vals = (body.match(/weightVal = \{([^}]*)/)?.[1] ?? '').split(',').map((v) => v.trim()).filter(Boolean).map(Number);
    mods.push({
      affix: type.toUpperCase(),
      name: body.slice(0, body.indexOf('statOrder')).match(/affix = "([^"]*)"/)?.[1] ?? '',
      order: Number(body.match(/statOrder = \{ (\d+)/)?.[1] ?? 1e9),
      lines: rowLines(body),
      weights: keys.map((k, i) => [k, vals[i]]),
    });
  }
  return mods;
}

function parseBases(lua) {
  return lua.split(/\nitemBases\[/).slice(1).map((b) => ({
    name: b.match(/name = "([^"]+)"/)?.[1] ?? b.match(/^"([^"]+)"/)[1],
    type: b.match(/\ttype = "([^"]+)"/)?.[1],
    tags: new Set([...(b.match(/\ttags = \{([^}]*)/)?.[1] ?? '').matchAll(/(\w+) = true/g)].map((m) => m[1])),
    implicit: (b.match(/\timplicit = "((?:[^"\\]|\\.)*)"/)?.[1] ?? '').split('\\n').filter(Boolean),
  }));
}

// Flat lightning damage rolls from 1 (a fixed 1 on low tiers, "Adds 1 to (28-32)")
// to a high top end, so a minimum on the first number finds nothing useful. For
// these lines the minimum applies to the second number.
const MIN_ON_SECOND = /^Adds # to # Lightning /;

/** A mod can roll on a base when its first matching weight key is above 0. */
const canRoll = (mod, tags) => (mod.weights.find(([k]) => tags.has(k))?.[1] ?? 0) > 0;

// Mods the game has and PoB's table at the pinned commit does not. `id` is the
// game's mod id. The build says when PoB lists the line; delete the entry then.
const NOT_IN_POB = [
  // GGG 1.0.1 notes (pathofexile2.com/community/post/24252): two Puppet Master mods
  // enabled in the core Sceptre pool. Game mod table via repoe-fork (export of
  // 2026-12-28, client 1.0.1.2.2): suffix, spawn tag `sceptre`, levels 55 and 75.
  { id: 'PuppetMasterChance1', affix: 'SUFFIX', tag: 'sceptre', order: 9447, line: '(20-35)% Surpassing Chance to gain a Puppet Master stack whenever you use a Command Skill' },
  { id: 'PuppetMasterChance2', affix: 'SUFFIX', tag: 'sceptre', order: 9447, line: '(36-50)% Surpassing Chance to gain a Puppet Master stack whenever you use a Command Skill' },
];

const mods = parseMods(await read('ModItem.lua'));
if (mods.length < 1500) throw new Error(`only ${mods.length} mods parsed — format changed?`);
const added = [];
const fromPob = [...mods];
for (const extra of NOT_IN_POB) {
  const inPob = fromPob.some((m) => m.lines.some((l) => template(l) === template(extra.line)) && m.weights.some(([k, v]) => k === extra.tag && v > 0));
  if (inPob) {
    console.log(`NOT_IN_POB: PoB now lists ${extra.id} — delete the entry`);
    continue;
  }
  mods.push({ affix: extra.affix, name: '', order: extra.order, lines: [extra.line], weights: [[extra.tag, 1]] });
  added.push(extra.id);
}

// Pass 1: which lines each item type can roll, and everything gear can show.
const perType = {};
const allLines = new Map(); // template → sample tooltip lines
const otherText = new Set(STATIC_LINES);
const implicitText = new Set();
for (const [label, spec] of Object.entries(ITEM_TYPES)) {
  const bases = [];
  for (const [file, type] of Array.isArray(spec[0]) ? spec : [spec]) {
    const found = parseBases(await read(`Bases/${file}.lua`)).filter((b) => b.type === type);
    if (!found.length) throw new Error(`${label}: no "${type}" bases in Bases/${file}.lua`);
    bases.push(...found);
  }
  const tagSets = [...new Map(bases.map((b) => [[...b.tags].sort().join(), b.tags])).values()];
  const rollable = mods.filter((m) => tagSets.some((t) => canRoll(m, t)));

  const lines = (perType[label] = new Map()); // template → { affix, order }
  for (const m of [...rollable].sort((x, y) => x.lines.length - y.lines.length)) {
    if (m.name) otherText.add(m.name);
    for (const l of m.lines) {
      const key = template(l);
      if (!lines.has(key)) lines.set(key, { affix: m.affix, order: m.order });
      if (!allLines.has(key)) allLines.set(key, new Set());
      forms(l).forEach((f) => allLines.get(key).add(f));
    }
  }
  otherText.add(`Item Class: ${label}`);
  for (const b of bases) {
    otherText.add(b.name);
    b.implicit.forEach((l) => implicitText.add(l));
  }
}

const extraLines = new Map(); // template → sample tooltip lines
for (const [file, atLeast] of Object.entries(EXTRA_FILES)) {
  const lines = parseLines(await read(file));
  if (lines.length < atLeast) throw new Error(`${file}: only ${lines.length} lines parsed — format changed?`);
  for (const l of lines) {
    const key = template(l);
    if (!extraLines.has(key)) extraLines.set(key, new Set());
    forms(l).forEach((f) => extraLines.get(key).add(f));
  }
  console.log(`${file}: ${lines.length} lines`);
}

// Pass 2: one pattern per line, checked against all gear. A stash search sees
// every item in the tab, not only the type picked on the page. A line with the
// same wording as the one searched for (an implicit, a rune) is that mod too.
const problems = [];
const patterns = new Map();
for (const [text, samples] of allLines) {
  const others = [
    ...otherText,
    ...[...allLines].filter(([t]) => t !== text).flatMap(([, v]) => [...v]),
    ...[...implicitText].filter((l) => template(l) !== text).flatMap(forms),
    ...[...extraLines].filter(([t]) => t !== text).flatMap(([, v]) => [...v]),
  ];
  const regex = findPattern(text, [...samples], others);
  const min = findMin(text, [...samples], others, { nth: MIN_ON_SECOND.test(text) ? 1 : 0, valueTail: true });
  if (!regex) problems.push(`no unique pattern for "${text}"`);
  if (!min && text.includes('#') && minUsable([...samples])) problems.push(`no min pattern for "${text}"`);
  patterns.set(text, { regex, ...(min && { min }) });
}
console.log(`${patterns.size} distinct lines, longest pattern ${Math.max(...[...patterns.values()].map((p) => p.regex?.length ?? 0))}`);

const result = {};
for (const [label, lines] of Object.entries(perType)) {
  result[label] = [...lines.entries()]
    .sort(([, x], [, y]) => x.order - y.order)
    .map(([text, { affix }]) => ({ text, affix, ...patterns.get(text) }));
}

if (problems.length) {
  console.error(`\n${problems.length} problems:\n${problems.join('\n')}`);
  process.exit(1);
}
if (!args.includes('--dry')) {
  const meta = {
    source: 'Path of Building Community (PoE 2), src/Data/ModItem.lua + Bases (MIT). Item text (c) Grinding Gear Games.',
    patch: PATCH,
    sourceCommit: SOURCE_REF,
    ...(added.length && { addedFromGameTable: `${added.join(', ')} (repoe-fork/poe2 mod table; not in PoB at this commit)` }),
    generatedBy: 'scripts/poe2-data/build-item-regex.mjs — do not edit by hand',
    generatedAt: new Date().toISOString().slice(0, 10),
  };
  const body = Object.entries(result).map(([k, v]) => `  ${JSON.stringify(k)}: [\n${v.map((m) => `    ${JSON.stringify(m)}`).join(',\n')}\n  ]`);
  fs.writeFileSync(OUT, `{\n  "_meta": ${JSON.stringify(meta, null, 2).replace(/\n/g, '\n  ')},\n${body.join(',\n')}\n}\n`);
  console.log(`\nwrote ${path.relative(ROOT, OUT)} (${fs.statSync(OUT).size} bytes)`);
}
