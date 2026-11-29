/**
 * Vendor Regex Calculator
 *
 * Generates regex patterns for finding vendor items during leveling.
 * Handles sockets, links, stats, and item bases within PoE's 250-char limit.
 *
 * QUIRK: vendor stash search uses a different syntax than the player stash.
 * Vendor inventory tooltips include socket-color characters ("RGB"), link
 * dashes ("R-G-B"), and base-item names — so a vendor regex composes those
 * three layers, AND-ing them with spaces (not pipes). Compare gemRegex.js,
 * scarabRegex.js: those produce pipe-separated alternation lists.
 *
 * LINK: see also src/calculators/{gemRegex,scarabRegex,mapModRegex}.js — same
 * 250-char ceiling, different output shape per search context.
 */

/**
 * Get total socket count from socket configuration
 */
export function getTotalSockets(sockets) {
  return (sockets.r || 0) + (sockets.g || 0) + (sockets.b || 0) + (sockets.w || 0);
}

/**
 * Validate socket configuration
 */
export function validateSocketConfig(sockets) {
  const total = getTotalSockets(sockets);
  if (total > 6) {
    return { valid: false, error: 'Maximum 6 sockets allowed' };
  }
  return { valid: true };
}

/**
 * Validate link configuration against socket count
 */
export function validateLinkConfig(links, sockets) {
  const totalSockets = getTotalSockets(sockets);
  if (links > totalSockets) {
    return { valid: false, error: `Cannot have ${links} links with only ${totalSockets} sockets` };
  }
  if (links > 6) {
    return { valid: false, error: 'Maximum 6 links allowed' };
  }
  return { valid: true };
}

/**
 * Generate socket pattern regex
 * e.g., {r: 1, g: 1, b: 1} -> pattern for R-G-B in any order
 */
export function generateSocketPatternRegex(sockets, minLinks = 0) {
  const total = getTotalSockets(sockets);
  if (total === 0) return null;

  const parts = [];

  // Add socket colors
  if (sockets.r > 0) parts.push(`r{${sockets.r}}`);
  if (sockets.g > 0) parts.push(`g{${sockets.g}}`);
  if (sockets.b > 0) parts.push(`b{${sockets.b}}`);
  if (sockets.w > 0) parts.push(`w{${sockets.w}}`);

  // Create pattern - order doesn't matter in vendor search
  const pattern = parts.join('.*');

  return pattern;
}

/**
 * Generate link regex
 * e.g., 3 links -> "[-]{2}" (2 dashes = 3 linked sockets)
 *
 * QUIRK: PoE renders linked sockets with `-` between them in tooltips, so
 * "R-G-B" means a 3-link. Therefore N-link = (N-1) consecutive dashes. The
 * 1- and 2-link cases short-circuit out because they don't render dashes.
 */
export function generateLinkRegex(linkCount) {
  if (linkCount < 3) return null;

  const dashCount = linkCount - 1;
  return `[-]{${dashCount}}`;
}

/**
 * Generate stat regex with value range
 */
export function generateStatRegex(stat, minValue = null) {
  if (!stat) return null;

  let pattern = stat.regex;

  // If stat has range and user specified min value, add it
  if (stat.hasRange && minValue !== null && minValue > 0) {
    // The number has to sit where it sits on the tooltip line, and an
    // alternation has to be grouped or only its last branch gets the stat text.
    let range = generateNumberRangeRegex(minValue, stat.maxValue);
    if (range.includes('|')) range = `(${range})`;

    if (stat.regex.startsWith('\\+')) {
      // "+65 to maximum Life": number right after the "+"
      pattern = `\\+${range}${stat.regex.slice(2)}`;
    } else if (stat.regex.startsWith('adds.*')) {
      // "Adds 4 to 9 Physical Damage": number between "Adds" and the type
      pattern = `adds.*${range}${stat.regex.slice(4)}`;
    } else {
      // "15% increased Movement Speed", "+30% to Fire Resistance"
      pattern = `${range}.*${stat.regex}`;
    }
  }

  return pattern;
}

