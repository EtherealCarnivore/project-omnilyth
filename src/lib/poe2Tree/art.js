/*
 * art.js — GGG's own passive tree art for the PoE 2 planner.
 *
 * The official planner draws from sprite sheets on web.poecdn.com; we load
 * the same files from there (nothing is copied into this repo):
 *
 *   https://web.poecdn.com/image/passive-skill/poe2/<sheet>.webp   the sheet
 *   https://web.poecdn.com/image/passive-skill/poe2/<sheet>.json   its frames
 *     { frames: { "<kind>:<name>": { frame: { x, y, w, h } } }, meta: { image } }
 *
 * The frames are read at run time, so a new tree needs no new coordinates
 * here: node icons are looked up by the art path in GGG's tree export. A
 * sheet, or a single icon, that can't be loaded comes back as null and the
 * canvas draws its plain shape instead.
 *
 * Sheets are stored at half size: one sheet pixel is two tree units.
 */
import { useEffect, useState } from 'react';

const BASE = 'https://web.poecdn.com/image/passive-skill/poe2/';
export const UNITS_PER_PX = 2;

const cache = new Map(); // sheet name → Promise<sheet | null>

/** Short content hash: ties the image URL to the manifest it belongs to, so a
 *  cached old image is never read with new coordinates. */
function hashOf(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Couldn't load ${url}`));
    img.src = url;
  });
}

/** Icons are square in the sheet; the frames expect round ones. Cut them once. */
function roundIcons(img, frames) {
  const cv = document.createElement('canvas');
  cv.width = img.naturalWidth;
  cv.height = img.naturalHeight;
  const g = cv.getContext('2d');
  g.beginPath();
  for (const { x, y, w, h } of frames.values()) {
    g.moveTo(x + w, y + h / 2);
    g.arc(x + w / 2, y + h / 2, w / 2, 0, Math.PI * 2);
  }
  g.clip();
  g.drawImage(img, 0, 0);
  return cv;
}

async function fetchSheet(name) {
  const res = await fetch(`${BASE}${name}.json`);
  if (!res.ok) throw new Error(`${name}.json: HTTP ${res.status}`);
  const text = await res.text();
  const frames = new Map();
  for (const [key, v] of Object.entries(JSON.parse(text).frames)) frames.set(key, v.frame);
  const url = `${BASE}${name}.webp?v=${hashOf(text)}`;
  const img = await loadImage(url);
  // Right after a patch the CDN can pair new coordinates with the old image.
  for (const f of frames.values()) if (f.x + f.w > img.naturalWidth || f.y + f.h > img.naturalHeight) throw new Error(`${name}: the image doesn't match its frames`);
  const round = name.startsWith('skills');
  return { name, frames, url, width: img.naturalWidth, height: img.naturalHeight, image: round ? roundIcons(img, frames) : img };
}

export function loadSheet(name) {
  if (!cache.has(name)) {
    cache.set(
      name,
      fetchSheet(name).catch((e) => {
        console.warn('[poe2 tree art]', e.message);
        cache.delete(name); // allow a retry on the next visit
        return null;
      }),
    );
  }
  return cache.get(name);
}

const SHEETS = ['skills', 'skills-disabled', 'frame', 'group-background', 'mastery-effect-active', 'mastery-effect-disabled', 'background'];

/**
 * The sheets needed for one class, as { sheetName: sheet }. Fills in as they
 * arrive; a missing key means "not loaded (yet)".
 */
export function usePoe2TreeArt(className) {
  const [art, setArt] = useState({});
  useEffect(() => {
    let live = true;
    const put = (key) => (sheet) => {
      if (live && sheet) setArt((a) => (a[key] === sheet ? a : { ...a, [key]: sheet }));
    };
    for (const name of SHEETS) loadSheet(name).then(put(name));
    loadSheet(`background-${className.toLowerCase()}`).then(put(`class:${className}`));
    return () => {
      live = false;
    };
  }, [className]);
  return art;
}

// ─── frame lookups ──────────────────────────────────────────────────────────

const ICON_KIND = { keystone: 'keystone', notable: 'notable' };

