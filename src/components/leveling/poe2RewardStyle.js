/**
 * Glyph + colour per PoE 2 permanent-reward type, shared by the route steps,
 * the bonus strip pips and the rewards rail so one bonus reads the same in
 * all three places. Glyphs are text-presentation symbols (no emoji fonts).
 */
import { resistElement } from '../../utils/poe2LevelingProgress';

const BY_TYPE = {
  spirit: { glyph: '✦', text: 'text-violet-300', ring: 'border-violet-500/50', bar: 'border-l-violet-500/70', fill: 'bg-violet-500/25' },
  passive: { glyph: '◆', text: 'text-lime-300', ring: 'border-lime-500/50', bar: 'border-l-lime-500/70', fill: 'bg-lime-500/20' },
  life: { glyph: '♥', text: 'text-rose-300', ring: 'border-rose-500/50', bar: 'border-l-rose-500/70', fill: 'bg-rose-500/20' },
  bench: { glyph: '⚒', text: 'text-amber-300', ring: 'border-amber-500/50', bar: 'border-l-amber-500/70', fill: 'bg-amber-500/20' },
  'charm-slot': { glyph: '⬢', text: 'text-teal-300', ring: 'border-teal-500/50', bar: 'border-l-teal-500/70', fill: 'bg-teal-500/20' },
  attribute: { glyph: '▲', text: 'text-zinc-200', ring: 'border-zinc-400/50', bar: 'border-l-zinc-400/70', fill: 'bg-zinc-500/25' },
  mana: { glyph: '◆', text: 'text-blue-300', ring: 'border-blue-500/50', bar: 'border-l-blue-500/70', fill: 'bg-blue-500/20' },
  ascendancy: { glyph: '♛', text: 'text-amber-200', ring: 'border-amber-400/60', bar: 'border-l-amber-400/80', fill: 'bg-amber-400/20' },
  buff: { glyph: '✚', text: 'text-emerald-300', ring: 'border-emerald-500/50', bar: 'border-l-emerald-500/70', fill: 'bg-emerald-500/20' },
};

const RESIST = {
  cold: { glyph: '❄', text: 'text-sky-300', ring: 'border-sky-500/50', bar: 'border-l-sky-500/70', fill: 'bg-sky-500/20' },
  fire: { glyph: '▴', text: 'text-orange-300', ring: 'border-orange-500/50', bar: 'border-l-orange-500/70', fill: 'bg-orange-500/20' },
  lightning: { glyph: 'ϟ', text: 'text-yellow-300', ring: 'border-yellow-500/50', bar: 'border-l-yellow-500/70', fill: 'bg-yellow-500/20' },
  chaos: { glyph: '◉', text: 'text-fuchsia-300', ring: 'border-fuchsia-500/50', bar: 'border-l-fuchsia-500/70', fill: 'bg-fuchsia-500/20' },
  all: { glyph: '◈', text: 'text-sky-200', ring: 'border-sky-400/50', bar: 'border-l-sky-400/70', fill: 'bg-sky-500/20' },
};

const FALLBACK = { glyph: '•', text: 'text-cyan-300', ring: 'border-cyan-500/50', bar: 'border-l-cyan-500/70', fill: 'bg-cyan-500/20' };

export function rewardStyle(step) {
  const type = step?.reward?.type;
  if (type === 'resist') return RESIST[resistElement(step)];
  return BY_TYPE[type] ?? FALLBACK;
}
