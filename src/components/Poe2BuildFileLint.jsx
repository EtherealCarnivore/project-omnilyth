/**
 * Poe2BuildFileLint.jsx — the Build File Checker (/poe2/build/file-lint).
 *
 * Paste, drop or choose a .build file; it's checked against the published
 * format, the passive tree and the gem list, and its notes are shown the way
 * the game formats them. Everything runs in the browser.
 *
 * The checks live in src/lib/poe2BuildCheck.js and read the file with the
 * planner's own parser. The planner hands a build over in router state
 * ({ buildText, fileName }) and takes one back the same way; ?build=<slug>
 * opens a file from /poe2/builds.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { checkBuildFile } from '../lib/poe2BuildCheck';
import { loadBuildNames } from '../lib/poe2BuildNames';
import { loadPoe2Tree } from '../lib/poe2Tree/load';
import { getBuildBySlug } from '../data/builds';
import Poe2MarkupRenderer from './Poe2MarkupRenderer';

const EXAMPLE_SLUG = 'shield-wall-mercenary-reference';
const SPEC_URL = 'https://www.pathofexile.com/developer/docs/game';
const NOTES_SHOWN = 40;

const SEVERITY = {
  error: { label: 'Error', text: 'text-red-300', card: 'border-red-500/30 bg-red-500/[0.06]' },
  warning: { label: 'Warning', text: 'text-amber-300', card: 'border-amber-500/30 bg-amber-500/[0.06]' },
  info: { label: 'Note', text: 'text-sky-300', card: 'border-sky-500/20 bg-sky-500/[0.05]' },
};

const PANEL = 'bg-zinc-900/60 backdrop-blur-sm border border-white/[0.06] rounded-lg p-4 space-y-3 min-w-0';
const H2 = 'text-sm font-semibold text-zinc-200 uppercase tracking-wide';
const BUTTON = 'px-3 py-1.5 rounded bg-zinc-800 border border-white/[0.08] text-sm text-zinc-200 hover:bg-zinc-700';

export default function Poe2BuildFileLint() {
  const { state: handed } = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [text, setText] = useState(handed?.buildText ?? '');
  const [fileName, setFileName] = useState(handed?.fileName ?? null);
  const [tables, setTables] = useState({ tree: null, names: null });
  const [tablesState, setTablesState] = useState('loading');
  const [loadError, setLoadError] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [allNotes, setAllNotes] = useState(false);

  useEffect(() => {
    let live = true;
    Promise.all([loadPoe2Tree(), loadBuildNames()])
      .then(([tree, names]) => {
        if (!live) return;
        setTables({ tree, names });
        setTablesState('ready');
      })
      .catch(() => live && setTablesState('failed'));
    return () => {
      live = false;
    };
  }, []);

  const loadSlug = useCallback(async (slug) => {
    const build = getBuildBySlug(slug);
    if (!build?.buildFile) return;
    try {
      const res = await fetch(build.buildFile);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setText(await res.text());
      setFileName(`${slug}.build`);
      setLoadError(null);
    } catch (e) {
      setLoadError(`Couldn't load the file (${e.message}).`);
    }
  }, []);

  const slug = searchParams.get('build');
  useEffect(() => {
    if (slug) loadSlug(slug);
  }, [slug, loadSlug]);

  const readFile = async (file) => {
    if (!file) return;
    setText(await file.text());
    setFileName(file.name);
    setLoadError(null);
  };

  const empty = !text.trim();
  const result = useMemo(() => (empty ? null : checkBuildFile(text, tables)), [text, empty, tables]);
  const notes = result?.notes ?? [];

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-zinc-100">Build File Checker</h1>
        <p className="text-sm text-zinc-400 max-w-3xl">
          Check a Path of Exile 2 .build file before you share it or load it in game: format errors, passives that don&apos;t connect, unknown gems, and how the notes will look. The file stays in your browser.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <section className={PANEL} aria-labelledby="bfc-file">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="bfc-file" className={H2}>
              File
            </h2>
            <div className="flex items-center gap-2">
              <label className={`${BUTTON} cursor-pointer focus-within:ring-2 focus-within:ring-cyan-400/60`}>
                Choose file
                <input type="file" accept=".build,.json,application/json" className="sr-only" onChange={(e) => readFile(e.target.files?.[0]).finally(() => (e.target.value = ''))} />
              </label>
              {empty ? (
                <button className={BUTTON} onClick={() => loadSlug(EXAMPLE_SLUG)}>
                  Try an example
                </button>
              ) : (
                <button
                  className={BUTTON}
                  onClick={() => {
                    setText('');
                    setFileName(null);
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          {loadError && <p className="text-sm text-red-300">{loadError}</p>}
          <label htmlFor="bfc-text" className="sr-only">
            .build file contents
          </label>
          <textarea
            id="bfc-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              readFile(e.dataTransfer.files?.[0]);
            }}
            spellCheck={false}
            placeholder="Paste the file's contents, or drop the file here"
            className={`w-full h-72 lg:h-[32rem] resize-y rounded-md bg-black/40 border p-3 font-mono text-xs leading-relaxed text-zinc-300 placeholder:text-zinc-500 outline-none focus:border-cyan-500/50 ${dragOver ? 'border-cyan-500/60' : 'border-white/[0.06]'}`}
          />
          <p className="text-xs text-zinc-500">
            Checked against the{' '}
            <a href={SPEC_URL} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-200 underline decoration-zinc-700 underline-offset-2">
              official format
            </a>
            {tablesState === 'ready' && ` and the ${tables.tree.version} passive tree`}
            {tablesState === 'loading' && '; loading the passive tree and gem list…'}
            {tablesState === 'failed' && ". The passive tree and gem list couldn't be loaded, so ids aren't checked. Reload to try again"}.
          </p>
        </section>

        <div className="space-y-4 min-w-0">
          <section className={PANEL} aria-labelledby="bfc-result" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="bfc-result" className={H2}>
                Result
              </h2>
              {result?.doc && (
                <button className={BUTTON} onClick={() => navigate('/poe2/build/passive-tree', { state: { buildText: text, fileName } })}>
                  Open in planner
                </button>
              )}
            </div>
            {!result && <p className="text-sm text-zinc-500">Nothing to check yet.</p>}
            {result && result.issues.length === 0 && <p className="rounded-md border border-emerald-500/30 bg-emerald-500/[0.06] p-3 text-sm text-emerald-300">No problems found.</p>}
            {result && result.issues.length > 0 && (
              <ul className="space-y-2">
                {['error', 'warning', 'info'].flatMap((sev) =>
                  result.issues
                    .filter((i) => i.severity === sev)
                    .map((i, k) => (
                      <li key={`${sev}${k}`} className={`rounded-md border p-2.5 text-sm ${SEVERITY[sev].card}`}>
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className={`text-xs font-semibold ${SEVERITY[sev].text}`}>{SEVERITY[sev].label}</span>
                          {i.path && <code className="text-xs text-zinc-400 break-all">{i.path}</code>}
                        </div>
                        <p className="text-zinc-200 break-words">{i.message}</p>
                      </li>
                    )),
                )}
              </ul>
            )}
          </section>

          {notes.length > 0 && (
            <section className={PANEL} aria-labelledby="bfc-notes">
              <h2 id="bfc-notes" className={H2}>
                Notes as shown in game
              </h2>
              <ul className="space-y-2">
                {(allNotes ? notes : notes.slice(0, NOTES_SHOWN)).map((n) => (
                  <li key={n.path} className="rounded-md bg-black/40 border border-white/[0.04] p-2.5">
                    <div className="text-xs text-zinc-500 mb-1">{n.label}</div>
                    <Poe2MarkupRenderer text={n.text} className="text-sm text-zinc-300 leading-relaxed" />
                  </li>
                ))}
              </ul>
              {!allNotes && notes.length > NOTES_SHOWN && (
                <button className={BUTTON} onClick={() => setAllNotes(true)}>
                  Show all {notes.length}
                </button>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
