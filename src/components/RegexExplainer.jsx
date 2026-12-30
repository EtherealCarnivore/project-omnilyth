/**
 * RegexExplainer.jsx — "what does this search do?" for the PoE 2 regex tools.
 *
 * Paste a search copied from a guide, a stream or another tool and read it
 * back as the mods it lights up. The parsing lives in src/lib/poe2RegexExplain.js;
 * this is only the panel. `entries` are the lines a tooltip can contain for
 * the tool that hosts it, and `onLoad`, when given, receives the explained
 * groups so the host can tick the same mods in its own builder.
 */
import { useDeferredValue, useMemo, useState } from 'react';
import { describeValues, explainSearch } from '../lib/poe2RegexExplain';

const MAX_INPUT = 2000;
const MAX_HITS_SHOWN = 6;

export default function RegexExplainer({ entries, itemNoun, onLoad, defaultOpen = false }) {
  const [input, setInput] = useState('');
  const deferred = useDeferredValue(input);
  const groups = useMemo(
    () => (deferred.trim() ? explainSearch(deferred.slice(0, MAX_INPUT), entries) : []),
    [deferred, entries]
  );
  const anyHit = groups.some((g) => g.parts.some((p) => p.hits.length > 0));

  return (
    <details open={defaultOpen} className="rounded-xl border border-white/[0.06] bg-zinc-900/40">
      <summary className="cursor-pointer select-none px-4 py-3 text-sm font-semibold text-zinc-200 hover:text-white">
        Explain a search
        <span className="ml-2 font-normal text-zinc-400">paste one to see what it finds</span>
      </summary>
      <div className="px-4 pb-4 space-y-3">
        <label className="block space-y-1">
          <span className="sr-only">Search to explain</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={2}
            maxLength={MAX_INPUT}
            spellCheck={false}
            placeholder={'Paste a search, for example "tier 1[5-6]\\)" "!tra f|ra co"'}
            className="w-full resize-y rounded-lg border border-white/[0.08] bg-zinc-950/50 px-3 py-2 font-mono text-sm text-cyan-100 placeholder:text-zinc-500 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
          />
        </label>

        {groups.length > 0 && (
          <div className="space-y-2" aria-live="polite">
            <p className="text-sm text-zinc-300">
              {groups.length === 1
                ? `Highlights ${itemNoun} when:`
                : `Highlights ${itemNoun} only when all ${groups.length} parts are true:`}
            </p>
            <ol className="space-y-2">
              {groups.map((group, gi) => (
                <li key={gi} className="rounded-lg border border-white/[0.06] bg-zinc-950/40 p-3 space-y-2">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className={`text-xs font-semibold ${group.negate ? 'text-amber-300' : 'text-cyan-300'}`}>
                      {group.negate ? 'Has none of' : group.parts.length > 1 ? 'Has any of' : 'Has'}
                    </span>
                    <code className="font-mono text-xs text-zinc-400 break-all">&quot;{group.raw}&quot;</code>
                  </div>
                  <ul className="space-y-1.5">
                    {group.parts.map((part, pi) => <Part key={pi} part={part} />)}
                  </ul>
                </li>
              ))}
            </ol>
            {onLoad && (
              <button
                type="button"
                disabled={!anyHit}
                onClick={() => onLoad(groups)}
                className="min-h-9 rounded-lg border border-cyan-500/30 bg-cyan-500/15 px-3 py-1.5 text-xs text-cyan-200 hover:bg-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-40 motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Load these into the builder
              </button>
            )}
          </div>
        )}
      </div>
    </details>
  );
}

function Part({ part }) {
  if (!part.valid) {
    return (
      <li className="text-sm text-red-300">
        <code className="font-mono text-xs">{part.source}</code> is not a valid pattern.
      </li>
    );
  }
  if (part.hits.length === 0) {
    return (
      <li className="text-sm text-zinc-400">
        <code className="font-mono text-xs text-zinc-300">{part.source}</code> matches nothing this tool knows about.
      </li>
    );
  }
  const shown = part.hits.slice(0, MAX_HITS_SHOWN);
  return (
    <li className="text-sm">
      <code className="font-mono text-xs text-cyan-200">{part.source}</code>
      {part.hits.length > 1 && (
        <span className="ml-2 text-xs text-amber-300">matches {part.hits.length} different mods</span>
      )}
      <ul className="mt-1 space-y-1 border-l border-white/[0.08] pl-3">
        {shown.map(({ entry, values }) => {
          const span = describeValues(values);
          return (
            <li key={entry.id} className="text-zinc-200">
              {entry.label ? (
                <span className="block leading-snug">{entry.label}{span ? `: ${span}` : ''}</span>
              ) : (
                <>
                  {entry.lines.map((line, i) => (
                    <span key={i} className="block leading-snug">{line}</span>
                  ))}
                  {span && <span className="block text-xs text-zinc-400">value: {span}</span>}
                </>
              )}
            </li>
          );
        })}
        {part.hits.length > shown.length && (
          <li className="text-xs text-zinc-400">and {part.hits.length - shown.length} more</li>
        )}
      </ul>
    </li>
  );
}
