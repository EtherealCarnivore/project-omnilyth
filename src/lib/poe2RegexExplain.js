/**
 * poe2RegexExplain.js — read a PoE 2 search string back into plain meaning.
 *
 * The reverse of poe2Regex.js: given a search someone copied from a guide or
 * another tool, work out which known lines each part of it lights up, and
 * from what value. Nothing here knows about waystones or items: the caller
 * passes the lines a tooltip can contain.
 *
 * How the game reads a search (checked in game 2026-12-10, poe2Regex.js):
 *   - text inside one pair of quotes is one group; `a|b` inside it is "either";
 *   - separate groups must all match (AND); a bare word is its own group;
 *   - a group starting with `!` matches when none of it is found;
 *   - matching is per tooltip line and ignores case.
 *
 * Pure functions, no React.
 */

/**
 * Split a search into its groups.
 * @returns {{ raw: string, body: string, negate: boolean }[]}
 */
export function parseSearch(input) {
  const groups = [];
  const text = String(input ?? '');
  let i = 0;
  while (i < text.length) {
    if (/\s/.test(text[i])) { i++; continue; }
    let body;
    if (text[i] === '"') {
      const end = text.indexOf('"', i + 1);
      body = text.slice(i + 1, end === -1 ? text.length : end);
      i = end === -1 ? text.length : end + 1;
    } else {
      let j = i;
      while (j < text.length && !/\s/.test(text[j]) && text[j] !== '"') j++;
      body = text.slice(i, j);
      i = j;
    }
    if (!body) continue;
    const negate = body.startsWith('!');
    groups.push({ raw: body, body: negate ? body.slice(1) : body, negate });
  }
  return groups;
}

/** Split `a|b(c|d)|e` on the `|` that are not inside () or []. */
export function splitAlternatives(body) {
  const parts = [];
  let depth = 0;
  let inClass = false;
  let current = '';
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '\\') { current += ch + (body[i + 1] ?? ''); i++; continue; }
    if (inClass) { if (ch === ']') inClass = false; current += ch; continue; }
    if (ch === '[') inClass = true;
    else if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (ch === '|' && depth === 0) { parts.push(current); current = ''; continue; }
    current += ch;
  }
  parts.push(current);
  return parts.filter((p) => p.length > 0);
}

function compile(source) {
  try {
    return new RegExp(source, 'i');
  } catch {
    return null;
  }
}

// A pattern that never mentions a digit can't depend on the rolled value.
const readsNumbers = (source) => /\d|\\d|\\D/.test(source);

const fill = (template, value) => {
  let first = true;
  return template.replace(/#/g, () => {
    if (first) { first = false; return String(value); }
    return '10';
  });
};

/**
 * Which values of a line's first number a pattern accepts.
 * @returns {null | { any: true } | { min: number, max: number, open: boolean }}
 *   null = never matches; any = matches whatever the value; otherwise the
 *   accepted span, `open` when it runs to the top of the tested range.
 */
function acceptedValues(re, numeric, template, maxValue) {
  if (!template.includes('#')) return re.test(template) ? { any: true } : null;
  if (!numeric) return re.test(fill(template, 10)) ? { any: true } : null;
  let min = null;
  let max = null;
  for (let v = 0; v <= maxValue; v++) {
    if (re.test(fill(template, v))) {
      if (min === null) min = v;
      max = v;
    }
  }
  if (min === null) return null;
  if (min <= 1 && max === maxValue) return { any: true };
  return { min, max, open: max === maxValue };
}

/**
 * Explain a search against the lines a tooltip can contain.
 *
 * @param {string} input  the search string
 * @param {{ id: string, lines: string[], maxValue?: number }[]} entries
 *        each entry is one thing a player would recognise (a mod, an affix
 *        with several lines, a header stat); `#` marks a rolled number.
 * @returns {{
 *   raw: string, negate: boolean,
 *   parts: { source: string, valid: boolean,
 *            hits: { entry: object, values: object }[] }[]
 * }[]}
 */
export function explainSearch(input, entries) {
  return parseSearch(input).map((group) => ({
    raw: group.raw,
    negate: group.negate,
    parts: splitAlternatives(group.body).map((source) => {
      const re = compile(source);
      if (!re) return { source, valid: false, hits: [] };
      const numeric = readsNumbers(source);
      const hits = [];
      for (const entry of entries) {
        let best = null;
        for (const line of entry.lines) {
          const values = acceptedValues(re, numeric, line, entry.maxValue ?? 999);
          if (!values) continue;
          if (values.any) { best = values; break; }
          if (!best || values.min < best.min) best = values;
        }
        if (best) hits.push({ entry, values: best });
      }
      return { source, valid: true, hits };
    }),
  }));
}

/** "40 or more", "10 to 16", "" for any value. */
export function describeValues(values) {
  if (!values || values.any) return '';
  if (values.open) return `${values.min} or more`;
  if (values.min === values.max) return `exactly ${values.min}`;
  return `${values.min} to ${values.max}`;
}
