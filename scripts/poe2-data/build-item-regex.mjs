/**
 * build-item-regex.mjs — generates src/data/poe2/itemMods.json.
 *
 *   node scripts/poe2-data/build-item-regex.mjs [--cache <dir>] [--dry]
 *
 * Source: Path of Building Community (PoE 2), src/Data/ModItem.lua and
 * src/Data/Bases/*.lua. PoB is MIT; the item text is (c) Grinding Gear Games.
 *
 * For every item type this lists each stat line that can roll on it, plus:
 *   regex  short pattern that hits this line and no other text any gear shows
 *   min    [before, after] — wrapped around a number range for "at least N"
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

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'src/data/poe2/itemMods.json');
// Pinned to PoB-PoE2 dev at the "1.0 Export (#2725)" commit, 2026-12-11. A --cache
// dir must hold src/Data from this same commit.
const PATCH = '1.0';
const SOURCE_COMMIT = 'd6633d6424df8b22258f37c9746130f0bc0a9ed8';
const RAW = `https://raw.githubusercontent.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/${SOURCE_COMMIT}/src/Data/`;
const args = process.argv.slice(2);
const cacheDir = args.includes('--cache') ? args[args.indexOf('--cache') + 1] : null;

// Label → base file, and the PoB type/subType that belongs to it.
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
  Shields: ['shield', 'Shield', (b) => !b.tags.has('buckler')],
  Bucklers: ['shield', 'Shield', (b) => b.tags.has('buckler')],
  Bows: ['bow', 'Bow'],
  Crossbows: ['crossbow', 'Crossbow'],
  Quarterstaves: ['staff', 'Staff', (b) => b.tags.has('warstaff')],
  Staves: ['staff', 'Staff', (b) => !b.tags.has('warstaff')],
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

async function read(file) {
  if (cacheDir) return fs.readFileSync(path.join(cacheDir, file), 'utf8');
  const res = await fetch(RAW + file);
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  return res.text();
}

const strings = (s) => [...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);

function parseMods(lua) {
  const mods = [];
  for (const row of lua.split('\n')) {
    const m = row.match(/^\t\["[^"]+"\] = \{ (.*)/);
    if (!m) continue;
    const body = m[1];
    const type = body.match(/type = "(\w+)"/)?.[1];
    if (type !== 'Prefix' && type !== 'Suffix') continue;
    const head = body.slice(0, body.indexOf('statOrder'));
    const keys = strings(body.match(/weightKey = \{([^}]*)/)?.[1] ?? '');
    const vals = (body.match(/weightVal = \{([^}]*)/)?.[1] ?? '').split(',').map((v) => v.trim()).filter(Boolean).map(Number);
    mods.push({
      affix: type.toUpperCase(),
      name: head.match(/affix = "([^"]*)"/)?.[1] ?? '',
      order: Number(body.match(/statOrder = \{ (\d+)/)?.[1] ?? 1e9),
      lines: strings(head.replace(/\w+ = "(?:[^"\\]|\\.)*",?/g, '')).flatMap((s) => s.split('\\n')),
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

/** A mod can roll on a base when its first matching weight key is above 0. */
const canRoll = (mod, tags) => (mod.weights.find(([k]) => tags.has(k))?.[1] ?? 0) > 0;

const mods = parseMods(await read('ModItem.lua'));
if (mods.length < 1500) throw new Error(`only ${mods.length} mods parsed — format changed?`);

// Pass 1: which lines each item type can roll, and everything gear can show.
const perType = {};
const allLines = new Map(); // template → sample tooltip lines
const otherText = new Set(STATIC_LINES);
const implicitText = new Set();
for (const [label, [file, type, filter]] of Object.entries(ITEM_TYPES)) {
  const bases = parseBases(await read(`Bases/${file}.lua`)).filter((b) => b.type === type && (!filter || filter(b)));
  if (!bases.length) throw new Error(`${label}: no bases`);
  const tagSets = [...new Map(bases.map((b) => [[...b.tags].sort().join(), b.tags])).values()];
  const rollable = mods.filter((m) => tagSets.some((t) => canRoll(m, t)));

  const lines = (perType[label] = new Map()); // template → { affix, order }
  for (const m of [...rollable].sort((x, y) => x.lines.length - y.lines.length)) {
    otherText.add(m.name);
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

// Pass 2: one pattern per line, checked against all gear. A stash search sees
// every item in the tab, not only the type picked on the page.
const problems = [];
const patterns = new Map();
for (const [text, samples] of allLines) {
  const others = [
    ...otherText,
    ...[...allLines].filter(([t]) => t !== text).flatMap(([, v]) => [...v]),
    ...[...implicitText].filter((l) => template(l) !== text).flatMap(forms),
  ];
  const regex = findPattern(text, [...samples], others);
  const min = findMin(text, [...samples], others);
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
    sourceCommit: `PathOfBuildingCommunity/PathOfBuilding-PoE2@${SOURCE_COMMIT}`,
    generatedBy: 'scripts/poe2-data/build-item-regex.mjs — do not edit by hand',
    generatedAt: new Date().toISOString().slice(0, 10),
  };
  const body = Object.entries(result).map(([k, v]) => `  ${JSON.stringify(k)}: [\n${v.map((m) => `    ${JSON.stringify(m)}`).join(',\n')}\n  ]`);
  fs.writeFileSync(OUT, `{\n  "_meta": ${JSON.stringify(meta, null, 2).replace(/\n/g, '\n  ')},\n${body.join(',\n')}\n}\n`);
  console.log(`\nwrote ${path.relative(ROOT, OUT)} (${fs.statSync(OUT).size} bytes)`);
}