/**
 * Generate number range regex: matches any integer >= minValue.
 * e.g. 25 -> "2[5-9]|[3-9]\\d", 60 -> "[6-9]\\d", 95 -> "9[5-9]".
 * A longer-number branch ("\\d{3,}") is added only when maxValue has more
 * digits than minValue.
 */
function generateNumberRangeRegex(minValue, maxValue) {
  if (minValue <= 0) return "\\d+";

  const minStr = minValue.toString();
  const len = minStr.length;
  const digitClass = (lo) => (lo === 9 ? '9' : lo === 0 ? '\\d' : `[${lo}-9]`);
  const tail = (n) => (n === 0 ? '' : n === 1 ? '\\d' : `\\d{${n}}`);

  // Trailing zeros collapse into \d, so branch from the last non-zero digit.
  let last = len - 1;
  while (last > 0 && minStr[last] === '0') last--;

  const branches = [];
  for (let i = last; i >= 0; i--) {
    const d = parseInt(minStr[i]);
    const lo = i === last ? d : d + 1;
    if (lo > 9) continue;
    branches.push(minStr.substring(0, i) + digitClass(lo) + tail(len - 1 - i));
  }

  if (maxValue.toString().length > len) {
    branches.push(`\\d{${len + 1},}`);
  }

  return branches.join('|');
}

/**
 * Main function: Generate vendor regex based on configuration
 */
export function generateVendorRegex(config) {
  const { itemBase, sockets, links, stats, includeBase } = config;

  const parts = [];
  const warnings = [];

  // 1. Item base (if specified)
  if (includeBase && itemBase) {
    // Simplify item base name for regex
    const basePattern = itemBase
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(' ')
      .map(word => word.substring(0, 4))
      .join('.*');
    parts.push(`"${basePattern}"`);
  }

  // 2. Socket pattern
  if (sockets && getTotalSockets(sockets) > 0) {
    const socketPattern = generateSocketPatternRegex(sockets, links);
    if (socketPattern) {
      parts.push(`"${socketPattern}"`);
    }
  }

  // 3. Link pattern
  if (links >= 3) {
    const linkPattern = generateLinkRegex(links);
    if (linkPattern) {
      parts.push(`"${linkPattern}"`);
    }
  }

  // 4. Stats
  if (stats && stats.length > 0) {
    for (const statConfig of stats) {
      const { stat, value } = statConfig;
      if (!stat) continue;

      const statPattern = generateStatRegex(stat, value);
      if (statPattern) {
        parts.push(`"${statPattern}"`);
      }
    }
  }

  // Combine parts
  const regex = parts.join(' ');
  const characterCount = regex.length;

  // Check for warnings
  if (characterCount > 250) {
    warnings.push('Pattern exceeds 250 character limit');
  }

  if (links >= 5) {
    warnings.push(`${links}-link items are extremely rare in vendors`);
  }

  if (stats && stats.length > 5) {
    warnings.push('Too many stat filters may return no results');
  }

  return {
    regex,
    characterCount,
    valid: characterCount <= 250 && regex.length > 0,
    warnings
  };
}

/**
 * Chunk long regex patterns into 250-char segments
 * (for when you need multiple searches)
 *
 * Greedy bin-pack on space boundaries. Splits by ` ` (which is also the
 * AND-operator in PoE vendor search), so each chunk remains a syntactically
 * complete query. Don't change the split delimiter without checking that
 * generated chunks still parse correctly in-game.
 */
export function chunkRegex(pattern, maxLength = 250) {
  if (pattern.length <= maxLength) {
    return [pattern];
  }

  const chunks = [];
  const parts = pattern.split(' ');
  let currentChunk = '';

  for (const part of parts) {
    if ((currentChunk + ' ' + part).length > maxLength) {
      if (currentChunk) {
        chunks.push(currentChunk.trim());
      }
      currentChunk = part;
    } else {
      currentChunk = currentChunk ? currentChunk + ' ' + part : part;
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk.trim());
  }

  return chunks;
}
