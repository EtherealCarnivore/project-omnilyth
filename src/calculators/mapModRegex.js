/**
 * Build a regex that matches a number ≥ `number` against a 1-3-digit field.
 *
 * QUIRK: this is a hand-rolled per-magnitude bin-pack — the cascading
 * `if (quant >= 200) / >= 150 / > 100` branches each emit a regex shape
 * tuned for that magnitude band, producing far shorter output than a
 * generic "≥N" regex. The 250-char stash search cap (LINK to the four
 * other regex calculators in this directory) is what forces the manual
 * tuning. Don't unify the branches "for cleanliness" — the compactness
 * is the point.
 *
 * QUIRK: `optimize` rounds DOWN to the nearest 10. Useful when the user
 * wants "≥85% but I'll accept 80% to shorten the regex." It's not
 * "round-to-nearest" — always floor.
 */
export function generateNumberRegex(number, optimize) {
  const numbers = number.match(/\d/g);
  if (numbers === null) {
    return "";
  }
  const quant = optimize
    ? Math.floor(Number(numbers.join("")) / 10) * 10
    : Number(numbers.join(""));
  if (isNaN(quant) || quant === 0) {
    if (optimize && numbers.length === 1) {
      return ".";
    }
    return "";
  }
  if (quant >= 200) {
    const v = truncateLastDigit(truncateLastDigit(quant));
    return `[${v}-9]..`;
  }
  if (quant >= 150) {
    const str = quant.toString();
    const d0 = str[0];
    const d1 = str[1];
    const d2 = str[2];
    if (str[1] === "0" && str[2] === "0") {
      return `([2-9]..|${d0}..)`;
    } else if (str[2] === "0") {
      return `([2-9]..|1[${d1}-9].)`;
    } else if (str[1] === "0") {
      return `([2-9]..|\\d0[${d2}-9]|\\d[1-9].)`;
    } else if (str[1] === "9" && str[2] === "9") {
      return `([2-9]..|199)`;
    } else {
      if (d1 === "9") {
        return `([2-9]..|19[${d2}-9])`;
      }
      return `([2-9]..|1([${d1}-9][${d2}-9]|[${Number(d1) + 1}-9].))`;
    }
  }
  if (quant > 100) {
    const str = quant.toString();
    const d0 = str[0];
    const d1 = str[1];
    const d2 = str[2];
    if (str[1] === "0" && str[2] === "0") {
      return `${d0}..`;
    } else if (str[2] === "0") {
      return `(1[${d1}-9].|[2-9]..)`;
    } else if (str[1] === "0") {
      return `(10[${d2}-9]|1[1-9].|[2-9]..)`;
    } else if (str[1] === "9" && str[2] === "9") {
      return `(199|[2-9]..)`;
    } else {
      if (d1 === "9") {
        return `19[${d2}-9]`;
      }
      return `(1([${d1}-9][${d2}-9]|[${Number(d1) + 1}-9].)|[2-9]..)`;
    }
  }
  if (quant === 100) {
    return `\\d..`;
  }
  if (quant > 9) {
    const str = quant.toString();
    const d0 = str[0];
    const d1 = str[1];
    if (str[1] === "0") {
      return `([${d0}-9].|\\d..)`;
    } else if (str[0] === "9") {
      return `(${d0}[${d1}-9]|\\d..)`;
    } else {
      return `(${d0}[${d1}-9]|[${Number(d0) + 1}-9].|\\d..)`;
    }
  }
  if (quant <= 9) {
    return `([${quant}-9]|\\d..?)`;
  }
  return number;
}

function truncateLastDigit(n) {
  return Math.floor(n / 10);
}

function distinct(arr) {
  return [...new Set(arr)];
}

export function idToRegex(id, regex) {
  const token = regex.tokens.find((t) => id === t.id);
  return token ? token.regex : undefined;
}

export function optimizeRegexFromIds(selectedIds, regex) {
  const regexTokenIds = regex.tokens.map((t) => t.id);
  const existingSelectedIds = selectedIds.filter((id) => regexTokenIds.includes(id));
  return optimizedRegexTokens(existingSelectedIds, regex);
}

