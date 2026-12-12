/**
 * build-waystone-regex.mjs — generates src/data/poe2/waystoneMods.json.
 *
 *   node scripts/poe2-data/build-waystone-regex.mjs [--cache <mods.json>] [--dry]
 *
 * Source: the repoe-fork export of the game's own mod table. The mod text is
 * (c) Grinding Gear Games. Only mods that can currently roll are listed.
 *
 * Every affix also carries reward lines ("15% more Waystones found in Area").
 * They are shared between affixes, so they are left out of `lines` and only
 * used as text a pattern must not hit.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findMin, findPattern, forms, template } from './pattern-lib.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'src/data/poe2/waystoneMods.json');
// Pinned to the repoe-fork/poe2 export of game version 1.0.0.2.4 (2026-12-12).
// A --cache file must be data/mods.json from this same commit.
const PATCH = '1.0';
const SOURCE_VERSION = '1.0.0.2.4';
const SOURCE_COMMIT = '9f756c1867074254dee86eeb2b1c000653d588ba';
const URL_MODS = `https://raw.githubusercontent.com/repoe-fork/poe2/${SOURCE_COMMIT}/data/mods.json`;
const args = process.argv.slice(2);
const cache = args.includes('--cache') ? args[args.indexOf('--cache') + 1] : null;

const REWARD = /^(\S+ more (Waystones found in Area|Magic and Rare Monsters|Rarity of Items found in this Area|Pack size)|Rare Monsters have \S+ more chance of Monster Modifiers|Monsters have \S+ more Effectiveness)$/;

const STATIC_LINES = [
  'Item Class: Waystones', 'Rarity: Normal', 'Rarity: Magic', 'Rarity: Rare',
  'Waystone (Tier 1)', 'Waystone (Tier 15)', 'Waystone Tier: 15', 'Item Level: 80', 'Revives Available: 2',
  'Waystone Drop Chance: +105% (augmented)', 'Item Rarity: +45% (augmented)', 'Monster Rarity: +36% (augmented)',
  'Monster Effectiveness: +29% (augmented)', 'Pack Size: +18% (augmented)', 'Magic Monsters: +40% (augmented)',
  'Corrupted', 'Unidentified', 'Mirrored', 'Players in Area are 45% Delirious',
  'Can be used in a Map Device, allowing you to enter a Map. Waystones can only be used once.',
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

const affixes = new Map();
const other = new Set(STATIC_LINES);
for (const mod of Object.values(table)) {
  if (!['prefix', 'suffix'].includes(mod.generation_type)) continue;
  const tags = (mod.spawn_weights ?? []).filter((w) => w.weight > 0).map((w) => w.tag);
  const regular = mod.domain === 'area' && tags.some((t) => t === 'default' || t.startsWith('map_key'));
  const desecrated = mod.domain === 'desecrated' && tags.includes('map');
  if (!regular && !desecrated) continue;
  const all = plain(mod.text).split('\n').map((l) => l.trim()).filter(Boolean);
  const lines = all.filter((l) => !REWARD.test(l));
  if (!lines.length) throw new Error(`"${mod.name}" has only reward lines — wording changed?`);
  all.filter((l) => REWARD.test(l)).forEach((l) => other.add(l));
  other.add(mod.name);
  const key = lines.map(template).join('||');
  if (!affixes.has(key)) {
    affixes.set(key, {
      affix: mod.generation_type.toUpperCase(), desecrated, lines: lines.map(template), samples: lines.map(() => new Set()),
    });
  }
  lines.forEach((l, i) => forms(l).forEach((f) => affixes.get(key).samples[i].add(f)));
}
if (affixes.size < 25) throw new Error(`only ${affixes.size} affixes — format changed?`);

const problems = [];
const out = [...affixes.values()].map((a) => {
  // Skip affixes that contain every line of this one: nothing can tell them apart.
  const covers = (b) => a.lines.every((l) => b.lines.includes(l));
  const others = [
    ...[...other].flatMap(forms),
    ...[...affixes.values()].filter((b) => !covers(b)).flatMap((b) => b.samples.flatMap((s) => [...s])),
  ];
  // An affix's lines always roll together, so one of them is enough.
  const found = a.lines
    .map((text, i) => ({ text, regex: findPattern(text, [...a.samples[i]], others), min: findMin(text, [...a.samples[i]], others) }))
    .filter((f) => f.regex)
    .sort((x, y) => x.regex.length - y.regex.length);
  if (!found.length) problems.push(`no unique pattern for "${a.lines.join(' / ')}"`);
  const min = found.find((f) => f.min)?.min;
  return { lines: a.lines, affix: a.affix, ...(a.desecrated && { desecrated: true }), regex: found[0]?.regex ?? null, ...(min && { min }) };
});
out.sort((a, b) => Number(!!a.desecrated) - Number(!!b.desecrated));
for (const a of out) console.log(`${a.affix} ${(a.regex ?? '-').padEnd(14)} ${a.lines.join(' / ')}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
if (!args.includes('--dry')) {
  const meta = {
    source: 'Game mod table via repoe-fork/poe2. Mod text (c) Grinding Gear Games.',
    patch: PATCH,
    sourceCommit: `repoe-fork/poe2@${SOURCE_COMMIT} (game version ${SOURCE_VERSION})`,
    generatedBy: 'scripts/poe2-data/build-waystone-regex.mjs — do not edit by hand',
    generatedAt: new Date().toISOString().slice(0, 10),
  };
  fs.writeFileSync(OUT, `{\n  "_meta": ${JSON.stringify(meta, null, 2).replace(/\n/g, '\n  ')},\n  "affixes": [\n${out.map((a) => `    ${JSON.stringify(a)}`).join(',\n')}\n  ]\n}\n`);
  console.log(`wrote ${path.relative(ROOT, OUT)}: ${out.length} affixes`);
}
