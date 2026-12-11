/**
 * Poe2BonusStrip — the act's permanent bonuses as a row of pips.
 *
 * Used twice: in the mobile sticky bar (compact, no label) and as the rail
 * header on desktop. A pip is filled once its step is done; pressing it jumps
 * to that step in the timeline.
 */
import { isStepDone, rewardLabel } from '../../utils/poe2LevelingProgress';
import { rewardStyle } from './poe2RewardStyle';

export default function Poe2BonusStrip({ act, bonuses, doneSet, onJump, label }) {
  if (!bonuses.length) return null;
  const got = bonuses.filter((b) => isStepDone(b, doneSet)).length;

  return (
    <div className="flex min-w-0 items-center gap-2">
      {label && (
        <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{label}</span>
      )}
      <ul className="flex min-w-0 flex-wrap items-center gap-1" aria-label={`${act.label} permanent bonuses`}>
        {bonuses.map((b) => {
          const s = rewardStyle(b);
          const done = isStepDone(b, doneSet);
          const zone = act.zones?.[b.zone]?.name;
          return (
            <li key={b.id}>
              <button
                type="button"
                onClick={() => onJump(b.id)}
                title={`${rewardLabel(b)}${zone ? ` — ${zone}` : ''}`}
                aria-label={`${rewardLabel(b)}${zone ? `, ${zone}` : ''}, ${done ? 'taken' : 'not taken yet'}. Jump to step`}
                className={`flex h-6 w-6 items-center justify-center rounded-full border text-[11px] leading-none motion-safe:transition-colors ${s.ring} ${
                  done ? `${s.fill} ${s.text}` : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <span aria-hidden="true">{s.glyph}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <span className="shrink-0 text-xs tabular-nums text-zinc-500">{got}/{bonuses.length}</span>
    </div>
  );
}
