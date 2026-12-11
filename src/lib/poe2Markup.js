/*
 * poe2Markup.js — the markup grammar of `.build` text fields
 * (description and every additional_text), shared by the renderer and the
 * file checker so they can't disagree.
 *
 *   <tag>{text}    tags nest; text runs to the matching brace
 *
 * Tags, from https://www.pathofexile.com/developer/docs/game:
 *   r b i u        regular, bold, italic, underline
 *   s m l          small, medium, large
 *   colour names, and rgb(r, g, b)
 * The long forms (bold, italic, italics, underline) come from the first
 * published version of the format and are still found in files.
 */

const ALIASES = new Map([['bold', 'b'], ['italic', 'i'], ['italics', 'i'], ['underline', 'u']]);
export const STYLE_TAGS = ['r', 'b', 'i', 'u', 's', 'm', 'l'];
/** Named colours, lightened where needed to stay readable on a dark page. */
export const COLORS = {
  red: '#f87171',
  orange: '#fb923c',
  yellow: '#fde047',
  green: '#4ade80',
  blue: '#7aa2ff',
  indigo: '#a5b4fc',
  violet: '#d8a4ff',
  black: '#71717a',
  white: '#ffffff',
  grey: '#a1a1aa',
  bronze: '#d6975a',
  silver: '#cbd5e1',
  gold: '#e6c36a',
  unique: '#d98a4e',
};

// Text comes from strangers' files, so parsing is one pass, with limits no
// real note comes near.
const MAX_LENGTH = 20_000;
const MAX_DEPTH = 32;

const HEAD = /<([a-zA-Z]{1,40})(?:\(([^)]{0,40})\))?>/y;

/** Where each { closes: Map(index → index of its }). */
function matchBraces(text) {
  const closes = new Map();
  const open = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{') open.push(i);
    else if (text[i] === '}' && open.length) closes.set(open.pop(), i);
  }
  return closes;
}

/** Reads a tag at `at`: { style } | { color } | { problem }, or null when it isn't a tag. */
function readTag(text, at) {
  HEAD.lastIndex = at;
  const m = HEAD.exec(text);
  if (!m) return null;
  const name = ALIASES.get(m[1]) || m[1];
  const length = m[0].length;
  if (name === 'rgb') {
    const parts = (m[2] || '').split(',').map((v) => v.trim());
    const good = parts.length === 3 && parts.every((v) => /^\d+$/.test(v) && Number(v) <= 255);
    return good ? { length, color: `rgb(${parts.join(', ')})` } : { length, problem: `${m[0]} needs three numbers from 0 to 255, e.g. <rgb(217, 180, 110)>.` };
  }
  if (STYLE_TAGS.includes(name)) return { length, style: name };
  if (Object.keys(COLORS).includes(name)) return { length, color: COLORS[name] };
  return { length, problem: `<${m[1]}> isn't a known tag.` };
}

/**
 * Parse markup into a tree of strings and { style | color, children }.
 * Anything malformed stays as literal text and is reported to `onProblem`.
 */
export function parseMarkup(input, onProblem = () => {}) {
  let text = input;
  if (text.length > MAX_LENGTH) {
    onProblem(`This text is longer than ${MAX_LENGTH.toLocaleString('en')} characters; only the start is read.`);
    text = `${text.slice(0, MAX_LENGTH)}…`;
  }
  const closes = matchBraces(text);

  const parse = (from, to, depth) => {
    const out = [];
    let start = from; // of the literal text not yet written out
    let i = from;
    while (i < to) {
      const tag = text[i] === '<' ? readTag(text, i) : null;
      if (!tag || i + tag.length > to) {
        i++;
        continue;
      }
      const open = i + tag.length;
      const close = open < to && text[open] === '{' ? closes.get(open) : undefined;
      const tooDeep = close !== undefined && depth >= MAX_DEPTH;
      if (tag.problem || close === undefined || tooDeep) {
        onProblem(tag.problem || (tooDeep ? `Tags are nested more than ${MAX_DEPTH} deep.` : `${text.slice(i, open)} ${text[open] === '{' ? 'has no closing }' : 'must be followed by {…}'}.`));
        i = tooDeep ? close + 1 : open;
        continue;
      }
      if (i > start) out.push(text.slice(start, i));
      out.push({ style: tag.style, color: tag.color, children: parse(open + 1, close, depth + 1) });
      i = close + 1;
      start = i;
    }
    if (to > start) out.push(text.slice(start, to));
    return out;
  };
  return parse(0, text.length, 0);
}

/** The text without its tags. */
export function plainText(text) {
  const join = (nodes) => nodes.map((n) => (typeof n === 'string' ? n : join(n.children))).join('');
  return typeof text === 'string' ? join(parseMarkup(text)) : '';
}
