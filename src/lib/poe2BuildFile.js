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
 * Levelling plans: `level_interval` gives entries a level range, so one file
 * can hold a different tree for every stretch of levels. buildStages() lists
 * those stretches. The planner edits the last one; the earlier ones can be
 * viewed, and edits to the last one leave them as they were.
 *
 * Repeated ids: real files list the same passive more than once (once per
 * level range, or once shared and once per weapon set). A passive with any
 * untagged entry is shared; only one listed solely under set 1 or set 2
 * belongs to that set. Counted this way every file checked stays within the
 * game's 25 weapon-set points. Repeats are kept on export.
 * Entries with no id are kept as written but shape nothing; the one
 * exception is an entry holding only a level range or weapon set, which
 * names nothing and is dropped on export.
 *
 * Passive ids are the tree's string ids (`strength89`), not node hashes.
 * There is no class field: the class comes from `ascendancy`, or from the
 * start node the passives connect to.
 * weapon_set: 0 / absent = shared, 1 = set 1, 2 = set 2. The format stops
 * there, so passives put on Manifold Master's third set can't be written; a
 * file that has a 3 anyway keeps it.
 * Attribute choices have no field; GGG's example writes them as
 * additional_text ("Strength +5 is recommended"), which we read and write.
 * Options that aren't passives of their own (`f.vo`) have no id either: they go
 * into their parent's additional_text as a line "Choice: <option>".
 */

import { connectedSet } from './poe2Tree/graph.js';
import { plainText } from './poe2Markup.js';
import { reusedIdWarning } from './poe2Tree/treeChanges.js';

const ATTR_TEXT = {
  str: '<m>{<red>{Strength +5 is recommended}}',
  dex: '<m>{<green>{Dexterity +5 is recommended}}',
  int: '<m>{<blue>{Intelligence +5 is recommended}}',
};

// The sentence above, with or without its tags, anywhere in a note.
const ATTR_LINE = /<m>\{<\w+>\{(strength|dexterity|intelligence) \+?5 is recommended\}\}|<\w+>\{(strength|dexterity|intelligence) \+?5 is recommended\}|(strength|dexterity|intelligence) \+?5 is recommended/gi;
// A note that is nothing but the attribute: "Strength", "+5 Dexterity".
const ATTR_ONLY = /^(?:\+?5 )?(strength|dexterity|intelligence)(?: \+?5)?$/i;
const ATTR_KEY = { strength: 'str', dexterity: 'dex', intelligence: 'int' };

const CHOICE_LINE = /^Choice: (.+)$/m;
const bare = (s) => plainText(s.replace(/\[([^\]|]+)\|([^\]]+)\]/g, '$2').replace(/\[([^\]]+)\]/g, '$1')).replace(/\s+/g, ' ').trim();
const choiceLabel = (n) => (n.f.vo === 2 ? n.n : n.s.map(bare).join(' / '));
const optionsOf = (tree, hash) => (tree.adj.get(hash) || []).filter((h) => tree.nodes.get(h).f?.vo && tree.nodes.get(h).f.p === hash);
// Options that have become passives with an id of their own since the file was
// written (the Pathfinder's doors in 1.0.1). New files list them by id.
const promotedOf = (tree, hash) => (tree.adj.get(hash) || []).filter((h) => {
  const n = tree.nodes.get(h);
  return n.i && n.f?.mco && !n.f.vo && n.f.p === hash;
});

const choiceLine = (text) => (typeof text === 'string' ? CHOICE_LINE.exec(text)?.[1].trim() : null) || null;

/** The option a note picks for this passive, or null. */
function choiceFromText(tree, hash, text) {
  const line = choiceLine(text);
  if (!line) return null;
  return optionsOf(tree, hash).find((h) => choiceLabel(tree.nodes.get(h)) === line)
    ?? promotedOf(tree, hash).find((h) => tree.nodes.get(h).n === line)
    ?? null;
}

