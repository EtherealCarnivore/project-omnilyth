/*
 * poe2BuildCheck.js — checks a `.build` file against GGG's published format
 * (https://www.pathofexile.com/developer/docs/game) and, when the tables are
 * passed in, against the passive tree and the gem / unique lists.
 *
 * Reading the file goes through the planner's own parser (poe2BuildFile.js)
 * and markup grammar (poe2Markup.js), so the checker and the planner agree.
 *
 *   error    not valid in the published format
 *   warning  valid, but probably a mistake
 *   info     worth knowing
 *
 * Ids missing from our tables are warnings, never errors: the tables can be a
 * patch behind the game.
 */
import { buildStages, lostChoices, parseBuildFile, readBuildDoc } from './poe2BuildFile.js';
import { reusedIdWarning } from './poe2Tree/treeChanges.js';
import { classContext, initialAllocation, pointTotals, validate } from './poe2Tree/graph.js';
import { gemName, isKnownGem, slotName } from './poe2BuildNames.js';
import { parseMarkup } from './poe2Markup.js';

const KEYS = {
  build: ['name', 'author', 'link', 'description', 'ascendancy', 'passives', 'skills', 'inventory_slots'],
  passive: ['id', 'level_interval', 'weapon_set', 'additional_text'],
  skill: ['id', 'level_interval', 'additional_text', 'support_skills'],
  support: ['id', 'level_interval', 'additional_text'],
  slot: ['inventory_id', 'slot_x', 'slot_y', 'level_interval', 'unique_name', 'additional_text'],
};

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const isUint = (v) => Number.isInteger(v) && v >= 0;
const kindOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'a list' : typeof v === 'object' ? 'an object' : `a ${typeof v}`);
const short = (v) => (String(v).length > 70 ? `${String(v).slice(0, 69)}…` : String(v));
const some = (list, n = 5) => `${list.slice(0, n).join(', ')}${list.length > n ? `, and ${list.length - n} more` : ''}`;
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** "line 12, column 5" for a JSON error, when the browser says where it is. */
function jsonErrorPlace(text) {
  try {
    JSON.parse(text);
  } catch (e) {
    const at = /position (\d+)/.exec(e.message);
    if (!at) return '';
    const before = text.slice(0, Number(at[1])).split('\n');
    return ` Look at line ${before.length}, column ${before[before.length - 1].length + 1}.`;
  }
  return '';
}

/**
 * Check a file. `tree` (buildTree) and `names` (loadBuildNames) are optional.
 * Returns { doc, issues: [{ severity, path, message }], counts, notes:
 * [{ path, label, text }] }; `doc` is null when the file can't be read.
 */
