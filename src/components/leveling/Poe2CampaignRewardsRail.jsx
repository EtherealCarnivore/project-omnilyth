/**
 * Poe2CampaignRewardsRail — the PoE 2 Leveling Mode right rail.
 *
 * Everything here is derived from the act's steps (no separate rewards list):
 * the act's permanent bonuses (ticking one ticks its step in the timeline),
 * the campaign-wide totals, and two collapsed reference lists — gem unlocks
 * and the support-socket budget.
 */
import {
  campaignTotals, gemUnlocks, isStepDone, permanentBonuses, rewardLabel,
} from '../../utils/poe2LevelingProgress';
import Poe2BonusStrip from './Poe2BonusStrip';
import { rewardStyle } from './poe2RewardStyle';

const TOTAL_ROWS = [
  ['passive', 'Passives'], ['spirit', 'Spirit'], ['life', 'Life'], ['mana', 'Max mana', '%'], ['ascendancy', 'Ascendancy'],
  ['attribute', 'Attributes'], ['charm-slot', 'Charm slots'], ['bench', 'Benches'],
];
const RESIST_ORDER = ['fire', 'cold', 'lightning', 'chaos', 'all'];

function BonusRow({ act, step, isDone, onToggleStep }) {
  const s = rewardStyle(step);
  const r = step.reward;
  const id = `rail-${step.id}`;
  const zone = act.zones?.[step.zone]?.name;
  return (
    <li className={`rounded-lg border p-2.5 ${
      r.isIrreversible ? 'border-rose-500/30 bg-rose-500/[0.04]' : 'border-white/[0.06] bg-zinc-900/40'
    }`}>
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id={id}
          checked={isDone}
          onChange={() => onToggleStep(step)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-emerald-500"
        />
        <div className="min-w-0 flex-1">
          <label htmlFor={id} className={`flex cursor-pointer items-baseline gap-1.5 text-sm font-medium ${isDone ? 'text-zinc-500' : 'text-zinc-100'}`}>
            <span aria-hidden="true" className={s.text}>{s.glyph}</span>
            {rewardLabel(step)}
          </label>
          <p className="mt-0.5 text-[11px] text-zinc-500">{zone ? `${zone} · ` : ''}{step.text}</p>
          {(r.isIrreversible || r.isChoice || r.missable) && (
            <div className="mt-1 flex flex-wrap gap-1">
              {r.isIrreversible && <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">Irreversible</span>}
              {r.isChoice && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Choose</span>}
              {r.missable && <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-700/50 text-zinc-400 border border-zinc-600/50">Missable</span>}
            </div>
          )}
          {r.isChoice && r.choiceOptions?.length > 0 && (
            <ul className="mt-1.5 space-y-0.5 border-l border-white/10 pl-2">
              {r.choiceOptions.map((opt, i) => (
                <li key={i} className="text-[11px] text-zinc-400">
                  <span className="text-zinc-300">{typeof opt === 'string' ? opt : opt.label}</span>
                  {opt?.notes ? ` — ${opt.notes}` : ''}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}

function CampaignTotals({ acts, progress }) {
  const { byType, resists } = campaignTotals(acts, progress);
  const rows = TOTAL_ROWS.filter(([t]) => byType[t]).map(([t, label, unit]) => [label, byType[t], unit]);
  for (const el of RESIST_ORDER) {
    if (resists[el]) rows.push([`${el === 'all' ? 'All' : el[0].toUpperCase() + el.slice(1)} res`, resists[el], '%']);
  }
  if (!rows.length) return null;
  return (
    <section className="border-t border-white/5 pt-3">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">Campaign total</h2>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
        {rows.map(([label, { got, total }, unit = '']) => (
          <div key={label} className="flex items-baseline justify-between gap-2">
            <dt className="text-zinc-500">{label}</dt>
            <dd className="tabular-nums text-zinc-300">{got}{unit}<span className="text-zinc-600">/{total}{unit}</span></dd>
          </div>
        ))}
      </dl>
      <p className="mt-1.5 text-[11px] text-zinc-600">Counts mapped acts only.</p>
    </section>
  );
}

const SUMMARY = 'flex cursor-pointer list-none items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-zinc-500 hover:text-zinc-300 [&::-webkit-details-marker]:hidden';
const CHEVRON = 'inline-block text-zinc-600 motion-safe:transition-transform group-open:rotate-90';

export default function Poe2CampaignRewardsRail({ act, acts, progress, doneSet, onToggleStep, onJump }) {
  const bonuses = permanentBonuses(act);
  const gems = gemUnlocks(act);

  return (
    <div className="space-y-5">
      <section>
        {bonuses.length > 0 ? (
          <>
            <Poe2BonusStrip act={act} bonuses={bonuses} doneSet={doneSet} onJump={onJump} label={`${act.label} bonuses`} />
            <ul className="mt-3 space-y-2">
              {bonuses.map((b) => (
                <BonusRow key={b.id} act={act} step={b} isDone={isStepDone(b, doneSet)} onToggleStep={onToggleStep} />
              ))}
            </ul>
          </>
        ) : (
          <>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{act.label} bonuses</h2>
            <p className="mt-1 text-xs text-zinc-600">
              {act.status === 'pending' ? 'Not mapped yet for 1.0.' : 'No permanent bonuses in this act.'}
            </p>
          </>
        )}
      </section>

      <CampaignTotals acts={acts} progress={progress} />

      {gems.length > 0 && (
        <details className="group border-t border-white/5 pt-3">
          <summary className={SUMMARY}><span aria-hidden="true" className={CHEVRON}>▸</span>Gem unlocks · {gems.length}</summary>
          <ul className="mt-2 space-y-1.5">
            {gems.map((g) => (
              <li key={g.id} className="flex items-baseline justify-between gap-2 text-xs">
                <span className="text-zinc-300">{rewardLabel(g)}</span>
                <span className="truncate text-zinc-600">{act.zones?.[g.zone]?.name ?? g.text}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <details className="group border-t border-white/5 pt-3">
        <summary className={SUMMARY}><span aria-hidden="true" className={CHEVRON}>▸</span>Support sockets</summary>
        <p className="mt-2 text-[11px] leading-relaxed text-zinc-500">
          Skills start at <span className="text-zinc-300">2</span> support sockets →{' '}
          <span className="text-zinc-300">3 / 4 / 5</span> via Lesser / Greater / Perfect Jeweller's Orbs (5 = max).
          One copy of each support per character, across both weapon sets.
        </p>
      </details>
    </div>
  );
}
