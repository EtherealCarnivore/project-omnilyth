import { generateNumberRegex } from './mapModRegex';

function itemNumberRegex(number) {
  return generateNumberRegex(number, false).replaceAll(".", "\\d");
}

export function generateMagicItemRegex(settings) {
  const itemBase = settings.itembase;
  const selectedMods = settings.selectedMagicMods;
  if (!itemBase) return "";
  const mods = selectedMods.filter((e) => e.basetype === itemBase.baseType);
  const prefixes = mods.filter((e) => e.affix === "PREFIX").map((e) => e.regex.desc);
  const suffixes = mods.filter((e) => e.affix === "SUFFIX").map((e) => e.regex.desc);
  const item = itemBase.item;
  const { matchOpenAffix, onlyIfBothPrefixAndSuffix } = settings.magicSettings;

  // The magic item name is one line: "<Prefix> <Base> <of Suffix>". Fragments in
  // magicItemMods.js match anywhere in that line and already carry ^ / $ where
  // they need them, so they are emitted as-is. ^Base / Base$ mean "no prefix" /
  // "no suffix"; ".*" keeps a prefix fragment before the base and a suffix
  // fragment after it (suffixes read "Base of the ...").
  const group = (frags) => `(${frags.join("|")})`;

  if (prefixes.length === 0 && suffixes.length === 0 && (onlyIfBothPrefixAndSuffix || !matchOpenAffix)) return "";

  if (!matchOpenAffix && !onlyIfBothPrefixAndSuffix) {
    return `"${prefixes.concat(suffixes).join("|")}"`;
  } else if (!matchOpenAffix && onlyIfBothPrefixAndSuffix) {
    const prefixMatch = prefixes.length > 0 ? `${group(prefixes)}.*` : "";
    const suffixMatch = suffixes.length > 0 ? `.*${group(suffixes)}` : "";
    return `"${prefixMatch}${item}${suffixMatch}"`;
  } else if (matchOpenAffix && onlyIfBothPrefixAndSuffix) {
    const prefixTerm = prefixes.length > 0 ? `${group(prefixes)}.*${item}|^${item}` : `^${item}`;
    const suffixTerm = suffixes.length > 0 ? `${item}.*${group(suffixes)}|${item}$` : `${item}$`;
    return `"${prefixTerm}" "${suffixTerm}"`;
  } else {
    return `"${prefixes.concat(suffixes).concat([`^${item}`, `${item}$`]).join("|")}"`;
  }
}

export function generateRareItemRegex(affixMap, settings) {
  const itemBase = settings.itembase;
  const selectedMods = settings.selectedRareMods;

  if (!itemBase) return "";

  const mods = Object.entries(selectedMods)
    .map(([key, value]) => ({ key, value, regex: affixMap[key] }));

  const result = mods
    .filter((e) => e.value.selected)
    .filter((e) => e.key.startsWith(itemBase.baseType))
    .map((e) => {
      const rangeInRegex = e.regex.on[0];
      const hasRangeInsideRegex = rangeInRegex !== undefined
        && e.value.values[rangeInRegex] !== ""
        && e.value.values[rangeInRegex] !== undefined;
      const regex = hasRangeInsideRegex
        ? e.regex.regex.replace(
            "\\d+",
            itemNumberRegex(e.value.values[rangeInRegex])
          )
        : e.regex.regex;
      const numbersBefore = e.regex.before
        .map((number) => e.value.values[number])
        .filter((v) => v !== undefined && v !== "")
        .map((f) => itemNumberRegex(f))
        .join(".*");
      const numbersAfter = e.regex.after
        .map((number) => e.value.values[number])
        .filter((v) => v !== undefined && v !== "")
        .map((f) => itemNumberRegex(f))
        .join(".*");

      return [numbersBefore, regex, numbersAfter]
        .filter((v) => v !== undefined && v !== "")
        .join(".*");
    });

  const baseNameTerm = settings.rareSettings.includeBaseName && itemBase.item ? `"${itemBase.item}"` : "";

  if (settings.rareSettings.matchAnyMod) {
    const regex = result.join("|");
    const modTerm = regex.length > 0 ? `"${regex}"` : "";
    return [baseNameTerm, modTerm].filter(Boolean).join(" ");
  } else {
    return [baseNameTerm, ...result.map((e) => `"${e}"`)].filter(Boolean).join(" ");
  }
}