function optimizedRegexTokens(selectedIds, regex) {
  const numberOfIds = selectedIds.length;
  const optimizationTable = regex.optimizationTable;
  const maxLength = optimizationSize(numberOfIds);
  const optimizationKeys = generateOptimizationKeys(selectedIds, maxLength);

  let optimizedRegex = [];
  const unoptimizedIds = optimizationKeys.reduce((ids, key) => {
    const optimizationResult = optimizationTable[key];
    if (optimizationResult === undefined || !optimizationResult.ids.every(id => ids.includes(id))) {
      return ids;
    } else {
      optimizedRegex = optimizedRegex.concat(optimizationResult.regex);
      const idsToRemove = optimizationResult.ids;
      return ids.filter(id => !idsToRemove.some((toRemove) => toRemove === id));
    }
  }, selectedIds);

  const unoptimizedTokens = unoptimizedIds
    .map((tokenId) => regex.tokens.find((t) => t.id === tokenId))
    .filter((t) => t !== undefined);

  const result = optimizedRegex.concat(unoptimizedTokens.map((t) => t.regex));
  return distinct(result);
}

function optimizationSize(numberOfElements) {
  if (numberOfElements < 15) return 8;
  if (numberOfElements < 18) return 7;
  if (numberOfElements < 21) return 6;
  if (numberOfElements < 28) return 5;
  return 4;
}

function generateOptimizationKeys(arr, maxLength) {
  const result = [];
  const minLength = 2;

  function combine(start, combination) {
    if (combination.length >= minLength && combination.length <= maxLength) {
      result.push(combination.join(':'));
    }
    for (let i = start; i < arr.length; i++) {
      if (combination.length < maxLength) {
        combine(i + 1, [...combination, arr[i]]);
      }
    }
  }
  combine(0, []);
  return result.sort((a, b) => b.length - a.length);
}

function onlyUnique(value, index, array) {
  return array.indexOf(value) === index;
}

function addQuantifier(prefix, string) {
  if (string === "") {
    return "";
  }
  return `"${prefix}${string}%"`;
}

// QUIRK: `y: n` / `y: m` / `y: r` is PoE's stash-search rarity sigil
// (n=Normal, m=Magic, r=Rare). The `!` prefix negates. If all three are
// included we emit nothing (matches everything by default); if all three
// are excluded we emit the explicit "!y: (n|m|r)" form.
function addRarityRegex(normal, magic, rare, include) {
  if (normal && magic && rare) {
    return include ? "" : `"!y: (n|m|r)"`;
  }
  const normalRegex = normal ? "n" : "";
  const magicRegex = magic ? "m" : "";
  const rareRegex = rare ? "r" : "";
  const result = [normalRegex, magicRegex, rareRegex]
    .filter((e) => e.length > 0)
    .join("|");

  const excludePrefix = include ? "" : "!";
  if (result.length === 0) return "";
  if (result.length === 1) return `"${excludePrefix}y: ${result}"`;
  if (result.length > 1) return `"${excludePrefix}y: (${result})"`;
  return "";
}

function generateBadMods(settings, regex) {
  if (settings.badIds.length === 0) {
    return "";
  }
  const tokens = optimizeRegexFromIds(settings.badIds, regex);
  return `"!${tokens.join("|")}"`;
}

function generateGoodMods(settings, regex) {
  if (settings.goodIds.length === 0) {
    return "";
  }
  const tokens = settings.goodIds
    .map((id) => idToRegex(id, regex))
    .filter((e) => e !== undefined)
    .filter(onlyUnique);

  if (settings.allGoodMods) {
    return tokens
      .map((token) => token.includes(" ") ? `"${token}"` : token).join(" ");
  } else {
    return `"${tokens.join("|")}"`;
  }
}

function qualityQualifier(settings) {
  function qualityType(type) {
    if (type === "regular") return "lity:.*";
    if (type === "currency") return "urr.*";
    if (type === "divination") return "div.*";
    if (type === "rarity") return "ty\\).*";
    if (type === "pack size") return "ze\\).*";
    // 3.30: Maven's Chisel of Scarabs became Maven's Chisel of Threads.
    // Targets "Quality (Threads): +N%" ("Cards)" ends in "rds)", so no clash).
    if (type === "threads") return "ads\\).*";
    return "";
  }

  const result = [
    addQuantifier(qualityType("regular"), generateNumberRegex(settings.quality.regular, settings.optimizeQuality)),
    addQuantifier(qualityType("currency"), generateNumberRegex(settings.quality.currency, settings.optimizeQuality)),
    addQuantifier(qualityType("divination"), generateNumberRegex(settings.quality.divination, settings.optimizeQuality)),
    addQuantifier(qualityType("rarity"), generateNumberRegex(settings.quality.rarity, settings.optimizeQuality)),
    addQuantifier(qualityType("pack size"), generateNumberRegex(settings.quality.packSize, settings.optimizeQuality)),
    addQuantifier(qualityType("threads"), generateNumberRegex(settings.quality.threads, settings.optimizeQuality)),
  ].filter((e) => e !== "");

  if (settings.anyQuality) {
    if (result.length === 0) return "";
    const r = result.map((e) => e.slice(1, -1)).join("|");
    return `"${r}"`;
  } else {
    return result.join(" ");
  }
}