/**
 * { sheet, frame, dim } for a node's icon, or null. `iconPath` is GGG's art
 * path. `dim`: the greyed-out sheet doesn't have it (yet), so this is the lit
 * version, to be drawn faded.
 */
export function iconFrame(art, iconPath, type, active) {
  if (!iconPath) return null;
  const hit = iconIn(art[active ? 'skills' : 'skills-disabled'], iconPath, type, active);
  if (hit || active) return hit;
  const lit = iconIn(art.skills, iconPath, type, true);
  return lit && { ...lit, dim: true };
}

function iconIn(sheet, iconPath, type, active) {
  if (!sheet) return null;
  const suffix = active ? 'Active' : 'Inactive';
  const first = ICON_KIND[type] || 'normal';
  for (const kind of [first, 'normal', 'notable', 'keystone']) {
    const frame = sheet.frames.get(`${kind}${suffix}:${iconPath}`);
    if (frame) return { sheet, frame };
  }
  return null;
}

/** Frame names for a node: { state: name }, with an optional backing. */
function frameSet(n) {
  if (n.t === 'ascStart') return { idle: 'AscendancyStartNode', path: 'AscendancyStartNode', on: 'AscendancyStartNode' };
  if (n.t === 'jewel') return { idle: 'JewelSocketAltNormal', path: 'JewelSocketAltCanAllocate', on: 'JewelSocketAltActive' };
  const set = (p) => ({ idle: `${p}Unallocated`, path: `${p}CanAllocate`, on: `${p}Allocated` });
  if (n.t === 'keystone') return set('KeystoneFrame');
  if (n.a && n.f?.mc) return set('AscendancyFrameMultichoice');
  if (n.f?.uc?.ascendancy === 'Druid1') return set(n.t === 'notable' ? 'OracleFrameNotable' : 'OracleFrame');
  if (n.a) return n.t === 'notable' ? { ...set('AscendancyFrameNotable'), back: 'AscendancyFrameNotableBacking' } : { ...set('AscendancyFrameNormal'), back: 'AscendancyFrameNormalBacking' };
  if (n.t === 'notable') return set(n.f?.sinister ? 'BlightedNotableFrame' : 'NotableFrame');
  return { idle: 'PSSkillFrame', path: 'PSSkillFrameHighlighted', on: 'PSSkillFrameActive' };
}

/** { sheet, frame, back } for a node's border. `state`: idle | path | on. */
export function borderFrame(art, n, state) {
  const sheet = art.frame;
  if (!sheet) return null;
  const set = frameSet(n);
  const frame = sheet.frames.get(`frame:${set[state]}`);
  return frame ? { sheet, frame, back: set.back ? sheet.frames.get(`frame:${set.back}`) : null } : null;
}

export function masteryFrame(art, effectPath, active) {
  const sheet = art[active ? 'mastery-effect-active' : 'mastery-effect-disabled'];
  const frame = sheet?.frames.get(`masteryEffect${active ? 'Active' : 'Inactive'}:${effectPath}`);
  return frame ? { sheet, frame } : null;
}

/** Class painting: Class0 is the base class, then ascendancies in GGG's order. */
export function classFrame(art, className, ascIndex) {
  const sheet = art[`class:${className}`];
  const frame = sheet?.frames.get(`class${className}:Class${ascIndex}`) ?? sheet?.frames.get(`class${className}:Class0`);
  return frame ? { sheet, frame } : null;
}

/** Ring around the class painting. */
export function ringFrame(art, active) {
  const sheet = art['group-background'];
  const frame = sheet?.frames.get(`startNode:${active ? 'MainCircleActive' : 'MainCircle'}`);
  return frame ? { sheet, frame } : null;
}

/** Inline style that shows a node icon in plain HTML (hover card). */
export function iconStyle(art, iconPath, type, size) {
  const hit = iconFrame(art, iconPath, type, true);
  if (!hit) return null;
  const { sheet, frame } = hit;
  const k = size / frame.w;
  return {
    width: size,
    height: size,
    borderRadius: '50%',
    backgroundImage: `url("${sheet.url}")`,
    backgroundPosition: `-${frame.x * k}px -${frame.y * k}px`,
    backgroundSize: `${sheet.width * k}px ${sheet.height * k}px`,
  };
}
