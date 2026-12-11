/** Ready-made searches to copy or save under your own name. */
import { useState } from 'react';
import SaveRegexButton from './SaveRegexButton';
import { SUGGESTED_REGEXES, SUGGESTED_REGEX_PATCH } from '../data/poe2/suggestedRegexes';

export default function SuggestedRegexes() {
  const [copiedId, setCopiedId] = useState(null);

  function copy(item) {
    navigator.clipboard.writeText(item.pattern).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((id) => (id === item.id ? null : id)), 2000);
    });
  }

  return (
    <section aria-labelledby="suggested-regexes" className="glass-card rounded-xl p-4 sm:p-5 space-y-5">
      <div className="space-y-1">
        <h2 id="suggested-regexes" className="text-sm font-semibold text-zinc-300">Suggested for Path of Exile 2</h2>
        <p className="text-xs text-zinc-500">
          Copy one into the stash or vendor search, or save it under your own name. Checked
          against {SUGGESTED_REGEX_PATCH} mods; changes in 1.0 are not included yet.
        </p>
      </div>
      {SUGGESTED_REGEXES.map((group) => (
        <div key={group.id} className="space-y-2">
          <h3 className="text-xs font-semibold text-zinc-400">{group.label}</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {group.items.map((item) => (
              <li key={item.id} className="flex flex-col gap-2 rounded-lg border border-white/[0.06] bg-zinc-900/60 p-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-semibold text-zinc-100">{item.name}</h4>
                    {item.tested && (
                      <span className="rounded bg-green-500/15 px-1.5 py-0.5 text-[10px] font-medium text-green-400">Tested in game</span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-400">{item.description}</p>
                </div>
                <code className="block rounded bg-black/30 p-2 font-mono text-xs text-cyan-200 break-all">{item.pattern}</code>
                <div className="mt-auto flex gap-2">
                  <button
                    type="button"
                    onClick={() => copy(item)}
                    aria-label={`Copy ${item.name}`}
                    className="flex-1 min-h-9 rounded-lg border border-cyan-500/30 bg-cyan-500/15 px-3 py-1.5 text-xs text-cyan-200 hover:bg-cyan-500/25 motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span aria-live="polite">{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                  </button>
                  <SaveRegexButton
                    pattern={item.pattern}
                    toolId="poe2-suggested"
                    toolLabel="PoE 2 Suggested"
                    defaultName={item.name}
                    variant="compact"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
