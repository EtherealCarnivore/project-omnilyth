/**
 * Poe2MarkupRenderer.jsx — shows the markup used in PoE 2 `.build` text
 * (grammar and colours: src/lib/poe2Markup.js). Builds React elements, never
 * HTML strings; malformed tags show as literal text, like in the game.
 */
import { parseMarkup } from '../lib/poe2Markup';

const STYLE = {
  r: 'font-normal not-italic no-underline',
  b: 'font-bold',
  i: 'italic',
  u: 'underline underline-offset-2',
  s: 'text-[0.9em]',
  m: 'text-[1.1em]',
  l: 'text-[1.3em]',
};

function render(nodes) {
  return nodes.map((n, i) =>
    typeof n === 'string' ? (
      n
    ) : (
      <span key={i} className={STYLE[n.style]} style={n.color ? { color: n.color } : undefined}>
        {render(n.children)}
      </span>
    ),
  );
}

export default function Poe2MarkupRenderer({ text, className = '' }) {
  if (typeof text !== 'string') return null;
  return <span className={`whitespace-pre-line break-words ${className}`}>{render(parseMarkup(text.replace(/\r\n?/g, '\n')))}</span>;
}
