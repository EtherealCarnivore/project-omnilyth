/*
 * Poe2StageStrip.jsx — picks which levels of a levelling plan the tree shows.
 * Appears only for files whose passives change with level.
 */
const label = ({ from, to }) => (from === to ? `Level ${from}` : `Level ${from}–${to}`);
const STEP = 'w-9 h-9 lg:w-7 lg:h-7 shrink-0 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700 disabled:opacity-40 disabled:hover:bg-zinc-800';

export default function Poe2StageStrip({ stages, index, onChange }) {
  const last = stages.length - 1;
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 border-b border-white/[0.06] bg-zinc-950/80 text-xs" role="group" aria-label="Levels shown">
      <button className={STEP} onClick={() => onChange(index - 1)} disabled={index === 0} aria-label="Earlier levels">
        ‹
      </button>
      <button className={STEP} onClick={() => onChange(index + 1)} disabled={index === last} aria-label="Later levels">
        ›
      </button>
      <span className="text-zinc-200 font-medium tabular-nums whitespace-nowrap" aria-live="polite">
        {label(stages[index])}{' '}
        <span className="text-zinc-500 font-normal">
          · {index + 1} of {stages.length}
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
        <span className="ml-auto flex items-center gap-2 text-zinc-400">
          <span className="hidden md:inline">View only</span>
          <button onClick={() => onChange(last)} className="px-2 py-1.5 rounded text-cyan-300 hover:text-cyan-200 whitespace-nowrap">
            Edit final tree
          </button>
        </span>
      )}
    </div>
  );
}
