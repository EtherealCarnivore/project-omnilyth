#!/usr/bin/env node
/*
 * build-migration.mjs — list what a tree saved against one export means in
 * the next one.
 *
 *   node scripts/poe2-tree/build-migration.mjs --from 1.0.0 --to 1.0.1
 *
 * Reads GGG's exports as cached by build-data.mjs
 * (scripts/.cache/poe2-tree/<version>.json; run build-data.mjs for a version
 * that isn't there) and writes
 * src/data/poe2/passive-tree/migrate-<from>-to-<to>.json.
 *
 * Share codes hold node hashes (`skill`), .build files hold string ids (`id`),
 * so the table is keyed both ways:
 *
 *   _meta   { from, to, generated, counts, kinds, notes }
 *   hashes  { <hash in `from`>: entry }
 *   ids     { <string id in `from`>: entry }   same entries, for .build files
 *   optionsNowPassives [{ hash, id, name, parent }]
 *           options that had no id in `from` (written to a .build as a
 *           "Choice:" line on the parent) and are passives with an id in `to`
 *
 *   entry   { kind, was: { hash, id, name }, now?: { id, name },
 *             to: hash | null, toId: id | null, match?, mergedInto?, note? }
 *     kind 'reused'   the hash / id now belongs to a different passive; `to`
 *                     is where the old passive lives now (null if nowhere)
 *     kind 'removed'  the hash / id is gone; `to` as above
 *     kind 'renamed'  same passive, new name (its stats usually changed too);
 *                     nothing to remap, `to` is absent
 *     match 'name'       `to` is the only passive of that name, kind and area
 *                        among the nodes that are new in `to`
 *     match 'neighbour'  several new nodes share the name; `to` is the one
 *                        linked to the new home of a passive the old one was
 *                        linked to
 *     mergedInto         from MERGED below (patch notes), never inferred
 *
 * A node counts as the old passive's new home only if its hash is new in
 * `to`: a passive that already existed under the same name is a different
 * one. A remap keeps the passive, not the path to it; the new home can be
 * somewhere else on the tree.
 */

import { existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const argv = process.argv.slice(2);
const opt = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : null;
};
const from = opt('from');
const to = opt('to');
if (!from || !to) {
  console.error('Usage: build-migration.mjs --from <x.y.z> --to <x.y.z>');
  process.exit(2);
}

/*
 * Passives GGG folded into another one. Not derivable from the export, so
 * each line names its source.
 */
const MERGED = {
  '1.0.0>1.0.1': {
    // 1.0.1 notes (pathofexile2.com/community/post/24252): "The Shaper of
    // Storms and Shaper of Winter Ascendancy Passive Skills have been combined
    // into a single node named Shaper of Storms".
    AscendancySorceress1Notable8: { id: 'AscendancySorceress1Notable6', note: 'Combined into Shaper of Storms (1.0.1 notes, post 24252).' },
  },
};

function load(version) {
  const file = path.join(ROOT, `scripts/.cache/poe2-tree/${version}.json`);
  if (!existsSync(file)) {
    console.error(`No cached export for ${version} (${file}). Run build-data.mjs --version ${version} --ref <tag|sha> first.`);
    process.exit(1);
  }
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  const nodes = new Map();
  const options = new Map();
  const adj = new Map();
  const link = (a, b) => {
    if (!adj.has(a)) adj.set(a, new Set());
    if (!adj.has(b)) adj.set(b, new Set());
    adj.get(a).add(b);
    adj.get(b).add(a);
  };
  for (const [hash, n] of Object.entries(raw.nodes)) {
    if (hash === 'root') continue;
    const kind = n.isKeystone ? 'keystone' : n.isNotable ? 'notable' : n.isJewelSocket ? 'jewel' : n.isMastery ? 'mastery' : 'small';
    nodes.set(Number(hash), { hash: Number(hash), id: n.id || null, name: n.name || null, kind, area: n.ascendancyId || null });
    for (const o of n.out || []) if (o !== 'root') link(Number(hash), Number(o));
    for (const v of n.variantEffects || []) options.set(Number(v.effect), Number(hash));
  }
  return { nodes, options, adj };
}

const A = load(from);
const B = load(to);
const treeMeta = (version) => {
  const file = path.join(ROOT, `src/data/poe2/passive-tree/tree-${version}.json`);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).source : null;
};

const isNew = (hash) => !A.nodes.has(hash) && !A.options.has(hash);
const byId = (T) => new Map([...T.nodes.values()].filter((n) => n.id).map((n) => [n.id, n]));
const idsA = byId(A);
const idsB = byId(B);
const brief = (n) => ({ hash: n.hash, id: n.id, name: n.name });