/** "Choice:" lines that name nothing this passive offers: [{ passive, choice }]. */
export function lostChoices(tree, doc) {
  const out = [];
  for (const e of listOf(doc?.passives)) {
    const hash = tree.byStringId.get(entryId(e));
    const line = hash != null && e && typeof e === 'object' ? choiceLine(e.additional_text) : null;
    if (!line || choiceFromText(tree, hash, e.additional_text) != null) continue;
    if (!optionsOf(tree, hash).length && !promotedOf(tree, hash).length) continue; // the author's own words
    out.push({ passive: tree.nodes.get(hash).n || entryId(e), choice: line });
  }
  return out;
}

const entryId = (e) => (typeof e === 'string' ? e : e && typeof e === 'object' ? e.id : null);

// An entry with no id and nothing but a level range or weapon set: no passive, no note,
// so there is nothing to keep ({} is what the planner's first 1.0 exports wrote for blank placeholders).
const EMPTY_KEYS = new Set(['level_interval', 'weapon_set']);
const isEmptyEntry = (e) => Boolean(e) && typeof e === 'object' && !Array.isArray(e) && Object.keys(e).every((k) => EMPTY_KEYS.has(k));

const LEVEL_CAP = 100;
// Far above any real file (the largest seen is 53 KB);
// beyond this a file can only be broken or built to hang the page.
const MAX_CHARS = 1_000_000;
const MAX_DEPTH = 64;
const listOf = (v) => (Array.isArray(v) ? v : []);

/** [first, last] level an entry applies to. A single number is a start level. */
export function levelRange(e) {
  const li = e && typeof e === 'object' ? e.level_interval : null;
  if (Number.isFinite(li)) return [Math.max(1, Math.ceil(li)), LEVEL_CAP];
  if (Array.isArray(li) && li.length === 2 && li.every(Number.isFinite)) return [Math.max(1, Math.ceil(li[0])), Math.min(LEVEL_CAP, Math.floor(li[1]))];
  return [1, LEVEL_CAP];
}

/** First level as the file writes it (GGG's own example starts ranges at 0). */
const rawStart = (e) => {
  const li = e && typeof e === 'object' ? e.level_interval : null;
  return Array.isArray(li) ? li[0] : typeof li === 'number' ? li : 1;
};

const activeAt = (e, level) => {
  const [from, to] = levelRange(e);
  return from <= level && level <= to;
};

/**
 * The stretches of levels over which the file's passive list stays the same:
 * [{ from, to }], lowest first, at least one. Empty stretches before the
 * first passive are left out; plans that stop early (last range ends at 90)
 * end there.
 */
export function buildStages(doc) {
  // Only entries that name a passive shape the plan; a level range alone changes no passive.
  const ranges = listOf(doc?.passives).filter((e) => entryId(e) && typeof e === 'object' && e.level_interval != null).map(levelRange).filter(([from, to]) => from <= to); // a reversed range never applies
  const end = ranges.length ? Math.max(...ranges.map((r) => r[1])) : LEVEL_CAP;
  const starts = new Set([1]);
  for (const [from, to] of ranges) {
    if (from <= end) starts.add(from);
    if (to < end) starts.add(to + 1);
  }
  const sorted = [...starts].sort((a, b) => a - b);
  const stages = sorted.map((from, i) => ({ from, to: i + 1 < sorted.length ? sorted[i + 1] - 1 : end }));
  // A plan that starts at level 65 has nothing to show before it.
  const first = stages.findIndex((st) => listOf(doc?.passives).some((e) => entryId(e) && activeAt(e, st.to)));
  return first > 0 ? stages.slice(first) : stages;
}

const lastStage = (doc) => {
  const stages = buildStages(doc);
  return stages[stages.length - 1];
};

/** Skills, supports or gear entries that apply somewhere within a stage. */
export function inStage(e, stage) {
  if (!stage) return true;
  const [from, to] = levelRange(e);
  return from <= stage.to && to >= stage.from;
}

/**
 * The passives a document gives at one level:
 * { allocated: Set, weaponSets: Map, attributes: Map, order: [hash] }.
 */
