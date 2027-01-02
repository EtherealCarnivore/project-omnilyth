/** One-click row of ready-made PoE 2 searches: click a name, paste in game. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SUGGESTED_REGEXES } from '../data/poe2/suggestedRegexes';

export default function QuickSearches({ group, title = 'Ready-made searches' }) {
  const [last, setLast] = useState(null); // { item, ok }
  const items = SUGGESTED_REGEXES.find((g) => g.id === group)?.items ?? [];

  async function copy(item) {
    try {
      await navigator.clipboard.writeText(item.pattern);
      setLast({ item, ok: true });
    } catch {
      setLast({ item, ok: false });
    }
  }

  return (
    <section aria-label={title} className="rounded-xl border border-white/[0.06] bg-zinc-900/60 p-4 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className="text-sm font-semibold text-zinc-200">{title}</h2>
        <Link to="/library" className="text-xs text-cyan-400/90 underline-offset-2 hover:text-cyan-300 hover:underline">
          See what each one finds
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => copy(item)}
            title={item.description}
            className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              last?.ok && last.item.id === item.id
                ? 'border-green-500/40 bg-green-500/15 text-green-300'
                : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div role="status" className="text-xs text-zinc-400">
        {last ? (
          <>
            {last.ok ? 'Copied. Finds: ' : 'Could not copy, so select it here. Finds: '}
            {last.item.description}.
            <code className="mt-1.5 block rounded bg-black/30 p-2 font-mono text-cyan-200 break-all select-all">{last.item.pattern}</code>
          </>
        ) : (
          'Click one to copy it, then paste it into the search box in game.'
        )}
      </div>
    </section>
  );
}
