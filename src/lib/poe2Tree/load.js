/*
 * load.js — the passive tree the PoE 2 tools use, loaded once on demand.
 *
 * New patch: run
 *   node scripts/poe2-tree/build-data.mjs --version <x.y.z> --ref <tag|sha>
 *   node scripts/poe2-tree/planner-check.mjs --version <x.y.z>
 * then point the import below at the new file and delete the old one.
 */
import { buildTree } from './graph.js';

let cached = null;

export function loadPoe2Tree() {
  cached ||= import('../../data/poe2/passive-tree/tree-0.5.5.json')
    .then((m) => buildTree(m.default || m))
    .catch((e) => {
      cached = null;
      throw e;
    });
  return cached;
}
