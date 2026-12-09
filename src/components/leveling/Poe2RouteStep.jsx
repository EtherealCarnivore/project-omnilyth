/**
 * Poe2RouteStep — one line of the PoE 2 Leveling Mode step timeline.
 *
 * Visual weight follows the brief: permanent reward > boss (danger line) >
 * town (sub-checklist) > route > tip (not checkable). Optional steps collapse
 * to a one-line "skip" stub in Speed pace with a "+ take" pin; a pinned step
 * renders in full and shows the pin as pressed.
 *
 * Every control is a native checkbox or button. Focusable elements carry a
 * scroll margin so the mobile sticky bar never covers the focused control.
 */
import { Link } from 'react-router-dom';
import { itemKey, rewardLabel, stepItems } from '../../utils/poe2LevelingProgress';
import { rewardStyle } from './poe2RewardStyle';

// Clears the mobile sticky bar (sm:hidden) when focus or a jump scrolls here.
export const FOCUS_MARGIN = 'scroll-mt-32 sm:scroll-mt-4';

const BUILD_LABEL = { attack: 'Attack', caster: 'Caster', minion: 'Minion' };

const CHECKBOX = `mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-emerald-500 ${FOCUS_MARGIN}`;

/**
 * "Attack: … · Caster/Minion: …" — builds that share the same advice are
 * merged into one label. Works for steps and town items alike.
 */
function BuildLine({ split, className = 'mt-1 text-xs' }) {
  if (!split) return null;
  const groups = [];
  for (const [k, v] of Object.entries(split)) {
    if (!v) continue;
    const g = groups.find((x) => x.v === v);
    if (g) g.keys.push(k); else groups.push({ v, keys: [k] });
  }
  if (!groups.length) return null;
  return (
    <p className={`${className} text-zinc-400`}>
      {groups.map(({ v, keys }, i) => (
        <span key={keys.join('/')}>
          {i > 0 && <span className="text-zinc-600" aria-hidden="true"> · </span>}
          <span className="font-medium text-zinc-300">{keys.map((k) => BUILD_LABEL[k] ?? k).join('/')}:</span> {v}
        </span>
      ))}
    </p>
  );
}

function BuildTags({ tags }) {
  if (!tags?.length) return null;
  return tags.map((t) => (
    <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-white/[0.06]">
      {BUILD_LABEL[t] ?? t} only
    </span>
  ));
}

