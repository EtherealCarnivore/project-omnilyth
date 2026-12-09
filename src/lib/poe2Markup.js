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

const ALIASES = { bold: 'b', italic: 'i', italics: 'i', underline: 'u' };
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

const HEAD = /^<([a-zA-Z]+)(?:\(([^)]*)\))?>/;

function matchingBrace(text, start) {
  let depth = 1;
  for (let k = start; k < text.length; k++) {
    if (text[k] === '{') depth++;
    else if (text[k] === '}' && --depth === 0) return k;
  }
  return -1;
}

/** Reads a tag at the start of `rest`: { style } | { color } | { problem }, or null when it isn't a tag. */
function readTag(rest) {
  const m = HEAD.exec(rest);
  if (!m) return null;
  const name = ALIASES[m[1]] || m[1];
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
export function parseMarkup(text, onProblem = () => {}) {
  const out = [];
  let literal = '';
  const flush = () => {
    if (literal) out.push(literal);
    literal = '';
  };
  let i = 0;
  while (i < text.length) {
    const tag = text[i] === '<' ? readTag(text.slice(i)) : null;
    if (!tag) {
      literal += text[i++];
      continue;
    }
    const open = i + tag.length;
    const close = text[open] === '{' ? matchingBrace(text, open + 1) : -1;
    if (tag.problem || close < 0) {
      onProblem(tag.problem || `${text.slice(i, open)} ${text[open] === '{' ? 'has no closing }' : 'must be followed by {…}'}.`);
      literal += text.slice(i, open);
      i = open;
      continue;
    }
    flush();
    out.push({ style: tag.style, color: tag.color, children: parseMarkup(text.slice(open + 1, close), onProblem) });
    i = close + 1;
  }
  flush();
  return out;
}

/** The text without its tags. */
export function plainText(text) {
  const join = (nodes) => nodes.map((n) => (typeof n === 'string' ? n : join(n.children))).join('');
  return typeof text === 'string' ? join(parseMarkup(text)) : '';
}