export function passivesAt(tree, doc, level) {
  const allocated = new Set();
  const sets = new Map();
  const attributes = new Map();
  for (const e of listOf(doc?.passives)) {
    const hash = tree.byStringId.get(entryId(e));
    if (hash == null || !activeAt(e, level)) continue;
    const n = tree.nodes.get(hash);
    if (n.t === 'start' || n.t === 'ascStart') continue;
    allocated.add(hash);
    if (!sets.has(hash)) sets.set(hash, new Set());
    sets.get(hash).add(!n.a && typeof e === 'object' && [1, 2, 3].includes(e.weapon_set) ? e.weapon_set : 0);
    const attr = n.t === 'attribute' && typeof e === 'object' ? attributeFromText(e.additional_text) : null;
    if (attr && tree.attributeChoices[attr] && !attributes.has(hash)) attributes.set(hash, tree.attributeChoices[attr]);
  }
  for (const e of listOf(doc?.passives)) {
    const hash = tree.byStringId.get(entryId(e));
    if (!allocated.has(hash) || !activeAt(e, level) || optionsOf(tree, hash).some((h) => allocated.has(h))) continue;
    const option = choiceFromText(tree, hash, e.additional_text);
    if (option) allocated.add(option);
  }
  // Some exporters list a multiple-choice option without its parent.
  for (const hash of [...allocated]) {
    const f = tree.nodes.get(hash).f;
    if (f?.mco && tree.nodes.has(Number(f.p))) allocated.add(Number(f.p));
  }
  const weaponSets = new Map();
  for (const [hash, s] of sets) if (s.size === 1 && !s.has(0)) weaponSets.set(hash, [...s][0]);
  return { allocated, weaponSets, attributes, order: [...allocated] };
}

/** The attribute a note picks, or null. Other mentions of an attribute are just the author's words. */
function attributeFromText(text) {
  if (typeof text !== 'string') return null;
  const only = ATTR_ONLY.exec(plainText(text).trim());
  if (only) return ATTR_KEY[only[1].toLowerCase()];
  const hits = new Set([...text.matchAll(ATTR_LINE)].map((m) => ATTR_KEY[(m[1] || m[2] || m[3]).toLowerCase()]));
  return hits.size === 1 ? [...hits][0] : null;
}

/** A note with its attribute pick set or cleared, keeping whatever else the author wrote. */
function withAttribute(text, attr) {
  if (attributeFromText(text) === attr) return text;
  const line = attr ? ATTR_TEXT[attr] : '';
  if (typeof text !== 'string' || !text.trim() || ATTR_ONLY.test(plainText(text).trim())) return line;
  let placed = false;
  const swapped = text.replace(ATTR_LINE, () => {
    if (placed) return '';
    placed = true;
    return line;
  });
  return (placed ? swapped : `${text}\n${line}`).trim();
}

/** Work out the class from the ascendancy id, or from the start node the passives touch. */
function resolveClass(tree, ascId, hashes) {
  if (ascId) {
    for (let ci = 0; ci < tree.classes.length; ci++) {
      const ai = tree.classes[ci].ascendancies.findIndex((a) => a && a.id === ascId);
      if (ai >= 0) return { classIndex: ci, ascIndex: ai + 1, guessed: false };
    }
  }
  // No (known) ascendancy: pick the class whose start node the passives connect
  // to best. Classes share starts in pairs; of a pair, one that's playable in
  // this tree (has ascendancies) wins, and `twin` names the other if it is too.
  const playable = (c) => c.ascendancies.some(Boolean);
  let best = null;
  let twin = null;
  for (let ci = 0; ci < tree.classes.length; ci++) {
    const cls = tree.classes[ci];
    if (cls.start == null) continue;
    const ctx = { cls, asc: null, startHash: cls.start, ascArea: null, ascStartHash: null };
    const reach = connectedSet(tree, ctx, new Set([cls.start, ...hashes])).size;
    if (!best || reach > best.reach) {
      best = { classIndex: ci, reach, cls };
      twin = null;
    } else if (reach === best.reach && cls.start === best.cls.start) {
      if (!playable(best.cls)) best = { classIndex: ci, reach, cls };
      else if (playable(cls)) twin = cls.name;
    }
  }
  return best ? { classIndex: best.classIndex, ascIndex: 0, guessed: true, twin } : null;
}

