/**
 * useGemSearch
 * Custom hook for fuzzy searching gems with class filtering
 * Uses Fuse.js for fuzzy matching
 */

import { useMemo } from 'react';
import Fuse from 'fuse.js';
import { gemAvailabilityData } from '../data/leveling/gemAvailability';

const FUSE_OPTIONS = {
  keys: ['name'],
  threshold: 0.3, // 0 = exact match, 1 = match anything
  ignoreLocation: true,
  minMatchCharLength: 2
};

/**
 * Check if gem is available for the given class
 */
function isGemAvailableForClass(gem, className) {
  if (className === 'all') return true;

  // Normalize class name (capitalize first letter)
  const normalizedClass = className.charAt(0).toUpperCase() + className.slice(1);

  return gem.availability.some(source =>
    source.classes.length === 0 || source.classes.includes(normalizedClass)
  );
}

/**
 * Get earliest act where gem is available for class
 */
function getEarliestAct(gem, className) {
  const normalizedClass = className.charAt(0).toUpperCase() + className.slice(1);

  const availableSources = gem.availability.filter(source =>
    className === 'all' ||
    source.classes.length === 0 ||
    source.classes.includes(normalizedClass)
  );

  if (availableSources.length === 0) return Infinity;

  return Math.min(...availableSources.map(s => s.act));
}

/**
 * Match quality of a gem name against the search term:
 * 0 = exact name, 1 = name starts with term, 2 = any other fuzzy hit.
 */
function getMatchTier(name, term) {
  const n = name.toLowerCase();
  if (n === term) return 0;
  if (n.startsWith(term)) return 1;
  return 2;
}

/**
 * Pure search pipeline behind useGemSearch: fuzzy match, class filter,
 * sort, then cut to `limit`. Re-sorting ('name' / 'act') ranks exact and
 * prefix name matches first so they can't fall past the limit.
 */
export function searchGems(fuse, gemArray, searchTerm, selectedClass = 'all', options = {}) {
  const { limit = 50, sortBy = 'relevance' } = options;

  if (!searchTerm || searchTerm.length < 2) {
    // No search term - return all gems for selected class, sorted by name
    return gemArray
      .filter(gem => isGemAvailableForClass(gem, selectedClass))
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, limit);
  }

  // Perform fuzzy search, then filter by class availability
  const filtered = fuse.search(searchTerm)
    .map(result => result.item)
    .filter(gem => isGemAvailableForClass(gem, selectedClass));

  // 'relevance' keeps Fuse.js order
  if (sortBy !== 'name' && sortBy !== 'act') return filtered.slice(0, limit);

  const term = searchTerm.trim().toLowerCase();
  const tiebreak = sortBy === 'name'
    ? (a, b) => a.name.localeCompare(b.name)
    : (a, b) => getEarliestAct(a, selectedClass) - getEarliestAct(b, selectedClass);

  return [...filtered]
    .sort((a, b) =>
      getMatchTier(a.name, term) - getMatchTier(b.name, term) || tiebreak(a, b)
    )
    .slice(0, limit);
}

/**
 * Custom hook for gem searching
 */
export function useGemSearch(searchTerm, selectedClass = 'all', options = {}) {
  const {
    limit = 50,
    sortBy = 'relevance' // 'relevance', 'name', 'act'
  } = options;

  // Convert gem data object to array
  const gemArray = useMemo(() => {
    return Object.values(gemAvailabilityData);
  }, []);

  // Create Fuse instance
  const fuse = useMemo(() => {
    return new Fuse(gemArray, FUSE_OPTIONS);
  }, [gemArray]);

  // Perform search and filter
  const results = useMemo(
    () => searchGems(fuse, gemArray, searchTerm, selectedClass, { limit, sortBy }),
    [searchTerm, selectedClass, sortBy, limit, fuse, gemArray]
  );

  return {
    results,
    totalCount: results.length,
    hasResults: results.length > 0
  };
}

/**
 * Get gem availability for a specific class
 */
export function getGemAvailabilityForClass(gemName, className) {
  const gem = gemAvailabilityData[gemName];
  if (!gem) return null;

  const normalizedClass = className.charAt(0).toUpperCase() + className.slice(1);

  if (className === 'all') {
    return gem.availability;
  }

  return gem.availability.filter(source =>
    source.classes.length === 0 || source.classes.includes(normalizedClass)
  );
}

/**
 * Get best availability source for class (quest > vendor > siosa > lilly)
 */
export function getBestAvailability(gemName, className) {
  const availability = getGemAvailabilityForClass(gemName, className);
  if (!availability || availability.length === 0) return null;

  const normalizedClass = className.charAt(0).toUpperCase() + className.slice(1);

  // Priority: quest (for this class) > vendor > siosa > lilly
  const quest = availability.find(s =>
    s.source === 'quest' &&
    (s.classes.length === 0 || s.classes.includes(normalizedClass))
  );
  if (quest) return quest;

  const vendor = availability.find(s => s.source === 'vendor');
  if (vendor) return vendor;

  const siosa = availability.find(s => s.source === 'siosa');
  if (siosa) return siosa;

  const lilly = availability.find(s => s.source === 'lilly');
  return lilly;
}

/**
 * Get all gems available in specific act for class
 */
export function getGemsForAct(actNumber, className = 'all') {
  const normalizedClass = className.charAt(0).toUpperCase() + className.slice(1);

  const actGems = [];

  for (const gem of Object.values(gemAvailabilityData)) {
    const availability = gem.availability.filter(a =>
      a.act === actNumber &&
      (className === 'all' ||
       a.classes.length === 0 ||
       a.classes.includes(normalizedClass))
    );

    if (availability.length > 0) {
      actGems.push({
        ...gem,
        actAvailability: availability
      });
    }
  }

  return actGems;
}
