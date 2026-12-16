#!/usr/bin/env node
/*
 * build-armour-base-attributes.js: build src/data/armourBaseAttributes.js.
 *
 * The Item Regex page's Magic mode keys its affix pools by attribute variant
 * ("Body Armours (int)", "Shields (str, int)", ...; see magicItemGroups in
 * src/data/magicItemMods.js). This maps every armour / shield base name listed
 * in src/data/itemBases.js (categories Body Armours, Gloves, Boots, Helmets,
 * Shields) to its attribute variant.
 *
 * Two independent sources, both pinned to a commit SHA:
 *   RePoE (repoe-fork)  data/base_items.json        tags: str_armour, dex_int_armour, str_shield, ...
 *   Path of Building    src/Data/Bases/<slot>.lua   tags = { str_dex_armour = true, ... }
 *
 * Only CONFIRMED rows ship: both sources name the base, each resolves it to a
 * single attribute variant, and the two agree. Everything else (disagreement,
 * missing from a source, no single variant e.g. str_dex_int / ward-only, or a
 * name shared by several variants like Two-Toned Boots) is left out of the
 * map and listed in the console report; the page then falls back to the
 * category with a visible note.
 *
 * Never hand-edit the output; re-run this instead.
 *
 * Usage:
 *   node scripts/item-data/build-armour-base-attributes.js [--dry]
 *        [--repoe-sha <sha>] [--pob-sha <sha>] [--src <dir>]
 *   --src <dir>  read base_items.json + {body,gloves,boots,helmet,shield}.lua
 *                from a local directory instead of fetching (same SHAs are
 *                still written to the header, so pass the ones you fetched).
 *   Resolve fresh SHAs with:
 *     git ls-remote https://github.com/repoe-fork/repoe-fork.github.io refs/heads/master
 *     git ls-remote https://github.com/PathOfBuildingCommunity/PathOfBuilding refs/heads/master
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { basetypes } from '../../src/data/itemBases.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../../src/data/armourBaseAttributes.js');

const args = process.argv.slice(2);
const arg = (name, def) => (args.includes(name) ? args[args.indexOf(name) + 1] : def);
const dry = args.includes('--dry');
const REPOE_SHA = arg('--repoe-sha', '7ce1b533388639f5147fb0eb74c965e4204d1e2d');
const POB_SHA = arg('--pob-sha', '55021d35f0c4c60a34a5abc3408966fe219a4174');
const SRC_DIR = arg('--src', null);

const REPOE_URL = `https://raw.githubusercontent.com/repoe-fork/repoe-fork.github.io/${REPOE_SHA}/data/base_items.json`;
const POB_URL = (f) => `https://raw.githubusercontent.com/PathOfBuildingCommunity/PathOfBuilding/${POB_SHA}/src/Data/Bases/${f}.lua`;

// itemBases.js category -> RePoE item_class + PoB file
const CATEGORIES = {
  'Body Armours': { repoeClass: 'Body Armour', pobFile: 'body' },
  Gloves: { repoeClass: 'Gloves', pobFile: 'gloves' },
  Boots: { repoeClass: 'Boots', pobFile: 'boots' },
  Helmets: { repoeClass: 'Helmet', pobFile: 'helmet' },
  Shields: { repoeClass: 'Shield', pobFile: 'shield' },
};

// Tag -> variant string used inside the magicItemGroups key "<Category> (<variant>)".
// str_dex_int_* deliberately absent: no single affix pool exists for it.
const TAG_RE = /^(str|dex|int|str_dex|str_int|dex_int)_(armour|shield)$/;
const variantFromTags = (tags) => {
  const v = new Set();
  for (const t of tags) {
    const m = TAG_RE.exec(t);
    if (m) v.add(m[1].replace('_', ', '));
  }
  return [...v];
};

async function load(name, url) {
  if (SRC_DIR) return readFileSync(path.join(SRC_DIR, name), 'utf8');
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  const text = await res.text();
  if (/^\s*<(!doctype|html)/i.test(text)) throw new Error(`${url} returned HTML, not data`);
  return text;
}

// RePoE: name -> Set(variant) per item_class. Prefer released entries; a name
// whose released entries resolve to >1 variant is ambiguous.
function parseRepoe(json) {
  const data = JSON.parse(json);
  const out = {}; // class -> name -> {released:Set, all:Set, rawTags:[]}
  for (const v of Object.values(data)) {
    if (!v || !v.name) continue;
    const c = (out[v.item_class] ??= {});
    const e = (c[v.name] ??= { released: new Set(), all: new Set(), rawTags: new Set() });
    const vars = variantFromTags(v.tags || []);
    for (const t of v.tags || []) if (/_(armour|shield)$/.test(t) && t !== 'body_armour') e.rawTags.add(t);
    for (const x of vars) {
      e.all.add(x);
      if (v.release_state === 'released') e.released.add(x);
    }
    if (!vars.length) e.all.add('(none)');
    if (!vars.length && v.release_state === 'released') e.released.add('(none)');
  }
  return out;
}

// PoB: name -> {variants, rawTags}
function parsePob(lua) {
  const out = {};
  const re = /itemBases\["([^"]+)"\]\s*=\s*\{([\s\S]*?)\n\}/g;
  let m;
  while ((m = re.exec(lua))) {
    const tagBlock = /tags\s*=\s*\{([^}]*)\}/.exec(m[2]);
    const tags = tagBlock ? [...tagBlock[1].matchAll(/(\w+)\s*=\s*true/g)].map((x) => x[1]) : [];
    // A name can appear more than once (e.g. several versions of one base):
    // merge every entry's variants so a name with two variants stays ambiguous.
    const e = (out[m[1]] ||= { variants: [], rawTags: [] });
    const vars = variantFromTags(tags);
    for (const v of vars.length ? vars : ['(none)']) if (!e.variants.includes(v)) e.variants.push(v);
    for (const t of tags.filter((t) => /_(armour|shield)$/.test(t) && t !== 'body_armour')) {
      if (!e.rawTags.includes(t)) e.rawTags.push(t);
    }
  }
  if (!Object.keys(out).length) throw new Error('PoB parse yielded zero bases');
  return out;
}

const one = (set) => {
  const arr = [...set].filter((x) => x !== '(none)');
  return set.size === 1 && arr.length === 1 ? arr[0] : null;
};

async function main() {
  const repoe = parseRepoe(await load('base_items.json', REPOE_URL));
  const map = {};
  const report = { confirmed: 0, disagree: [], unmapped: [] };
  const perVariant = {};

  for (const [cat, { repoeClass, pobFile }] of Object.entries(CATEGORIES)) {
    const pob = parsePob(await load(`${pobFile}.lua`, POB_URL(pobFile)));
    const entry = basetypes.find((b) => b.name === cat);
    if (!entry) throw new Error(`itemBases.js has no category ${cat}`);
    const rc = repoe[repoeClass] || {};
    for (const name of entry.items) {
      const r = rc[name];
      const p = pob[name];
      const rv = r ? one(r.released.size ? r.released : r.all) : null;
      const pv = p && p.variants.length === 1 && p.variants[0] !== '(none)' ? p.variants[0] : null;
      const note = `RePoE=${r ? [...(r.released.size ? r.released : r.all)].join('|') + ` [${[...r.rawTags].join(',')}]` : 'absent'}; PoB=${p ? (p.variants.join('|') || '(none)') + ` [${p.rawTags.join(',')}]` : 'absent'}`;
      if (rv && pv && rv === pv) {
        map[name] = rv;
        report.confirmed++;
        perVariant[`${cat} (${rv})`] = (perVariant[`${cat} (${rv})`] || 0) + 1;
      } else if (rv && pv) {
        report.disagree.push(`${cat} / ${name}: ${note}`);
      } else {
        report.unmapped.push(`${cat} / ${name}: ${note}`);
      }
    }
  }

  const fetched = new Date().toISOString().slice(0, 10);
  const body = Object.entries(map)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join('\n');
  const file = `// GENERATED by scripts/item-data/build-armour-base-attributes.js. Do not hand-edit; re-run the script.
// ${fetched}: armour/shield base name -> attribute variant (the "<variant>" in magicItemGroups keys "<Category> (<variant>)").
// Only bases where both sources agree on a single variant are listed (${report.confirmed} rows); unlisted bases
// (Two-Toned Boots, str/dex/int and ward bases, ...) fall back to the category in the Item Regex page.
// Sources (PoE 1, item data (c) Grinding Gear Games):
//   RePoE base_items.json  repoe-fork/repoe-fork.github.io @ ${REPOE_SHA}
//   Path of Building Data/Bases/{body,gloves,boots,helmet,shield}.lua  PathOfBuildingCommunity/PathOfBuilding @ ${POB_SHA}
// Base list: src/data/itemBases.js (3.28-era).
export const armourBaseAttributes = {
${body}
};
`;

  console.log(`confirmed: ${report.confirmed}`);
  console.log(`disagreements (${report.disagree.length}):`);
  report.disagree.forEach((l) => console.log('  ' + l));
  console.log(`unmapped (${report.unmapped.length}):`);
  report.unmapped.forEach((l) => console.log('  ' + l));
  console.log('per variant:');
  Object.entries(perVariant).sort().forEach(([k, n]) => console.log(`  ${k}: ${n}`));

  if (report.confirmed === 0) throw new Error('zero confirmed rows: refusing to write');
  if (dry) return;
  writeFileSync(OUT, file);
  console.log(`wrote ${path.relative(process.cwd(), OUT)} (${Buffer.byteLength(file)} bytes)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