function corruptedMapCheck(settings) {
  if (settings.corrupted.enabled) {
    return settings.corrupted.include ? "pte" : "!pte";
  }
  return "";
}

function unidentifiedMap(settings) {
  if (settings.unidentified.enabled) {
    return settings.unidentified.include ? "tified" : "!tified";
  }
  return "";
}

function optimize(string) {
  return string
    .replaceAll(`"!"`, "")
    .replaceAll("[8-9]", "[89]")
    .replaceAll("[9-9]", "9");
}

/**
 * Compose the final map mod regex.
 *
 * CONTRACT: filter ORDER in the template string matters for parseMapRegex().
 * The reverse-parser at the bottom of this file relies on tokenising
 * top-down with quoted-term boundaries; if you reorder these segments,
 * the parser will still work for a clean round trip, BUT existing user-saved
 * regexes (in the regex library) won't lossless-decode anymore. Treat this
 * order as part of the public contract, same as a wire format. (☕)
 */
export function generateMapModRegex(settings, regex) {
  const exclusions = generateBadMods(settings, regex);
  const inclusions = generateGoodMods(settings, regex);
  // 3.30: "Atlas Drops: +N%" replaced the "Item Quantity: +N%" map property.
  const quantity = addQuantifier("ops:.*", generateNumberRegex(settings.quantity, settings.optimizeQuant));
  const packsize = addQuantifier("iz.*", generateNumberRegex(settings.packsize, settings.optimizePacksize));
  const mapDrop = addQuantifier("re maps.*", generateNumberRegex(settings.mapDropChance, false));
  const itemRarity = addQuantifier("m rar.*", generateNumberRegex(settings.itemRarity, false));
  const quality = qualityQualifier(settings);
  const rarity = addRarityRegex(settings.rarity.normal, settings.rarity.magic, settings.rarity.rare, settings.rarity.include);
  const corrupted = corruptedMapCheck(settings);
  const unidentified = unidentifiedMap(settings);

  const result = `${exclusions} ${inclusions} ${quantity} ${packsize} ${itemRarity} ${quality} ${rarity} ${mapDrop} ${corrupted} ${unidentified}`
    .trim().replaceAll(/\s{2,}/g, ' ');

  return optimize(result);
}

/* ── Regex Import (reverse-parse a generated regex back into settings) ── */

/**
 * CONTRACT: this is the inverse of generateMapModRegex(). For any settings
 * S, parseMapRegex(generateMapModRegex(S)) should reproduce S exactly (or
 * as close as the optimization passes allow — `optimize()` collapses
 * `[8-9]` → `[89]` etc. and `reverseNumber()` brute-forces 1..500 to
 * recover the original).
 *
 * If you add a new field to settings, you MUST update both ends or the
 * regex library will silently lose data on the next save/load cycle.
 */
