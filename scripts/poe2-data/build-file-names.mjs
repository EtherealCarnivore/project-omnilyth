#!/usr/bin/env node
/*
 * build-file-names.mjs — generate src/data/poe2/buildFileNames.json: the
 * names behind the ids in a `.build` file.
 *
 *   node scripts/poe2-data/build-file-names.mjs [--sha <commit>]
 *
 * Source: the pruned tables in chesler410/poe2-build-forge (MIT, see
 * THIRD_PARTY_LICENSES.md), pinned to a commit. Bump the commit after a patch.
 *
 * Output: { source, date, gems: { "SkillGemIceNova": "Ice Nova" }, uniques: [name] }
 * Gems are keyed by the last part of their path, because files use both
 * "Metadata/Items/Gem/…" and "Metadata/Items/Gems/…" for the same gem.
 * Passives and ascendancies aren't here; they come from the passive tree.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2);
const SHA = argv.includes('--sha') ? argv[argv.indexOf('--sha') + 1] : 'b89db93d40'; // 2026-07-11, PoE 2 0.5 data
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../src/data/poe2/buildFileNames.json');

async function table(file) {
  const res = await fetch(`https://raw.githubusercontent.com/chesler410/poe2-build-forge/${SHA}/packages/core/data/pruned/${file}`);
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  return res.json();
}

const [labels, skillGems, uniques] = await Promise.all(['gem_labels.json', 'skill_gems.json', 'uniques.json'].map(table));
const isReal = (name) => name && !/\[DNT/i.test(name);

const byKey = new Map();
const add = (id, name) => {
  const key = id.split('/').pop();
  if (isReal(name) && !byKey.has(key)) byKey.set(key, name);
};
for (const [id, name] of Object.entries(labels)) add(id, name);
for (const [id, gem] of Object.entries(skillGems)) add(id, gem.name);

const out = {
  source: `chesler410/poe2-build-forge@${SHA} (MIT)`,
  date: new Date().toISOString().slice(0, 10),
  gems: Object.fromEntries([...byKey].sort(([a], [b]) => (a < b ? -1 : 1))),
  uniques: [...new Set(Object.values(uniques).map((u) => u.name).filter(isReal))].sort(),
};
writeFileSync(OUT, `${JSON.stringify(out)}\n`);
console.log(`Wrote ${path.basename(OUT)}: ${byKey.size} gems, ${out.uniques.length} uniques`);
