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
  return null;
}

/**
 * True when the first number on every sample is 1 or more. A minimum is matched on
 * the whole-number part, which works for "5.9" but never for "0.4".
 */
export const minUsable = (own) => own.every((s) => Number(s.match(/\d+(\.\d+)?/)?.[0] ?? 0) >= 1);

export function findMin(text, own, others) {
  const at = text.indexOf('#');
  if (at < 0 || !minUsable(own)) return null;
  const { value } = lineStart(text);
  const rest = text.slice(at + 1);
  const ok = (after) => {
    const re = new RegExp(`${value}(\\d+)${after}`, 'i');
    return hitsAll(re, own) && hitsNone(re, others);
  };
  if (ok('')) return [value, ''];
  for (const t of tails(rest)) if (ok(`.*${t}`)) return [value, `.*${t}`];
  return null;
}
