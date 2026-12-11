#!/usr/bin/env node
/**
 * Lint for the PoE 2 Leveling Mode v2 step data (src/data/poe2/leveling-mode-data.js).
 *
 * Usage: node scripts/poe2-data/lint-leveling.mjs
 * Exits 1 on any error. Schema: .claude/knowledge/poe2/ux/leveling-mode-revamp-brief.md §6.
 */

import {
  LEVELING_DATA_VERSION,
  poe2LevelingActs,
  STEP_KINDS,
  REWARD_TYPES,
  BUILD_TAGS,
} from "../../src/data/poe2/leveling-mode-data.js";

const STATUSES = ["ready", "provisional", "pending"];
const SPLIT_KEYS = ["attack", "caster", "minion"];

const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);

const seenIds = new Map(); // id -> where first seen
function claimId(id, where) {
  if (typeof id !== "string" || !id) return err(where, "missing id");
  if (seenIds.has(id)) return err(where, `duplicate id "${id}" (first seen at ${seenIds.get(id)})`);
  seenIds.set(id, where);
}

function checkBuildTags(tags, where) {
  if (tags === undefined) return;
  if (!Array.isArray(tags) || tags.length === 0) return err(where, "buildTags must be a non-empty array");
  for (const t of tags) if (!BUILD_TAGS.includes(t)) err(where, `unknown buildTag "${t}"`);
}

function checkSplit(split, where) {
  if (split === undefined) return;
  if (typeof split !== "object" || split === null) return err(where, "split must be an object");
  const keys = Object.keys(split);
  if (keys.length < 2) err(where, "split needs at least two build lines");
  for (const k of keys) if (!SPLIT_KEYS.includes(k)) err(where, `unknown split key "${k}"`);
}

if (LEVELING_DATA_VERSION !== "1.0") err("module", `LEVELING_DATA_VERSION is "${LEVELING_DATA_VERSION}", expected "1.0"`);
if (!Array.isArray(poe2LevelingActs) || poe2LevelingActs.length === 0) err("module", "poe2LevelingActs is empty");

const actIds = new Set();
let stepTotal = 0;
let itemTotal = 0;
const summary = [];

for (const act of poe2LevelingActs) {
  const aw = `act ${act.id}`;
  if (actIds.has(act.id)) err(aw, "duplicate act id");
  actIds.add(act.id);
  if ("isInterlude" in act) err(aw, "isInterlude is removed in v2");
  if (/interlude/i.test(act.id)) err(aw, "interlude acts are removed in v2");
  if (!act.label) err(aw, "missing label");
  if (!STATUSES.includes(act.status)) err(aw, `bad status "${act.status}"`);
  if (!act.zones || typeof act.zones !== "object" || Array.isArray(act.zones)) err(aw, "zones must be an object map");
  if (!Array.isArray(act.steps)) { err(aw, "steps must be an array"); continue; }

  if (act.status === "pending") {
    if (act.steps.length || Object.keys(act.zones || {}).length) err(aw, "pending act must have no steps or zones");
    if (act.levelRange !== null) err(aw, "pending act levelRange must be null");
    if (act.verifiedFor !== null) err(aw, "pending act verifiedFor must be null");
  } else {
    if (!act.verifiedFor) err(aw, "missing verifiedFor");
    if (!act.source) err(aw, "missing source");
    const lr = act.levelRange;
    if (!lr || !Number.isFinite(lr.enter) || !Number.isFinite(lr.exit) || lr.enter > lr.exit) err(aw, "bad levelRange");
    if (act.steps.length === 0) err(aw, "non-pending act has no steps");
  }

  for (const [zid, z] of Object.entries(act.zones || {})) {
    if (!zid.startsWith(`${act.id}-`)) err(`${aw} zone ${zid}`, `zone id should start with "${act.id}-"`);
    if (!z.name) err(`${aw} zone ${zid}`, "missing name");
    if (typeof z.isTown !== "boolean") err(`${aw} zone ${zid}`, "isTown must be boolean");
  }

  const usedZones = new Set();
  let permanent = 0;
  for (const [i, s] of act.steps.entries()) {
    const sw = `${act.id} step[${i}] ${s.id ?? "?"}`;
    claimId(s.id, sw);
    stepTotal++;

    if (!STEP_KINDS.includes(s.kind)) err(sw, `kind "${s.kind}" not in ${STEP_KINDS.join("/")}`);
    if (!s.text || typeof s.text !== "string") err(sw, "missing text");
    else if (s.text.includes("\n")) err(sw, "text must be one line");

    if (!s.zone || !(act.zones && s.zone in act.zones)) err(sw, `zone "${s.zone}" does not resolve in ${act.id}.zones`);
    else usedZones.add(s.zone);
    if (s.kind === "town" && act.zones?.[s.zone] && !act.zones[s.zone].isTown) err(sw, "town step points at a non-town zone");

    if (s.permanent) {
      permanent++;
      if (s.optional) err(sw, "permanent step must not be optional");
      if (s.kind !== "reward") err(sw, "permanent step must be kind 'reward'");
    }
    if (s.optional && !s.skipReason) err(sw, "optional step needs a skipReason");
    if (s.skipReason && !s.optional) err(sw, "skipReason on a non-optional step");
    if (s.freshOnly && s.kind !== "tip") err(sw, "freshOnly is for tips only");
    if (s.danger !== undefined && s.kind !== "boss" && s.kind !== "reward") err(sw, "danger only on boss / reward steps");

    if (s.kind === "reward" && !s.reward) err(sw, "reward step without a reward object");
    if (s.reward) {
      if (!REWARD_TYPES.includes(s.reward.type)) err(sw, `reward.type "${s.reward.type}" not in REWARD_TYPES`);
      if (!s.reward.label) err(sw, "reward.label missing");
      if (s.reward.type === "passive" && s.reward.label !== "+2 Passive Points") err(sw, 'passive reward must be labelled "+2 Passive Points"');
      if (s.reward.isChoice && s.reward.choiceOptions !== undefined && !(s.reward.choiceOptions.length >= 2)) err(sw, "choiceOptions needs 2+ options");
    }

    checkBuildTags(s.buildTags, sw);
    checkSplit(s.split, sw);

    if (s.items !== undefined) {
      if (s.kind !== "town") err(sw, "items[] only allowed on town steps");
      if (!Array.isArray(s.items) || s.items.length === 0) err(sw, "items must be a non-empty array");
      for (const [j, it] of (s.items || []).entries()) {
        const iw = `${sw} item[${j}] ${it.id ?? "?"}`;
        claimId(it.id, iw);
        itemTotal++;
        if (!it.text) err(iw, "missing text");
        checkBuildTags(it.buildTags, iw);
        checkSplit(it.split, iw);
      }
    }
  }

  for (const zid of Object.keys(act.zones || {})) {
    if (!usedZones.has(zid)) err(`${aw} zone ${zid}`, "zone is not used by any step");
  }

  summary.push(`${act.id.padEnd(5)} ${act.status.padEnd(11)} steps=${String(act.steps.length).padStart(2)} permanent=${permanent} zones=${Object.keys(act.zones || {}).length}`);
}

console.log(`leveling-mode-data v${LEVELING_DATA_VERSION}`);
for (const line of summary) console.log(`  ${line}`);
console.log(`  total: ${stepTotal} steps, ${itemTotal} town items, ${seenIds.size} unique ids`);

if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("OK — no lint errors");
