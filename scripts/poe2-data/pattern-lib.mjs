/**
 * pattern-lib.mjs — shared pattern search for the PoE 2 regex data builders.
 *
 * Lines use "(40-49)" for roll ranges; a template has "#" for every number.
 * The in-game search reads the rolled value and the range together, e.g.
 * "+45(40-49) to maximum Life", so patterns are tested on both forms.
 */
const RANGE = /\((-?[\d.]+)-(-?[\d.]+)\)/g;
export const template = (s) => s.replace(RANGE, '#').replace(/\d+(\.\d+)?/g, '#');
export function rolled(s, at, ranged) {
  return s.replace(RANGE, (all, a, b) => {
    const v = Number(a) + (b - a) * at;
    const shown = /\./.test(a + b) ? v.toFixed(1) : String(Math.round(v));
    return ranged ? shown + all : shown;
  });
}
export const forms = (s) => [...new Set([0, 1].flatMap((at) => [rolled(s, at, false), rolled(s, at, true)]))];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Anchor for the start of a line, up to its first number. */
function lineStart(text) {
  if (text.startsWith('#')) return { any: '^\\d', value: '^' };
  if (text.startsWith('+#')) return { any: '^\\+', value: '^\\+' };
  if (text.startsWith('-#')) return { any: '^-', value: '^-' };
  const word = esc(text.slice(0, 3).trimEnd().toLowerCase());
  return { any: `^${word}`, value: `^${word}\\D*` };
}

/** Literal pieces of `text`, never spanning a number. */
function pieces(text, min, max) {
  const out = new Set();
  for (const seg of text.toLowerCase().split('#')) {
    for (let len = min; len <= Math.min(max, seg.length); len++) {
      for (let i = 0; i + len <= seg.length; i++) {
        const p = seg.slice(i, i + len);
        if (p === p.trim()) out.add(p);
      }
    }
  }
  return [...out].sort((a, b) => a.length - b.length);
}

// Shortest literal worth using. Rare item names are random words the mod tables
// don't list, and shorter pieces ("d at") could hit one.
const MIN_LITERAL = 5;

function* tails(text) {
  const own = pieces(text, MIN_LITERAL, 60);
  const last = text.toLowerCase().split('#').pop();
  for (const p of own) if (p.length <= 9) yield esc(p);
  for (let n = MIN_LITERAL; n <= Math.min(9, last.length); n++) yield `${esc(last.slice(-n).trimStart())}$`;
  const small = pieces(text, 3, 4);
  for (const a of small) for (const b of small) yield `${esc(a)}.*${esc(b)}`;
  for (const a of small) yield `${esc(a)}.*${esc(last.slice(-4).trimStart())}$`;
  for (const p of own) yield esc(p);
  yield `${esc(last)}$`;
}

/**
 * Patterns that run across a number: the text before it, the value with its
 * hidden range, the text after it. Last resort, for a line whose every word
 * also sits in another line and only the place of the number differs
 * ("Regenerate 12 Life per second" / "Regenerate 3% of your Maximum Life per second").
 * "\d\S*" is the whole value: "12", "12.5", "12(9.1-13)".
 */
function* spans(text) {
  const segs = text.toLowerCase().split('#');
  const found = [];
  for (let i = 0; i + 1 < segs.length; i++) {
    for (let before = 0; before <= Math.min(8, segs[i].length); before++) {
      for (let after = 1; after <= Math.min(8, segs[i + 1].length); after++) {
        if (before + after < 4) continue;
        found.push(`${esc(segs[i].slice(segs[i].length - before))}\\d\\S*${esc(segs[i + 1].slice(0, after))}`);
      }
    }
  }
  yield* found.sort((a, b) => a.length - b.length);
}

const hitsAll = (re, set) => set.every((s) => re.test(s));
const hitsNone = (re, set) => !set.some((s) => re.test(s));

export function findPattern(text, own, others) {
  const ok = (src) => {
    const re = new RegExp(src, 'i');
    return hitsAll(re, own) && hitsNone(re, others);
  };
  for (const t of tails(text)) if (ok(t)) return t;
  const { any } = lineStart(text);
  for (const t of tails(text)) if (ok(`${any}.*${t}`)) return `${any}.*${t}`;
  for (const t of spans(text)) if (ok(t)) return t;
  return null;
}

/**
 * True when the first number on every sample is 1 or more. A minimum is matched on
 * the whole-number part, which works for "5.9" but never for "0.4".
 */
export const minUsable = (own) => own.every((s) => Number(s.match(/\d+(\.\d+)?/)?.[0] ?? 0) >= 1);

/**
 * [before, after] to wrap around a number range, for "this line with at least N".
 * `nth` picks which number on the line the minimum applies to (0 = the first).
 * A later number is reached by stepping over the earlier ones, hidden range
 * included: "^add\D*\d+(\(\S+\))? to " then the value.
 * `valueTail` also allows an `after` that starts at the value itself ("\S* lif").
 */
export function findMin(text, own, others, { nth = 0, valueTail = false } = {}) {
  const parts = text.split('#');
  if (parts.length - 1 <= nth || (nth === 0 && !minUsable(own))) return null;
  let { value } = lineStart(text);
  for (let i = 1; i <= nth; i++) value += `\\d+(\\(\\S+\\))?${esc(parts[i].toLowerCase())}`;
  const rest = parts.slice(nth + 1).join('#');
  const ok = (after) => {
    const re = new RegExp(`${value}(\\d+)${after}`, 'i');
    return hitsAll(re, own) && hitsNone(re, others);
  };
  if (ok('')) return [value, ''];
  for (const t of tails(rest)) if (ok(`.*${t}`)) return [value, `.*${t}`];
  if (!valueTail) return null;
  // The words right after the value, for a line that differs from another only
  // in what follows the number. "\S*" is the rest of the value and its range.
  const next = rest.toLowerCase();
  for (let n = 2; n <= Math.min(10, next.length); n++) {
    const after = `\\S*${esc(next.slice(0, n))}`;
    if (next.slice(0, n) === next.slice(0, n).trimEnd() && ok(after)) return [value, after];
  }
  return null;
}
