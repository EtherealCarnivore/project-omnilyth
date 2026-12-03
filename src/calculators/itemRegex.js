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
  // they need them. Each fragment is tied to the base so it cannot match inside
  // a base name or another tooltip line: a prefix fragment must sit in the word(s)
  // right before " Base", a suffix fragment after "Base ". \S*\s keeps a longer
  // base ("Iron Ring" vs "Ring") out of the prefix side; (\S*'s\s)? lets a
  // two-word prefix ("Lava Caller's") carry its fragment in the first word.
  // ^Base / Base$ mean "no prefix" / "no suffix".
  const group = (frags) => `(${frags.join("|")})`;
  const multiWordPrefix = mods.some((e) => e.affix === "PREFIX" && (!e.mod || /\s/.test(e.mod.name)));
  const prefixBase = prefixes.length > 0 ? `${group(prefixes)}\\S*\\s${multiWordPrefix ? "(\\S*'s\\s)?" : ""}${item}` : "";
  const prefixTerm = prefixBase && `${prefixBase}(\\s|$)`;
  const suffixTerm = suffixes.length > 0 ? `(^|\\s)${item}\\s.*${group(suffixes)}` : "";
  const affixTerms = [prefixTerm, suffixTerm].filter(Boolean);

  if (prefixes.length === 0 && suffixes.length === 0 && (onlyIfBothPrefixAndSuffix || !matchOpenAffix)) return "";

  if (!matchOpenAffix && !onlyIfBothPrefixAndSuffix) {
    return `"${affixTerms.join("|")}"`;
  } else if (!matchOpenAffix && onlyIfBothPrefixAndSuffix) {
    if (prefixBase && suffixTerm) return `"${prefixBase}\\s.*${group(suffixes)}"`;
    return `"${affixTerms[0]}"`;
  } else if (matchOpenAffix && onlyIfBothPrefixAndSuffix) {
    const prefixSide = prefixTerm ? `${prefixTerm}|^${item}` : `^${item}`;
    const suffixSide = suffixTerm ? `${suffixTerm}|${item}$` : `${item}$`;
    return `"${prefixSide}" "${suffixSide}"`;
  } else {
    return `"${affixTerms.concat([`^${item}`, `${item}$`]).join("|")}"`;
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
