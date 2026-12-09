/*
 * Poe2StageStrip.jsx — picks which levels of a levelling plan the tree shows.
 * Appears only for files whose passives change with level.
 */
import { useRef } from 'react';

const label = ({ from, to }) => (from === to ? `Level ${from}` : `Level ${from}–${to}`);
const STEP = 'w-11 h-11 lg:w-7 lg:h-7 shrink-0 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700 aria-disabled:opacity-40 aria-disabled:hover:bg-zinc-800';

export default function Poe2StageStrip({ stages, index, onChange }) {
  const earlier = useRef(null);
  const last = stages.length - 1;
  // aria-disabled, not disabled: a button that disables itself loses focus.
  const step = (to) => to >= 0 && to <= last && onChange(to);
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 border-b border-white/[0.06] bg-zinc-950/80 text-xs" role="group" aria-label="Levels shown">
      <button ref={earlier} className={STEP} onClick={() => step(index - 1)} aria-disabled={index === 0} aria-label="Earlier levels">
        ‹
      </button>
      <button className={STEP} onClick={() => step(index + 1)} aria-disabled={index === last} aria-label="Later levels">
        ›
      </button>
      <span className="text-zinc-200 font-medium tabular-nums" aria-live="polite">
        <span className="whitespace-nowrap">{label(stages[index])}</span>{' '}
        <span className="text-zinc-400 font-normal whitespace-nowrap">
          · {index + 1} of {stages.length}
          {index < last && ' · view only'}
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={last}
        value={index}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Stage"
        aria-valuetext={label(stages[index])}
        className="hidden sm:block flex-1 max-w-md accent-cyan-500"
      />
      {index < last && (
        <button
          onClick={() => {
            onChange(last);
            earlier.current?.focus(); // this button is about to go away
          }}
          className="ml-auto min-h-11 lg:min-h-0 px-2 py-1.5 rounded text-cyan-300 hover:text-cyan-200"
        >
          Edit final tree
        </button>
      )}
    </div>
  );
}
