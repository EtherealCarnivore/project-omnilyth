/**
 * poe2LevelingProgress — pure progress model for the PoE 2 Leveling Mode.
 *
 * No React, no direct globals: storage is passed in, so the page can hand it
 * `window.localStorage` and a node script can hand it a Map-backed stub.
 *
 * Progress shape (localStorage `omnilyth_poe2_leveling_v2`):
 *   { v: 2, done: string[], pinned: string[], pace: 'speed'|'full', actId }
 *
 * `done` holds step ids plus town sub-item keys (`<stepId>:<itemId>`).
 * `pinned` holds ids of optional steps the player chose to "+ take" in Speed.
 */

export const STORAGE_KEY = 'omnilyth_poe2_leveling_v2';
export const LEGACY_STORAGE_KEY = 'omnilyth_poe2_leveling_v1';
export const PACES = ['speed', 'full'];

const GEM_REWARD_TYPES = new Set(['skillGem', 'supportGem', 'spiritGem']);

const strings = (arr) => (Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : []);

function firstActId(acts) {
  return acts[0]?.id ?? null;
}

function validActId(acts, id) {
  return acts.some((a) => a.id === id) ? id : firstActId(acts);
}

export function defaultProgress(acts) {
  return { v: 2, done: [], pinned: [], pace: 'speed', actId: firstActId(acts) };
}

function allStepIds(acts) {
  const ids = new Set();
  for (const act of acts) for (const step of act.steps || []) ids.add(step.id);
  return ids;
}

/**
 * v1 `{ zones, objectives, rewards, mode: 'fresh'|'alt', actId }` → v2.
 * Zone + objective ticks are dropped (v1 objective ids were index-based);
 * reward ids survive only where a v2 step reuses them.
 */
export function migrateV1(v1, acts) {
  const stepIds = allStepIds(acts);
  const src = v1 && typeof v1 === 'object' ? v1 : {};
  const actId = typeof src.actId === 'string' && src.actId.startsWith('interlude-')
    ? 'act1'
    : src.actId;
  return {
    v: 2,
    done: strings(src.rewards).filter((id) => stepIds.has(id)),
    pinned: [],
    pace: src.mode === 'fresh' ? 'full' : 'speed',
    actId: validActId(acts, actId),
  };
}

function normalizeV2(p, acts) {
  return {
    v: 2,
    done: strings(p.done),
    pinned: strings(p.pinned),
    pace: PACES.includes(p.pace) ? p.pace : 'speed',
    actId: validActId(acts, p.actId),
  };
}

function readJson(storage, key) {
  const raw = storage.getItem(key);
  if (raw == null) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

/**
 * Read-only: never writes or deletes, so it is safe inside a useState
 * initializer that StrictMode runs twice. `migrated` is true when a v1 record
 * was found and no v2 record exists yet — i.e. exactly once, because the next
 * `saveProgress` writes v2 and deletes v1.
 */
export function loadProgress(storage, acts) {
  try {
    const v2 = readJson(storage, STORAGE_KEY);
    if (v2 && typeof v2 === 'object' && v2.v === 2) {
      return { progress: normalizeV2(v2, acts), migrated: false };
    }
    if (storage.getItem(LEGACY_STORAGE_KEY) != null) {
      return { progress: migrateV1(readJson(storage, LEGACY_STORAGE_KEY), acts), migrated: true };
    }
  } catch { /* storage unavailable — fall through to defaults */ }
  return { progress: defaultProgress(acts), migrated: false };
}

export function saveProgress(storage, progress) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
    storage.removeItem(LEGACY_STORAGE_KEY);
  } catch { /* quota / private mode — progress just won't persist */ }
}

// ── Step model ────────────────────────────────────────────────────────────

export const itemKey = (step, item) => `${step.id}:${item.id}`;

export const isCheckable = (step) => step.kind !== 'tip';

export function stepItems(step) {
  return step.kind === 'town' && Array.isArray(step.items) ? step.items : [];
}

/** Town steps are done when ticked directly or when every item is done. */
export function isStepDone(step, doneSet) {
  if (!isCheckable(step)) return false;
  if (doneSet.has(step.id)) return true;
  const items = stepItems(step);
  return items.length > 0 && items.every((it) => doneSet.has(itemKey(step, it)));
}

/** Some (not all) town items done — drives the checkbox's indeterminate state. */
export function isStepPartial(step, doneSet) {
  if (isStepDone(step, doneSet)) return false;
  return stepItems(step).some((it) => doneSet.has(itemKey(step, it)));
}

/**
 * Steps as rendered under the current Pace, in route order:
 *   [{ step, display: 'full' | 'stub' }]
 * Speed: optional steps collapse to a stub unless pinned; freshOnly tips hide.
 * Permanent rewards always render in full, whatever the data says about optional.
 */
export function visibleSteps(act, progress) {
  if (!act || act.status === 'pending') return [];
  const pinned = new Set(progress.pinned);
  const full = progress.pace === 'full';
  const out = [];
  for (const step of act.steps || []) {
    if (step.permanent) { out.push({ step, display: 'full' }); continue; }
    if (!full && step.kind === 'tip' && step.freshOnly) continue;
    if (!full && step.optional && !pinned.has(step.id)) { out.push({ step, display: 'stub' }); continue; }
    out.push({ step, display: 'full' });
  }
  return out;
}

/** Checkable, fully-rendered steps — what the counter and Next up count. */
function trackable(act, progress) {
  return visibleSteps(act, progress)
    .filter((v) => v.display === 'full' && isCheckable(v.step))
    .map((v) => v.step);
}

export function nextSteps(act, progress, count = 2) {
  const doneSet = new Set(progress.done);
  return trackable(act, progress).filter((s) => !isStepDone(s, doneSet)).slice(0, count);
}

