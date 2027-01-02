/*
 * treeChanges.js — what a save made on an older tree gets wrong on this one.
 *
 * Share codes, official links and .build files carry no tree version, and
 * three ids in the 1.0.1 export point at a different passive than they did in
 * 1.0.0. The full table, with where each old passive went, is
 * src/data/poe2/passive-tree/migrate-1.0.0-to-1.0.1.json
 * (scripts/poe2-tree/build-migration.mjs); only the ids that changed meaning
 * are repeated here, so the page doesn't have to ship the table.
 */

export const CHANGED_IN = '1.0.1';

/** Same hash and id, different passive. */
export const REUSED = [
  { hash: 27417, id: 'trap18', was: "Prospero's Pact", now: 'Explosives Expert' },
  { hash: 33964, id: 'trap10', was: 'Trap Cooldown Recovery Rate', now: 'Trap Detonation Time' },
  { hash: 64295, id: 'trap11', was: 'Trap Cooldown Recovery Rate', now: 'Trap Detonation Time' },
];

const list = (hits) => hits.map((r) => `${r.now} (${r.was} before ${CHANGED_IN})`).join(', ');

/** A warning for a link or code that holds a reused hash, or null. */
export function reusedHashWarning(hashes) {
  const hits = REUSED.filter((r) => hashes.has(r.hash));
  if (!hits.length) return null;
  return `If this tree was made before ${CHANGED_IN}, check ${list(hits)}: ${hits.length === 1 ? 'that spot holds' : 'those spots hold'} a different passive now.`;
}

/** The same for the string ids a .build file uses. */
export function reusedIdWarning(ids) {
  const hits = REUSED.filter((r) => ids.has(r.id));
  if (!hits.length) return null;
  return `If this file was made before ${CHANGED_IN}, check ${list(hits)}: ${hits.length === 1 ? 'that id is' : 'those ids are'} a different passive now.`;
}

/** Does a saved tree from before the change still mean what it did? */
export const safeAcrossChange = (hashes) => !REUSED.some((r) => hashes.has(r.hash));
