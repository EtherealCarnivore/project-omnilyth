/**
 * Poe2LevelingModePage — PoE 2 campaign speedrun route as a step timeline.
 *
 * Self-contained (no PoE 1 leveling contexts): reads the PoE 2 campaign data
 * directly and keeps progress under its own localStorage key. All progress
 * logic (load + v1 migration, Pace filtering, Next up, bonus totals) lives in
 * the pure `utils/poe2LevelingProgress` module; this page only wires it up.
 *
 * Layout: header (Pace + New run) → act tabs (select on mobile, inside a
 * sticky bar with bonus pips) → Next up card → zone-grouped step timeline,
 * with the act bonuses / campaign totals rail beside it from xl up.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LEVELING_DATA_VERSION, poe2LevelingActs } from '../data/poe2/leveling-mode-data';
import Poe2RouteStep, { FOCUS_MARGIN } from '../components/leveling/Poe2RouteStep';
import Poe2BonusStrip from '../components/leveling/Poe2BonusStrip';
import Poe2CampaignRewardsRail from '../components/leveling/Poe2CampaignRewardsRail';
import QuickSearches from '../components/QuickSearches';
import PatchStaleNotice from '../components/PatchStaleNotice';
import {
  actProgress, groupByZone, isStepDone, isStepPartial, loadProgress, newRun, nextSteps,
  permanentBonuses, saveProgress, setAct, setPace, toggleItem, togglePin, toggleStep, visibleSteps,
} from '../utils/poe2LevelingProgress';

const ACTS = poe2LevelingActs;

const PACE_OPTIONS = [
  { id: 'speed', label: 'Speed', hint: 'Skip optional detours (pin any with + take) and hide beginner tips' },
  { id: 'full', label: 'Full', hint: 'Show every step, detour and tip' },
];

function getStorage() {
  try { return window.localStorage; } catch { return null; }
}

function RouteCredit({ credit }) {
  const linkCls = 'text-teal-400 hover:text-teal-300 underline underline-offset-2';
  return (
    <p className="text-xs text-zinc-400">
      Route based on {credit.name}&apos;s speedrun guide
      {credit.guide && (
        <> · <a href={credit.guide} target="_blank" rel="noopener noreferrer" className={linkCls}>Full guide on Mobalytics</a></>
      )}
      {credit.youtube && (
        <> · <a href={credit.youtube} target="_blank" rel="noopener noreferrer" className={linkCls}>YouTube</a></>
      )}
    </p>
  );
}

const isPending = (act) => act.status === 'pending';
const isProvisional = (act) => !isPending(act) && (act.status === 'provisional' || act.verifiedFor !== '1.0');

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

function PaceSwitch({ pace, onChange }) {
  const refs = useRef({});
  const onKeyDown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const next = pace === 'speed' ? 'full' : 'speed';
    onChange(next);
    refs.current[next]?.focus();
  };
  return (
    <div role="radiogroup" aria-label="Pace" onKeyDown={onKeyDown} className="inline-flex rounded-lg border border-white/[0.06] bg-zinc-900/60 p-1">
      {PACE_OPTIONS.map((o) => {
        const on = pace === o.id;
        return (
          <button
            key={o.id}
            ref={(el) => { refs.current[o.id] = el; }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.id)}
            title={o.hint}
            className={`min-h-7 px-3 rounded-md text-xs font-medium border motion-safe:transition-colors ${
              on ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'text-zinc-400 hover:text-zinc-200 border-transparent'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function ZoneHeader({ zone, zoneId, pace }) {
  const name = zone?.name ?? zoneId;
  return (
    <div className="mb-1.5">
      <h3 className="flex flex-wrap items-baseline gap-x-2 text-xs font-semibold uppercase tracking-wider">
        <span className={zone?.isTown ? 'text-cyan-300/90' : 'text-zinc-300'}>{name}</span>
        {zone?.isTown && <span className="text-[10px] text-cyan-400/70">Town</span>}
        {zone?.hasWaypoint && !zone?.isTown && <span className="text-[10px] font-normal normal-case tracking-normal text-zinc-500">waypoint</span>}
        {zone?.level != null && !zone?.isTown && <span className="ml-auto text-[11px] font-normal tabular-nums text-zinc-500">L{zone.level}</span>}
      </h3>
      {pace === 'full' && zone?.areaHint && <p className="mt-0.5 text-[11px] text-zinc-600">{zone.areaHint}</p>}
    </div>
  );
}

function PendingActPanel({ act }) {
  return (
    <section className="bg-zinc-900/60 backdrop-blur-sm border border-white/[0.06] rounded-lg p-4 space-y-2">
      <h2 className="text-base font-semibold text-zinc-100">
        {act.label} <span className="ml-1 align-middle text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">New in 1.0</span>
      </h2>
      <p className="text-sm text-zinc-400">
        No route yet. {act.label} arrives with the 1.0 launch on 2026-12-11. The step route goes in once
        it has been run and checked on live servers, so nothing here is guessed.
      </p>
      <p className="text-sm text-zinc-400">
        Until then, follow the in-game quest markers, and grab every passive, Spirit and resistance
        reward you're offered.
      </p>
      <Link to="/poe2/leveling/vendor-regex" className={`inline-block text-sm text-cyan-400/90 hover:text-cyan-300 hover:underline underline-offset-2 ${FOCUS_MARGIN}`}>
        Shopping a vendor? Vendor Leveling Regex →
      </Link>
    </section>
  );
}

function footerCopy() {
  const prov = ACTS.filter(isProvisional);
  const pend = ACTS.filter(isPending);
  const parts = [];
  if (prov.length) {
    const from = [...new Set(prov.map((a) => a.verifiedFor).filter(Boolean))].join(' / ') || 'an earlier patch';
    parts.push(`${prov.map((a) => a.label).join(', ')}: route from ${from}, flagged until re-run on 1.0.`);
  }
  if (pend.length) parts.push(`${pend.map((a) => a.label).join(', ')}: new in 1.0, route added once verified.`);
  if (!prov.length && !pend.length) parts.push('Every act is verified for 1.0.');
  return `${parts.join(' ')} Route data v${LEVELING_DATA_VERSION}.`;
}

export default function Poe2LevelingModePage() {
  const [boot] = useState(() => loadProgress(getStorage(), ACTS));
  const [progress, setProgress] = useState(boot.progress);
  const [showResetNotice, setShowResetNotice] = useState(boot.migrated);
  const [undoDone, setUndoDone] = useState(null);
  const nextRef = useRef(null);

  useEffect(() => { saveProgress(getStorage(), progress); }, [progress]);

  const update = (fn) => { setUndoDone(null); setProgress(fn); };

  const act = ACTS.find((a) => a.id === progress.actId) || ACTS[0];
  const pending = isPending(act);
  const doneSet = useMemo(() => new Set(progress.done), [progress.done]);

  // Route shape depends on the act, Pace and pins — not on ticks.
  const groups = useMemo(
    () => groupByZone(act, visibleSteps(act, { pace: progress.pace, pinned: progress.pinned })),
    [act, progress.pace, progress.pinned]
  );
  const bonuses = useMemo(() => permanentBonuses(act), [act]);
  const pinnedSet = useMemo(() => new Set(progress.pinned), [progress.pinned]);

  const [next, then] = nextSteps(act, progress, 2);
  const counts = actProgress(act, progress);
  const actIndex = ACTS.indexOf(act);
  const followingAct = ACTS[actIndex + 1];

  // Alt-tab anchor: a returning player lands on Next up. Cold visits (nothing
  // ticked in this act) keep the header + Pace in view instead.
  useEffect(() => {
    if (counts.done > 0) nextRef.current?.scrollIntoView({ block: 'start' });
    // Mount only — re-scrolling on every tick would yank the page around.
  }, []);

  const jumpTo = (stepId) => {
    const el = document.getElementById(`step-${stepId}`);
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    document.getElementById(`step-${stepId}-cb`)?.focus({ preventScroll: true });
  };

  const handlers = {
    onToggleStep: (step) => update((p) => toggleStep(p, step)),
    onToggleItem: (step, item) => update((p) => toggleItem(p, step, item)),
    onTogglePin: (id) => update((p) => togglePin(p, id)),
  };

  const startNewRun = () => {
    setUndoDone(progress.done);
    setProgress((p) => newRun(p));
  };
  const undoNewRun = () => {
    const restored = undoDone;
    setUndoDone(null);
    setProgress((p) => ({ ...p, done: restored }));
  };

  const zoneName = (step) => act.zones?.[step.zone]?.name;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
            Path of Exile 2
          </span>
          <h1 className="text-2xl font-bold text-zinc-100">Leveling Mode</h1>
          <p className="text-sm text-zinc-400 max-w-2xl">
            The campaign as a speedrun route: tick steps as you go, and every permanent bonus
            (Spirit, passives, resistances, life) stays pinned so you never walk past one.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PaceSwitch pace={progress.pace} onChange={(pace) => update((p) => setPace(p, pace))} />
          {undoDone ? (
            <span role="status" className="flex items-center gap-2 text-xs text-zinc-400">
              Checklist cleared.
              <button type="button" onClick={undoNewRun} className="font-medium text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
                Undo
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={startNewRun}
              title="Untick every step. Pace and pinned detours are kept."
              className="min-h-7 px-2.5 rounded-md text-xs text-zinc-400 border border-white/[0.06] hover:text-zinc-200 hover:border-white/[0.12] motion-safe:transition-colors"
            >
              New run
            </button>
          )}
        </div>
      </div>

      {showResetNotice && (
        <div role="status" className="flex items-start gap-3 rounded-lg border border-cyan-500/30 bg-cyan-500/[0.06] p-3">
          <div className="flex-1 text-sm">
            <p className="font-semibold text-cyan-200">Route rebuilt for 1.0 — checklist reset</p>
            <p className="mt-0.5 text-zinc-400">
              Leveling Mode now follows the route step by step instead of zone by zone, so old zone
              ticks couldn't carry over. Your pace and any permanent rewards you'd ticked were kept.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowResetNotice(false)}
            className="shrink-0 px-2 py-1 rounded text-xs text-zinc-400 hover:text-zinc-200 border border-white/[0.06]"
          >
            Got it
          </button>
        </div>
      )}

      {/* Desktop act tabs */}
      <div className="hidden sm:flex flex-wrap items-center gap-1.5">
        {ACTS.map((a) => {
          const current = a.id === act.id;
          return (
            <button
              key={a.id}
              type="button"
              aria-current={current ? 'true' : undefined}
              onClick={() => update((p) => setAct(p, a.id))}
              className={`px-3 py-1.5 rounded-lg text-sm border motion-safe:transition-colors ${
                current ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'text-zinc-400 hover:text-zinc-200 border-white/[0.06]'
              }`}
            >
              {a.label}
              {isPending(a) && <span className="ml-1.5 text-[10px] font-semibold text-cyan-400/80">1.0</span>}
            </button>
          );
        })}
        {!pending && (
          <span className="ml-auto text-xs tabular-nums text-zinc-500">{act.label} · {counts.done}/{counts.total}</span>
        )}
      </div>

      {/* Mobile sticky bar: act select, counter, bonus pips */}
      <div className="sm:hidden sticky top-0 z-20 -mx-4 px-4 py-2 bg-zinc-950/90 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <label htmlFor="poe2-act-select" className="sr-only">Act</label>
          <select
            id="poe2-act-select"
            value={act.id}
            onChange={(e) => update((p) => setAct(p, e.target.value))}
            className="min-h-8 rounded-md bg-zinc-900 border border-white/[0.08] px-2 text-sm text-zinc-200"
          >
            {ACTS.map((a) => (
              <option key={a.id} value={a.id}>{a.label}{isPending(a) ? ' · 1.0' : ''}</option>
            ))}
          </select>
          {!pending && <span className="text-xs tabular-nums text-zinc-500">{counts.done}/{counts.total}</span>}
          <div className="ml-auto min-w-0">
            <Poe2BonusStrip act={act} bonuses={bonuses} doneSet={doneSet} onJump={jumpTo} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        <div className="min-w-0 space-y-4">
          {pending ? (
            <PendingActPanel act={act} />
          ) : (
            <>
              {isProvisional(act) && (
                <PatchStaleNotice
                  severity="wrong"
                  className=""
                  title={`Route from ${act.verifiedFor ?? '0.5'} — 1.0 may have moved quests`}
                  footer="This flag comes off once the act has been re-run on 1.0."
                >
                  <p>
                    Steps, zone order and reward amounts were checked against {act.verifiedFor ?? 'an earlier patch'}.
                    If a step doesn't match your game, follow the quest marker and tick it anyway.
                  </p>
                </PatchStaleNotice>
              )}

              {act.credit && <RouteCredit credit={act.credit} />}

              {/* Next up */}
              <section
                ref={nextRef}
                aria-labelledby="poe2-next-up"
                className={`rounded-lg border border-cyan-500/30 bg-zinc-900/60 backdrop-blur-sm p-3 sm:p-4 ${FOCUS_MARGIN}`}
              >
                <h2 id="poe2-next-up" className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                  <span aria-hidden="true">▶ </span>Next up
                </h2>
                {next ? (
                  <div className="mt-1.5">
                    {zoneName(next) && <p className="pl-[2.125rem] text-[11px] uppercase tracking-wider text-zinc-500">{zoneName(next)}</p>}
                    <Poe2RouteStep
                      idPrefix="next"
                      step={next}
                      display="full"
                      pace={progress.pace}
                      isDone={false}
                      isPartial={isStepPartial(next, doneSet)}
                      doneSet={doneSet}
                      isPinned={pinnedSet.has(next.id)}
                      {...handlers}
                    />
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 pl-[2.125rem] text-xs">
                      {then && (
                        <p className="min-w-0 text-zinc-500">
                          then: {zoneName(then) && zoneName(then) !== zoneName(next) ? `${zoneName(then)} → ` : ''}<span className="text-zinc-400">{then.text}</span>
                        </p>
                      )}
                      <button type="button" onClick={() => jumpTo(next.id)} className="text-cyan-400/90 hover:text-cyan-300 hover:underline underline-offset-2">
                        Show in route
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <p className="text-sm text-zinc-300">{act.label} done.</p>
                    {followingAct && (
                      <button
                        type="button"
                        onClick={() => update((p) => setAct(p, followingAct.id))}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30"
                      >
                        On to {followingAct.label} →
                      </button>
                    )}
                  </div>
                )}
              </section>

              {/* Step timeline */}
              <ol className="space-y-3" aria-label={`${act.label} route`}>
                {groups.map((g) => (
                  <li
                    key={`${g.zoneId}-${g.entries[0].step.id}`}
                    className={`bg-zinc-900/60 backdrop-blur-sm border rounded-lg p-3 sm:p-4 ${
                      g.zone?.isTown ? 'border-cyan-500/15' : 'border-white/[0.06]'
                    }`}
                  >
                    <ZoneHeader zone={g.zone} zoneId={g.zoneId} pace={progress.pace} />
                    <ul className="space-y-1">
                      {g.entries.map(({ step, display }) => (
                        <li key={step.id}>
                          <Poe2RouteStep
                            step={step}
                            display={display}
                            pace={progress.pace}
                            isDone={isStepDone(step, doneSet)}
                            isPartial={isStepPartial(step, doneSet)}
                            doneSet={doneSet}
                            isPinned={pinnedSet.has(step.id)}
                            isNext={next?.id === step.id}
                            {...handlers}
                          />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <Link
                to="/poe2/leveling/vendor-regex"
                className="block rounded-lg border border-white/[0.06] bg-zinc-900/40 p-3 text-sm text-zinc-400 hover:text-zinc-200 hover:border-cyan-400/30 motion-safe:transition-colors"
              >
                Shopping a vendor this act? → <span className="text-cyan-400/90">Generate a Vendor Leveling Regex</span>
              </Link>
            </>
          )}
        </div>

        {/* Rail — sticky beside the route on desktop, below it on narrow screens. */}
        <aside aria-label="Act bonuses and campaign totals" className="min-w-0 space-y-4 xl:sticky xl:top-4 xl:self-start xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto xl:pr-1">
          <QuickSearches group="leveling" title="Vendor searches" />
          <Poe2CampaignRewardsRail
            act={act}
            acts={ACTS}
            progress={progress}
            doneSet={doneSet}
            onToggleStep={handlers.onToggleStep}
            onJump={jumpTo}
          />
        </aside>
      </div>

      <p className="text-[11px] text-zinc-600 border-t border-white/5 pt-3">{footerCopy()}</p>
    </div>
  );
}
