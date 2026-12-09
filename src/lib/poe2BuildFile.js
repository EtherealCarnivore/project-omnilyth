/*
 * poe2BuildFile.js — read and write the passive part of a PoE 2 `.build`
 * file (GGG Build Planner JSON; spec in
 * .claude/knowledge/poe2/cached/passive-tree-formats.md §2).
 *
 * The promise: a file goes in, the user edits the tree, and the file that
 * comes out is the same file with only the passive changes. Everything that
 * isn't a passive (name, description, skills, inventory_slots, unknown
 * keys, key order) is written back as it was read, and passive entries the
 * user didn't touch keep their exact form (bare string or object, level
 * interval, notes).
 *
 * Respec plans: `level_interval` splits passives into level bands. The
 * planner shows the end state (entries with no interval, a single start
 * level, or a band reaching level 100). Entries in earlier bands aren't
 * shown and are written back untouched.
 *
 * Passive ids are the tree's string ids (`strength89`), not node hashes.
 * There is no class field: the class comes from `ascendancy`, or from the
 * start node the passives connect to.
 * weapon_set: 0 / absent = shared, 1 = set 1, 2 = set 2 (inferred; the docs
 * only say "0 to 2").
 * Attribute choices have no field; GGG's example writes them as
 * additional_text ("Strength +5 is recommended"), which we read and write.
 */

import { connectedSet } from './poe2Tree/graph.js';

const ATTR_WORDS = { str: /strength/i, dex: /dexterity/i, int: /intelligence/i };
const ATTR_TEXT = {
  str: '<m>{<red>{Strength +5 is recommended}}',
  dex: '<m>{<green>{Dexterity +5 is recommended}}',
  int: '<m>{<blue>{Intelligence +5 is recommended}}',
};

const entryId = (e) => (typeof e === 'string' ? e : e && typeof e === 'object' ? e.id : null);

function inEndState(e) {
  if (typeof e === 'string' || !e || e.level_interval == null) return true;
  const li = e.level_interval;
  if (typeof li === 'number') return true;
  if (Array.isArray(li) && li.length === 2) return Number(li[1]) >= 100;
  return true;
}

function attributeFromText(text) {
  if (typeof text !== 'string' || !/\+?\s*5/.test(text)) return null;
  const hits = Object.entries(ATTR_WORDS).filter(([, re]) => re.test(text)).map(([k]) => k);
  return hits.length === 1 ? hits[0] : null;
}

/** Work out the class from the ascendancy id, or from the start node the passives touch. */
function resolveClass(tree, ascId, hashes) {
  if (ascId) {
    for (let ci = 0; ci < tree.classes.length; ci++) {
      const ai = tree.classes[ci].ascendancies.findIndex((a) => a && a.id === ascId);
      if (ai >= 0) return { classIndex: ci, ascIndex: ai + 1, guessed: false };
    }
  }
  // No (known) ascendancy: pick the class whose start node the passives connect to best.
  let best = null;
  for (let ci = 0; ci < tree.classes.length; ci++) {
    const cls = tree.classes[ci];
    if (cls.start == null) continue;
    const ctx = { cls, asc: null, startHash: cls.start, ascArea: null, ascStartHash: null };
    const reach = connectedSet(tree, ctx, new Set([cls.start, ...hashes])).size;
    if (!best || reach > best.reach) best = { classIndex: ci, reach };
  }
  return best ? { classIndex: best.classIndex, ascIndex: 0, guessed: true } : null;
}

/**
 * Parse a .build file's text. Returns
 * { doc, classIndex, ascIndex, classGuessed, allocated: Set, weaponSets: Map,
 *   attributes: Map, order: [hash], warnings }
 * `doc` is the parsed JSON, kept whole for export.
 */
