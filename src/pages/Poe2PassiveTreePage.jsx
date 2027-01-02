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
import { useLocation, useNavigate } from 'react-router-dom';
import Poe2TreeCanvas from '../components/poe2passive/Poe2TreeCanvas';
import Poe2BuildPanel from '../components/poe2passive/Poe2BuildPanel';
import Poe2StageStrip from '../components/poe2passive/Poe2StageStrip';
import RenderGuard from '../components/RenderGuard';
import Poe2MarkupRenderer from '../components/Poe2MarkupRenderer';
import { getBuildBySlug } from '../data/builds';
import { connectedSet, classContext, findPath, hasThirdSet, isRevealed, removeNode, removeWithSets, initialAllocation, pointTotals, validate, displayNode, nodeCost } from '../lib/poe2Tree/graph';
import { iconStyle, usePoe2TreeArt } from '../lib/poe2Tree/art';
import { loadPoe2Tree } from '../lib/poe2Tree/load';
import { decodeTreeCode, codeToState, stateToCode, readLink, linkHash, isOldLink, oldLinkMessage, officialTreeUrl } from '../lib/poe2Tree/treeLink';
import { reusedHashWarning, safeAcrossChange } from '../lib/poe2Tree/treeChanges';
import { buildStages, parseBuildFile, passiveNotes, passivesAt, serializeBuildFile, unknownPassives, unwritableChoices, unwritableSet3 } from '../lib/poe2BuildFile';

const STORAGE_KEY = 'omnilyth_poe2_tree_v1';
const GAME_FOLDER = 'Documents/My Games/Path of Exile 2/BuildPlanner';
const isWide = () => window.matchMedia('(min-width: 1024px)').matches;
const isTouch = () => window.matchMedia('(hover: none)').matches;

/** "[Keyword|Shown text]" → "Shown text", "[Word]" → "Word", "<underline>{Text}" → "Text". */
function statText(s) {
  return String(s).replace(/\[([^\]|]+)\|([^\]]+)\]/g, '$2').replace(/\[([^\]]+)\]/g, '$1').replace(/<\w+>\{([^}]*)\}/g, '$1');
}

const TYPE_LABEL = { keystone: 'Keystone', notable: 'Notable', jewel: 'Jewel socket', attribute: 'Attribute', small: 'Passive', start: 'Class start', ascStart: 'Ascendancy start' };
const BUCKET_ON = ['bg-amber-500/20 text-amber-200', 'bg-violet-500/20 text-violet-200', 'bg-rose-500/20 text-rose-200', 'bg-lime-500/20 text-lime-200'];
const BUCKETS = [
  { id: 0, label: 'Tree', hint: 'Shared passives' },
  { id: 1, label: 'Set 1', hint: 'Weapon set 1 passives' },
  { id: 2, label: 'Set 2', hint: 'Weapon set 2 passives' },
  { id: 3, label: 'Set 3', hint: 'Weapon set 3 passives (Manifold Master)' },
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
  return (
    <RenderGuard message="This build couldn't be shown; its file may be damaged." retryLabel="Go back to the last saved build" resetLabel="Delete the saved build and start again" onReset={forgetSaved}>
      <Planner tree={tree} />
    </RenderGuard>
  );
}

function forgetSaved() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage blocked */
  }
  window.history.replaceState(window.history.state, '', window.location.pathname);
}

