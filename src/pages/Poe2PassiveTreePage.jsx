/*
 * Poe2PassiveTreePage.jsx — PoE 2 Passive Tree Planner (/poe2/build/passive-tree).
 *
 * The free front door for .build files: load a .build or an official tree
 * link (or pick a class), edit the tree, then export the .build or share a
 * link. Export writes back the imported file with only the passives changed.
 *
 * A levelling plan (a file whose passives change with level) opens on its
 * last stage, which is the one that can be edited; the strip under the
 * toolbar shows the earlier ones. Points follow the stage on screen; the
 * share link is always the final tree and the export the whole file.
 *
 * Other pages open a build here with ?build=<slug> (a file from /poe2/builds)
 * or with router state { buildText, fileName } (the file checker).
 *
 * State lives here; the logic is in src/lib/poe2Tree/* and
 * src/lib/poe2BuildFile.js (checked by scripts/poe2-tree/planner-check.mjs).
 * The share link is GGG's own code after '#', so swapping the domain opens
 * the same tree on pathofexile2.com.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Poe2TreeCanvas from '../components/poe2passive/Poe2TreeCanvas';
import Poe2BuildPanel from '../components/poe2passive/Poe2BuildPanel';
import Poe2StageStrip from '../components/poe2passive/Poe2StageStrip';
import Poe2MarkupRenderer from '../components/Poe2MarkupRenderer';
import { getBuildBySlug } from '../data/builds';
import { classContext, findPath, removeNode, initialAllocation, pointTotals, validate, displayNode, nodeCost } from '../lib/poe2Tree/graph';
import { iconStyle, usePoe2TreeArt } from '../lib/poe2Tree/art';
import { loadPoe2Tree } from '../lib/poe2Tree/load';
import { decodeTreeCode, codeToState, stateToCode, extractCode, officialTreeUrl } from '../lib/poe2Tree/treeLink';
import { buildStages, parseBuildFile, passiveNotes, passivesAt, serializeBuildFile, unknownPassives } from '../lib/poe2BuildFile';

const STORAGE_KEY = 'omnilyth_poe2_tree_v1';
const GAME_FOLDER = 'Documents/My Games/Path of Exile 2/BuildPlanner';
const isWide = () => window.matchMedia('(min-width: 1024px)').matches;

/** "[Keyword|Shown text]" → "Shown text", "[Word]" → "Word". */
function statText(s) {
  return String(s).replace(/\[([^\]|]+)\|([^\]]+)\]/g, '$2').replace(/\[([^\]]+)\]/g, '$1');
}

const TYPE_LABEL = { keystone: 'Keystone', notable: 'Notable', jewel: 'Jewel socket', attribute: 'Attribute', small: 'Passive', start: 'Class start', ascStart: 'Ascendancy start' };
const BUCKETS = [
  { id: 0, label: 'Tree', hint: 'Shared passives' },
  { id: 1, label: 'Set 1', hint: 'Weapon set 1 passives' },
  { id: 2, label: 'Set 2', hint: 'Weapon set 2 passives' },
];

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

export default function Poe2PassiveTreePage() {
  const [tree, setTree] = useState(null);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    loadPoe2Tree()
      .then(setTree)
      .catch((e) => setLoadError(e.message));
  }, []);

  if (loadError) {
    return <div className="p-8 text-red-400">Couldn't load the passive tree ({loadError}). Reload to try again.</div>;
  }
  if (!tree) {
    return (
      <div className="h-full flex items-center justify-center text-zinc-400 text-sm">
        <span className="animate-pulse">Loading the PoE 2 passive tree…</span>
      </div>
    );
  }
  return <Planner tree={tree} />;
}