/** Notes the file attaches to passives at one level: Map(hash → markup text). */
export function passiveNotes(tree, doc, level) {
  const notes = new Map();
  for (const e of listOf(doc?.passives)) {
    if (!e || typeof e !== 'object' || typeof e.additional_text !== 'string' || !e.additional_text.trim() || !activeAt(e, level)) continue;
    const hash = tree.byStringId.get(e.id);
    if (hash != null && !notes.has(hash)) notes.set(hash, e.additional_text);
  }
  return notes;
}

/** Counts brackets outside strings, so nothing recursive ever sees such a file. */
function tooDeep(json) {
  let depth = 0;
  let inString = false;
  for (let i = 0; i < json.length; i++) {
    const c = json[i];
    if (inString) {
      if (c === '\\') i++;
      else if (c === '"') inString = false;
    } else if (c === '"') inString = true;
    else if (c === '[' || c === '{') {
      if (++depth > MAX_DEPTH) return true;
    } else if (c === ']' || c === '}') depth--;
  }
  return false;
}

/** Parse .build text to its JSON document, or throw with a readable message. */
export function readBuildDoc(text) {
  const json = String(text).replace(/^\uFEFF/, '');
  if (json.length > MAX_CHARS) throw new Error('This file is too big to be a .build file.');
  if (tooDeep(json)) throw new Error("This file is nested too deeply to be a .build file.");
  let doc;
  try {
    doc = JSON.parse(json);
  } catch (e) {
    throw new Error(`This file isn't valid JSON (${e.message}).`);
  }
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw new Error("This file isn't a .build file (expected a JSON object).");
  return doc;
}

/** Passive ids in the document that this tree doesn't have. */
export function unknownPassives(tree, doc) {
  const ids = listOf(doc?.passives).map(entryId).filter((id) => id && !tree.byStringId.has(id));
  return [...new Set(ids)];
}

/**
 * Parse a .build file's text. Returns
 * { doc, classIndex, ascIndex, classGuessed, allocated: Set, weaponSets: Map,
 *   attributes: Map, order: [hash], stages, unknown: [id], warnings }
 * `doc` is the parsed JSON, kept whole for export. The passives are those of
 * the last stage.
 */
export function parseBuildFile(tree, text) {
  const doc = readBuildDoc(text);
  const warnings = [];
  if (typeof doc.name !== 'string') warnings.push('The file has no "name"; the game requires one. One will be added on export.');
  if (doc.passives != null && !Array.isArray(doc.passives)) warnings.push('"passives" is not a list; it was ignored.');
  const noId = listOf(doc.passives).filter((e) => !entryId(e));
  const empty = noId.filter(isEmptyEntry).length;
  const kept = noId.length - empty;
  if (kept) warnings.push(`${kept} passive ${kept === 1 ? 'entry has' : 'entries have'} no id; kept in the file but not shown.`);
  if (empty) warnings.push(`${empty} passive ${empty === 1 ? 'entry names' : 'entries name'} no passive and ${empty === 1 ? 'holds' : 'hold'} nothing else, so ${empty === 1 ? "it'll" : "they'll"} be left out when you export.`);

  const stages = buildStages(doc);
  const view = passivesAt(tree, doc, stages[stages.length - 1].to);

  const unknown = unknownPassives(tree, doc);
  if (unknown.length) {
    warnings.push(`${unknown.length} passive${unknown.length === 1 ? " isn't" : "s aren't"} in the ${tree.version} tree (${unknown.slice(0, 4).join(', ')}${unknown.length > 4 ? ', …' : ''}). They stay in the file but can't be shown.`);
  }

  const reused = reusedIdWarning(new Set(listOf(doc.passives).map(entryId)));
  if (reused) warnings.push(reused);
  for (const { passive, choice } of lostChoices(tree, doc)) {
    warnings.push(`"${choice}" is no longer a choice on ${passive} in the ${tree.version} tree, so it was left out.`);
  }

  const cls = resolveClass(tree, typeof doc.ascendancy === 'string' ? doc.ascendancy : null, [...view.allocated]);
  if (!cls) throw new Error("Couldn't work out the class for this build.");
  if (doc.ascendancy && cls.guessed) warnings.push(`Ascendancy "${doc.ascendancy}" isn't in the ${tree.version} tree; the class was worked out from the passives.`);
  else if (cls.guessed && !view.allocated.size) warnings.push("The file has no ascendancy or passives, so check the class.");
  else if (cls.guessed) warnings.push(`The file has no ascendancy, so the class was worked out from the passives: ${tree.classes[cls.classIndex].name}${cls.twin ? `, though ${cls.twin} starts in the same place` : ''}. Change it if that's wrong.`);

  return { doc, classIndex: cls.classIndex, ascIndex: cls.ascIndex, classGuessed: cls.guessed, ...view, stages, unknown, warnings };
}