export function nextStep(act, progress) {
  return nextSteps(act, progress, 1)[0] ?? null;
}

export function actProgress(act, progress) {
  const doneSet = new Set(progress.done);
  const steps = trackable(act, progress);
  return { done: steps.filter((s) => isStepDone(s, doneSet)).length, total: steps.length };
}

/** Consecutive runs of the same zone → [{ zoneId, zone, entries }]. */
export function groupByZone(act, entries) {
  const groups = [];
  for (const entry of entries) {
    const last = groups[groups.length - 1];
    if (last && last.zoneId === entry.step.zone) { last.entries.push(entry); continue; }
    groups.push({ zoneId: entry.step.zone, zone: act.zones?.[entry.step.zone] ?? null, entries: [entry] });
  }
  return groups;
}

// ── Mutations (return new progress) ───────────────────────────────────────

const toggleIn = (arr, id) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

/**
 * Toggle a step. A town step ticks/unticks together with its items: ticking
 * marks every item done (so the sub-checklist agrees with the parent), and
 * unticking clears them, otherwise the all-items-done rule would keep it ticked.
 */
export function toggleStep(progress, step) {
  const doneSet = new Set(progress.done);
  const keys = [step.id, ...stepItems(step).map((it) => itemKey(step, it))];
  if (isStepDone(step, doneSet)) {
    const clear = new Set(keys);
    return { ...progress, done: progress.done.filter((id) => !clear.has(id)) };
  }
  return { ...progress, done: [...progress.done, ...keys.filter((k) => !doneSet.has(k))] };
}

/**
 * Toggle one town item. Unticking an item of a directly-ticked town step also
 * drops the direct tick, so the step reads as partially done again.
 */
export function toggleItem(progress, step, item) {
  const key = itemKey(step, item);
  let done = toggleIn(progress.done, key);
  if (!done.includes(key)) done = done.filter((id) => id !== step.id);
  return { ...progress, done };
}

export const togglePin = (progress, stepId) => ({ ...progress, pinned: toggleIn(progress.pinned, stepId) });

export const setPace = (progress, pace) => (PACES.includes(pace) ? { ...progress, pace } : progress);

export const setAct = (progress, actId) => ({ ...progress, actId });

/** "New run": clear the checklist, keep Pace, pins and the current act. */
export const newRun = (progress) => ({ ...progress, done: [] });

// ── Rewards ───────────────────────────────────────────────────────────────

const ELEMENTS = ['fire', 'cold', 'lightning', 'chaos'];

const rewardText = (r) => [r?.label, r?.value].filter((x) => typeof x === 'string').join(' ');

/**
 * Numeric magnitude of a reward: a number value, else the first integer in the
 * label/value text, else 1 (a bench or a slot counts once).
 */
export function rewardAmount(reward) {
  if (!reward) return 0;
  if (typeof reward.value === 'number') return reward.value;
  const m = rewardText(reward).match(/[+-]?\d+/);
  return m ? Number(m[0]) : 1;
}

/** Element of a resist reward: authored `reward.element`, else read from the text. */
export function resistElement(step) {
  const r = step.reward;
  if (ELEMENTS.includes(r?.element)) return r.element;
  const hay = `${rewardText(r)} ${step.text}`.toLowerCase();
  return ELEMENTS.find((el) => hay.includes(el)) ?? 'all';
}

const TYPE_NOUN = {
  spirit: 'Spirit', passive: 'Passive', life: 'Life', mana: 'Mana', attribute: 'Attribute',
  'charm-slot': 'Charm Slot', bench: 'Bench',
};

/** Short chip label — authored `label`, else "+30 Spirit" / "+10% Cold Res" built from value. */
export function rewardLabel(step) {
  const r = step.reward;
  if (!r) return '';
  if (typeof r.label === 'string' && r.label.trim()) return r.label;
  if (typeof r.value === 'string' && r.value.trim()) return r.value;
  if (typeof r.value === 'number') {
    if (r.type === 'resist') {
      const el = resistElement(step);
      return `+${r.value}% ${el === 'all' ? 'All' : el[0].toUpperCase() + el.slice(1)} Res`;
    }
    return `+${r.value} ${TYPE_NOUN[r.type] ?? r.type}`;
  }
  return TYPE_NOUN[r.type] ?? step.text;
}

/** Permanent reward steps of an act, in route order (Pace never hides them). */
export function permanentBonuses(act) {
  return (act?.steps || []).filter((s) => s.permanent && s.reward);
}

export function gemUnlocks(act) {
  return (act?.steps || []).filter((s) => s.reward && GEM_REWARD_TYPES.has(s.reward.type));
}

/**
 * Got / available totals of permanent rewards across every act.
 *   { byType: { [type]: { got, total } }, resists: { [element]: { got, total } } }
 */
export function campaignTotals(acts, progress) {
  const doneSet = new Set(progress.done);
  const byType = {};
  const resists = {};
  for (const act of acts) {
    for (const step of permanentBonuses(act)) {
      // Sum only fixed magnitudes. Choice rewards without a number ("+5
      // attribute or +5% resist each") can't be totalled honestly; benches count once.
      const fixed = typeof step.reward.value === 'number' || step.reward.type === 'bench';
      if (!fixed) continue;
      const amount = rewardAmount(step.reward);
      const got = isStepDone(step, doneSet) ? amount : 0;
      const t = (byType[step.reward.type] ||= { got: 0, total: 0 });
      t.got += got; t.total += amount;
      if (step.reward.type === 'resist') {
        const r = (resists[resistElement(step)] ||= { got: 0, total: 0 });
        r.got += got; r.total += amount;
      }
    }
  }
  return { byType, resists };
}
