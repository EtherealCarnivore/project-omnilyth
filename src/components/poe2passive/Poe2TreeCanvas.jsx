/*
 * Poe2TreeCanvas.jsx — SVG renderer for the PoE 2 passive tree.
 *
 * ~5,000 nodes and ~6,000 lines. Drawing each as its own element (13k+ DOM
 * nodes) stalls the page, so the tree is drawn as a handful of combined
 * <path>s — one per look (colour / shape / line state) — and the node under
 * the pointer is found with a spatial grid instead of per-node handlers.
 * Pan and zoom only change the outer transform; the paths are rebuilt only
 * when the allocation, previews or search change.
 *
 * Positions come straight from GGG's export; lines with an arc centre are
 * drawn as arcs. Zoom / pan: the shared useZoomPan hook.
 */
import { memo, useCallback, useEffect, useMemo, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import useZoomPan from '../../hooks/useZoomPan';
import { areaOf } from '../../lib/poe2Tree/graph';

const ZOOM = { min: 0.008, max: 0.6, step: 0.15, default: 0.03, fitPadding: 24 };
const RADIUS = { start: 95, ascStart: 45, keystone: 72, notable: 52, jewel: 48, attribute: 30, small: 34 };
const GRID = 400;
const HIT_PX = 10; // minimum pick radius on screen
const ASC_FIT = 2300; // the empty centre (class starts sit ~1,470 out) fits a ~2,300-wide ascendancy

const C = {
  idle: ['#3f3f46', '#71717a'],
  main: ['#f59e0b', '#fde68a'],
  set1: ['#a78bfa', '#ede9fe'],
  set2: ['#fb7185', '#ffe4e6'],
  asc: ['#22d3ee', '#cffafe'],
  add: ['#67e8f9', '#ecfeff'],
  remove: ['#ef4444', '#fecaca'],
  otherStart: ['#18181b', '#3f3f46'],
};
const LINE = { idle: '#27272a', main: '#f59e0b', set1: '#a78bfa', set2: '#fb7185', asc: '#22d3ee', add: '#67e8f9', remove: '#ef4444' };

function arcPath(a, b, cx, cy) {
  const r = Math.hypot(a.x - cx, a.y - cy);
  const cross = (a.x - cx) * (b.y - cy) - (a.y - cy) * (b.x - cx);
  return `M${a.x} ${a.y}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${b.x} ${b.y}`;
}

function shapePath(n, r) {
  const { x, y } = n;
  if (n.t === 'keystone') return `M${x} ${y - r * 1.3}L${x + r * 1.3} ${y}L${x} ${y + r * 1.3}L${x - r * 1.3} ${y}Z`;
  return `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
}

const Poe2TreeCanvas = forwardRef(function Poe2TreeCanvas(
  { tree, ctx, allocated, weaponSets, previewAdd, previewRemove, searchHits, invalid, onNodeClick, onNodeContext, onHover },
  ref,
) {
  const { containerRef, transform, handlers, zoomIn, zoomOut, fitToView, panTo } = useZoomPan(tree.bounds, ZOOM);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useImperativeHandle(ref, () => ({ zoomIn, zoomOut, fitToView, panTo }), [zoomIn, zoomOut, fitToView, panTo]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef]);

  // Nodes shown for this class: the main tree plus the chosen ascendancy.
  // GGG's export parks every ascendancy outside the tree; like the game, the
  // chosen one is drawn in the empty centre (moved there and shrunk to fit).
  const { shown, place } = useMemo(() => {
    const ascNodes = [];
    const list = [];
    for (const n of tree.nodes.values()) {
      if (n.x === undefined || n.t === 'mastery') continue;
      // Nodes with no links (jewel-granted keystones, Sinister sockets) aren't on the tree.
      if (!tree.adj.get(n.hash)?.length) continue;
      const area = areaOf(n);
      if (area !== 'main' && area !== ctx.ascArea) continue;
      (area === 'main' ? list : ascNodes).push(n);
    }
    let xf = (p) => p;
    if (ascNodes.length) {
      const xs = ascNodes.map((n) => n.x);
      const ys = ascNodes.map((n) => n.y);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
      const s = Math.min(1, ASC_FIT / span);
      xf = (p) => ({ x: (p.x - cx) * s, y: (p.y - cy) * s });
      for (const n of ascNodes) list.push({ ...n, ...xf(n) });
    }
    return { shown: list, place: xf };
  }, [tree, ctx.ascArea]);

  const posOf = useMemo(() => new Map(shown.map((n) => [n.hash, n])), [shown]);

  const edges = useMemo(() => {
    const out = [];
    for (const [a, b, cx, cy] of tree.data.edges) {
      const na = posOf.get(a);
      const nb = posOf.get(b);
      if (!na || !nb) continue;
      if (na.f?.hide || nb.f?.hide) continue;
      if (areaOf(na) !== areaOf(nb)) continue;
      let d;
      if (cx === undefined) d = `M${na.x} ${na.y}L${nb.x} ${nb.y}`;
      else {
        const c = na.a ? place({ x: cx, y: cy }) : { x: cx, y: cy };
        d = arcPath(na, nb, c.x, c.y);
      }
      out.push({ a, b, d });
    }
    return out;
  }, [tree, posOf, place]);

  // Spatial grid for picking the node under the pointer.
  const grid = useMemo(() => {
    const g = new Map();
    for (const n of shown) {
      const k = `${Math.floor(n.x / GRID)},${Math.floor(n.y / GRID)}`;
      if (!g.has(k)) g.set(k, []);
      g.get(k).push(n);
    }
    return g;
  }, [shown]);

  const scaleRef = useRef(transform.scale);
  scaleRef.current = transform.scale;
  const transformRef = useRef(transform);
  transformRef.current = transform;

  const pick = useCallback(
    (clientX, clientY) => {
      const el = containerRef.current;
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const t = transformRef.current;
      const wx = (clientX - rect.left - t.x) / t.scale;
      const wy = (clientY - rect.top - t.y) / t.scale;
      const gx = Math.floor(wx / GRID);
      const gy = Math.floor(wy / GRID);
      let best = null;
      let bestD = Infinity;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          for (const n of grid.get(`${gx + dx},${gy + dy}`) || []) {
            const d = Math.hypot(n.x - wx, n.y - wy);
            const reach = Math.max((RADIUS[n.t] ?? 34) * 1.2, HIT_PX / t.scale);
            if (d <= reach && d < bestD) {
              best = n;
              bestD = d;
            }
          }
        }
      }
      return best ? best.hash : null;
    },
    [grid, containerRef],
  );

  // Pointer handling: hover picking (rAF-throttled), click vs drag, right-click.
  const downAt = useRef(null);
  const hoverRaf = useRef(null);
  const lastHover = useRef(null);
  const cbs = useRef({ onNodeClick, onNodeContext, onHover });
  cbs.current = { onNodeClick, onNodeContext, onHover };

  const onPointerDown = (e) => {
    downAt.current = { x: e.clientX, y: e.clientY };
    handlers.onPointerDown(e);
  };
  const onPointerMove = (e) => {
    handlers.onPointerMove(e);
    if (e.buttons) return; // panning
    const { clientX, clientY } = e;
    if (hoverRaf.current) return;
    hoverRaf.current = requestAnimationFrame(() => {
      hoverRaf.current = null;
      const h = pick(clientX, clientY);
      if (h !== lastHover.current) {
        lastHover.current = h;
        cbs.current.onHover(h);
      }
    });
  };
  const onPointerLeave = () => {
    if (lastHover.current != null) {
      lastHover.current = null;
      cbs.current.onHover(null);
    }
  };
  const onClick = (e) => {
    const d = downAt.current;
    if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5) return;
    const h = pick(e.clientX, e.clientY);
    if (h != null) cbs.current.onNodeClick(h, e);
  };
  const onContextMenu = (e) => {
    const h = pick(e.clientX, e.clientY);
    if (h != null) {
      e.preventDefault();
      cbs.current.onNodeContext(h, e);
    }
  };

  const view = useMemo(() => {
    if (!size.w || !transform.scale) return null;
    const inv = 1 / transform.scale;
    return { minX: -transform.x * inv, minY: -transform.y * inv, maxX: (-transform.x + size.w) * inv, maxY: (-transform.y + size.h) * inv };
  }, [transform, size]);
  const showLabels = transform.scale > 0.09;

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-[#0d0f17]">
      <svg
        className="w-full h-full select-none"
        style={{ touchAction: 'none', cursor: 'grab' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={handlers.onPointerUp}
        onPointerLeave={onPointerLeave}
        onTouchStart={handlers.onTouchStart}
        onTouchMove={handlers.onTouchMove}
        onTouchEnd={handlers.onTouchEnd}
        onClick={onClick}
        onContextMenu={onContextMenu}
        role="img"
        aria-label="PoE 2 passive skill tree"
      >
        <g transform={`translate(${transform.x},${transform.y}) scale(${transform.scale})`}>
          <EdgesLayer edges={edges} allocated={allocated} weaponSets={weaponSets} previewAdd={previewAdd} previewRemove={previewRemove} />
          <NodesLayer nodes={shown} ctx={ctx} allocated={allocated} weaponSets={weaponSets} previewAdd={previewAdd} previewRemove={previewRemove} searchHits={searchHits} invalid={invalid} />
          {showLabels && view && <LabelsLayer nodes={shown} view={view} allocated={allocated} />}
        </g>
      </svg>
    </div>
  );
});

export default Poe2TreeCanvas;

function lineState(a, b, allocated, weaponSets, previewAdd, previewRemove, tree) {
  const aa = allocated.has(a);
  const bb = allocated.has(b);
  if (previewRemove && aa && bb && (previewRemove.has(a) || previewRemove.has(b))) return 'remove';
  if (aa && bb) {
    const ws = weaponSets.get(a) || weaponSets.get(b);
    return ws === 1 ? 'set1' : ws === 2 ? 'set2' : 'main';
  }
  if (previewAdd && (previewAdd.has(a) || aa) && (previewAdd.has(b) || bb)) return 'add';
  return 'idle';
}

const EdgesLayer = memo(function EdgesLayer({ edges, allocated, weaponSets, previewAdd, previewRemove }) {
  const groups = useMemo(() => {
    const g = {};
    for (const e of edges) {
      const s = lineState(e.a, e.b, allocated, weaponSets, previewAdd, previewRemove);
      (g[s] ||= []).push(e.d);
    }
    return g;
  }, [edges, allocated, weaponSets, previewAdd, previewRemove]);
  return (
    <g fill="none" strokeLinecap="round">
      {['idle', 'main', 'set1', 'set2', 'add', 'remove'].map((s) =>
        groups[s] ? <path key={s} d={groups[s].join('')} stroke={LINE[s]} strokeWidth={s === 'idle' ? 8 : 18} /> : null,
      )}
    </g>
  );
});

const NodesLayer = memo(function NodesLayer({ nodes, ctx, allocated, weaponSets, previewAdd, previewRemove, searchHits, invalid }) {
  const { fills, rings } = useMemo(() => {
    const f = {};
    const searchRing = [];
    const badRing = [];
    for (const n of nodes) {
      const r = RADIUS[n.t] ?? 34;
      let look = 'idle';
      if (allocated.has(n.hash)) {
        const ws = weaponSets.get(n.hash);
        look = n.a ? 'asc' : ws === 1 ? 'set1' : ws === 2 ? 'set2' : 'main';
      }
      if (previewAdd?.has(n.hash)) look = 'add';
      if (previewRemove?.has(n.hash)) look = 'remove';
      if (n.t === 'start' && n.hash !== ctx.startHash) look = 'otherStart';
      const big = n.t === 'notable' || n.t === 'keystone' || n.t === 'jewel' || n.t === 'start';
      const key = `${look}|${big ? 1 : 0}`;
      (f[key] ||= []).push(shapePath(n, r));
      if (searchHits?.has(n.hash)) searchRing.push(shapePath(n, r + 45));
      if (invalid?.has(n.hash)) badRing.push(shapePath(n, r + 30));
    }
    return { fills: f, rings: { searchRing, badRing } };
  }, [nodes, ctx.startHash, allocated, weaponSets, previewAdd, previewRemove, searchHits, invalid]);

  return (
    <g>
      {Object.entries(fills).map(([key, ds]) => {
        const [look, big] = key.split('|');
        const [fill, stroke] = C[look];
        return <path key={key} d={ds.join('')} fill={fill} stroke={stroke} strokeWidth={big === '1' ? 10 : 6} />;
      })}
      {rings.searchRing.length > 0 && <path d={rings.searchRing.join('')} fill="none" stroke="#facc15" strokeWidth={16} />}
      {rings.badRing.length > 0 && <path d={rings.badRing.join('')} fill="none" stroke="#ef4444" strokeWidth={12} strokeDasharray="20 14" />}
    </g>
  );
});

const LabelsLayer = memo(function LabelsLayer({ nodes, view, allocated }) {
  return (
    <g style={{ pointerEvents: 'none' }}>
      {nodes
        .filter((n) => (n.t === 'notable' || n.t === 'keystone') && n.x >= view.minX && n.x <= view.maxX && n.y >= view.minY && n.y <= view.maxY)
        .map((n) => (
          <text key={n.hash} x={n.x} y={n.y + (RADIUS[n.t] ?? 34) + 70} textAnchor="middle" fontSize={56} fill={allocated.has(n.hash) ? '#fef3c7' : '#a1a1aa'}>
            {n.n}
          </text>
        ))}
    </g>
  );
});
