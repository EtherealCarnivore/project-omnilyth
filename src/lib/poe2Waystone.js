/**
 * poe2Waystone.js — search groups for the numbers in a waystone's header.
 *
 * Wording taken from a copied waystone (2026-12-10, 0.5.5h):
 *   Waystone (Tier 15) / Revives Available: 0 / Item Rarity: +14% /
 *   Pack Size: +16% / Monster Rarity: +44% / Monster Effectiveness: +16% /
 *   Waystone Drop Chance: +85%
 */
import { regexForMin } from './poe2Regex';

export const MAX_TIER = 16;

export const WAYSTONE_STATS = [
  { id: 'dropChance', label: 'Waystone drop chance', regex: 'p chance' },
  { id: 'itemRarity', label: 'Item rarity', regex: 'm rarity' },
  { id: 'monsterRarity', label: 'Monster rarity', regex: 'r rarity' },
  { id: 'packSize', label: 'Pack size', regex: 'k size' },
  { id: 'effectiveness', label: 'Monster effectiveness', regex: 'tiveness' },
];

// The header lines as the tooltip prints them, `#` for the number. Used to
// read a search back (poe2RegexExplain.js); ids match the stat ids above,
// plus `tier` and `revives`.
export const WAYSTONE_HEADER_LINES = [
  { id: 'tier', label: 'Tier', lines: ['Waystone (Tier #)'], maxValue: MAX_TIER },
  { id: 'revives', label: 'Revives', lines: ['Revives Available: #'], maxValue: 9 },
  { id: 'dropChance', label: 'Waystone drop chance', lines: ['Waystone Drop Chance: +#%'] },
  { id: 'itemRarity', label: 'Item rarity', lines: ['Item Rarity: +#%'] },
  { id: 'monsterRarity', label: 'Monster rarity', lines: ['Monster Rarity: +#%'] },
  { id: 'packSize', label: 'Pack size', lines: ['Pack Size: +#%'] },
  { id: 'effectiveness', label: 'Monster effectiveness', lines: ['Monster Effectiveness: +#%'] },
];

const span = (from, to) => (from === to ? `${from}` : `[${from}-${to}]`);

function tierGroup(min, max) {
  const lo = Math.max(1, Math.floor(min) || 1);
  const hi = Math.min(MAX_TIER, Math.floor(max) || MAX_TIER);
  if (lo > hi || (lo === 1 && hi === MAX_TIER)) return null;
  const parts = [];
  if (lo <= 9) parts.push(span(lo, Math.min(hi, 9)));
  if (hi >= 10) parts.push(`1${span(Math.max(lo, 10) - 10, hi - 10)}`);
  return `"tier ${parts.length > 1 ? `(${parts.join('|')})` : parts[0]}\\)"`;
}

/**
 * Quoted groups for the filled-in stats. The game reads separate groups as
 * AND, so each one narrows the search.
 *
 * @param {Object<string, number>} stats tierMin, tierMax, revives + WAYSTONE_STATS ids
 * @returns {string[]}
 */
export function waystoneStatGroups(stats, round10 = false) {
  const groups = [];
  const tier = tierGroup(stats.tierMin, stats.tierMax);
  if (tier) groups.push(tier);
  if (stats.revives > 0) groups.push(`"able: ${span(Math.min(9, Math.floor(stats.revives)), 9)}"`);
  for (const { id, regex } of WAYSTONE_STATS) {
    if (stats[id] > 0) groups.push(`"${regex}: \\+(${regexForMin(stats[id], round10)})"`);
  }
  return groups;
}
