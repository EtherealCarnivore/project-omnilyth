/**
 * Poe2ItemRegex.jsx — Item Regex for PoE 2 (stash and vendor search).
 *
 * Three ways in, quickest first: copy a ready-made search, tick common mods,
 * or open the full mod list. Item type, rarity, quality and sockets always
 * narrow the result (AND); the picked mods combine as any / all.
 *
 * Lives in src/components/, NOT src/calculators/ — pattern generator, no math.
 */
import { useEffect, useMemo, useState } from 'react';
import itemModsData from '../data/poe2/itemMods.json';
import { CLASS_REGEX, COMMON, PROPERTIES, RARITIES, TIER_MINS } from '../data/poe2/itemSearch';
import { DEFAULT_MAX_LEN, generateRegex } from '../lib/poe2Regex';
import QuickSearches from './QuickSearches';
import RegexExplainer from './RegexExplainer';
import SaveRegexButton from './SaveRegexButton';

const STORAGE_KEY = 'omnilyth_poe2_item_regex_v2';
const ANY = 'any';
const MODES = [['any', 'Any of them'], ['all', 'All of them']];
const ITEM_TYPES = Object.keys(itemModsData).filter((k) => !k.startsWith('_'));

// Every distinct mod once. The same line has the same pattern on every item type.
const MOD_BY_TEXT = new Map(ITEM_TYPES.flatMap((t) => itemModsData[t]).map((m) => [m.text, m]));
const ALL_MODS = [...MOD_BY_TEXT.values()];
const COMMON_GROUPS = COMMON.map((g) => ({
  label: g.label,
  mods: g.mods.map((m) => (typeof m === 'string' ? MOD_BY_TEXT.get(m) : m)).filter(Boolean),
}));
// Everything pickable, in output order: common mods first, then the rest.
const PICKABLE = new Map([...COMMON_GROUPS.flatMap((g) => g.mods), ...ALL_MODS].map((m) => [m.text, m]));

// Everything an item tooltip can say that this tool can also build, for
// reading a pasted search back (RegexExplainer). Ids carry a kind prefix.
const EXPLAIN_ENTRIES = [
  ...ITEM_TYPES.map((t) => ({ id: `type:${t}`, lines: [`Item Class: ${t}`] })),
  ...RARITIES.map((r) => ({ id: `rarity:${r.id}`, lines: [`Rarity: ${r.label}`] })),
  { id: 'prop:quality', lines: ['Quality: +#%'] },
  { id: 'prop:sockets', lines: ['Sockets: S S'] },
  ...ALL_MODS.map((m) => ({ id: `mod:${m.text}`, lines: [m.text], mod: m })),
];

const DEFAULTS = { itemType: ANY, picks: [], mins: {}, mode: 'any', rarities: [], props: [], round10: false, showAll: false };

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    const known = (list, ok) => (Array.isArray(list) ? list.filter(ok) : []);
    return {
      itemType: ITEM_TYPES.includes(saved.itemType) ? saved.itemType : ANY,
      // Saved picks can outlive the mod list they were made from.
      picks: known(saved.picks, (t) => PICKABLE.has(t)),
      mins: saved.mins && typeof saved.mins === 'object' ? saved.mins : {},
      mode: saved.mode === 'all' ? 'all' : 'any',
      rarities: known(saved.rarities, (id) => RARITIES.some((r) => r.id === id)),
      props: known(saved.props, (id) => PROPERTIES.some((p) => p.id === id)),
      round10: Boolean(saved.round10),
      showAll: Boolean(saved.showAll),
    };
  } catch {
    return DEFAULTS;
  }
}

