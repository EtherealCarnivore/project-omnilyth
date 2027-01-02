/**
 * Poe2TabletRegex.jsx — Tablet Regex for PoE 2 (Precursor Tablets in the stash).
 *
 * Pick a tablet type and the mods wanted; the result is a stash search. A
 * tablet rolls general mods plus the suffixes of its own type, so the list
 * narrows to what the chosen type can have. Mods combine as any / all.
 *
 * Lives in src/components/, NOT src/calculators/ — pattern generator, no math.
 */
import { useEffect, useMemo, useState } from 'react';
import tabletData from '../data/poe2/tabletMods.json';
import { DEFAULT_MAX_LEN, generateRegex } from '../lib/poe2Regex';
import RegexExplainer from './RegexExplainer';
import SaveRegexButton from './SaveRegexButton';

const STORAGE_KEY = 'omnilyth_poe2_tablet_regex_v1';
const ANY = 'any';
const GENERAL = 'General';
const MODES = [['any', 'Any of them'], ['all', 'All of them']];
const TYPES = tabletData.types;
const ALL_AFFIXES = tabletData.affixes;
const GROUPS = [GENERAL, ...TYPES];

// Stable affix identity for selection state.
const affixId = (a) => a.lines.join('||');
const VALID_IDS = new Set(ALL_AFFIXES.map(affixId));
// The tablet's name line: "Teeming Breach Tablet of Hollows".
const typeGroup = (type) => `"${type.toLowerCase()} tab"`;

// Everything a tablet tooltip can say that this tool can also build, for
// reading a pasted search back (RegexExplainer).
const EXPLAIN_ENTRIES = [
  ...TYPES.map((t) => ({ id: `type:${t}`, lines: [`${t} Tablet`] })),
  ...ALL_AFFIXES.map((a) => ({ id: `mod:${affixId(a)}`, lines: a.lines, affix: a })),
];

const DEFAULTS = { type: ANY, picks: [], mins: {}, mode: 'any', round10: false };

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return {
      type: TYPES.includes(saved.type) ? saved.type : ANY,
      // Saved picks can outlive the mod list they were made from.
      picks: Array.isArray(saved.picks) ? saved.picks.filter((id) => VALID_IDS.has(id)) : [],
      mins: saved.mins && typeof saved.mins === 'object' ? saved.mins : {},
      mode: saved.mode === 'all' ? 'all' : 'any',
      round10: Boolean(saved.round10),
    };
  } catch {
    return DEFAULTS;
  }
}

