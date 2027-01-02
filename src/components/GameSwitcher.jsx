/*
 * GameSwitcher.jsx — The persistent dual-game indicator + switcher.
 *
 * Mounted on the far-left of the topbar. Two-tab segmented control.
 * PoE 1 = orange, PoE 2 = cyan. Triple-redundant identity signal:
 * color + dot + text label (so colorblind users still distinguish).
 *
 * Switching game goes to that game's home, except on shared pages (Regex
 * Library, privacy), which stay put. PoE 1 is a legacy game
 * (src/config/gameAvailability.js): its tab is muted and tagged.
 */
import { useNavigate, useLocation } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { isGameLegacy } from '../config/gameAvailability';

// Routes that belong to neither game; switching game on them stays put.
const SHARED_PATHS = ['/library', '/privacy', '/login', '/admin'];

export default function GameSwitcher() {
  const { game, setGame } = useGame();
  const navigate = useNavigate();
  const location = useLocation();

  function handleSwitch(target) {
    if (target === game) return;
    setGame(target);

    // The active game follows the route on game-specific pages (AppShell),
    // so staying on the other game's page would switch straight back. Shared
    // pages (library, privacy) stay put; everything else goes to the target
    // game's home.
    const path = location.pathname;
    if (SHARED_PATHS.some(p => path === p || path.startsWith(`${p}/`))) return;
    const onPoe2 = path === '/poe2' || path.startsWith('/poe2/');
    if (target === 'poe2' && !onPoe2) navigate('/poe2');
    if (target === 'poe1' && onPoe2) navigate('/');
  }

  const poe1Legacy = isGameLegacy('poe1');

  // role="tablist"/"tab" was a misuse: there are no tabpanels, so AT announced
  // "tab 1 of 2" for a control that swaps the app's entire tool set. A named
  // group + aria-pressed describes it truthfully and carries no
  // roving-tabindex obligation.
  return (
    <div
      className="flex shrink-0 items-center p-0.5 rounded-lg bg-zinc-900/60 border border-white/[0.06]"
      role="group"
      aria-label="Select game"
    >
      <button
        aria-pressed={game === 'poe1'}
        onClick={() => handleSwitch('poe1')}
        title={poe1Legacy ? 'Path of Exile 1 (legacy tools, not kept up to date)' : 'Path of Exile 1'}
        className={`flex min-h-9 items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap motion-safe:transition-all ${
          game === 'poe1'
            ? 'bg-orange-500/20 text-orange-300 shadow-inner shadow-orange-500/10'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        {/* Legacy: no identity dot when inactive, and a tag at every width,
            so the tab reads as the lesser option before it is clicked. */}
        {(!poe1Legacy || game === 'poe1') && (
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400" aria-hidden="true" />
        )}
        <span>PoE 1</span>
        {poe1Legacy && (
          <span className="text-[9px] font-medium uppercase tracking-wider px-1 py-0.5 rounded bg-zinc-800/60 border border-white/[0.08] text-zinc-400">
            Legacy
          </span>
        )}
      </button>
      <button
        aria-pressed={game === 'poe2'}
        onClick={() => handleSwitch('poe2')}
        title="Path of Exile 2"
        className={`flex min-h-9 items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap motion-safe:transition-all ${
          game === 'poe2'
            ? 'bg-cyan-500/20 text-cyan-300 shadow-inner shadow-cyan-500/10'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
        <span>PoE 2</span>
      </button>
    </div>
  );
}
