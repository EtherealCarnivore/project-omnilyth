#!/usr/bin/env node
/*
 * build-file-names.mjs — generate src/data/poe2/buildFileNames.json: the
 * names behind the ids in a `.build` file.
 *
 *   node scripts/poe2-data/build-file-names.mjs [--cache <dir>] [--repoe-cache <dir>] [--dry]
 *
 * Source 1: Path of Building Community (PoE 2), src/Data/Gems.lua and
 * src/Data/Uniques/*.lua (MIT, see THIRD_PARTY_LICENSES.md), at the commit in
 * pob-source.mjs. Item text is (c) Grinding Gear Games. --cache is a copy of
 * src/Data from that commit.
 *
 * Source 2, only for what PoB lacks: the repoe-fork export of the game files
 * (skill_gems, uniques). PoB lists a gem once somebody has written its skill
 * template and a unique once its mods are confirmed, so it trails each patch.
 * The game files also hold gems nobody can have; see `inGame` below for what
 * is taken. --repoe-cache is a folder with version.txt, skill_gems.min.json
 * and uniques.min.json.
 *
 * Output: { source, patch, date, gems: { "SkillGemIceNova": "Ice Nova" }, uniques: [name],
 *           extra: { <source>: { gems: [key], uniques: [name] } } }
 * `extra` says which entries did not come from PoB; everything else did.
 * Gems are keyed by the last part of their path, because files use both
 * "Metadata/Items/Gem/…" and "Metadata/Items/Gems/…" for the same gem.
 * Passives and ascendancies aren't here; they come from the passive tree.
 *
 * A gem is listed under the game's id for it (PoB `gameId`). PoB's own table
 * key differs for most supports ("SkillGemBlindSupport" for the game's
 * "SupportGemBlind"); it is kept as a second key because older files carry it.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PATCH, SOURCE_REF, pobReader } from './pob-source.mjs';

const argv = process.argv.slice(2);
const arg = (flag) => (argv.includes(flag) ? argv[argv.indexOf(flag) + 1] : null);
const pob = pobReader(arg('--cache'));
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../src/data/poe2/buildFileNames.json');

// repoe-fork publishes only its latest export. Check version.txt, and that the
// counts below still look right, before changing this.
const REPOE_VERSION = '1.0.1.2.2';
const REPOE_URL = 'https://repoe-fork.github.io/poe2/';
const repoeCache = arg('--repoe-cache');
const repoe = async (file) => {
  if (repoeCache) return readFileSync(path.join(repoeCache, file), 'utf8');
  const res = await fetch(REPOE_URL + file);
  if (!res.ok) throw new Error(`repoe-fork ${file}: HTTP ${res.status}`);
  return res.text();
};

// Names the game gives to things that are not gems a player has.
const PLACEHOLDER = /\[DNT|^Coming Soon$|^Removed Skill$|^Playtest /i;
const NO_SKILL = new Set(['DoLiterallyNothingPlayer', 'UnusablePlayer']);
// Skills granted by an ascendancy passive, a unique, or a mod that triggers them.
const GRANTED = /^(SkillGemAscendancy|UniqueSkillGem|SkillGemTriggered)/;
// Not cuttable and not in a family above, but in the patch notes as a live skill.
// Checked on poe2db.tw, 2026-12-30.
const CHECKED = new Set([
  'SkillGemAbyssalLivingBomb', // Untether, from The Master's Reach; 1.0.0c "can all now be supported by Spell Cascade"
  'SkillGemGraveCommand', // His Grave Command; 1.0.0 "now causes the bound Undead Minion to gain more Damage"
  'SupportGemDreamersKnell', // Dreamer's Knell (lineage); 1.0.0 "dealing 40-125% of Weapon Damage at level 20"
]);
/**
 * Whether a gem from the game files is one a player can have in this patch.
 * The export marks every gem "released", so that flag decides nothing. What
 * does: the gem can be cut from an uncut gem (it has a gemcutting category and
 * level), or it is a granted skill. Gems the game has removed keep their row
 * but lose the category, which leaves them out, as it should: a file that
 * still lists one deserves the "not in our gem list" note.
 */
const inGame = (id, g) =>
  g.base_item.release_state === 'released' &&
  !PLACEHOLDER.test(g.base_item.display_name) &&
  !g.grants_skills.some((s) => NO_SKILL.has(s)) &&
  ((g.crafting_types?.length > 0 && g.crafting_level > 0) || GRANTED.test(id) || CHECKED.has(id));
// A unique PoB and repoe-fork both lack. Checked on poe2db.tw, 2026-12-30.
const CHECKED_UNIQUES = [
  'Goldshaper', // 1.0.1 "Enabled the Unique Mace Goldshaper to drop"
];

const isReal = (name) => name && !PLACEHOLDER.test(name);
const last = (id) => id.split('/').pop();

