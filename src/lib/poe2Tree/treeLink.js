/*
 * treeLink.js — read and write the official PoE 2 passive tree share code
 * (pathofexile2.com/game/passive-skill-tree/<code>), version 7.
 *
 * Layout (all integers big-endian, unsigned), verified byte-for-byte against
 * the site's own encoder: see .claude/knowledge/poe2/cached/passive-tree-formats.md
 *
 *   u32 version (7) | u8 class index | u8 ascendancy (1-based, 0 = none)
 *   u16 node count  | records: u16 hash, u16 flags,
 *                              [u8 type   if flags & 1]  0 main, 1 ascendancy,
 *                                                        2 / 3 / 4 weapon set 1 / 2 / 3
 *                              [u16 override if flags & 2]  attribute choice
 *
 * Multiple-choice options that aren't passives in GGG's export (`f.vo`) are
 * written as passives too, as they were before 1.0; GGG's site skips hashes it
 * doesn't know.
 *
 * The code is URL-safe base64 with '=' padding kept. Versions 4-6 are old
 * PoE 1-style codes: GGG's site takes only the class and ascendancy from
 * them, and so do we.
 *
 * The code itself says nothing about which tree it was made on. Omnilyth
 * links therefore put the tree version in front of it (#1.0.1:<code>), and a
 * link without that stamp, or with another version, is not opened: ids have
 * changed meaning between exports (see treeChanges.js).
 */

import { isPlaceholder } from './graph.js';

export const LINK_VERSION = 7;
export const TYPE_MAIN = 0;
export const TYPE_ASCENDANCY = 1;
export const TYPE_SET1 = 2;
export const TYPE_SET2 = 3;
export const TYPE_SET3 = 4;