const toggled = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export default function Poe2ItemRegex() {
  const [state, setState] = useState(loadState);
  const [query, setQuery] = useState('');
  const [copiedIdx, setCopiedIdx] = useState(null);
  const { itemType, picks, mins, mode, rarities, props, round10, showAll } = state;
  const patch = (changes) => setState((prev) => ({ ...prev, ...changes }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage disabled / quota — ignore */
    }
  }, [state]);

  // What the chosen item type can roll.
  const { typeMods, commonGroups, available } = useMemo(() => {
    const list = itemType === ANY ? ALL_MODS : itemModsData[itemType];
    const rolls = new Set(list.map((m) => m.text));
    const groups = COMMON_GROUPS.map((g) => ({
      ...g,
      mods: g.mods.filter((m) => (m.covers ? m.covers.some((t) => rolls.has(t)) : rolls.has(m.text))),
    })).filter((g) => g.mods.length > 0);
    return {
      typeMods: list,
      commonGroups: groups,
      available: new Set([...rolls, ...groups.flatMap((g) => g.mods.map((m) => m.text))]),
    };
  }, [itemType]);

  // Picks the current item type can't roll are kept but left out of the search.
  const ignored = picks.filter((t) => !available.has(t)).length;

  const chunks = useMemo(() => {
    const picked = [...PICKABLE.values()]
      .filter((m) => picks.includes(m.text) && available.has(m.text))
      .map((m) => ({ ...m, minValue: m.min ? mins[m.text] : undefined }));
    const groups = [];
    if (itemType !== ANY) groups.push(`"${CLASS_REGEX[itemType]}"`);
    if (rarities.length > 0) {
      const letters = RARITIES.filter((r) => rarities.includes(r.id)).map((r) => r.letter);
      groups.push(letters.length === 1 ? `"y: ${letters[0]}"` : `"y: (${letters.join('|')})"`);
    }
    for (const p of PROPERTIES) if (props.includes(p.id)) groups.push(`"${p.regex}"`);
    return generateRegex(picked, ALL_MODS, { round10, groups, all: mode === 'all' });
  }, [picks, mins, available, itemType, rarities, props, round10, mode]);
  const tooLong = chunks.some((c) => c.length > DEFAULT_MAX_LEN);

  function setMin(text, raw) {
    const value = Number(raw);
    setState((prev) => {
      const next = { ...prev.mins };
      if (raw === '' || !(value > 0)) delete next[text];
      else next[text] = value;
      return { ...prev, mins: next };
    });
  }

  // Tick what a pasted search stands for. This builder has no "has none"
  // mode, so negated groups are left out; several mod groups mean "all".
  function loadExplained(groups) {
    const next = { ...DEFAULTS, round10, showAll: true };
    const types = new Set();
    let modGroups = 0;
    for (const group of groups) {
      if (group.negate) continue;
      let hasMod = false;
      for (const part of group.parts) {
        for (const { entry, values } of part.hits) {
          const [kind, key] = [entry.id.slice(0, entry.id.indexOf(':')), entry.id.slice(entry.id.indexOf(':') + 1)];
          if (kind === 'type') types.add(key);
          else if (kind === 'rarity') next.rarities = [...new Set([...next.rarities, key])];
          else if (kind === 'prop') next.props = [...new Set([...next.props, key])];
          else {
            hasMod = true;
            next.picks = [...new Set([...next.picks, key])];
            if (!values.any && values.min > 0 && entry.mod.min) next.mins = { ...next.mins, [key]: values.min };
          }
        }
      }
      if (hasMod) modGroups++;
    }
    if (types.size === 1) next.itemType = [...types][0];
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

  const rowProps = {
    picks,
    mins,
    itemType,
    onToggle: (text) => setState((prev) => ({ ...prev, picks: toggled(prev.picks, text) })),
    onSetMin: setMin,
  };
  // Every word typed has to appear somewhere in the mod's text.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const searching = words.length > 0;
  const matches = (m) => words.every((w) => m.text.toLowerCase().includes(w));
  const listed = searching ? typeMods.filter(matches) : typeMods;
  // The combined picks ("Adds any Elemental Damage") only exist in the common list.
  const combined = searching ? commonGroups.flatMap((g) => g.mods).filter((m) => m.covers && matches(m)) : [];
  const hasAnything = picks.length + rarities.length + props.length > 0 || itemType !== ANY;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-zinc-100">Item Regex</h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Find gear by its mods at a vendor or in your stash. Copy a ready-made search, or tick what
          you want and paste the result into the search box in game.
        </p>
      </div>

      <QuickSearches group="leveling" />

      <RegexExplainer entries={EXPLAIN_ENTRIES} itemNoun="an item" onLoad={loadExplained} />

      {/* Item filters */}
      <div className="rounded-xl border border-white/[0.06] bg-zinc-900/40 p-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <label className="inline-flex items-center gap-2 text-sm text-zinc-400">
          Item type
          <select
            value={itemType}
            onChange={(e) => patch({ itemType: e.target.value })}
            className="min-h-9 bg-zinc-900/80 border border-white/[0.12] rounded-lg px-3 py-1.5 text-sm text-zinc-100 outline-none focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/15"
          >
            <option value={ANY}>Any item</option>
            {ITEM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <legend className="sr-only">Rarity and properties</legend>
          {RARITIES.map((r) => (
            <Check key={r.id} label={r.label} checked={rarities.includes(r.id)} onChange={() => patch({ rarities: toggled(rarities, r.id) })} />
          ))}
          {PROPERTIES.map((p) => (
            <Check key={p.id} label={p.label} checked={props.includes(p.id)} onChange={() => patch({ props: toggled(props, p.id) })} />
          ))}
        </fieldset>
      </div>

      {/* Output: stays in view while picking mods from the long lists below */}
      <div className="sticky top-0 z-10 max-h-[40vh] overflow-y-auto rounded-xl border border-white/[0.08] bg-zinc-950/95 p-4 space-y-3 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-sm font-semibold text-zinc-200">Your search</h2>
            <div role="radiogroup" aria-label="Items must have" className="inline-flex rounded-lg border border-white/[0.06] bg-zinc-900/60 p-0.5">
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
              onClick={() => patch({ ...DEFAULTS, mode, round10, showAll })}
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
              placeholder="Find a mod, e.g. spell damage, minion, fire res"
              className="w-full min-h-9 rounded-lg border border-white/[0.10] bg-zinc-900/80 py-1.5 pl-9 pr-3 text-sm text-zinc-200 placeholder:text-zinc-400 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            />
          </label>
          {searching && (
            <span className="text-xs text-zinc-400" aria-live="polite">
              {listed.length + combined.length} of {typeMods.length} mods
            </span>
          )}
        </div>
        {chunks.length === 0 && <p className="text-sm text-zinc-500">Tick a mod below to build a search.</p>}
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
                <SaveRegexButton pattern={chunk} toolId="poe2-item-regex" toolLabel="PoE 2 Item Regex" variant="compact" />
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
            {ignored} ticked {ignored === 1 ? 'mod is' : 'mods are'} left out because {itemType} can't roll {ignored === 1 ? 'it' : 'them'}.
          </p>
        )}
      </div>

      {/* Common mods */}
      {!searching && <section aria-labelledby="common-mods" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="common-mods" className="text-sm font-semibold text-zinc-200">Common mods</h2>
          <Check label="Round minimums down to the nearest 10" checked={round10} onChange={() => patch({ round10: !round10 })} />
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-zinc-900/40 p-4 columns-1 sm:columns-2 lg:columns-3 gap-6">
          {commonGroups.map((g) => (
            <div key={g.label} className="break-inside-avoid mb-5">
              <h3 className="text-xs font-semibold text-zinc-400 mb-2">{g.label}</h3>
              <ModList mods={g.mods} {...rowProps} />
            </div>
          ))}
        </div>
      </section>}

      {/* Full list */}
      <section aria-label="All mods" className="space-y-3">
        {!searching && (
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => patch({ showAll: !showAll })}
            className="min-h-9 rounded-lg border border-white/[0.08] bg-zinc-900/60 px-3 py-1.5 text-sm text-zinc-300 hover:text-zinc-100 hover:border-cyan-400/30 motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {showAll ? 'Hide the full list' : `Show all ${typeMods.length} mods${itemType === ANY ? '' : ` for ${itemType}`}`}
          </button>
        )}
        {(showAll || searching) && (
          <>
            {combined.length > 0 && (
              <div className="rounded-xl border border-white/[0.06] bg-zinc-900/40 p-4">
                <h3 className="text-xs font-semibold text-zinc-400 mb-3">Combined ({combined.length})</h3>
                <ModList mods={combined} {...rowProps} />
              </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[['Prefixes', 'PREFIX'], ['Suffixes', 'SUFFIX']].map(([label, affix]) => {
                const mods = listed.filter((m) => m.affix === affix);
                return (
                  <div key={affix} className="rounded-xl border border-white/[0.06] bg-zinc-900/40 p-4">
                    <h3 className="text-xs font-semibold text-zinc-400 mb-3">{label} ({mods.length})</h3>
                    {mods.length > 0
                      ? <ModList mods={mods} {...rowProps} />
                      : <p className="text-xs text-zinc-500">{searching ? 'Nothing matches that.' : 'None for this item type.'}</p>}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Coverage note */}
      <p className="text-xs text-zinc-500 leading-relaxed">
        Covers every regular prefix and suffix as of patch {itemModsData._meta.patch}. Mod data from{' '}
        <a href="https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-zinc-300">Path of Building</a>.
      </p>
    </div>
  );
}

function Check({ label, checked, onChange }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="accent-cyan-500" />
      <span className={checked ? 'text-cyan-200' : ''}>{label}</span>
    </label>
  );
}

function ModList({ mods, picks, mins, itemType, onToggle, onSetMin }) {
  return (
    <ul className="space-y-1.5">
      {mods.map((mod) => {
        const isPicked = picks.includes(mod.text);
        const tiers = TIER_MINS[mod.text]?.[itemType];
        return (
          <li key={mod.text} className="space-y-1">
            <label className="flex items-start gap-2 cursor-pointer text-sm text-zinc-300 hover:text-zinc-100">
              <input type="checkbox" checked={isPicked} onChange={() => onToggle(mod.text)} className="mt-0.5 accent-cyan-500" />
              <span className={isPicked ? 'text-cyan-200' : ''}>{mod.text}</span>
            </label>
            {isPicked && mod.min && (
              <label className="ml-6 flex items-center gap-2 text-xs text-zinc-500">
                At least
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={mins[mod.text] ?? ''}
                  placeholder="any"
                  onChange={(e) => onSetMin(mod.text, e.target.value)}
                  className="w-16 bg-zinc-950/50 border border-white/[0.08] rounded px-2 py-0.5 text-xs text-zinc-100 outline-none focus:border-cyan-400/40"
                />
              </label>
            )}
            {isPicked && tiers && (
              <div className="ml-6 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
                Tier
                {tiers.map((min, i) => (
                  <button
                    key={min}
                    type="button"
                    aria-pressed={mins[mod.text] === min}
                    aria-label={`Tier ${i + 1}, ${min} or more`}
                    onClick={() => onSetMin(mod.text, String(min))}
                    className={`px-1.5 py-0.5 rounded border tabular-nums motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      mins[mod.text] === min
                        ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-200'
                        : 'bg-zinc-800/40 border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    T{i + 1} {min}+
                  </button>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