// ---- gems ----
const byKey = new Map();
const clashes = [];
const add = (key, name) => {
  if (!byKey.has(key)) byKey.set(key, name);
  else if (byKey.get(key) !== name) clashes.push(`${key}: "${byKey.get(key)}" kept, "${name}" dropped`);
};
const gems = (await pob.read('Gems.lua')).split(/\n\t\["/).slice(1).map((block) => ({
  tableKey: block.slice(0, block.indexOf('"')),
  name: block.match(/\n\t\tname = "((?:[^"\\]|\\.)*)"/)?.[1],
  gameId: block.match(/\n\t\tgameId = "([^"]+)"/)?.[1],
}));
if (gems.length < 1000) throw new Error(`only ${gems.length} gems parsed — format changed?`);
const noId = gems.filter((g) => !g.gameId);
if (noId.length) throw new Error(`${noId.length} gems without gameId, e.g. ${noId[0].tableKey}`);

const named = gems.filter((g) => isReal(g.name));
for (const g of named) add(last(g.gameId), g.name);
const gameKeys = byKey.size;
for (const g of named) add(last(g.tableKey), g.name);

// ---- uniques ----
const uniques = new Set();
for (const file of await pob.list('Uniques')) {
  // Each item is a [[ … ]] block; its first line is the name.
  for (const m of (await pob.read(`Uniques/${file}`)).matchAll(/\[\[\r?\n([^\r\n]+)/g)) uniques.add(m[1].trim());
}
// Jewels with too many variants to write out are assembled in code:
//   local x = { "Name", "Base", … }  …  table.insert(data.uniques.generated, table.concat(x, "\n"))
const generated = await pob.read('Uniques/Special/Generated.lua');
for (const m of generated.matchAll(/table\.insert\(data\.uniques\.generated, table\.concat\((\w+),/g)) {
  const name = generated.match(new RegExp(`local ${m[1]} = \\{\\s*"([^"]+)"`))?.[1];
  if (!name) throw new Error(`Generated.lua: no name for "${m[1]}" — format changed?`);
  uniques.add(name);
}
if (uniques.size < 300) throw new Error(`only ${uniques.size} uniques parsed — format changed?`);
const pobKeys = byKey.size;
const pobUniques = [...uniques].filter(isReal).length;

// ---- what PoB lacks, from the game files ----
const version = (await repoe('version.txt')).trim();
if (version !== REPOE_VERSION) throw new Error(`repoe-fork is at ${version}, this script was checked against ${REPOE_VERSION}`);
const gameGems = Object.values(JSON.parse(await repoe('skill_gems.min.json')));
if (gameGems.length < 1000) throw new Error(`only ${gameGems.length} gems in repoe-fork — format changed?`);
const fromGame = { gems: [], uniques: [] };
let leftOut = 0;
for (const g of gameGems) {
  const id = last(g.base_item.id);
  if (byKey.has(id)) continue;
  if (!inGame(id, g)) {
    leftOut++;
    continue;
  }
  add(id, g.base_item.display_name.replace(/ Support$/, ''));
  fromGame.gems.push(id);
}
const gameUniques = Object.values(JSON.parse(await repoe('uniques.min.json')));
if (gameUniques.length < 300) throw new Error(`only ${gameUniques.length} uniques in repoe-fork — format changed?`);
for (const u of gameUniques) {
  if (uniques.has(u.name) || !isReal(u.name) || u.is_alternate_art) continue;
  uniques.add(u.name);
  fromGame.uniques.push(u.name);
}
const checkedUniques = CHECKED_UNIQUES.filter((name) => !uniques.has(name));
for (const name of checkedUniques) uniques.add(name);

const out = {
  source: `${SOURCE_REF} (MIT), src/Data/Gems.lua + Uniques; entries under "extra" from the source named there`,
  patch: PATCH,
  date: new Date().toISOString().slice(0, 10),
  gems: Object.fromEntries([...byKey].sort(([a], [b]) => (a < b ? -1 : 1))),
  uniques: [...uniques].filter(isReal).sort(),
  extra: {
    [`repoe-fork/poe2 ${version} (game files), skill_gems + uniques`]: { gems: fromGame.gems.sort(), uniques: fromGame.uniques.sort() },
    'poe2db.tw, checked 2026-12-30': { gems: [], uniques: checkedUniques },
  },
};
console.log(`${gems.length} gems in PoB, ${gems.length - named.length} unnamed or [DNT] skipped`);
console.log(`PoB: ${pobKeys} gem keys (${gameKeys} game ids + ${pobKeys - gameKeys} PoB table keys), ${pobUniques} uniques`);
console.log(`repoe-fork ${version}: +${fromGame.gems.length} gems, +${fromGame.uniques.length} uniques; ${leftOut} gem ids left out (placeholder, removed or unconfirmed)`);
console.log(`poe2db: +${checkedUniques.length} uniques`);
console.log(`${byKey.size} gem keys, ${out.uniques.length} uniques`);
if (clashes.length) console.log(`${clashes.length} keys with two names:\n  ${clashes.join('\n  ')}`);
if (!argv.includes('--dry')) {
  writeFileSync(OUT, `${JSON.stringify(out)}\n`);
  console.log(`Wrote ${path.basename(OUT)}`);
}