/**
 * Write planner state back into a .build document. Pass the `doc` from
 * parseBuildFile to keep everything else in the file; omit it to start a
 * new file. `name` sets the build name. Returns the JSON text.
 *
 * Only passives that differ from what the document says for its last stage
 * are touched, and only for that stage: an entry that also covers earlier
 * levels is cut short at the stage instead of being changed or dropped.
 *
 * After a switch to a class with another start, nothing the file says about
 * passives applies any more, so the earlier stages go too.
 */
export function serializeBuildFile(tree, state, { doc = null, name = null, link = null } = {}) {
  const { classIndex, ascIndex, allocated, weaponSets = new Map(), attributes = new Map(), order = [] } = state;
  const out = doc ? { ...doc } : {};
  if (name) out.name = name;
  else if (typeof out.name !== 'string') out.name = `${tree.classes[classIndex].name} passive tree`;
  if (!doc && link) out.link = link;

  const stage = lastStage(doc);
  const before = passivesAt(tree, doc, stage.to);
  const was = doc ? resolveClass(tree, doc.ascendancy, [...before.allocated]) : null;
  const newStart = was != null && before.allocated.size > 0 && tree.classes[was.classIndex].start !== tree.classes[classIndex].start;

  const asc = ascIndex > 0 ? tree.classes[classIndex].ascendancies[ascIndex - 1] : null;
  const docAscKnown = was != null && !was.guessed;
  if (asc) out.ascendancy = asc.id;
  else if (docAscKnown || newStart) delete out.ascendancy; // an ascendancy this tree doesn't know stays as it was
  const newAsc = docAscKnown && doc.ascendancy !== asc?.id;

  const desired = new Set([...allocated].filter((h) => {
    const n = tree.nodes.get(h);
    return n && n.i && n.t !== 'start' && n.t !== 'ascStart' && !n.f?.vo && (weaponSets.get(h) !== 3 || before.weaponSets.get(h) === 3);
  }));
  const setOf = (hash) => (tree.nodes.get(hash).a ? 0 : weaponSets.get(hash) || 0);
  const optionIn = (set, hash) => optionsOf(tree, hash).find((h) => set.has(h)) ?? null;
  const optionChanged = (hash) => optionIn(allocated, hash) !== optionIn(before.allocated, hash);
  const setChanged = (hash) => setOf(hash) !== (before.weaponSets.get(hash) || 0);
  const attrChanged = (hash) => (attributes.get(hash) ?? null) !== (before.attributes.get(hash) ?? null);

  // A passive can be listed more than once, each time with its own note. Its
  // entries become one when it changes, so that one gets every note.
  const notesOf = new Map();
  for (const e of listOf(doc?.passives)) {
    const hash = tree.byStringId.get(entryId(e));
    const text = e && typeof e === 'object' ? e.additional_text : null;
    if (hash == null || typeof text !== 'string' || !text.trim() || !activeAt(e, stage.to)) continue;
    notesOf.set(hash, (notesOf.get(hash) || new Set()).add(text));
  }

  const written = new Set();
  const passives = [];
  for (const e of listOf(doc?.passives)) {
    const hash = tree.byStringId.get(entryId(e));
    const n = hash == null ? null : tree.nodes.get(hash);
    if (isEmptyEntry(e)) continue;
    if (!n) {
      passives.push(e); // not in this tree: keep exactly
      continue;
    }
    if (n.a ? newAsc && n.a !== asc?.area : newStart && !desired.has(hash)) continue; // another class or ascendancy
    if (n.t === 'start' || n.t === 'ascStart' || !activeAt(e, stage.to)) {
      if (!newStart || n.a) passives.push(e); // start nodes and entries that end before the last stage
      continue;
    }
    if (desired.has(hash) && !setChanged(hash) && !attrChanged(hash) && !optionChanged(hash)) {
      written.add(hash);
      passives.push(e);
      continue;
    }
    // Changed for the last stage only: what it says about earlier levels stays.
    const from = levelRange(e)[0];
    const reachesBack = from < stage.from;
    if (reachesBack) passives.push({ ...(typeof e === 'string' ? { id: e } : e), level_interval: [rawStart(e), stage.from - 1] });
    if (!desired.has(hash) || written.has(hash)) continue; // removed, or already rewritten
    written.add(hash);
    passives.push(updateEntry(reachesBack ? { ...(typeof e === 'string' ? { id: e } : e), level_interval: [stage.from, levelRange(e)[1]] } : e, hash));
  }
  // A multiple-choice parent the file left out is implied by its option.
  const implied = new Set([...desired].map((h) => tree.nodes.get(h).f).filter((f) => f?.mco).map((f) => Number(f.p)));
  for (const hash of [...order.filter((h) => desired.has(h)), ...desired]) {
    if (written.has(hash) || (before.allocated.has(hash) && implied.has(hash))) continue;
    written.add(hash);
    const id = tree.nodes.get(hash).i;
    passives.push(updateEntry(stage.from > 1 ? { id, level_interval: [stage.from, stage.to] } : id, hash));
  }
  if (passives.length || !doc || Array.isArray(doc.passives)) out.passives = passives;
  return JSON.stringify(out, null, 4);

  function updateEntry(e, hash) {
    const obj = typeof e === 'string' ? { id: e } : { ...e };
    const ws = setOf(hash);
    if (ws) obj.weapon_set = ws;
    else delete obj.weapon_set;
    const texts = [...(notesOf.get(hash) || [])];
    if (texts.length > 1) obj.additional_text = texts.filter((t) => !ATTR_ONLY.test(plainText(t).trim())).join('\n\n');
    if (tree.nodes.get(hash).t === 'attribute') {
      const attr = Object.entries(tree.attributeChoices).find(([, h]) => h === attributes.get(hash))?.[0] ?? null;
      const text = withAttribute(obj.additional_text, attr);
      if (text) obj.additional_text = text;
      else delete obj.additional_text;
    }
    if (optionsOf(tree, hash).length) {
      const option = optionIn(allocated, hash);
      const rest = typeof obj.additional_text === 'string' ? obj.additional_text.replace(new RegExp(CHOICE_LINE, 'gm'), '').trim() : '';
      const text = [option && `Choice: ${choiceLabel(tree.nodes.get(option))}`, rest].filter(Boolean).join('\n');
      if (text) obj.additional_text = text;
      else delete obj.additional_text;
    }
    return Object.keys(obj).length === 1 ? obj.id : obj;
  }
}

/** Attribute picks the format has no way to write (Pathfinder's Damage, Defences, Cost Efficiency). */
export function unwritableChoices(tree, state) {
  const writable = new Set(Object.values(tree.attributeChoices));
  return [...state.attributes].filter(([h, choice]) => state.allocated.has(h) && !writable.has(choice)).length;
}

/** Passives on the third weapon set, which the format has no number for. */
export const unwritableSet3 = (state) => [...state.weaponSets].filter(([h, set]) => set === 3 && state.allocated.has(h)).length;
