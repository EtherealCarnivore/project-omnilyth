/*
 * Poe2TreeCanvas.jsx — canvas renderer for the PoE 2 passive tree.
 *
 * ~5,600 nodes and ~6,600 lines, drawn with GGG's own sprites (art.js) on a
 * single <canvas>. The node under the pointer is found with a spatial grid.
 *
 * Every frame draws, back to front: background, class painting and ring,
 * mastery art, lines, nodes, rings (search / problems), names. Lines are kept
 * as Path2D objects, rebuilt only when the allocation or previews change.
 *
 * Touch has no hover, so the first tap on a node shows it and the second takes
 * or removes it.
 *
 * A node too small on screen for its icon to read, or whose art isn't
 * loaded, is drawn as a plain shape.
 *
 * Positions come straight from GGG's export; lines with an arc centre are
 * drawn as arcs. Zoom / pan: the shared useZoomPan hook.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import useZoomPan from '../../hooks/useZoomPan';
import { areaOf, displayNode, isPlaceholder, isRevealed } from '../../lib/poe2Tree/graph';
import { UNITS_PER_PX, borderFrame, classFrame, iconFrame, masteryFrame, ringFrame } from '../../lib/poe2Tree/art';

const ZOOM = { min: 0.008, max: 0.6, step: 0.15, default: 0.03, fitPadding: 24 };
const RADIUS = { start: 95, ascStart: 45, keystone: 72, notable: 52, jewel: 48, attribute: 30, small: 34 };
const GRID = 400;
const HIT_PX = 10; // minimum pick radius on screen
const ASC_FIT = 2300; // the empty centre (class starts sit ~1,470 out) fits a ~2,300-wide ascendancy
const SPRITE_MIN_PX = 9; // below this width on screen a node is a plain dot
const LABEL_SCALE = 0.14;

// Plain shapes: [fill, stroke].
const C = {
  idle: ['#3f3f46', '#71717a'],
  main: ['#f59e0b', '#fde68a'],
  set1: ['#a78bfa', '#ede9fe'],
  set2: ['#fb7185', '#ffe4e6'],
  set3: ['#a3e635', '#f7fee7'],
  asc: ['#f59e0b', '#fde68a'],
  add: ['#67e8f9', '#ecfeff'],
  remove: ['#ef4444', '#fecaca'],
  otherStart: ['#18181b', '#3f3f46'],
};
// Coloured ring around a sprite, for what the sprites themselves can't say.
const HALO = { set1: '#a78bfa', set2: '#fb7185', set3: '#a3e635', add: '#67e8f9', remove: '#ef4444' };
const LINE = { idle: '#4a4438', main: '#d9a94a', set1: '#a78bfa', set2: '#fb7185', set3: '#a3e635', add: '#67e8f9', remove: '#ef4444' };
const LINE_ORDER = ['idle', 'main', 'set1', 'set2', 'set3', 'add', 'remove'];

function arcPath(a, b, cx, cy) {
  const r = Math.hypot(a.x - cx, a.y - cy);
  const cross = (a.x - cx) * (b.y - cy) - (a.y - cy) * (b.x - cx);
  return `M${a.x} ${a.y}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${b.x} ${b.y}`;
}

function addShape(path, { t, x, y }, r) {
  if (t === 'keystone') {
    const d = r * 1.3;
    path.moveTo(x, y - d);
    path.lineTo(x + d, y);
    path.lineTo(x, y + d);
    path.lineTo(x - d, y);
    path.closePath();
  } else {
    path.moveTo(x + r, y);
    path.arc(x, y, r, 0, Math.PI * 2);
  }
}

const Poe2TreeCanvas = forwardRef(function Poe2TreeCanvas(
  { tree, ctx, art, allocated, weaponSets, attributes, previewAdd, previewRemove, searchHits, invalid, hover, onNodeClick, onNodeContext, onHover },
  ref,
) {
  const canvasRef = useRef(null);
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
  const { placed, masteries, place } = useMemo(() => {
    const ascNodes = [];
    const list = [];
    const mast = [];
    for (const n of tree.nodes.values()) {
      if (n.x === undefined) continue;
      if (n.t === 'mastery') {
        if (n.fx != null) mast.push(n);
        continue;
      }
      // Nodes with no links (jewel-granted keystones, Sinister sockets) aren't on the tree,
      // nor are the blank spots GGG keeps for unreleased passives.
      if (!tree.adj.get(n.hash)?.length || isPlaceholder(n)) continue;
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
      for (const n of ascNodes) list.push({ ...n, ...xf(n), k: s });
    }
    return { placed: list, masteries: mast, place: xf };
  }, [tree, ctx.ascArea]);

  // Passives waiting for an unlock, as text: the list below is only rebuilt when that changes.
  const hidden = useMemo(() => placed.filter((n) => !isRevealed(tree, n, allocated)).map((n) => n.hash).join(), [tree, placed, allocated]);
  const shown = useMemo(() => {
    const out = new Set(hidden.split(',').map(Number));
    return placed.filter((n) => !out.has(n.hash));
  }, [placed, hidden]);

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
  const touched = useRef(false);
  useEffect(() => {
    lastHover.current = hover; // the page also clears it, e.g. after loading a file
  }, [hover]);
  const cbs = useRef({ onNodeClick, onNodeContext, onHover });
  cbs.current = { onNodeClick, onNodeContext, onHover };

  const onPointerDown = (e) => {
    downAt.current = { x: e.clientX, y: e.clientY };
    touched.current = e.pointerType === 'touch';
    handlers.onPointerDown(e);
  };
  const onPointerMove = (e) => {
    handlers.onPointerMove(e);
    if (e.buttons || e.pointerType === 'touch') return; // panning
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
  const onPointerLeave = (e) => {
    if (e.pointerType === 'touch') return; // lifting the finger; the card stays
    if (lastHover.current != null) {
      lastHover.current = null;
      cbs.current.onHover(null);
    }
  };
  const onClick = (e) => {
    const d = downAt.current;
    if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5) return;
    const h = pick(e.clientX, e.clientY);
    if (touched.current && h !== lastHover.current) {
      lastHover.current = h;
      cbs.current.onHover(h);
      return;
    }
    if (h != null) cbs.current.onNodeClick(h, e);
  };
  const onContextMenu = (e) => {
    const h = pick(e.clientX, e.clientY);
    if (h != null) {
      e.preventDefault();
      cbs.current.onNodeContext(h, e);
    }
  };

  // ─── what to draw ────────────────────────────────────────────────────────
  // Lines, one combined path per look.
  const linePaths = useMemo(() => {
    const g = {};
    for (const e of edges) {
      const look = lineLook(e.a, e.b, allocated, weaponSets, previewAdd, previewRemove);
      (g[look] ||= []).push(e.d);
    }
    return Object.fromEntries(Object.entries(g).map(([k, d]) => [k, new Path2D(d.join(''))]));
  }, [edges, allocated, weaponSets, previewAdd, previewRemove]);

  // Nodes: look, border state and which icon (class swaps and attribute picks change it).
  const items = useMemo(
    () =>
      shown.map((n) => {
        const taken = allocated.has(n.hash);
        let look = 'idle';
        if (taken) {
          const ws = weaponSets.get(n.hash);
          look = n.a ? 'asc' : ws ? `set${ws}` : 'main';
        }
        if (previewAdd?.has(n.hash)) look = 'add';
        if (previewRemove?.has(n.hash)) look = 'remove';
        if (n.t === 'start' && n.hash !== ctx.startHash) look = 'otherStart';
        const near = !taken && (tree.adj.get(n.hash) || []).some((h) => allocated.has(h) && areaOf(tree.nodes.get(h)) === areaOf(n));
        const d = displayNode(tree, ctx, n, attributes?.get(n.hash));
        return { n, r: (RADIUS[n.t] ?? 34) * (n.k || 1), look, state: taken ? 'on' : near || look === 'add' ? 'path' : 'idle', icon: tree.data.icons?.[d.ic] ?? null, name: d.n };
      }),
    [tree, ctx, shown, allocated, weaponSets, attributes, previewAdd, previewRemove],
  );

  // A mastery lights up when a passive next to it is taken.
  const litMasteries = useMemo(() => new Set(masteries.filter((m) => (tree.adj.get(m.hash) || []).some((h) => allocated.has(h))).map((m) => m.hash)), [tree, masteries, allocated]);

  useLayoutEffect(() => {
    const cv = canvasRef.current;
    if (!cv || !size.w || !size.h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pw = Math.round(size.w * dpr);
    const ph = Math.round(size.h * dpr);
    if (cv.width !== pw || cv.height !== ph) {
      cv.width = pw;
      cv.height = ph;
    }
    const g = cv.getContext('2d');
    const { x: tx, y: ty, scale } = transform;
    const px = scale * dpr; // device pixels per tree unit
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'medium';
    g.fillStyle = '#0b0c10';
    g.fillRect(0, 0, pw, ph);
    const bg = art.background;
    if (bg) {
      const pat = g.createPattern(bg.image, 'repeat');
      if (pat) {
        pat.setTransform(new DOMMatrix([dpr, 0, 0, dpr, tx * dpr, ty * dpr]));
        g.globalAlpha = 0.6;
        g.fillStyle = pat;
        g.fillRect(0, 0, pw, ph);
        g.globalAlpha = 1;
      }
    }
    g.setTransform(px, 0, 0, px, tx * dpr, ty * dpr);
    const view = { x0: -tx / scale, y0: -ty / scale, x1: (size.w - tx) / scale, y1: (size.h - ty) / scale };
    const visible = (x, y, m) => x + m >= view.x0 && x - m <= view.x1 && y + m >= view.y0 && y - m <= view.y1;
    const sprite = ({ sheet, frame }, x, y, w) => {
      const h = (w * frame.h) / frame.w;
      g.drawImage(sheet.image, frame.x, frame.y, frame.w, frame.h, x - w / 2, y - h / 2, w, h);
    };

    // Class painting and ring in the empty centre.
    if (visible(0, 0, 2000)) {
      const painting = classFrame(art, ctx.cls.name, ctx.ascIndex);
      if (painting) {
        g.globalAlpha = ctx.ascArea ? 0.55 : 0.85;
        sprite(painting, 0, 0, painting.frame.w * UNITS_PER_PX);
        g.globalAlpha = 1;
      }
      const ring = ringFrame(art, false);
      if (ring) sprite(ring, 0, 0, ring.frame.w * UNITS_PER_PX);
      const lit = ringFrame(art, true);
      const start = tree.nodes.get(ctx.startHash);
      if (lit && start) {
        // The lit segment points up in the sheet; turn it towards this class's start.
        g.save();
        g.rotate(Math.atan2(start.y, start.x) + Math.PI / 2);
        sprite(lit, 0, 0, lit.frame.w * UNITS_PER_PX);
        g.restore();
      }
    }

    for (const m of masteries) {
      if (!visible(m.x, m.y, 250)) continue;
      const hit = masteryFrame(art, tree.data.icons[m.fx], litMasteries.has(m.hash));
      if (hit) sprite(hit, m.x, m.y, hit.frame.w * UNITS_PER_PX);
    }

    g.lineCap = 'round';
    for (const look of LINE_ORDER) {
      if (!linePaths[look]) continue;
      g.strokeStyle = LINE[look];
      g.lineWidth = Math.max(look === 'idle' ? 8 : 16, (look === 'idle' ? 0.6 : 1.8) / scale);
      g.stroke(linePaths[look]);
    }

    // Nodes. Plain shapes are batched per look; sprites are drawn over them.
    const plain = {};
    const sprites = [];
    const search = new Path2D();
    const bad = new Path2D();
    for (const it of items) {
      const { n, r, look } = it;
      if (!visible(n.x, n.y, r + 80)) continue;
      // The ring art marks the class starts.
      const hidden = n.t === 'start' && art['group-background'];
      const border = hidden ? null : borderFrame(art, n, it.state);
      if (border && border.frame.w * UNITS_PER_PX * (n.k || 1) * px >= SPRITE_MIN_PX) sprites.push([it, border]);
      else if (!hidden) addShape((plain[look] ||= new Path2D()), n, r);
      if (searchHits?.has(n.hash)) addShape(search, n, r + Math.max(45, 5 / scale));
      if (invalid?.has(n.hash)) addShape(bad, n, r + 30);
    }
    for (const [look, path] of Object.entries(plain)) {
      g.fillStyle = C[look][0];
      g.strokeStyle = C[look][1];
      g.lineWidth = 8;
      g.fill(path);
      g.stroke(path);
    }
    for (const [it, border] of sprites) {
      const { n } = it;
      const k = n.k || 1;
      const w = border.frame.w * UNITS_PER_PX * k;
      if (border.back) sprite({ sheet: border.sheet, frame: border.back }, n.x, n.y, w);
      if (n.t !== 'jewel' && n.t !== 'ascStart') {
        const on = it.state === 'on';
        const icon = iconFrame(art, it.icon, n.t, on || !!n.a);
        if (icon) {
          if (n.a && !on) g.globalAlpha = 0.65;
          else if (icon.dim) g.globalAlpha = 0.4;
          // Ascendancy borders are larger than their icons; fill the opening.
          sprite(icon, n.x, n.y, n.a ? w * 0.66 : icon.frame.w * UNITS_PER_PX);
          g.globalAlpha = 1;
        }
      }
      sprite(border, n.x, n.y, w);
      if (HALO[it.look]) {
        g.strokeStyle = HALO[it.look];
        g.lineWidth = Math.max(8, 1.5 / scale);
        g.beginPath();
        g.arc(n.x, n.y, w / 2 + 6, 0, Math.PI * 2);
        g.stroke();
      }
    }

    g.strokeStyle = '#facc15';
    g.lineWidth = Math.max(16, 2 / scale);
    g.stroke(search);
    g.strokeStyle = '#ef4444';
    g.lineWidth = Math.max(12, 1.5 / scale);
    g.setLineDash([20, 24]);
    g.stroke(bad);
    g.setLineDash([]);

    if (scale > LABEL_SCALE) {
      g.font = '600 46px system-ui, sans-serif';
      g.textAlign = 'center';
      g.lineJoin = 'round';
      g.lineWidth = 12;
      g.strokeStyle = 'rgba(9, 9, 11, 0.85)';
      for (const { n, r, name, state } of items) {
        if ((n.t !== 'notable' && n.t !== 'keystone') || !name || n.f?.ph || !visible(n.x, n.y, 300)) continue;
        const label = n.f?.fm ? name.replace(/^.*: /, '') : name; // "Weapon Mastery: …" stand too close for the whole name
        const y = n.y + r * (n.t === 'keystone' ? 1.5 : 1.45) + 46;
        g.strokeText(label, n.x, y);
        g.fillStyle = state === 'on' ? '#fef3c7' : '#a1a1aa';
        g.fillText(label, n.x, y);
      }
    }
  }, [tree, ctx, art, size, transform, items, masteries, litMasteries, linePaths, searchHits, invalid]);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-[#0b0c10]">
      <canvas
        ref={canvasRef}
        className="block w-full h-full select-none"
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
      />
    </div>
  );
});

export default Poe2TreeCanvas;

function lineLook(a, b, allocated, weaponSets, previewAdd, previewRemove) {
  const aa = allocated.has(a);
  const bb = allocated.has(b);
  if (previewRemove && aa && bb && (previewRemove.has(a) || previewRemove.has(b))) return 'remove';
  if (aa && bb) {
    const ws = weaponSets.get(a) || weaponSets.get(b);
    return ws ? `set${ws}` : 'main';
  }
  if (previewAdd && (previewAdd.has(a) || aa) && (previewAdd.has(b) || bb)) return 'add';
  return 'idle';
}