export default function Poe2TabletRegex() {
  const [state, setState] = useState(loadState);
  const [query, setQuery] = useState('');
  const [copiedIdx, setCopiedIdx] = useState(null);
  const { type, picks, mins, mode, round10 } = state;
  const patch = (changes) => setState((prev) => ({ ...prev, ...changes }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage disabled / quota — ignore */
    }
  }, [state]);

  // What the chosen tablet type can roll: general mods plus its own.
  const pool = useMemo(
    () => (type === ANY ? ALL_AFFIXES : ALL_AFFIXES.filter((a) => a.type === GENERAL || a.type === type)),
    [type]
  );
  const available = useMemo(() => new Set(pool.map(affixId)), [pool]);
  // Picks the chosen type can't roll are kept but left out of the search.
  const ignored = picks.filter((id) => !available.has(id)).length;

  const chunks = useMemo(() => {
    const picked = pool
      .filter((a) => picks.includes(affixId(a)))
      .map((a) => ({ ...a, minValue: a.min ? mins[affixId(a)] : undefined }));
    return generateRegex(picked, ALL_AFFIXES, {
      round10,
      all: mode === 'all',
      groups: type === ANY ? [] : [typeGroup(type)],
    });
  }, [pool, picks, mins, type, round10, mode]);
  const tooLong = chunks.some((c) => c.length > DEFAULT_MAX_LEN);

  function toggle(id) {
    setState((prev) => ({ ...prev, picks: prev.picks.includes(id) ? prev.picks.filter((x) => x !== id) : [...prev.picks, id] }));
  }

  function setMin(id, raw) {
    const value = Number(raw);
    setState((prev) => {
      const next = { ...prev.mins };
      if (raw === '' || !(value > 0)) delete next[id];
      else next[id] = value;
      return { ...prev, mins: next };
    });
  }

  // Tick what a pasted search stands for. This builder has no "has none"
  // mode, so negated groups are left out; several mod groups mean "all".
  function loadExplained(groups) {
    const next = { ...DEFAULTS, round10 };
    const types = new Set();
    let modGroups = 0;
    for (const group of groups) {
      if (group.negate) continue;
      let hasMod = false;
      for (const part of group.parts) {
        for (const { entry, values } of part.hits) {
          const key = entry.id.slice(entry.id.indexOf(':') + 1);
          if (entry.id.startsWith('type:')) {
            types.add(key);
          } else {
            hasMod = true;
            next.picks = [...new Set([...next.picks, key])];
            if (!values.any && values.min > 0 && entry.affix.min) next.mins = { ...next.mins, [key]: values.min };
          }
        }
      }
      if (hasMod) modGroups++;
    }
    if (types.size === 1) next.type = [...types][0];
    next.mode = modGroups > 1 ? 'all' : 'any';
    setState(next);
    setQuery('');
  }

  function copyChunk(chunk, idx) {
    navigator.clipboard.writeText(chunk).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    });
  }

  // Every word typed has to appear somewhere in the mod's lines or its type.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const searching = words.length > 0;
  const listed = searching
    ? pool.filter((a) => {
        const text = `${a.lines.join(' ')} ${a.type}`.toLowerCase();
        return words.every((w) => text.includes(w));
      })
    : pool;
  const hasAnything = picks.length > 0 || type !== ANY;
  const rowProps = { picks, mins, onToggle: toggle, onSetMin: setMin };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-zinc-100">Tablet Regex</h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Find Precursor Tablets in your stash by what they add to a map. Pick a tablet type, tick
          the mods you want and paste the result into the search box in game.
        </p>
      </div>

      <RegexExplainer entries={EXPLAIN_ENTRIES} itemNoun="a tablet" onLoad={loadExplained} />

      {/* Tablet type */}
      <div role="radiogroup" aria-label="Tablet type" className="flex flex-wrap gap-1.5">
        {[ANY, ...TYPES].map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={type === t}
            onClick={() => patch({ type: t })}
            className={`min-h-9 px-3 py-1.5 rounded-lg text-sm motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              type === t
                ? 'bg-cyan-500/20 border-2 border-cyan-500/50 text-cyan-300 font-medium'
                : 'bg-zinc-800/40 border-2 border-white/[0.04] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {t === ANY ? 'Any tablet' : t}
          </button>
        ))}
      </div>

      {/* Output: stays in view while picking mods from the lists below */}
      <div className="sticky top-0 z-10 max-h-[40vh] overflow-y-auto rounded-xl border border-white/[0.08] bg-zinc-950/95 p-4 space-y-3 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-sm font-semibold text-zinc-200">Your search</h2>
            <div role="radiogroup" aria-label="Tablets must have" className="inline-flex rounded-lg border border-white/[0.06] bg-zinc-900/60 p-0.5">
              {MODES.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={mode === id}
                  onClick={() => patch({ mode: id })}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    mode === id ? 'bg-cyan-500/20 text-cyan-300' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          {hasAnything && (
            <button
              type="button"
              onClick={() => patch({ ...DEFAULTS, mode, round10 })}
              className="text-xs text-zinc-400 hover:text-zinc-200 underline-offset-2 hover:underline"
            >
              Clear everything
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="relative flex-1 min-w-[14rem]">
            <span className="sr-only">Find a mod</span>
            <svg aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a mod, e.g. reroll, strongbox, rare monsters"
              className="w-full min-h-9 rounded-lg border border-white/[0.10] bg-zinc-900/80 py-1.5 pl-9 pr-3 text-sm text-zinc-200 placeholder:text-zinc-400 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            />
          </label>
          {searching && (
            <span className="text-xs text-zinc-400" aria-live="polite">
              {listed.length} of {pool.length} mods
            </span>
          )}
        </div>
        {chunks.length === 0 && <p className="text-sm text-zinc-500">Pick a tablet type or tick a mod below to build a search.</p>}
        {chunks.map((chunk, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex items-start justify-between gap-3">
              <code className="block text-sm text-cyan-200 font-mono break-all leading-relaxed">{chunk}</code>
              <span className={`shrink-0 text-xs font-mono tabular-nums ${chunk.length > DEFAULT_MAX_LEN ? 'text-red-400 font-semibold' : 'text-zinc-500'}`}>
                {chunk.length}/{DEFAULT_MAX_LEN}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyChunk(chunk, idx)}
                aria-label={`Copy search ${idx + 1}`}
                className="min-h-9 text-xs px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-200 motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span aria-live="polite">{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
              </button>
              <div className="flex">
                <SaveRegexButton pattern={chunk} toolId="poe2-tablet-regex" toolLabel="PoE 2 Tablet Regex" variant="compact" />
              </div>
            </div>
          </div>
        ))}
        {chunks.length > 1 && (
          <p className="text-xs text-zinc-400">Too long for one search, so it is split. Use them one after the other.</p>
        )}
        {tooLong && (
          <p role="alert" className="text-xs text-red-400">
            Over the game's {DEFAULT_MAX_LEN}-character limit. Untick a mod or switch to “Any of them”.
          </p>
        )}
        {ignored > 0 && (
          <p className="text-xs text-amber-400">
            {ignored} ticked {ignored === 1 ? 'mod is' : 'mods are'} left out because {type} Tablets can't roll {ignored === 1 ? 'it' : 'them'}.
          </p>
        )}
      </div>

      {/* Mods */}
      <div className="flex justify-end">
        <label className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer">
          <input type="checkbox" checked={round10} onChange={() => patch({ round10: !round10 })} className="accent-cyan-500" />
          Round minimums down to the nearest 10
        </label>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[['Prefixes', 'PREFIX'], ['Suffixes', 'SUFFIX']].map(([label, affix]) => {
          const mods = listed.filter((a) => a.affix === affix);
          const groups = GROUPS.map((g) => [g, mods.filter((a) => a.type === g)]).filter(([, list]) => list.length > 0);
          return (
            <div key={affix} className="rounded-xl border border-white/[0.06] bg-zinc-900/40 p-4 space-y-4">
              <h2 className="text-xs font-semibold text-zinc-400">{label} ({mods.length})</h2>
              {groups.length === 0 && (
                <p className="text-xs text-zinc-500">{searching ? 'Nothing matches that.' : 'None for this tablet type.'}</p>
              )}
              {groups.map(([group, list]) => (
                <div key={group} className="space-y-2">
                  {groups.length > 1 && (
                    <h3 className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">
                      {group === GENERAL ? 'Any tablet' : `${group} Tablets`}
                    </h3>
                  )}
                  <ModList mods={list} {...rowProps} />
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Coverage note */}
      <p className="text-xs text-zinc-500 leading-relaxed">
        Covers every prefix and suffix a tablet can roll as of patch {tabletData._meta.patch}. Irradiated
        Tablets only roll the mods listed under any tablet. Unique tablets are not covered.
      </p>
    </div>
  );
}

function ModList({ mods, picks, mins, onToggle, onSetMin }) {
  return (
    <ul className="space-y-1.5">
      {mods.map((mod) => {
        const id = affixId(mod);
        const isPicked = picks.includes(id);
        return (
          <li key={id} className="space-y-1">
            <label className="flex items-start gap-2 cursor-pointer text-sm text-zinc-300 hover:text-zinc-100">
              <input type="checkbox" checked={isPicked} onChange={() => onToggle(id)} className="mt-0.5 accent-cyan-500" />
              <span className={isPicked ? 'text-cyan-200' : ''}>
                {mod.lines.map((line) => <span key={line} className="block leading-snug">{line}</span>)}
              </span>
            </label>
            {isPicked && mod.min && (
              <label className="ml-6 flex items-center gap-2 text-xs text-zinc-500">
                At least
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={mins[id] ?? ''}
                  placeholder="any"
                  onChange={(e) => onSetMin(id, e.target.value)}
                  className="w-16 bg-zinc-950/50 border border-white/[0.08] rounded px-2 py-0.5 text-xs text-zinc-100 outline-none focus:border-cyan-400/40"
                />
              </label>
            )}
          </li>
        );
      })}
    </ul>
  );
}