export function parseMapRegex(input, regexData) {
  const settings = {
    badIds: [], goodIds: [], allGoodMods: false,
    quantity: '', optimizeQuant: false,
    packsize: '', optimizePacksize: false,
    itemRarity: '', mapDropChance: '',
    quality: { regular: '', currency: '', divination: '', rarity: '', packSize: '', threads: '' },
    optimizeQuality: false, anyQuality: false,
    rarity: { normal: false, magic: false, rare: false, include: true },
    corrupted: { enabled: false, include: true },
    unidentified: { enabled: false, include: true },
  };

  if (!input || !input.trim()) return settings;

  const terms = tokenizeRegex(input.trim());

  const numericPrefixes = [
    { prefix: 'ops:.*', quantKey: 'quantity', optKey: 'optimizeQuant' },
    { prefix: 'iz.*', quantKey: 'packsize', optKey: 'optimizePacksize' },
    { prefix: 'm rar.*', quantKey: 'itemRarity', optKey: null },
    { prefix: 're maps.*', quantKey: 'mapDropChance', optKey: null },
  ];

  for (const term of terms) {
    const isQuoted = term.startsWith('"');
    const content = isQuoted ? term.slice(1, -1) : term;

    // Unquoted: corrupted / unidentified / bare include mods (allGoodMods mode)
    if (!isQuoted) {
      if (content === 'pte') { settings.corrupted = { enabled: true, include: true }; continue; }
      if (content === '!pte') { settings.corrupted = { enabled: true, include: false }; continue; }
      if (content === 'tified') { settings.unidentified = { enabled: true, include: true }; continue; }
      if (content === '!tified') { settings.unidentified = { enabled: true, include: false }; continue; }
      const matches = matchTokens(content, regexData.tokens);
      if (matches.length > 0) {
        settings.allGoodMods = true;
        for (const t of matches) if (!settings.goodIds.includes(t.id)) settings.goodIds.push(t.id);
      }
      continue;
    }

    // Quoted terms
    const isExclude = content.startsWith('!');
    const body = isExclude ? content.slice(1) : content;

    // Numeric filters (quantity, packsize, item rarity, map drop)
    let numMatch = false;
    for (const { prefix, quantKey, optKey } of numericPrefixes) {
      if (body.startsWith(prefix)) {
        const numPart = body.slice(prefix.length).replace(/%$/, '');
        const r = reverseNumber(numPart);
        if (r) {
          settings[quantKey] = String(r.value);
          if (optKey) settings[optKey] = r.optimized;
        }
        numMatch = true;
        break;
      }
    }
    if (numMatch) continue;

    // Rarity: "y: n", "y: (n|m)", "!y: r", etc.
    if (/^!?y:\s/.test(content)) {
      const excl = content.startsWith('!');
      const inner = content.replace(/^!?y:\s*/, '').replace(/[()]/g, '');
      const parts = inner.split('|').map(s => s.trim());
      settings.rarity = {
        normal: parts.includes('n'), magic: parts.includes('m'),
        rare: parts.includes('r'), include: !excl,
      };
      continue;
    }

    // Mod patterns (split by | and match against tokens)
    const patterns = body.split('|');
    for (const p of patterns) {
      const trimmed = p.trim();
      if (!trimmed) continue;
      const matches = matchTokens(trimmed, regexData.tokens);
      for (const t of matches) {
        const list = isExclude ? settings.badIds : settings.goodIds;
        if (!list.includes(t.id)) list.push(t.id);
      }
    }
  }

  return settings;
}

function tokenizeRegex(input) {
  const terms = [];
  let i = 0;
  while (i < input.length) {
    while (i < input.length && input[i] === ' ') i++;
    if (i >= input.length) break;
    if (input[i] === '"') {
      const end = input.indexOf('"', i + 1);
      if (end === -1) { terms.push(input.slice(i) + '"'); break; }
      terms.push(input.slice(i, end + 1));
      i = end + 1;
    } else {
      let end = i;
      while (end < input.length && input[end] !== ' ' && input[end] !== '"') end++;
      terms.push(input.slice(i, end));
      i = end;
    }
  }
  return terms;
}

function matchTokens(pattern, tokens) {
  // Exact match on token regex field first
  const exact = tokens.filter(t => t.regex === pattern);
  if (exact.length > 0) return exact;
  // Regex match on rawText (handles optimized patterns)
  try {
    const re = new RegExp(pattern, 'i');
    return tokens.filter(t => re.test(t.rawText));
  } catch {
    const lower = pattern.toLowerCase();
    return tokens.filter(t => t.rawText.toLowerCase().includes(lower));
  }
}

function reverseNumber(pattern) {
  function opt(s) {
    return s.replaceAll('[8-9]', '[89]').replaceAll('[9-9]', '9');
  }
  for (let n = 1; n <= 500; n++) {
    if (opt(generateNumberRegex(String(n), false)) === pattern) return { value: n, optimized: false };
  }
  for (let n = 1; n <= 500; n++) {
    if (opt(generateNumberRegex(String(n), true)) === pattern) return { value: n, optimized: true };
  }
  // Saved library regexes may hold the pre-fix shapes for N 101–109 and
  // non-round 151–189 (those under-matched 200+); decode them to their N.
  for (let n = 101; n <= 189; n++) {
    const [d1, d2] = [String(n)[1], String(n)[2]];
    const legacy = n < 110 ? `(\\d0[${d2}-9]|\\d[1-9].)`
      : n >= 151 && d2 !== "0" && d1 !== "9" ? `[12]([${d1}-9][${d2}-9]|[${Number(d1) + 1}-9].)`
      : null;
    if (legacy && opt(legacy) === pattern) return { value: n, optimized: false };
  }
  return null;
}