function RewardChip({ step }) {
  const r = step.reward;
  if (!r) return null;
  const s = rewardStyle(step);
  const strong = step.permanent;
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded border ${
      strong ? `${s.fill} ${s.ring} ${s.text} font-semibold` : 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
    }`}>
      {strong && <span aria-hidden="true">{s.glyph}</span>}
      {rewardLabel(step)}
    </span>
  );
}

function RewardFlags({ reward }) {
  if (!reward) return null;
  return (
    <>
      {reward.isIrreversible && (
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">Irreversible</span>
      )}
      {reward.isChoice && (
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Choose</span>
      )}
      {reward.missable && (
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-700/50 text-zinc-400 border border-zinc-600/50">Missable</span>
      )}
    </>
  );
}

function PinButton({ step, pinned, onTogglePin }) {
  return (
    <button
      type="button"
      aria-pressed={pinned}
      onClick={() => onTogglePin(step.id)}
      title={pinned ? 'Back to skipping this in Speed pace' : 'Keep this detour in Speed pace'}
      className={`shrink-0 min-h-6 px-2 rounded text-[11px] font-medium border motion-safe:transition-colors ${FOCUS_MARGIN} ${
        pinned
          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/10'
          : 'text-cyan-400/90 border-cyan-500/25 hover:bg-cyan-500/10 hover:text-cyan-300'
      }`}
    >
      {pinned ? <>Taken<span className="sr-only">: {step.text}. Press to skip again</span></> : <>+ take<span className="sr-only">: {step.text}</span></>}
    </button>
  );
}

export default function Poe2RouteStep({
  step, display, pace, isDone, isPartial, doneSet, isPinned, isNext, idPrefix = 'step',
  onToggleStep, onToggleItem, onTogglePin,
}) {
  const domId = `${idPrefix}-${step.id}`;

  if (step.kind === 'tip') {
    return (
      <p id={domId} className={`pl-7 text-xs text-zinc-500 ${FOCUS_MARGIN}`}>
        <span className="font-semibold text-zinc-400">Tip</span> · {step.text}
      </p>
    );
  }

  if (display === 'stub') {
    return (
      <div id={domId} className={`flex items-center gap-2 pl-7 text-xs text-zinc-500 ${FOCUS_MARGIN}`}>
        <span aria-hidden="true" className="text-zinc-600">┄</span>
        <span className="min-w-0 flex-1 truncate">
          <span className="text-zinc-400">{step.text}</span>
          <span className="text-zinc-600"> · skip{step.skipReason ? ` — ${step.skipReason}` : ''}</span>
        </span>
        <PinButton step={step} pinned={false} onTogglePin={onTogglePin} />
      </div>
    );
  }

  const s = step.permanent ? rewardStyle(step) : null;
  const items = stepItems(step);
  const isTown = step.kind === 'town';
  const isBoss = step.kind === 'boss';

  const accent = isNext
    ? 'border-l-2 border-l-cyan-400 bg-cyan-500/[0.05]'
    : step.permanent && !isDone
    ? `border-l-2 ${s.bar} bg-white/[0.02]`
    : 'border-l-2 border-l-transparent';

  return (
    <div id={domId} className={`rounded-md py-1.5 pl-2 pr-2 ${accent} ${FOCUS_MARGIN}`}>
      <div className="flex items-start gap-2.5">
        <input
          type="checkbox"
          id={`${domId}-cb`}
          checked={isDone}
          ref={(el) => { if (el) el.indeterminate = isPartial; }}
          onChange={() => onToggleStep(step)}
          className={CHECKBOX}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <label
              htmlFor={`${domId}-cb`}
              className={`cursor-pointer text-sm ${
                isDone ? 'text-zinc-500 line-through decoration-zinc-600' :
                step.permanent || isBoss ? 'font-medium text-zinc-100' : 'text-zinc-200'
              }`}
            >
              {isBoss && <span aria-hidden="true" className="mr-1 text-rose-400/80">☠</span>}
              {step.text}
            </label>
            <RewardChip step={step} />
            <RewardFlags reward={step.reward} />
            {!step.split && <BuildTags tags={step.buildTags} />}
            {step.optional && pace === 'full' && !step.permanent && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800/80 text-zinc-500 border border-white/[0.04]">
                optional{step.skipReason ? ` · ${step.skipReason}` : ''}
              </span>
            )}
            {step.optional && pace === 'speed' && !step.permanent && (
              <PinButton step={step} pinned={isPinned} onTogglePin={onTogglePin} />
            )}
          </div>

          {step.danger && !isDone && (
            <p className="mt-0.5 text-xs text-rose-300/80">
              <span className="sr-only">Danger: </span>{step.danger}
            </p>
          )}
          <BuildLine split={step.split} />

          {step.reward?.isChoice && step.reward.choiceOptions?.length > 0 && !isDone && (
            <ul className="mt-1.5 space-y-0.5 border-l border-white/10 pl-2">
              {step.reward.choiceOptions.map((opt, i) => (
                <li key={i} className="text-[11px] text-zinc-400">
                  <span className="text-zinc-300">{typeof opt === 'string' ? opt : opt.label}</span>
                  {opt?.notes ? ` — ${opt.notes}` : ''}
                </li>
              ))}
            </ul>
          )}

          {isTown && items.length > 0 && (
            <ul className="mt-1.5 space-y-1" aria-label={`${step.text} — checklist`}>
              {items.map((it) => {
                const key = itemKey(step, it);
                const id = `${domId}-${it.id}`;
                const itemDone = doneSet.has(key);
                return (
                  <li key={it.id} className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id={id}
                      checked={itemDone}
                      onChange={() => onToggleItem(step, it)}
                      className={CHECKBOX}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <label htmlFor={id} className={`cursor-pointer text-[13px] ${itemDone ? 'text-zinc-500 line-through decoration-zinc-600' : 'text-zinc-300'}`}>
                          {it.text}
                        </label>
                        {!it.split && <BuildTags tags={it.buildTags} />}
                      </div>
                      {!itemDone && <BuildLine split={it.split} className="mt-0.5 text-[11px]" />}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {isTown && (
            <Link
              to="/poe2/leveling/vendor-regex"
              className={`mt-1.5 inline-block text-xs text-cyan-400/90 hover:text-cyan-300 hover:underline underline-offset-2 ${FOCUS_MARGIN}`}
            >
              Shopping? Vendor Leveling Regex →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