export function parseBuildFile(tree, text) {
  let doc;
  try {
    doc = JSON.parse(String(text).replace(/^﻿/, ''));
  } catch (e) {
    throw new Error(`This file isn't valid JSON (${e.message}).`);
  }
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw new Error("This file isn't a .build file (expected a JSON object).");
  const warnings = [];
  if (typeof doc.name !== 'string') warnings.push('The file has no "name"; the game requires one. One will be added on export.');
  const passives = Array.isArray(doc.passives) ? doc.passives : [];
  if (doc.passives != null && !Array.isArray(doc.passives)) warnings.push('"passives" is not a list; it was ignored.');

  const allocated = new Set();
  const weaponSets = new Map();
  const attributes = new Map();
  const order = [];
  const unknown = [];
  let hiddenBands = 0;

  for (const e of passives) {
    const id = entryId(e);
    if (!id) {
      warnings.push('A passive entry has no id; it was kept in the file but not shown.');
      continue;
    }
    const hash = tree.byStringId.get(id);
    if (hash == null) {
      unknown.push(id);
      continue;
    }
    if (!inEndState(e)) {
      hiddenBands++;
      continue;
    }
    const n = tree.nodes.get(hash);
    if (n.t === 'start' || n.t === 'ascStart') continue;
    if (!allocated.has(hash)) order.push(hash);
    allocated.add(hash);
    if (typeof e === 'object') {
      if (e.weapon_set === 1 || e.weapon_set === 2) weaponSets.set(hash, e.weapon_set);
      const attr = n.t === 'attribute' ? attributeFromText(e.additional_text) : null;
      if (attr && tree.attributeChoices[attr]) attributes.set(hash, tree.attributeChoices[attr]);
    }
  }

  if (unknown.length) {
    warnings.push(`${unknown.length} passive id${unknown.length === 1 ? '' : 's'} aren't in the ${tree.version} tree (${unknown.slice(0, 4).join(', ')}${unknown.length > 4 ? ', …' : ''}). They stay in the file but can't be shown.`);
  }
  if (hiddenBands) {
    warnings.push(`${hiddenBands} passive${hiddenBands === 1 ? ' belongs' : 's belong'} to an earlier level band of a respec plan. The tree shows the final setup; those entries are kept in the file unchanged.`);
  }

  const cls = resolveClass(tree, typeof doc.ascendancy === 'string' ? doc.ascendancy : null, [...allocated]);
  if (!cls) throw new Error("Couldn't work out the class for this build.");
  if (doc.ascendancy && cls.guessed) warnings.push(`Ascendancy "${doc.ascendancy}" isn't in the ${tree.version} tree; the class was worked out from the passives.`);
  else if (cls.guessed) warnings.push(`The file has no ascendancy, so the class (${tree.classes[cls.classIndex].name}) was worked out from the passives. Change it if that's wrong.`);

  return { doc, classIndex: cls.classIndex, ascIndex: cls.ascIndex, classGuessed: cls.guessed, allocated, weaponSets, attributes, order, warnings };
}

/**
 * Write planner state back into a .build document. Pass the `doc` from
 * parseBuildFile to keep everything else in the file; omit it to start a
 * new file. Returns the JSON text.
 */
export function serializeBuildFile(tree, state, { doc = null, name = null, link = null } = {}) {
  const { classIndex, ascIndex, allocated, weaponSets = new Map(), attributes = new Map(), order = [] } = state;
  const out = doc ? { ...doc } : {};
  if (typeof out.name !== 'string') out.name = name || `${tree.classes[classIndex].name} passive tree`;
  if (!doc && link) out.link = link;

  const asc = ascIndex > 0 ? tree.classes[classIndex].ascendancies[ascIndex - 1] : null;
  if (asc) out.ascendancy = asc.id;
  else delete out.ascendancy;

  const attrKey = (hash) => Object.entries(tree.attributeChoices).find(([, h]) => h === attributes.get(hash))?.[0] ?? null;

  const desired = new Set([...allocated].filter((h) => {
    const n = tree.nodes.get(h);
    return n && n.t !== 'start' && n.t !== 'ascStart';
  }));
  const written = new Set();
  const passives = [];

  for (const e of Array.isArray(doc?.passives) ? doc.passives : []) {
    const id = entryId(e);
    const hash = id != null ? tree.byStringId.get(id) : undefined;
    // Unknown ids, id-less entries and earlier respec bands: keep exactly.
    if (hash == null || !inEndState(e)) {
      passives.push(e);
      continue;
    }
    if (!desired.has(hash) || written.has(hash)) continue; // removed in the planner (or a duplicate)
    written.add(hash);
    passives.push(updateEntry(e, hash));
  }
  const rest = [...order.filter((h) => desired.has(h)), ...desired];
  for (const hash of rest) {
    if (written.has(hash)) continue;
    written.add(hash);
    passives.push(updateEntry(tree.nodes.get(hash).i, hash));
  }
  out.passives = passives;
  return JSON.stringify(out, null, 4);

  function updateEntry(e, hash) {
    const ws = weaponSets.get(hash) || 0;
    const attr = attrKey(hash);
    const obj = typeof e === 'string' ? { id: e } : { ...e };
    const before = JSON.stringify(obj);
    if (ws) obj.weapon_set = ws;
    else if (obj.weapon_set) delete obj.weapon_set;
    if (attr) {
      if (attributeFromText(obj.additional_text) !== attr) obj.additional_text = ATTR_TEXT[attr];
    } else if (attributeFromText(obj.additional_text) && tree.nodes.get(hash).t === 'attribute') {
      delete obj.additional_text;
    }
    // Untouched entries keep their original form, including bare strings.
    if (JSON.stringify(obj) === before) return e;
    return Object.keys(obj).length === 1 ? obj.id : obj;
  }
}