const OFFICIAL_RE = /^https?:\/\/(?:www\.)?(?:pathofexile2\.com|poe2\.kakaogames\.com)\/(?:[a-z]{2}\/)?game\/(?:fullscreen-)?passive-skill-tree\/([^/?#]+)\/?/i;
const OMNILYTH_RE = /#(?:(\d+(?:\.\d+)*)(?::|%3A))?([A-Za-z0-9_\-+/=%]+)$/i;

function toBytes(code) {
  let s = decodeURIComponent(code.trim()).replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function fromBytes(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_');
}

/**
 * Read an official link, an Omnilyth link (or just its `#…` part) or a bare
 * code. Returns { code, source: 'official' | 'omnilyth' | 'code', treeVersion }
 * or null. `treeVersion` is the stamp of an Omnilyth link, null when it has none.
 */
export function readLink(input) {
  const s = String(input || '').trim();
  const official = s.match(OFFICIAL_RE);
  if (official) return { code: official[1], source: 'official', treeVersion: null };
  const ours = s.match(OMNILYTH_RE);
  if (ours && /^(https?:|#)/i.test(s)) return { code: ours[2], source: 'omnilyth', treeVersion: ours[1] || null };
  if (/^[A-Za-z0-9_\-+/=%]+$/.test(s)) return { code: s, source: 'code', treeVersion: null };
  return null;
}

/** Pull the share code out of an official link, an Omnilyth link or a bare code. */
export const extractCode = (input) => readLink(input)?.code ?? null;

/** The `#…` part of an Omnilyth link to this tree, without the `#`. */
export const linkHash = (tree, code) => `${tree.version}:${code}`;

/** Was this Omnilyth link made on another tree than the one loaded? */
export const isOldLink = (tree, link) => link.source === 'omnilyth' && link.treeVersion !== tree.version;

export const oldLinkMessage = (tree) => `This Omnilyth link was made on an older passive tree and can't be opened on ${tree.version}: some passives have moved since. Plan the tree again here, or paste a link from the official planner.`;

/**
 * Decode a share code. Returns { version, classIndex, ascIndex, nodes:
 * [{hash, type, override}], warnings: [] } or throws with a readable message.
 */
export function decodeTreeCode(code) {
  let bytes;
  try {
    bytes = toBytes(code);
  } catch {
    throw new Error('This is not a passive tree code.');
  }
  if (bytes.length < 6) throw new Error('This tree code is too short.');
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const version = dv.getUint32(0);
  const classIndex = bytes[4];
  const ascIndex = bytes[5];
  const warnings = [];

  if (version >= 4 && version <= 6) {
    warnings.push('This is an old-format link. Only the class and ascendancy can be read from it, as on the official site.');
    return { version, classIndex, ascIndex, nodes: [], warnings };
  }
  if (version !== LINK_VERSION) throw new Error(`Unsupported tree code version ${version}.`);
  if (bytes.length < 8) throw new Error('This tree code is too short.');

  const count = dv.getUint16(6);
  const nodes = [];
  let p = 8;
  while (p + 4 <= bytes.length) {
    const hash = dv.getUint16(p);
    const flags = dv.getUint16(p + 2);
    p += 4;
    let type = TYPE_MAIN;
    let override = null;
    if (flags & 1) {
      if (p >= bytes.length) {
        warnings.push('The code ends in the middle of a node.');
        break;
      }
      type = bytes[p];
      p += 1;
    }
    if (flags & 2) {
      if (p + 2 > bytes.length) {
        warnings.push('The code ends in the middle of a node.');
        break;
      }
      override = dv.getUint16(p);
      p += 2;
    }
    if (flags & ~3) warnings.push(`Node ${hash} has unknown flags (${flags}).`);
    nodes.push({ hash, type, override });
  }
  if (p !== bytes.length) warnings.push('The code has extra bytes at the end.');
  if (count !== nodes.length) warnings.push(`The code says ${count} nodes but holds ${nodes.length}.`);
  return { version, classIndex, ascIndex, nodes, warnings };
}

/** Encode { classIndex, ascIndex, nodes: [{hash, type, override}] } to a share code. */
export function encodeTreeCode({ classIndex, ascIndex = 0, nodes = [] }) {
  const out = [0, 0, 0, LINK_VERSION, classIndex & 0xff, ascIndex & 0xff, (nodes.length >> 8) & 0xff, nodes.length & 0xff];
  for (const { hash, type = TYPE_MAIN, override = null } of nodes) {
    const flags = (type !== TYPE_MAIN ? 1 : 0) | (override != null ? 2 : 0);
    out.push((hash >> 8) & 0xff, hash & 0xff, (flags >> 8) & 0xff, flags & 0xff);
    if (flags & 1) out.push(type & 0xff);
    if (flags & 2) out.push((override >> 8) & 0xff, override & 0xff);
  }
  return fromBytes(out);
}

export const officialTreeUrl = (code) => `https://pathofexile2.com/game/passive-skill-tree/${code}`;

/**
 * Turn a decoded code into planner state against a tree, checking each node.
 * Returns { classIndex, ascIndex, allocated: Set, weaponSets: Map(hash → 1|2|3),
 * attributes: Map(hash → override), warnings }.
 */
export function codeToState(tree, decoded) {
  const warnings = [...decoded.warnings];
  const cls = tree.classes[decoded.classIndex];
  if (!cls) throw new Error(`This link is for a class this tree doesn't have (index ${decoded.classIndex}).`);
  let ascIndex = decoded.ascIndex;
  const asc = ascIndex > 0 ? cls.ascendancies[ascIndex - 1] : null;
  if (ascIndex > 0 && !asc) {
    warnings.push(`This link's ascendancy (${ascIndex}) isn't in this tree; it was dropped.`);
    ascIndex = 0;
  }
  const allocated = new Set();
  const weaponSets = new Map();
  const attributes = new Map();
  let unknown = 0;
  for (const { hash, type, override } of decoded.nodes) {
    const n = tree.nodes.get(hash);
    // A placeholder in this tree's export, which a .build can't name.
    if (!n || isPlaceholder(n)) {
      unknown++;
      continue;
    }
    if (n.t === 'start' || n.t === 'ascStart') continue;
    allocated.add(hash);
    if (type === TYPE_SET1) weaponSets.set(hash, 1);
    if (type === TYPE_SET2) weaponSets.set(hash, 2);
    if (type === TYPE_SET3) weaponSets.set(hash, 3);
    if (override != null) {
      if (n.t === 'attribute' && tree.overrides[override]) attributes.set(hash, override);
      else warnings.push(`Ignored an attribute choice on ${n.n || hash}.`);
    }
  }
  if (unknown) warnings.push(`${unknown} node${unknown === 1 ? '' : 's'} in this link ${unknown === 1 ? "isn't" : "aren't"} in the ${tree.version} tree and ${unknown === 1 ? 'was' : 'were'} skipped.`);
  return { classIndex: decoded.classIndex, ascIndex, allocated, weaponSets, attributes, warnings };
}

/** Planner state → share code. Start nodes are left out, as GGG does. */
export function stateToCode(tree, { classIndex, ascIndex, allocated, weaponSets = new Map(), attributes = new Map(), order = null }) {
  const nodes = [];
  for (const hash of order || allocated) {
    if (!allocated.has(hash)) continue;
    const n = tree.nodes.get(hash);
    if (!n || n.t === 'start' || n.t === 'ascStart') continue;
    let type = TYPE_MAIN;
    if (n.a) type = TYPE_ASCENDANCY;
    else if (weaponSets.get(hash) === 1) type = TYPE_SET1;
    else if (weaponSets.get(hash) === 2) type = TYPE_SET2;
    else if (weaponSets.get(hash) === 3) type = TYPE_SET3;
    const override = n.t === 'attribute' && attributes.has(hash) ? attributes.get(hash) : null;
    nodes.push({ hash, type, override });
  }
  return encodeTreeCode({ classIndex, ascIndex, nodes });
}