function Planner({ tree }) {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const panelButtonRef = useRef(null);
  const navigate = useNavigate();
  const { key: visit } = useLocation();

  // ─── planner state ───────────────────────────────────────────────────────
  // `doc` is the loaded .build document; `name` an edited build name (null = the file's own).
  const [state, setState] = useState(() => initialState(tree));
  const [stageIndex, setStageIndex] = useState(null); // null = final stage
  const [chosenBucket, setBucket] = useState(0);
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
  // Earlier stages and notes are read from the file as it would be exported now, so edits show in them.
  const { classIndex, ascIndex, doc } = state;
  const currentDoc = useMemo(
    () => doc && JSON.parse(serializeBuildFile(tree, { classIndex, ascIndex, allocated: state.allocated, weaponSets: state.weaponSets, attributes: state.attributes, order: state.order }, { doc })),
    [tree, classIndex, ascIndex, doc, state.allocated, state.weaponSets, state.attributes, state.order],
  );
  const { allocated, weaponSets, attributes } = useMemo(() => {
    if (isFinal) return state;
    const view = passivesAt(tree, currentDoc, shownStage.to);
    return { ...view, allocated: new Set([...initialAllocation(ctx), ...view.allocated]) };
  }, [isFinal, tree, state, currentDoc, shownStage, ctx]);
  const notes = useMemo(() => passiveNotes(tree, currentDoc, shownStage.to), [tree, currentDoc, shownStage]);
  const noteList = useMemo(() => [...notes].map(([hash, text]) => ({ hash, text, name: displayNode(tree, ctx, tree.nodes.get(hash), attributes.get(hash))?.n || 'Passive' })), [notes, tree, ctx, attributes]);
  const unknown = useMemo(() => unknownPassives(tree, state.doc), [tree, state.doc]);

  const thirdSet = useMemo(() => hasThirdSet(tree, state.allocated), [tree, state.allocated]);
  const bucket = chosenBucket === 3 && !thirdSet ? 0 : chosenBucket;

  const shareCode = useMemo(() => stateToCode(tree, state), [tree, state]);

  // Keep the URL hash in step with the tree, also after the sidebar link to
  // this page drops it. Browsers limit how often this may be called.
  const synced = useRef(null);
  useEffect(() => {
    const { hash } = window.location;
    // Same tree but another address: Back, or a link. onHash below opens that one.
    if (hash === `#${linkHash(tree, shareCode)}` || (hash && synced.current === shareCode)) {
      synced.current = shareCode;
      return;
    }
    synced.current = shareCode;
    try {
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#${linkHash(tree, shareCode)}`);
    } catch {
      /* called too often; the next change catches up */
    }
  }, [shareCode, visit]);

  // Keep a saved copy. Opening someone's link doesn't replace it until the tree is edited.
  const opened = useRef(state);
  useEffect(() => {
    if (state === opened.current && state.fromLink) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ code: shareCode, tree: tree.version, fileName: state.fileName, doc: state.doc, name: state.name }));
    } catch {
      /* storage blocked or full */
    }
  }, [shareCode, state]);

  // Counts loads, so a slow download can't replace a build opened after it.
  const loads = useRef(0);
  const latest = useRef(state);
  latest.current = state;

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
      const ticket = ++loads.current;
      fetch(build.buildFile)
        .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
        .then((text) => ticket === loads.current && loadText(text, `${build.slug}.build`))
        .catch((e) => ticket === loads.current && setNotice({ kind: 'error', text: `Couldn't load ${build.title} (${e.message}).` }));
    }
    // Runs once, for the build the page was opened with.
  }, []);

  // A pasted / edited hash (e.g. back button, link opened in this tab).
  useEffect(() => {
    const onHash = () => {
      const link = readLink(window.location.hash);
      if (!link || (link.code === shareCode && !isOldLink(tree, link))) return;
      if (isOldLink(tree, link) || link.code !== readSaved()?.code) {
        applyCode(window.location.hash, { fromLink: true });
        return;
      }
      // Back to the saved build: bring its file back too, not just the tree.
      loads.current++;
      setState(initialState(tree));
      setStageIndex(null);
      setHover(null);
      setNotice(null);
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
      const { removed } = removeWithSets(tree, ctx, allocated, weaponSets, hover);
      return { add: null, remove: removed.length ? new Set(removed) : null, removeCount: removed.length };
    }
    const p = findPath(tree, ctx, allocated, hover);
    return { add: p && p.length ? new Set(p) : null, path: p };
  }, [hover, isFinal, tree, ctx, allocated, weaponSets]);

  const searchHits = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q.length < 2) return null;
    const hits = new Set();
    for (const n of tree.nodes.values()) {
      if (n.x === undefined || n.t === 'mastery' || !tree.adj.get(n.hash)?.length) continue;
      if (n.a && n.a !== ctx.ascArea) continue;
      if (!isRevealed(tree, n, allocated)) continue;
      const shown = displayNode(tree, ctx, n);
      if ((shown.n || '').toLowerCase().includes(q) || shown.s.some((s) => statText(s).toLowerCase().includes(q))) hits.add(n.hash);
    }
    return hits;
  }, [search, tree, ctx, allocated]);

  // ─── actions ─────────────────────────────────────────────────────────────
  function showStage(i) {
    setStageIndex(i);
    setNotice((n) => (n?.undo ? n : null));
  }

  const readOnlyNotice = useCallback(() => setNotice({ kind: 'info', text: 'Earlier stages are view only. Choose "Edit final tree" to make changes.' }), []);

  // Undo would also throw away what was done since, so an edit withdraws it.
  // An edit also wins over a build that's still downloading.
  const onEdit = useCallback(() => {
    loads.current++;
    setNotice((n) => (n?.undo ? null : n));
  }, []);

  const onNodeClick = useCallback(
    (hash) => {
      if (!isFinal) {
        readOnlyNotice();
        return;
      }
      onEdit();
      setState((s) => {
        const c = classContext(tree, s.classIndex, s.ascIndex);
        if (s.allocated.has(hash)) {
          const { allocated: kept, removed } = removeWithSets(tree, c, s.allocated, s.weaponSets, hash);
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
    [tree, bucket, isFinal, readOnlyNotice, onEdit],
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
      onEdit();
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
    [tree, isFinal, readOnlyNotice, onEdit],
  );

  /** What to go back to if replacing the tree was a mistake; null when there's nothing to lose. */
  function undoPoint() {
    const s = latest.current;
    return s.doc || s.allocated.size > 2 ? s : null;
  }

  function undo(previous) {
    setState(previous);
    setStageIndex(null);
    setHover(null);
    setNotice({ kind: 'info', text: 'Change undone.' });
    panelButtonRef.current?.focus(); // the Undo button is about to go away
  }

  function changeClass(classIndex, ascIndex) {
    const { allocated } = state; // the final tree, whichever stage is on screen
    const before = undoPoint();
    loads.current++;
    setStageIndex(null);
    const c = classContext(tree, classIndex, ascIndex);
    // Keep main-tree passives only when the start node is the same (two classes share each start).
    const sameStart = c.startHash === ctx.startHash;
    const keep = new Set(initialAllocation(c));
    if (sameStart) for (const h of allocated) if (!tree.nodes.get(h).a) keep.add(h);
    // Drop what hung on something the new class doesn't have (Pathfinder's second start).
    const held = connectedSet(tree, ctx, allocated);
    const holds = connectedSet(tree, c, keep);
    for (const h of [...keep]) if (held.has(h) && !holds.has(h)) keep.delete(h);
    if (!hasThirdSet(tree, keep)) for (const [h, set] of state.weaponSets) if (set === 3) keep.delete(h);
    const next = removeNode(tree, c, keep, -1).allocated;
    const changed = {
      ...state,
      classIndex,
      ascIndex,
      allocated: next,
      weaponSets: new Map([...state.weaponSets].filter(([h]) => next.has(h))),
      attributes: new Map([...state.attributes].filter(([h]) => next.has(h))),
      order: state.order.filter((h) => next.has(h)),
    };
    // The file's stages belong to the class it's for now.
    if (changed.doc) changed.doc = JSON.parse(serializeBuildFile(tree, changed, { doc: changed.doc }));
    setState(changed);
    const lost = [...allocated].filter((h) => !next.has(h) && !['start', 'ascStart'].includes(tree.nodes.get(h).t)).length;
    const text = sameStart ? `Switched to ${c.asc?.name || c.cls.name}: ${lost} passive${lost === 1 ? '' : 's'} removed.` : `Switched to ${c.cls.name}: a different start, so the tree was cleared.`;
    setNotice(lost ? { kind: 'info', text, undo: before } : null);
  }

  function applyCode(input, { fromLink = false } = {}) {
    const link = readLink(input);
    if (!link) {
      setNotice({ kind: 'error', text: "That doesn't look like a passive tree link or code." });
      return false;
    }
    if (isOldLink(tree, link)) {
      setNotice({ kind: 'error', text: oldLinkMessage(tree) });
      return false;
    }
    try {
      const st = codeToState(tree, decodeTreeCode(link.code));
      // Only an Omnilyth link says which tree it was made on.
      const reused = link.source === 'omnilyth' ? null : reusedHashWarning(st.allocated);
      if (reused) st.warnings.push(reused);
      const c = classContext(tree, st.classIndex, st.ascIndex);
      const allocatedNow = new Set([...initialAllocation(c), ...st.allocated]);
      const next = { classIndex: st.classIndex, ascIndex: st.ascIndex, allocated: allocatedNow, weaponSets: st.weaponSets, attributes: st.attributes, order: [...st.allocated], doc: null, fileName: null, name: null };
      if (stateToCode(tree, next) === shareCode) return true; // the tree on screen, maybe written differently
      loads.current++;
      const before = undoPoint();
      if (fromLink) {
        next.fromLink = true;
        opened.current = next;
      }
      setState(next);
      setStageIndex(null);
      setHover(null);
      setNotice({ ...(st.warnings.length ? { kind: 'warn', text: st.warnings.join(' ') } : { kind: 'ok', text: 'Tree loaded from the link.' }), undo: before });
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
      const before = undoPoint();
      loads.current++;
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
      const plan = parsed.stages.length > 1 ? ['This plan changes with level. You are looking at the final tree; use the arrows above it to see earlier levels.'] : [];
      setNotice({ kind: parsed.warnings.length ? 'warn' : 'ok', text: [`Loaded ${fileName || 'the build'}.`, ...plan, ...parsed.warnings].join(' '), undo: before });
    } catch (e) {
      setNotice({ kind: 'error', text: e.message });
    }
  }

  async function importFile(file) {
    if (!file) return;
    try {
      if (file.size > 4_000_000) throw new Error('too big');
      loadText(await file.text(), file.name);
    } catch {
      setNotice({ kind: 'error', text: `Couldn't read ${file.name}. Choose a .build file.` });
    }
  }

  function buildText() {
    return serializeBuildFile(tree, state, { doc: state.doc, name: state.name?.trim() || null, link: `${window.location.origin}${window.location.pathname}#${linkHash(tree, shareCode)}` });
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
    const text = [`Saved ${a.download}. To use it in game, move it to ${GAME_FOLDER}.`];
    const lost = unwritableChoices(tree, state);
    if (lost) text.push(`${lost} attribute choice${lost === 1 ? '' : 's'} (Damage, Defences or Cost Efficiency) can't be written to a .build file; the share link keeps ${lost === 1 ? 'it' : 'them'}.`);
    const third = unwritableSet3(state);
    if (third) text.push(`${third} weapon set 3 passive${third === 1 ? '' : 's'} can't be written to a .build file, which only has two sets; the share link keeps ${third === 1 ? 'it' : 'them'}.`);
    if (!ctx.asc) text.push(`The format has no field for the class, so without an ascendancy it may open as another class with the same start.`);
    setNotice({ kind: text.length > 1 ? 'warn' : 'ok', text: text.join(' ') });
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
    const before = undoPoint();
    loads.current++;
    setState({ ...state, allocated: initialAllocation(ctx), weaponSets: new Map(), attributes: new Map(), order: [], doc: null, fileName: null, name: null });
    setStageIndex(null);
    setNotice(before && { kind: 'info', text: 'Tree reset.', undo: before });
  }

  // Escape closes the phone panel, which lies over the tree.
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape' || isWide()) return;
      setDrawerOpen(false);
      panelButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  function onTabKey(e) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === 'Home' ? 'tree' : e.key === 'End' ? 'build' : tab === 'tree' ? 'build' : 'tree';
    setTab(next);
    document.getElementById(`p2t-tab-${next}`)?.focus();
  }

  // ─── tooltip ─────────────────────────────────────────────────────────────
  const hoverNode = hover != null ? displayNode(tree, ctx, tree.nodes.get(hover), attributes.get(hover)) : null;

  const hoverIcon = hoverNode ? iconStyle(art, tree.data.icons[hoverNode.ic], hoverNode.t, 36) : null;
  const touch = isTouch();
  const tapOrClick = touch ? 'Tap again' : 'Click';
  const canPick = hover != null && tree.nodes.get(hover)?.t === 'attribute' && allocated.has(hover);
  const otherOption = hoverNode?.f?.mco && !allocated.has(hover) ? (tree.adj.get(hoverNode.f.p) || []).map((h) => tree.nodes.get(h)).find((n) => n.f?.mco && allocated.has(n.hash)) : null;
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
          <option value={0}>{ascOptions.length ? 'No ascendancy' : `Not in the ${tree.version} tree`}</option>
          {ascOptions.map((a) => (
            <option key={a.index} value={a.index}>
              {a.name}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap items-center gap-x-3 px-2 text-xs text-zinc-400 tabular-nums" aria-live="polite">
          <Points label="Passives" used={points.used} max={points.max} color="text-amber-300" />
          <Points label="Ascendancy" used={points.asc} max={points.ascMax} color="text-cyan-300" />
          {(points.set1 > 0 || points.set2 > 0 || points.set3 > 0) && (
            <>
              <Points label="Set 1" used={points.set1} max={points.setMax} color="text-violet-300" />
              <Points label="Set 2" used={points.set2} max={points.setMax} color="text-rose-300" />
              {(thirdSet || points.set3 > 0) && <Points label="Set 3" used={points.set3} max={points.set3Max} color="text-lime-300" />}
            </>
          )}
        </div>

        <div className="flex rounded border border-white/[0.08] overflow-hidden" role="radiogroup" aria-label="Allocate new passives to">
          {BUCKETS.filter((b) => b.id !== 3 || thirdSet).map((b) => (
            <button
              key={b.id}
              role="radio"
              aria-checked={bucket === b.id}
              title={b.hint}
              onClick={() => setBucket(b.id)}
              className={`px-2 py-1 text-xs ${bucket === b.id ? BUCKET_ON[b.id] : 'text-zinc-400 hover:text-zinc-200'}`}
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
          <button onClick={() => copy(`${window.location.origin}${window.location.pathname}#${linkHash(tree, shareCode)}`, 'link')} title="Link to the final tree" className="px-2.5 py-1 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700">
            {copied === 'link' ? 'Copied' : 'Share link'}
          </button>
          <button ref={panelButtonRef} onClick={() => setDrawerOpen((o) => !o)} className="px-2 py-1 rounded text-zinc-400 hover:text-zinc-200" aria-expanded={drawerOpen} aria-controls="p2t-drawer">
            {drawerOpen ? 'Hide panel' : 'Panel'}
          </button>
        </div>
      </div>

      <p className="px-3 py-1 text-xs text-zinc-400 border-b border-white/[0.06]">
        Uses GGG&apos;s {tree.version} tree, with the Duelist and Shadow. Builds made for 0.5 may have passives that moved or are gone.
      </p>

      {/* Always there, so screen readers announce what appears in it. */}
      <p role="status" className="sr-only">
        {notice?.text}
      </p>
      <p role="status" className="sr-only">
        {copied ? 'Copied' : searchHits ? `${searchHits.size} match${searchHits.size === 1 ? '' : 'es'}` : ''}
      </p>
      {notice && (
        <div
          data-notice
          className={`px-3 py-1.5 text-xs flex items-start gap-2 border-b ${
            notice.kind === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-300' : notice.kind === 'warn' ? 'bg-amber-500/10 border-amber-500/20 text-amber-200' : notice.kind === 'ok' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200' : 'bg-zinc-800/60 border-white/[0.06] text-zinc-300'
          }`}
        >
          <span className="flex-1">{notice.text}</span>
          {notice.undo && (
            <button onClick={() => undo(notice.undo)} className="-my-1.5 min-h-11 min-w-11 lg:my-0 lg:min-h-6 lg:min-w-6 underline underline-offset-2 hover:text-white">
              Undo
            </button>
          )}
          <button onClick={() => setNotice(null)} className="-my-1.5 min-h-11 min-w-11 lg:my-0 lg:min-h-6 lg:min-w-6 text-zinc-400 hover:text-zinc-200" aria-label="Dismiss">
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
            hover={hover}
            onNodeClick={onNodeClick}
            onNodeContext={onNodeContext}
            onHover={setHover}
          />

          {/* Zoom controls */}
          <div className={`absolute right-3 bottom-3 flex-col gap-1 ${drawerOpen ? 'hidden lg:flex' : 'flex'}`}>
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
            <div
              className={`absolute left-3 max-w-sm bg-zinc-950/95 border border-white/[0.1] rounded-lg p-3 text-sm pointer-events-none shadow-xl ${drawerOpen ? 'top-3 right-3 lg:top-auto lg:right-auto lg:bottom-3' : 'bottom-3 right-14 lg:right-auto'}`}
            >
              <div className="flex items-center gap-2">
                {hoverIcon && <span aria-hidden="true" className="shrink-0" style={hoverIcon} />}
                <span className={`font-semibold ${hoverNode.t === 'keystone' ? 'text-amber-200' : hoverNode.t === 'notable' ? 'text-amber-100' : 'text-zinc-100'}`}>{hoverNode.n || 'Passive'}</span>
                <span className="text-[10px] uppercase tracking-wider text-zinc-400">{hoverNode.a ? 'Ascendancy' : TYPE_LABEL[hoverNode.t] || ''}{weaponSets.get(hover) ? ` · Weapon set ${weaponSets.get(hover)}` : ''}</span>
              </div>
              {hoverNode.s.length > 0 && (
                <ul className="mt-1 space-y-0.5 text-sky-200/90">
                  {hoverNode.s.map((s, i) => (
                    <li key={i}>{statText(s)}</li>
                  ))}
                </ul>
              )}
              {hoverNode.f?.mc && <p className="mt-1 text-xs text-zinc-300">Take this, then choose one of the options around it.</p>}
              {hoverNode.f?.ph && <p className="mt-1 text-xs text-zinc-300">Choose an option of Lessons in War to see the passives here.</p>}
              {notes.has(hover) && <Poe2MarkupRenderer text={notes.get(hover)} className="block mt-2 pt-2 border-t border-white/[0.08] text-xs text-zinc-300" />}
              {hoverNode.r && <div className="mt-1 text-xs text-zinc-400">Anoint: {hoverNode.r.map((x) => x.replace(/([a-z])([A-Z])/g, '$1 $2')).join(' + ')}</div>}
              {isFinal && (
                <div className="mt-2 text-xs text-zinc-400">
                  {allocated.has(hover)
                    ? preview.removeCount
                      ? `${tapOrClick} to remove (${preview.removeCount} passive${preview.removeCount === 1 ? '' : 's'})`
                      : 'Start node'
                    : preview.path
                      ? `${tapOrClick} to allocate (${pathCost} point${pathCost === 1 ? '' : 's'})`
                      : hoverNode.f?.ph
                        ? 'Not a passive you can take'
                        : otherOption
                          ? `Only one option can be taken; remove ${otherOption.n} first`
                          : "Can't be reached from your start"}
                  {canPick && !touch && ' · right-click to pick Str / Dex / Int'}
                  {canPick && touch && (
                    <button onClick={() => onNodeContext(hover)} className="pointer-events-auto mt-2 block min-h-11 px-3 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200">
                      Change attribute
                      <span role="status" className="sr-only">
                        : {hoverNode.n}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Below lg a bottom sheet over the tree: side by side would leave no room for it. */}
        {drawerOpen && (
          <aside
            id="p2t-drawer"
            aria-label="Build and tree panel"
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
                  tabIndex={tab === id ? 0 : -1}
                  onKeyDown={onTabKey}
                  onClick={() => setTab(id)}
                  className={`flex-1 px-3 min-h-11 lg:min-h-0 lg:py-2 font-medium border-b-2 ${tab === id ? 'text-cyan-300 border-cyan-400' : 'text-zinc-400 border-transparent hover:text-zinc-200'}`}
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
                  onRename={(name) => {
                    onEdit();
                    setState((s) => ({ ...s, name }));
                  }}
                  stage={stages.length > 1 ? shownStage : null}
                  passiveNotes={noteList}
                  unknown={unknown}
                  treeVersion={tree.version}
                  onLoad={() => fileInputRef.current?.click()}
                />
              ) : (
                <>
                  <section>
                    <h2 className="text-xs uppercase tracking-wider text-zinc-400 mb-1.5">Search</h2>
                    <input
                      type="search"
                      aria-label="Search passives"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Node name or stat"
                      className="w-full bg-zinc-900 border border-white/[0.08] rounded px-2 py-1.5 text-zinc-200 placeholder:text-zinc-400"
                    />
                    {searchHits && <p className="mt-1 text-xs text-zinc-400">{searchHits.size} match{searchHits.size === 1 ? '' : 'es'} highlighted</p>}
                  </section>

                  <section>
                    <h2 className="text-xs uppercase tracking-wider text-zinc-400 mb-1.5">Paste a tree link</h2>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (applyCode(linkInput)) setLinkInput('');
                      }}
                      className="flex gap-1.5"
                    >
                      <input
                        value={linkInput}
                        aria-label="Tree link or code"
                        onChange={(e) => setLinkInput(e.target.value)}
                        placeholder="pathofexile2.com/…/passive-skill-tree/…"
                        className="flex-1 min-w-0 bg-zinc-900 border border-white/[0.08] rounded px-2 py-1.5 text-zinc-200 placeholder:text-zinc-400"
                      />
                      <button className="px-2 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700">Load</button>
                    </form>
                    <p className="mt-1 text-xs text-zinc-400">Official PoE 2 planner links and Omnilyth links both work.</p>
                  </section>

                  <section className="space-y-1.5">
                    <h2 className="text-xs uppercase tracking-wider text-zinc-400">This tree</h2>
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
                    {state.fileName && <p className="text-xs text-zinc-400">Editing {state.fileName}. Export keeps everything else in the file as it was.</p>}
                  </section>

                  {problems.length > 0 && (
                    <section>
                      <h2 className="text-xs uppercase tracking-wider text-red-400 mb-1">Needs attention</h2>
                      <p className="text-xs text-zinc-400">
                        {problems.length} passive{problems.length === 1 ? ' is' : 's are'} not connected to your start or not allowed for this class (dashed red). {unknown.length > 0 ? `They may connect through passives that aren't in the ${tree.version} tree.` : 'Allocate a path to them, or click them to remove.'}
                      </p>
                    </section>
                  )}

                  <section className="text-xs text-zinc-400 space-y-1">
                    <h2 className="uppercase tracking-wider">How to</h2>
                    <p>Click a passive to take it and the shortest path to it. Click a taken passive to remove it and anything that hangs off it.</p>
                    <p>Pick Set 1 / Set 2 in the toolbar to put new passives on a weapon set.</p>
                    <p>Drag to move, scroll or pinch to zoom.</p>
                    <p>
                      The game reads builds from <span className="text-zinc-300 break-words">{GAME_FOLDER}</span>.
                    </p>
                    <p>This product isn&apos;t affiliated with or endorsed by Grinding Gear Games in any way.</p>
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
      <span className="text-zinc-400">/{max}</span>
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
  const link = typeof window !== 'undefined' ? readLink(window.location.hash) : null;
  const saved = readSaved();
  if (link && link.code !== saved?.code) {
    if (isOldLink(tree, link)) return { ...fresh(), fromLink: true, notice: { kind: 'error', text: oldLinkMessage(tree) } };
    try {
      return { ...tryCode(link.code), fromLink: true };
    } catch (e) {
      return { ...fresh(), fromLink: true, notice: { kind: 'error', text: `The link couldn't be read: ${e.message}` } };
    }
  }
  if (saved?.code) {
    try {
      // A tree saved before this export is kept unless it holds a passive whose id now means another one.
      if (saved.tree !== tree.version && !safeAcrossChange(new Set(decodeTreeCode(saved.code).nodes.map((n) => n.hash)))) {
        return { ...fresh(), notice: { kind: 'warn', text: `Your saved tree was made before ${tree.version} and used passives that have since changed, so it wasn't loaded.` } };
      }
      return { ...tryCode(saved.code), doc: saved.doc && typeof saved.doc === 'object' ? saved.doc : null, fileName: saved.fileName || null, name: typeof saved.name === 'string' ? saved.name : null };
    } catch {
      /* fall through */
    }
  }
  return fresh();
}
