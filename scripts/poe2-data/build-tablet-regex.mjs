/**
 * build-tablet-regex.mjs — generates src/data/poe2/tabletMods.json.
 *
 *   node scripts/poe2-data/build-tablet-regex.mjs [--cache <mods.min.json>] [--dry]
 *
 * Source: the repoe-fork export of the game's own mod table (domain "tablet").
 * The mod text is (c) Grinding Gear Games. Only mods that can currently roll
 * are listed. A mod belongs to the tablet type its spawn tag names; "general"
 * mods roll on every tablet.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findMin, findPattern, forms, template } from './pattern-lib.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'src/data/poe2/tabletMods.json');
const URL_MODS = 'https://repoe-fork.github.io/poe2/mods.min.json';
// The patch the export was made from. repoe-fork publishes only its latest
// export, so check its version.txt before changing this.
//   1.0.1: export of client 1.0.1.2.3.
const PATCH = '1.0.1';
const args = process.argv.slice(2);
const cache = args.includes('--cache') ? args[args.indexOf('--cache') + 1] : null;

// Spawn tag → tablet type, in the order the page lists them. The name is the
// base item's first word ("Breach Tablet"); Irradiated Tablets roll general mods only.
const TYPES = [
  { id: 'Breach', tag: 'tower_augment_breach' },
  { id: 'Expedition', tag: 'tower_augment_expedition' },
  { id: 'Delirium', tag: 'tower_augment_delirium' },
  { id: 'Ritual', tag: 'tower_augment_ritual' },
  { id: 'Abyss', tag: 'tower_augment_abyss' },
  { id: 'Temple', tag: 'tower_augment_incursion' },
  { id: 'Overseer', tag: 'tower_augment_map_boss' },
  { id: 'Irradiated', tag: null },
];
const typeOfTag = (tag) => (tag === 'default' ? 'General' : TYPES.find((t) => t.tag === tag)?.id);

const STATIC_LINES = [
  'Item Class: Tablet', 'Rarity: Normal', 'Rarity: Magic', 'Rarity: Rare', 'Rarity: Unique',
  ...TYPES.map((t) => `${t.id} Tablet`), 'Item Level: 80', 'Corrupted', 'Unidentified', 'Mirrored',
  'Can be used in a completed Tower on the Atlas to influence surrounding Maps. Tablets are consumed when placed into a Tower.',
];

let table;
if (cache) {
  table = JSON.parse(fs.readFileSync(cache, 'utf8'));
} else {
  const res = await fetch(URL_MODS);
  if (!res.ok) throw new Error(`mods: HTTP ${res.status}`);
  table = await res.json();
}

/** "[Waystone|Waystones]" → "Waystones" */
const plain = (t) => (t ?? '').replace(/\[([^\]|]*\|)?([^\]]*)\]/g, '$2');
const linesOf = (mod) => plain(mod.text).split('\n').map((l) => l.trim()).filter(Boolean);

const affixes = new Map();
const other = new Set(STATIC_LINES);
for (const mod of Object.values(table)) {
  if (mod.domain !== 'tablet') continue;
  const lines = linesOf(mod);
  const tags = (mod.spawn_weights ?? []).filter((w) => w.weight > 0).map((w) => w.tag);
  const types = [...new Set(tags.map(typeOfTag).filter(Boolean))];
  if (!['prefix', 'suffix'].includes(mod.generation_type) || types.length === 0) {
    // Implicits, unique tablet lines and mods that no longer roll: text a pattern must not hit.
    lines.forEach((l) => other.add(l));
    if (mod.name) other.add(mod.name);
    continue;
  }
  if (types.length > 1) throw new Error(`"${mod.name}" rolls on ${types.join(' and ')} — one type expected`);
  if (!lines.length) continue;
  other.add(mod.name);
  const key = lines.map(template).join('||');
  if (affixes.has(key)) throw new Error(`"${lines.join(' / ')}" is listed twice`);
  affixes.set(key, {
    affix: mod.generation_type.toUpperCase(), type: types[0], lines: lines.map(template), samples: lines.map((l) => forms(l)),
  });
}
if (affixes.size < 60) throw new Error(`only ${affixes.size} affixes — format changed?`);

const problems = [];
const own = new Set([...affixes.values()].flatMap((a) => a.lines));
const out = [...affixes.values()].map((a) => {
  const others = [
    // A unique tablet can carry a line worded like a regular one; nothing can tell those apart.
    ...[...other].filter((l) => !own.has(template(l))).flatMap(forms),
    ...[...affixes.values()].filter((b) => b !== a).flatMap((b) => b.samples.flat()),
  ];
  const found = a.lines
    .map((text, i) => ({ regex: findPattern(text, a.samples[i], others), min: findMin(text, a.samples[i], others) }))
    .filter((f) => f.regex)
    .sort((x, y) => x.regex.length - y.regex.length);
  if (!found.length) problems.push(`no unique pattern for "${a.lines.join(' / ')}"`);
  const min = found.find((f) => f.min)?.min;
  return { lines: a.lines, affix: a.affix, type: a.type, regex: found[0]?.regex ?? null, ...(min && { min }) };
});
const order = ['General', ...TYPES.map((t) => t.id)];
out.sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type) || a.affix.localeCompare(b.affix));
for (const a of out) console.log(`${a.type.padEnd(10)} ${a.affix} ${(a.regex ?? '-').padEnd(16)} ${a.lines.join(' / ')}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
if (!args.includes('--dry')) {
  const meta = {
    source: 'Game mod table via repoe-fork/poe2. Mod text (c) Grinding Gear Games.',
    patch: PATCH,
    generatedBy: 'scripts/poe2-data/build-tablet-regex.mjs — do not edit by hand',
    generatedAt: new Date().toISOString().slice(0, 10),
  };
  const types = TYPES.map((t) => t.id);
  fs.writeFileSync(OUT, `{\n  "_meta": ${JSON.stringify(meta, null, 2).replace(/\n/g, '\n  ')},\n  "types": ${JSON.stringify(types)},\n  "affixes": [\n${out.map((a) => `    ${JSON.stringify(a)}`).join(',\n')}\n  ]\n}\n`);
  console.log(`wrote ${path.relative(ROOT, OUT)}: ${out.length} affixes`);
}