export function checkBuildFile(text, { tree = null, names = null } = {}) {
  const issues = [];
  const notes = [];
  // A broken note can hold thousands of the same mistake: say each once per field.
  const said = new Set();
  const add = (severity, path, message) => {
    const key = `${severity}|${path}|${message}`;
    if (said.has(key)) return;
    said.add(key);
    issues.push({ severity, path, message });
  };
  const done = (doc) => ({
    doc,
    issues,
    notes,
    counts: { error: issues.filter((i) => i.severity === 'error').length, warning: issues.filter((i) => i.severity === 'warning').length, info: issues.filter((i) => i.severity === 'info').length },
  });

  let doc;
  try {
    doc = readBuildDoc(text);
  } catch (e) {
    if (!e.message.startsWith("This file isn't valid JSON")) add('error', '', e.message);
    else add('error', '', e.message.replace(/ in JSON at position \d+( \(line \d+ column \d+\))?/, '') + jsonErrorPlace(String(text).replace(/^\uFEFF/, '')));
    return done(null);
  }

  // ─── fields ───────────────────────────────────────────────────────────────
  const unknownKeys = (obj, allowed, path) => {
    for (const k of Object.keys(obj)) if (!allowed.includes(k)) add('warning', path ? `${path}.${k}` : k, `"${k}" isn't a field in the .build format.`);
  };
  const optionalString = (obj, key, path) => {
    if (!(key in obj)) return false;
    if (typeof obj[key] === 'string') return true;
    add('error', path, `"${key}" must be text, not ${kindOf(obj[key])}.`);
    return false;
  };
  const markup = (obj, key, path, label) => {
    const at = path ? `${path}.${key}` : key;
    if (!optionalString(obj, key, at)) return;
    parseMarkup(obj[key], (problem) => add('warning', at, `${problem} It will show as plain text.`));
    if (obj[key].trim()) notes.push({ path: at, label, text: obj[key] });
  };
  const levels = (obj, path) => {
    if (!('level_interval' in obj)) return;
    const v = obj.level_interval;
    const at = `${path}.level_interval`;
    const pair = Array.isArray(v) ? v : [v];
    if (pair.length > 2 || !pair.length || (Array.isArray(v) && v.length !== 2) || !pair.every(isUint)) {
      add('error', at, '"level_interval" must be a start level, or [first, last].');
      return;
    }
    if (pair.length === 2 && pair[0] > pair[1]) add('error', at, `The first level (${pair[0]}) is after the last (${pair[1]}).`);
    if (Math.max(...pair) > 100) add('warning', at, `Level ${Math.max(...pair)} is above the level cap of 100.`);
  };
  /** Shared handling of "a string id, or an object with an id". Returns the object form or null. */
  const entry = (el, path, what) => {
    const obj = typeof el === 'string' ? { id: el } : el;
    if (!isObject(obj)) {
      add('error', path, `A ${what} must be an id or an object, not ${kindOf(el)}.`);
      return null;
    }
    if (typeof obj.id !== 'string' || !obj.id.trim()) {
      add('error', `${path}.id`, `This ${what} has no "id".`);
      return null;
    }
    return obj;
  };
  const list = (key) => {
    if (!(key in doc)) return [];
    if (Array.isArray(doc[key])) return doc[key];
    add('error', key, `"${key}" must be a list, not ${kindOf(doc[key])}.`);
    return [];
  };

  if (typeof doc.name !== 'string') add('error', 'name', 'name' in doc ? `"name" must be text, not ${kindOf(doc.name)}.` : 'The build needs a "name".');
  else if (!doc.name.trim()) add('warning', 'name', 'The build name is empty.');
  optionalString(doc, 'author', 'author');
  if (optionalString(doc, 'link', 'link') && doc.link && !/^https?:\/\//i.test(doc.link)) add('warning', 'link', '"link" should be a full web address starting with https://.');
  optionalString(doc, 'ascendancy', 'ascendancy');
  markup(doc, 'description', '', 'Description');
  if ('items' in doc) add('warning', 'items', 'Gear is listed under "items". The current format calls this "inventory_slots"; rename it or the gear may not show.');
  unknownKeys(doc, [...KEYS.build, 'items'], '');

  list('passives').forEach((el, i) => {
    const path = `passives[${i}]`;
    const p = entry(el, path, 'passive');
    if (!p) return;
    levels(p, path);
    if (p.weapon_set === 3) add('warning', `${path}.weapon_set`, '"weapon_set" is 3. GGG\'s format only lists 0, 1 and 2, so the game may not read it.');
    else if ('weapon_set' in p && ![0, 1, 2].includes(p.weapon_set)) add('error', `${path}.weapon_set`, '"weapon_set" must be 0, 1 or 2.');
    markup(p, 'additional_text', path, tree?.nodes.get(tree.byStringId.get(p.id))?.n || p.id);
    unknownKeys(p, KEYS.passive, path);
  });

  const unknownGems = new Set();
  const gem = (p, path) => {
    if (!/^Metadata\/Items\/Gems?\//i.test(p.id)) add('warning', `${path}.id`, `"${short(p.id)}" doesn't look like a gem id (Metadata/Items/Gems/…).`);
    else if (names && !isKnownGem(names, p.id)) unknownGems.add(p.id.split('/').pop());
  };
  list('skills').forEach((el, i) => {
    const path = `skills[${i}]`;
    const s = entry(el, path, 'skill');
    if (!s) return;
    gem(s, path);
    levels(s, path);
    markup(s, 'additional_text', path, gemName(names, s.id));
    unknownKeys(s, KEYS.skill, path);
    if (!('support_skills' in s)) return;
    if (!Array.isArray(s.support_skills)) {
      add('error', `${path}.support_skills`, `"support_skills" must be a list, not ${kindOf(s.support_skills)}.`);
      return;
    }
    s.support_skills.forEach((x, j) => {
      const at = `${path}.support_skills[${j}]`;
      const sup = entry(x, at, 'support');
      if (!sup) return;
      gem(sup, at);
      levels(sup, at);
      markup(sup, 'additional_text', at, gemName(names, sup.id));
      unknownKeys(sup, KEYS.support, at);
    });
  });

  list('inventory_slots').forEach((el, i) => {
    const path = `inventory_slots[${i}]`;
    if (!isObject(el)) {
      add('error', path, `A gear entry must be an object, not ${kindOf(el)}.`);
      return;
    }
    if (typeof el.inventory_id !== 'string') add('error', `${path}.inventory_id`, 'This gear entry has no "inventory_id".');
    for (const k of ['slot_x', 'slot_y']) if (k in el && !isUint(el[k])) add('error', `${path}.${k}`, `"${k}" must be a whole number.`);
    levels(el, path);
    if (optionalString(el, 'unique_name', `${path}.unique_name`) && names && el.unique_name && !names.uniques.includes(el.unique_name)) {
      add('info', `${path}.unique_name`, `"${short(el.unique_name)}" isn't in our list of uniques. Check the spelling.`);
    }
    markup(el, 'additional_text', path, slotName(el.inventory_id));
    unknownKeys(el, KEYS.slot, path);
  });

  if (unknownGems.size) add('warning', 'skills', `${count(unknownGems.size, 'gem id')} not in our gem list: ${some([...unknownGems])}. They may be new, or misspelled.`);

  // ─── the tree itself ──────────────────────────────────────────────────────
  if (tree && Array.isArray(doc.passives) && doc.passives.length) {
    try {
      const build = parseBuildFile(tree, text);
      if (build.unknown.length) add('warning', 'passives', `${count(build.unknown.length, 'passive id')} not in the ${tree.version} tree: ${some(build.unknown)}.`);
      const reused = reusedIdWarning(new Set(doc.passives.map((e) => (typeof e === 'string' ? e : e?.id))));
      if (reused) add('warning', 'passives', reused);
      for (const { passive, choice } of lostChoices(tree, doc)) add('warning', 'passives', `"${short(choice)}" is no longer a choice on ${passive} in the ${tree.version} tree.`);
      if (doc.ascendancy && build.classGuessed) add('warning', 'ascendancy', `"${short(doc.ascendancy)}" isn't an ascendancy in the ${tree.version} tree.`);
      const ctx = classContext(tree, build.classIndex, build.ascIndex);
      const taken = new Set([...initialAllocation(ctx), ...build.allocated]);
      const stages = buildStages(doc);
      const at = stages.length > 1 ? ` at level ${stages[stages.length - 1].to}` : '';
      // Passives we don't know may be what joins the rest up, so say nothing then.
      const blind = build.unknown.length > 0 || (doc.ascendancy && build.classGuessed);
      if (blind) add('info', 'passives', `Connections weren't checked: the file has content that isn't in the ${tree.version} tree. That's normal for builds from another patch.`);
      const loose = blind ? [] : [...new Set(validate(tree, ctx, taken).map((p) => p.hash))].map((h) => tree.nodes.get(h)?.n || tree.nodes.get(h)?.i);
      if (loose.length) add('warning', 'passives', `${count(loose.length, 'passive')} not connected to the ${ctx.cls.name} start${at} in the ${tree.version} tree: ${some(loose)}.`);
      const pts = pointTotals(tree, taken, build.weaponSets);
      if (pts.used > pts.max) add('warning', 'passives', `Uses ${pts.used} passive points${at}; a character has ${pts.max}.`);
      if (pts.asc > pts.ascMax) add('warning', 'passives', `Uses ${pts.asc} ascendancy points${at}; a character has ${pts.ascMax}.`);
      for (const [n, used] of [[1, pts.set1], [2, pts.set2], [3, pts.set3]]) {
        const max = n === 3 ? pts.set3Max : pts.setMax;
        if (used > max) add('warning', 'passives', `Weapon set ${n} uses ${used} points${at}; the limit is ${max}.`);
      }
    } catch (e) {
      add('warning', 'passives', e.message);
    }
  }
  return done(doc);
}