function Planner({ tree }) {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // ─── planner state ───────────────────────────────────────────────────────
  // `doc` is the loaded .build document; `name` an edited build name (null = the file's own).
  const [state, setState] = useState(() => initialState(tree));
  const [stageIndex, setStageIndex] = useState(null); // null = final stage
  const [bucket, setBucket] = useState(0);
  const [hover, setHover] = useState(null);
  const [notice, setNotice] = useState(state.notice || null);
  const [search, setSearch] = useState('');
  const [linkInput, setLinkInput] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(isWide);
  const [tab, setTab] = useState(state.doc ? 'build' : 'tree');
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(null);

  const ctx = useMemo(() => classContext(tree, state.classIndex, state.ascIndex), [tree, state.classIndex, state.ascIndex]);
  const art = usePoe2TreeArt(ctx.cls.name);

  // What's on screen: the edited tree, or an earlier stage of the plan.
  const stages = useMemo(() => buildStages(state.doc), [state.doc]);
  const lastStage = stages.length - 1;
  const viewing = stageIndex != null && stageIndex < lastStage ? stageIndex : null;
  const isFinal = viewing == null;
  const shownStage = stages[viewing ?? lastStage];
  // Earlier stages are read from the file as it would be exported now, so edits show in them.
  const currentDoc = useMemo(() => (isFinal ? state.doc : JSON.parse(serializeBuildFile(tree, state, { doc: state.doc }))), [isFinal, tree, state]);
  const { allocated, weaponSets, attributes } = useMemo(() => {
    if (isFinal) return state;
    const view = passivesAt(tree, currentDoc, shownStage.to);
    return { ...view, allocated: new Set([...initialAllocation(ctx), ...view.allocated]) };
  }, [isFinal, tree, state, currentDoc, shownStage, ctx]);
  const notes = useMemo(() => passiveNotes(tree, currentDoc, shownStage.to), [tree, currentDoc, shownStage]);
  const unknown = useMemo(() => unknownPassives(tree, state.doc), [tree, state.doc]);

  const shareCode = useMemo(() => stateToCode(tree, state), [tree, state]);

  // Keep the URL hash and the saved copy in step with the tree. Opening
  // someone's link doesn't replace the saved build until it's edited.
  const opened = useRef(state);
  useEffect(() => {
    const url = `${window.location.pathname}${window.location.search}#${shareCode}`;
    window.history.replaceState(window.history.state, '', url);
    if (state === opened.current && state.fromLink) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ code: shareCode, fileName: state.fileName, doc: state.doc, name: state.name }));
    } catch {
      /* storage blocked or full */
    }
  }, [shareCode, state]);

  // Opened from another page: take the build, then drop the request so a
  // reload keeps the edits.
  useEffect(() => {
    const { usr } = window.history.state || {};
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('build');
    if (usr?.buildText) {
      loadText(usr.buildText, usr.fileName || null);
      window.history.replaceState({ ...window.history.state, usr: null }, '');
    } else if (slug) {
      params.delete('build');
      const rest = params.toString();
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${rest ? `?${rest}` : ''}${window.location.hash}`);
      const build = getBuildBySlug(slug);
      if (!build?.buildFile) {
        setNotice({ kind: 'error', text: "That build doesn't have a .build file." });
        return;
      }
      fetch(build.buildFile)
        .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
        .then((text) => loadText(text, `${build.slug}.build`))
        .catch((e) => setNotice({ kind: 'error', text: `Couldn't load ${build.title} (${e.message}).` }));
    }
    // Runs once, for the build the page was opened with.
  }, []);

  // A pasted / edited hash (e.g. back button, link opened in this tab).
  useEffect(() => {
    const onHash = () => {
      const code = window.location.hash.slice(1);
      if (code && code !== shareCode) applyCode(code);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  });

  const points = useMemo(() => pointTotals(tree, allocated, weaponSets), [tree, allocated, weaponSets]);
  const problems = useMemo(() => validate(tree, ctx, allocated), [tree, ctx, allocated]);
  const invalid = useMemo(() => new Set(problems.map((p) => p.hash)), [problems]);

  // ─── hover previews ──────────────────────────────────────────────────────
  const preview = useMemo(() => {
    if (hover == null || !isFinal) return { add: null, remove: null };
    if (allocated.has(hover)) {
      const { removed } = removeNode(tree, ctx, allocated, hover);
      return { add: null, remove: removed.length ? new Set(removed) : null, removeCount: removed.length };
    }
    const p = findPath(tree, ctx, allocated, hover);
    return { add: p && p.length ? new Set(p) : null, path: p };
  }, [hover, isFinal, tree, ctx, allocated]);

  const searchHits = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q.length < 2) return null;
    const hits = new Set();
    for (const n of tree.nodes.values()) {
      if (n.x === undefined || n.t === 'mastery' || !tree.adj.get(n.hash)?.length) continue;
      if (n.a && n.a !== ctx.ascArea) continue;
      const shown = displayNode(tree, ctx, n);
      if ((shown.n || '').toLowerCase().includes(q) || shown.s.some((s) => statText(s).toLowerCase().includes(q))) hits.add(n.hash);
    }
    return hits;
  }, [search, tree, ctx]);

  // ─── actions ─────────────────────────────────────────────────────────────
  function showStage(i) {
    setStageIndex(i);
    setNotice(null);
  }

  const readOnlyNotice = useCallback(() => setNotice({ kind: 'info', text: 'Earlier stages are view only. Choose "Edit final tree" to make changes.' }), []);

  const onNodeClick = useCallback(
    (hash) => {
      if (!isFinal) {
        readOnlyNotice();
        return;
      }
      setState((s) => {
        const c = classContext(tree, s.classIndex, s.ascIndex);
        if (s.allocated.has(hash)) {
          const { allocated: kept, removed } = removeNode(tree, c, s.allocated, hash);
          if (!removed.length) return s;
          const ws = new Map(s.weaponSets);
          const at = new Map(s.attributes);
          for (const h of removed) {
            ws.delete(h);
            at.delete(h);
          }
          return { ...s, allocated: kept, weaponSets: ws, attributes: at, order: s.order.filter((h) => kept.has(h)) };
        }
        const p = findPath(tree, c, s.allocated, hash);
        if (!p || !p.length) return s;
        const next = new Set(s.allocated);
        const ws = new Map(s.weaponSets);
        for (const h of p) {
          next.add(h);
          if (bucket && !tree.nodes.get(h).a) ws.set(h, bucket);
        }
        return { ...s, allocated: next, weaponSets: ws, order: [...s.order, ...p] };
      });
    },
    [tree, bucket, isFinal, readOnlyNotice],
  );

  // Right-click an allocated attribute node: cycle Str → Dex → Int → any.
  // Pathfinder also gets its Damage / Defences / Cost Efficiency choices.
  const onNodeContext = useCallback(
    (hash) => {
      const n = tree.nodes.get(hash);
      if (!n || n.t !== 'attribute') return;
      if (!isFinal) {
        readOnlyNotice();
        return;
      }
      setState((s) => {
        if (!s.allocated.has(hash)) return s;
        const asc = s.ascIndex ? tree.classes[s.classIndex].ascendancies[s.ascIndex - 1] : null;
        const extra = asc?.name === 'Pathfinder' ? ['Damage', 'Defences', 'Cost Efficiency'].map((name) => Number(Object.keys(tree.overrides).find((k) => tree.overrides[k].n === name))).filter(Boolean) : [];
        const cycle = [tree.attributeChoices.str, tree.attributeChoices.dex, tree.attributeChoices.int, ...extra, null];
        const cur = s.attributes.get(hash) ?? null;
        const nextChoice = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        const at = new Map(s.attributes);
        if (nextChoice == null) at.delete(hash);
        else at.set(hash, nextChoice);
        return { ...s, attributes: at };
      });
    },
    [tree, isFinal, readOnlyNotice],
  );

  function changeClass(classIndex, ascIndex) {
    const { allocated } = state; // the final tree, whichever stage is on screen
    setStageIndex(null);
    const c = classContext(tree, classIndex, ascIndex);
    // Keep main-tree passives only when the start node is the same (two classes share each start).
    const sameStart = c.startHash === ctx.startHash;
    const keep = new Set(initialAllocation(c));
    if (sameStart) for (const h of allocated) if (!tree.nodes.get(h).a) keep.add(h);
    const next = removeNode(tree, c, keep, -1).allocated;
    setState((s) => ({
      ...s,
      classIndex,
      ascIndex,
      allocated: next,
      weaponSets: new Map([...s.weaponSets].filter(([h]) => next.has(h))),
      attributes: new Map([...s.attributes].filter(([h]) => next.has(h))),
      order: s.order.filter((h) => next.has(h)),
    }));
    setNotice(sameStart || allocated.size <= 2 ? null : { kind: 'info', text: `Switched to ${c.cls.name}: a different start, so the tree was cleared.` });
  }

  function applyCode(input) {
    const code = extractCode(input);
    if (!code) {
      setNotice({ kind: 'error', text: "That doesn't look like a passive tree link or code." });
      return false;
    }
    try {
      const st = codeToState(tree, decodeTreeCode(code));
      const c = classContext(tree, st.classIndex, st.ascIndex);
      const allocatedNow = new Set([...initialAllocation(c), ...st.allocated]);
      setState({ classIndex: st.classIndex, ascIndex: st.ascIndex, allocated: allocatedNow, weaponSets: st.weaponSets, attributes: st.attributes, order: [...st.allocated], doc: null, fileName: null, name: null });
      setStageIndex(null);
      setNotice(st.warnings.length ? { kind: 'warn', text: st.warnings.join(' ') } : { kind: 'ok', text: 'Tree loaded from the link.' });
      requestAnimationFrame(() => canvasRef.current?.fitToView());
      return true;
    } catch (e) {
      setNotice({ kind: 'error', text: e.message });
      return false;
    }
  }

  function loadText(text, fileName) {
    try {
      const parsed = parseBuildFile(tree, text);
      const c = classContext(tree, parsed.classIndex, parsed.ascIndex);
      setState({
        classIndex: parsed.classIndex,
        ascIndex: parsed.ascIndex,
        allocated: new Set([...initialAllocation(c), ...parsed.allocated]),
        weaponSets: parsed.weaponSets,
        attributes: parsed.attributes,
        order: parsed.order,
        doc: parsed.doc,
        fileName,
        name: null,
      });
      setStageIndex(null);
      setHover(null);
      setTab('build');
      // Once the stage strip and message have taken their space.
      setTimeout(() => canvasRef.current?.fitToView(), 50);
      const plan = parsed.stages.length > 1 ? ['This plan changes with level. You are looking at the final tree; use the bar above it to see earlier levels.'] : [];
      setNotice({ kind: parsed.warnings.length ? 'warn' : 'ok', text: [`Loaded ${fileName || 'the build'}.`, ...plan, ...parsed.warnings].join(' ') });
    } catch (e) {
      setNotice({ kind: 'error', text: e.message });
    }
  }

  async function importFile(file) {
    if (file) loadText(await file.text(), file.name);
  }

  function buildText() {
    return serializeBuildFile(tree, state, { doc: state.doc, name: state.name?.trim() || null, link: `${window.location.origin}${window.location.pathname}#${shareCode}` });
  }

  function exportName() {
    if (state.fileName && !state.name) return state.fileName;
    // Windows doesn't allow these in file names.
    const base = (state.name || ctx.asc?.name || ctx.cls.name).replace(/[<>:"/\\|?*]/g, '').trim().replace(/\s+/g, '-');
    return `${base || 'build'}.build`;
  }

  function exportFile() {
    const blob = new Blob([buildText()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = exportName();
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setNotice({ kind: 'ok', text: `Saved ${a.download}. To use it in game, move it to ${GAME_FOLDER}.` });
  }

  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setNotice({ kind: 'error', text: "Couldn't copy; copy the address bar instead." });
    }
  }

  function reset() {
    setState({ ...state, allocated: initialAllocation(ctx), weaponSets: new Map(), attributes: new Map(), order: [], doc: null, fileName: null, name: null });
    setStageIndex(null);
    setNotice(null);
  }

  // ─── tooltip ─────────────────────────────────────────────────────────────
  const hoverNode = hover != null ? displayNode(tree, ctx, tree.nodes.get(hover), attributes.get(hover)) : null;

  const hoverIcon = hoverNode ? iconStyle(art, tree.data.icons[hoverNode.ic], hoverNode.t, 36) : null;
  const pathCost = preview.path?.reduce((sum, h) => sum + nodeCost(tree.nodes.get(h)), 0);

  const ascOptions = ctx.cls.ascendancies.map((a, i) => (a ? { index: i + 1, name: a.name } : null)).filter(Boolean);

  return (
    <div
      className="relative h-full flex flex-col"
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes('Files')) return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        importFile(e.dataTransfer.files?.[0]);
      }}
    >
      {dragging && (
        <div className="absolute inset-2 z-50 rounded-lg border-2 border-dashed border-cyan-400/60 bg-zinc-950/80 flex items-center justify-center text-cyan-200 pointer-events-none">
          Drop the .build file to load it
        </div>
      )}
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 px-3 py-2 border-b border-white/[0.06] bg-zinc-950/80 text-sm">
        <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300" title={`GGG export ${tree.source?.commit?.slice(0, 7) || ''}`}>
          Tree {tree.version}
        </span>
        <label className="sr-only" htmlFor="p2t-class">Class</label>
        <select
          id="p2t-class"
          value={state.classIndex}
          onChange={(e) => changeClass(Number(e.target.value), 0)}
          className="bg-zinc-900 border border-white/[0.08] rounded px-2 py-1 text-zinc-200"
        >
          {tree.classes.map((c, i) => (
            <option key={c.name} value={i}>
              {c.name}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="p2t-asc">Ascendancy</label>
        <select
          id="p2t-asc"
          value={state.ascIndex}
          onChange={(e) => changeClass(state.classIndex, Number(e.target.value))}
          className="bg-zinc-900 border border-white/[0.08] rounded px-2 py-1 text-zinc-200"
          disabled={!ascOptions.length}
        >
          <option value={0}>{ascOptions.length ? 'No ascendancy' : 'No ascendancies yet'}</option>
          {ascOptions.map((a) => (
            <option key={a.index} value={a.index}>
              {a.name}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap items-center gap-x-3 px-2 text-xs text-zinc-400 tabular-nums" aria-live="polite">
          <Points label="Passives" used={points.used} max={points.max} color="text-amber-300" />
          <Points label="Ascendancy" used={points.asc} max={points.ascMax} color="text-cyan-300" />
          {(points.set1 > 0 || points.set2 > 0) && (
            <>
              <Points label="Set 1" used={points.set1} max={points.setMax} color="text-violet-300" />
              <Points label="Set 2" used={points.set2} max={points.setMax} color="text-rose-300" />
            </>
          )}
        </div>

        <div className="flex rounded border border-white/[0.08] overflow-hidden" role="radiogroup" aria-label="Allocate new passives to">
          {BUCKETS.map((b) => (
            <button
              key={b.id}
              role="radio"
              aria-checked={bucket === b.id}
              title={b.hint}
              onClick={() => setBucket(b.id)}
              className={`px-2 py-1 text-xs ${bucket === b.id ? (b.id === 1 ? 'bg-violet-500/20 text-violet-200' : b.id === 2 ? 'bg-rose-500/20 text-rose-200' : 'bg-amber-500/20 text-amber-200') : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => fileInputRef.current?.click()} className="px-2.5 py-1 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700">
            Load .build
          </button>
          <input ref={fileInputRef} type="file" accept=".build,application/json" className="hidden" onChange={(e) => importFile(e.target.files?.[0]).finally(() => (e.target.value = ''))} />
          <button onClick={exportFile} className="px-2.5 py-1 rounded bg-cyan-600/80 border border-cyan-400/40 text-white hover:bg-cyan-500">
            Export .build
          </button>
          <button onClick={() => copy(window.location.href, 'link')} title="Link to the final tree" className="px-2.5 py-1 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700">
            {copied === 'link' ? 'Copied' : 'Share link'}
          </button>
          <button onClick={() => setDrawerOpen((o) => !o)} className="px-2 py-1 rounded text-zinc-400 hover:text-zinc-200" aria-expanded={drawerOpen} aria-controls="p2t-drawer">
            {drawerOpen ? 'Hide panel' : 'Panel'}
          </button>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className={`px-3 py-1.5 text-xs flex items-start gap-2 border-b ${
            notice.kind === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-300' : notice.kind === 'warn' ? 'bg-amber-500/10 border-amber-500/20 text-amber-200' : notice.kind === 'ok' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200' : 'bg-zinc-800/60 border-white/[0.06] text-zinc-300'
          }`}
        >
          <span className="flex-1">{notice.text}</span>
          <button onClick={() => setNotice(null)} className="text-zinc-400 hover:text-zinc-200" aria-label="Dismiss">
            ×
          </button>
        </div>
      )}

      {stages.length > 1 && <Poe2StageStrip stages={stages} index={viewing ?? lastStage} onChange={showStage} />}

      <div className="relative flex-1 flex min-h-0">
        <div className="relative flex-1 min-w-0">
          <Poe2TreeCanvas
            ref={canvasRef}
            tree={tree}
            ctx={ctx}
            art={art}
            allocated={allocated}
            weaponSets={weaponSets}
            attributes={attributes}
            previewAdd={preview.add}
            previewRemove={preview.remove}
            searchHits={searchHits}
            invalid={invalid}
            onNodeClick={onNodeClick}
            onNodeContext={onNodeContext}
            onHover={setHover}
          />

          {/* Zoom controls */}
          <div className="absolute right-3 bottom-3 flex flex-col gap-1">
            {[
              ['+', 'Zoom in', () => canvasRef.current?.zoomIn()],
              ['−', 'Zoom out', () => canvasRef.current?.zoomOut()],
              ['⤢', 'Fit tree', () => canvasRef.current?.fitToView()],
            ].map(([label, title, fn]) => (
              <button key={title} onClick={fn} title={title} aria-label={title} className="w-8 h-8 rounded bg-zinc-900/90 border border-white/[0.08] text-zinc-200 hover:bg-zinc-800">
                {label}
              </button>
            ))}
          </div>

          {/* Hover card */}
          {hoverNode && (
            <div className="absolute left-3 bottom-3 max-w-sm bg-zinc-950/95 border border-white/[0.1] rounded-lg p-3 text-sm pointer-events-none shadow-xl">
              <div className="flex items-center gap-2">
                {hoverIcon && <span aria-hidden="true" className="shrink-0" style={hoverIcon} />}
                <span className={`font-semibold ${hoverNode.t === 'keystone' ? 'text-amber-200' : hoverNode.t === 'notable' ? 'text-amber-100' : 'text-zinc-100'}`}>{hoverNode.n || 'Passive'}</span>
                <span className="text-[10px] uppercase tracking-wider text-zinc-500">{hoverNode.a ? 'Ascendancy' : TYPE_LABEL[hoverNode.t] || ''}</span>
              </div>
              {hoverNode.s.length > 0 && (
                <ul className="mt-1 space-y-0.5 text-sky-200/90">
                  {hoverNode.s.map((s, i) => (
                    <li key={i}>{statText(s)}</li>
                  ))}
                </ul>
              )}
              {notes.has(hover) && <Poe2MarkupRenderer text={notes.get(hover)} className="block mt-2 pt-2 border-t border-white/[0.08] text-xs text-zinc-300" />}
              {hoverNode.r && <div className="mt-1 text-xs text-zinc-500">Anoint: {hoverNode.r.map((x) => x.replace(/([a-z])([A-Z])/g, '$1 $2')).join(' + ')}</div>}
              {isFinal && (
                <div className="mt-2 text-xs text-zinc-400">
                  {allocated.has(hover)
                    ? preview.removeCount
                      ? `Click to remove (${preview.removeCount} passive${preview.removeCount === 1 ? '' : 's'})`
                      : 'Start node'
                    : preview.path
                      ? `Click to allocate (${pathCost} point${pathCost === 1 ? '' : 's'})`
                      : "Can't be reached from your start"}
                  {tree.nodes.get(hover)?.t === 'attribute' && allocated.has(hover) && ' · right-click to pick Str / Dex / Int'}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Below lg a bottom sheet over the tree: side by side would leave no room for it. */}
        {drawerOpen && (
          <aside
            id="p2t-drawer"
            className="fixed inset-x-0 bottom-0 z-30 h-[55vh] border-t border-white/[0.1] bg-zinc-950 flex flex-col text-sm lg:static lg:z-auto lg:h-auto lg:w-80 lg:shrink-0 lg:border-t-0 lg:border-l lg:border-white/[0.06] lg:bg-zinc-950/70"
          >
            <div className="flex border-b border-white/[0.06]" role="tablist" aria-label="Panel">
              {[
                ['tree', 'Tree'],
                ['build', 'Build'],
              ].map(([id, text]) => (
                <button
                  key={id}
                  role="tab"
                  id={`p2t-tab-${id}`}
                  aria-selected={tab === id}
                  aria-controls="p2t-panel"
                  onClick={() => setTab(id)}
                  className={`flex-1 px-3 py-2.5 lg:py-2 font-medium border-b-2 ${tab === id ? 'text-cyan-300 border-cyan-400' : 'text-zinc-400 border-transparent hover:text-zinc-200'}`}
                >
                  {text}
                </button>
              ))}
            </div>
            <div id="p2t-panel" role="tabpanel" aria-labelledby={`p2t-tab-${tab}`} className="flex-1 overflow-y-auto p-3 space-y-4">
              {tab === 'build' ? (
                <Poe2BuildPanel
                  doc={state.doc}
                  name={state.name ?? (typeof state.doc?.name === 'string' ? state.doc.name : '')}
                  namePlaceholder={`${ctx.cls.name} passive tree`}
                  onRename={(name) => setState((s) => ({ ...s, name }))}
                  stage={stages.length > 1 ? shownStage : null}
                  unknown={unknown}
                  treeVersion={tree.version}
                  onLoad={() => fileInputRef.current?.click()}
                />
              ) : (
                <>
                  <section>
                    <h2 className="text-xs uppercase tracking-wider text-zinc-500 mb-1.5">Search</h2>
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Node name or stat"
                      className="w-full bg-zinc-900 border border-white/[0.08] rounded px-2 py-1.5 text-zinc-200 placeholder:text-zinc-600"
                    />
                    {searchHits && <p className="mt-1 text-xs text-zinc-500">{searchHits.size} match{searchHits.size === 1 ? '' : 'es'} highlighted</p>}
                  </section>

                  <section>
                    <h2 className="text-xs uppercase tracking-wider text-zinc-500 mb-1.5">Paste a tree link</h2>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (applyCode(linkInput)) setLinkInput('');
                      }}
                      className="flex gap-1.5"
                    >
                      <input
                        value={linkInput}
                        onChange={(e) => setLinkInput(e.target.value)}
                        placeholder="pathofexile2.com/…/passive-skill-tree/…"
                        className="flex-1 min-w-0 bg-zinc-900 border border-white/[0.08] rounded px-2 py-1.5 text-zinc-200 placeholder:text-zinc-600"
                      />
                      <button className="px-2 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700">Load</button>
                    </form>
                    <p className="mt-1 text-xs text-zinc-500">Official PoE 2 planner links and Omnilyth links both work.</p>
                  </section>

                  <section className="space-y-1.5">
                    <h2 className="text-xs uppercase tracking-wider text-zinc-500">This tree</h2>
                    <button onClick={() => copy(officialTreeUrl(shareCode), 'official')} className="w-full text-left px-2 py-1.5 rounded bg-zinc-900 border border-white/[0.06] text-zinc-300 hover:text-zinc-100">
                      {copied === 'official' ? 'Copied' : 'Copy link for the official planner'}
                    </button>
                    <a href={officialTreeUrl(shareCode)} target="_blank" rel="noopener noreferrer" className="block px-2 py-1.5 rounded bg-zinc-900 border border-white/[0.06] text-zinc-300 hover:text-zinc-100">
                      Open in the official planner ↗
                    </a>
                    <button
                      onClick={() => navigate('/poe2/build/file-lint', { state: { buildText: buildText(), fileName: exportName() } })}
                      className="w-full text-left px-2 py-1.5 rounded bg-zinc-900 border border-white/[0.06] text-zinc-300 hover:text-zinc-100"
                    >
                      Check the .build file
                    </button>
                    <button onClick={reset} className="w-full text-left px-2 py-1.5 rounded bg-zinc-900 border border-white/[0.06] text-zinc-400 hover:text-red-300">
                      Reset tree
                    </button>
                    {state.fileName && <p className="text-xs text-zinc-500">Editing {state.fileName}. Export keeps everything else in the file as it was.</p>}
                  </section>

                  {problems.length > 0 && (
                    <section>
                      <h2 className="text-xs uppercase tracking-wider text-red-400 mb-1">Needs attention</h2>
                      <p className="text-xs text-zinc-400">
                        {problems.length} passive{problems.length === 1 ? ' is' : 's are'} not connected to your start or not allowed for this class (dashed red). Allocate a path to them, or click them to remove.
                      </p>
                    </section>
                  )}

                  <section className="text-xs text-zinc-500 space-y-1">
                    <h2 className="uppercase tracking-wider">How to</h2>
                    <p>Click a passive to take it and the shortest path to it. Click a taken passive to remove it and anything that hangs off it.</p>
                    <p>Pick Set 1 / Set 2 in the toolbar to put new passives on a weapon set.</p>
                    <p>Drag to move, scroll or pinch to zoom.</p>
                    <p>
                      The game reads builds from <span className="text-zinc-400 break-words">{GAME_FOLDER}</span>.
                    </p>
                  </section>
                </>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function Points({ label, used, max, color }) {
  return (
    <span className="whitespace-nowrap">
      {label} <strong className={used > max ? 'text-red-400' : color}>{used}</strong>
      <span className="text-zinc-500">/{max}</span>
      {used > max && <span className="sr-only"> (over the limit)</span>}
    </span>
  );
}

/**
 * First state: the hash link, then the last saved tree, then a fresh
 * Sorceress. The saved .build document comes back when its tree is the one
 * being opened.
 */
function initialState(tree) {
  const fresh = (classIndex = 7) => {
    const c = classContext(tree, classIndex, 0);
    return { classIndex, ascIndex: 0, allocated: initialAllocation(c), weaponSets: new Map(), attributes: new Map(), order: [], doc: null, fileName: null, name: null };
  };
  const tryCode = (code) => {
    const st = codeToState(tree, decodeTreeCode(code));
    const c = classContext(tree, st.classIndex, st.ascIndex);
    return {
      classIndex: st.classIndex,
      ascIndex: st.ascIndex,
      allocated: new Set([...initialAllocation(c), ...st.allocated]),
      weaponSets: st.weaponSets,
      attributes: st.attributes,
      order: [...st.allocated],
      doc: null,
      fileName: null,
      name: null,
      notice: st.warnings.length ? { kind: 'warn', text: st.warnings.join(' ') } : null,
    };
  };
  const hash = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
  const saved = readSaved();
  if (hash && hash !== saved?.code) {
    try {
      return { ...tryCode(hash), fromLink: true };
    } catch (e) {
      return { ...fresh(), fromLink: true, notice: { kind: 'error', text: `The link couldn't be read: ${e.message}` } };
    }
  }
  if (saved?.code) {
    try {
      return { ...tryCode(saved.code), doc: saved.doc || null, fileName: saved.fileName || null, name: saved.name ?? null, notice: null };
    } catch {
      /* fall through */
    }
  }
  return fresh();
}