// A string id on another hash would need its own handling; stop if GGG ever does that.
for (const [id, n] of idsA) {
  if (idsB.has(id) && idsB.get(id).hash !== n.hash) throw new Error(`String id ${id} moved from hash ${n.hash} to ${idsB.get(id).hash}; extend this script.`);
}

const homes = (old) => [...B.nodes.values()].filter((n) => isNew(n.hash) && n.name && n.name === old.name && n.kind === old.kind && n.area === old.area);

const entries = new Map();
const pending = [];
for (const old of A.nodes.values()) {
  const now = B.nodes.get(old.hash);
  if (now && (now.name || '') === (old.name || '')) continue;
  const candidates = old.name ? homes(old) : [];
  if (now && !candidates.length) {
    entries.set(old.hash, { kind: 'renamed', was: brief(old), now: { id: now.id, name: now.name } });
    continue;
  }
  const e = { kind: now ? 'reused' : 'removed', was: brief(old), ...(now ? { now: { id: now.id, name: now.name } } : {}), to: null, toId: null };
  entries.set(old.hash, e);
  if (candidates.length === 1) Object.assign(e, { to: candidates[0].hash, toId: candidates[0].id, match: 'name' });
  else if (candidates.length > 1) pending.push({ e, old, candidates });
}
for (const [hash, parent] of A.options) {
  if (B.nodes.has(hash) || B.options.has(hash)) continue;
  entries.set(hash, { kind: 'removed', was: { hash, id: null, name: null }, to: null, toId: null, note: `Option of ${A.nodes.get(parent)?.name || parent}.` });
}

// Same-named candidates: take the one linked to the new home of an old neighbour.
for (let moved = true; moved && pending.length; ) {
  moved = false;
  for (const p of [...pending]) {
    const neighbourHomes = [...(A.adj.get(p.old.hash) || [])].map((h) => entries.get(h)?.to).filter((h) => h != null);
    const taken = new Set([...entries.values()].map((x) => x.to));
    const fits = p.candidates.filter((c) => !taken.has(c.hash) && neighbourHomes.some((h) => B.adj.get(h)?.has(c.hash)));
    if (fits.length !== 1) continue;
    Object.assign(p.e, { to: fits[0].hash, toId: fits[0].id, match: 'neighbour' });
    pending.splice(pending.indexOf(p), 1);
    moved = true;
  }
}
for (const p of pending) p.e.note = `Several new passives are named "${p.old.name}" (${p.candidates.map((c) => c.hash).join(', ')}); none could be told apart.`;

for (const [id, m] of Object.entries(MERGED[`${from}>${to}`] || {})) {
  const old = idsA.get(id);
  const target = idsB.get(m.id);
  const e = old && entries.get(old.hash);
  if (!e || !target) throw new Error(`MERGED entry ${id} -> ${m.id} doesn't fit these exports.`);
  e.mergedInto = { hash: target.hash, id: target.id, name: target.name };
  e.note = m.note;
}

const sorted = [...entries.entries()].sort((a, b) => a[0] - b[0]);
const hashes = Object.fromEntries(sorted);
const ids = Object.fromEntries(sorted.filter(([, e]) => e.was.id).map(([, e]) => [e.was.id, e]));
const optionsNowPassives = [...A.options.entries()]
  .filter(([hash]) => B.nodes.get(hash)?.id)
  .map(([hash, parent]) => ({ hash, id: B.nodes.get(hash).id, name: B.nodes.get(hash).name, parent }))
  .sort((a, b) => a.hash - b.hash);

const count = (kind) => sorted.filter(([, e]) => e.kind === kind).length;
const out = {
  _meta: {
    from: { version: from, ...treeMeta(from) },
    to: { version: to, ...treeMeta(to) },
    generated: new Date().toISOString().slice(0, 10),
    generator: 'scripts/poe2-tree/build-migration.mjs',
    counts: {
      nodesFrom: A.nodes.size,
      nodesTo: B.nodes.size,
      added: [...B.nodes.keys()].filter(isNew).length,
      reused: count('reused'),
      removed: count('removed'),
      renamed: count('renamed'),
      remappable: sorted.filter(([, e]) => e.to != null).length,
      optionsNowPassives: optionsNowPassives.length,
    },
    notes: [
      'hashes: keys are node hashes, as in share codes and official tree links. ids: keys are string ids, as in .build files.',
      'reused / removed entries need a remap or a warning; renamed entries are the same passive under a new name.',
      'A remap keeps the passive, not the path to it.',
    ],
  },
  hashes,
  ids,
  optionsNowPassives,
};

const outFile = path.join(ROOT, `src/data/poe2/passive-tree/migrate-${from}-to-${to}.json`);
writeFileSync(outFile, JSON.stringify(out, null, 1) + '\n');
console.log(`Wrote ${path.relative(ROOT, outFile)}: ${statSync(outFile).size} bytes; ${JSON.stringify(out._meta.counts)}`);
