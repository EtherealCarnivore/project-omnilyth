/*
 * Poe2BuildPanel.jsx — the "Build" tab of the passive tree planner: what a
 * loaded .build file says besides its passives. Read-only, except the name.
 * For a levelling plan, only the skills and gear of the levels on screen are
 * listed.
 */
import { useEffect, useState } from 'react';
import { inStage, levelRange } from '../../lib/poe2BuildFile';
import { gemName, loadBuildNames, slotName } from '../../lib/poe2BuildNames';
import Poe2MarkupRenderer from '../Poe2MarkupRenderer';

const H2 = 'text-xs uppercase tracking-wider text-zinc-400 mb-1.5';
// Far more than any real build lists; a file can hold a hundred thousand.
const SHOWN = 200;
const CARD = 'rounded bg-zinc-900/70 border border-white/[0.06] px-2 py-1.5';
const asObject = (e) => (typeof e === 'string' ? { id: e } : e && typeof e === 'object' ? e : null);
const entries = (list) => (Array.isArray(list) ? list.map(asObject).filter(Boolean) : []);
/** The file's link, if it's a plain web address. One with a login part ("pathofexile.com…@evil.example") is only ever a disguise. */
function webLink(v) {
  try {
    const url = new URL(v);
    return /^https?:$/.test(url.protocol) && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

function Levels({ entry }) {
  const [from, to] = levelRange(entry);
  if (from <= 1 && to >= 100) return null;
  return <span className="shrink-0 text-[11px] text-zinc-400 tabular-nums">{to >= 100 ? `Lv ${from}+` : `Lv ${from}–${to}`}</span>;
}

function Note({ text }) {
  if (typeof text !== 'string' || !text.trim()) return null;
  return <Poe2MarkupRenderer text={text.trim()} className="block mt-1 text-xs leading-relaxed text-zinc-400" />;
}

export default function Poe2BuildPanel({ doc, name, namePlaceholder, onRename, stage, passiveNotes, unknown, treeVersion, onLoad }) {
  const link = webLink(doc?.link);
  const [names, setNames] = useState(null);
  useEffect(() => {
    let live = true;
    loadBuildNames()
      .then((n) => live && setNames(n))
      .catch(() => {}); // names then come from the ids
    return () => {
      live = false;
    };
  }, []);

  const nameField = (
    <section>
      <label htmlFor="p2t-name" className={`block ${H2}`}>
        Build name
      </label>
      <input
        id="p2t-name"
        value={name}
        onChange={(e) => onRename(e.target.value)}
        placeholder={namePlaceholder}
        className="w-full bg-zinc-900 border border-white/[0.08] rounded px-2 py-1.5 text-zinc-200 placeholder:text-zinc-400"
      />
      {typeof doc?.author === 'string' && doc.author && <p className="mt-1 text-xs text-zinc-400">by {doc.author}</p>}
      {link && (
        <a href={link.href} target="_blank" rel="noopener noreferrer nofollow" className="mt-1 block truncate text-xs text-cyan-300/90 hover:text-cyan-200" title={link.href}>
          {link.host.replace(/^www\./, '')}
          {link.pathname.length > 1 && link.pathname} ↗
        </a>
      )}
    </section>
  );

  if (!doc) {
    return (
      <>
        {nameField}
        <section className="rounded border border-dashed border-white/[0.1] p-3 text-xs text-zinc-400 space-y-2">
          <p>Load a .build file to see its skills, gear and notes here. Drop it anywhere on the page, or:</p>
          <button onClick={onLoad} className="min-h-11 lg:min-h-0 px-2.5 py-1 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700">
            Load .build
          </button>
        </section>
      </>
    );
  }

  const skills = entries(doc.skills).filter((s) => inStage(s, stage));
  // Files written before the format settled call this list "items".
  const gear = entries(doc.inventory_slots ?? doc.items).filter((s) => inStage(s, stage));
  const none = <p className="text-xs text-zinc-400">None listed{stage ? ' for these levels' : ''}.</p>;

  return (
    <>
      {nameField}

      {typeof doc.description === 'string' && doc.description.trim() && (
        <section>
          <h2 className={H2}>Description</h2>
          <Poe2MarkupRenderer text={doc.description.trim()} className="block text-sm leading-relaxed text-zinc-300" />
        </section>
      )}

      <section>
        <h2 className={H2}>Skills</h2>
        {skills.length === 0 && none}
        <ul className="space-y-1.5">
          {skills.slice(0, SHOWN).map((s, i) => {
            const supports = entries(s.support_skills).filter((x) => inStage(x, stage));
            return (
              <li key={i} className={CARD}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-zinc-100">{gemName(names, s.id)}</span>
                  <Levels entry={s} />
                </div>
                {supports.length > 0 && (
                  <ul className="mt-0.5 text-xs text-zinc-400">
                    {supports.slice(0, 50).map((x, j) => (
                      <li key={j}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span>{gemName(names, x.id)}</span>
                          <Levels entry={x} />
                        </div>
                        <Note text={x.additional_text} />
                      </li>
                    ))}
                  </ul>
                )}
                <Note text={s.additional_text} />
              </li>
            );
          })}
        </ul>
        {skills.length > SHOWN && <p className="mt-1.5 text-xs text-zinc-400">and {skills.length - SHOWN} more</p>}
      </section>

      <section>
        <h2 className={H2}>Gear</h2>
        {gear.length === 0 && none}
        <ul className="space-y-1.5">
          {gear.slice(0, SHOWN).map((g, i) => (
            <li key={i} className={CARD}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-zinc-300">{slotName(g.inventory_id)}</span>
                <Levels entry={g} />
              </div>
              {typeof g.unique_name === 'string' && g.unique_name && <div className="text-sm text-[#d98a4e]">{g.unique_name}</div>}
              <Note text={g.additional_text} />
            </li>
          ))}
        </ul>
        {gear.length > SHOWN && <p className="mt-1.5 text-xs text-zinc-400">and {gear.length - SHOWN} more</p>}
      </section>

      {passiveNotes.length > 0 && (
        <details>
          <summary className={`cursor-pointer hover:text-zinc-200 ${H2}`}>Passive notes ({passiveNotes.length})</summary>
          <ul className="space-y-1.5">
            {passiveNotes.map((p) => (
              <li key={p.hash} className={CARD}>
                <span className="text-zinc-300">{p.name}</span>
                <Note text={p.text} />
              </li>
            ))}
          </ul>
        </details>
      )}

      {unknown.length > 0 && (
        <section>
          <h2 className="text-xs uppercase tracking-wider text-amber-400 mb-1">Not in the {treeVersion} tree</h2>
          <p className="text-xs text-zinc-400">
            {unknown.length} passive{unknown.length === 1 ? '' : 's'} from the file can&apos;t be shown. Export keeps {unknown.length === 1 ? 'it' : 'them'}.
          </p>
          <details className="mt-1 text-xs text-zinc-400">
            <summary className="cursor-pointer hover:text-zinc-300">Show ids</summary>
            <p className="mt-1 break-words">{unknown.join(', ')}</p>
          </details>
        </section>
      )}
    </>
  );
}
