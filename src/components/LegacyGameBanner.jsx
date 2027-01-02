/*
 * LegacyGameBanner.jsx — the strip shown on every page of a legacy game.
 *
 * A legacy game's tools still open (old links and bookmarks keep working),
 * but they are not being kept up to date, so each page says so and offers
 * the way back to the game the site is built around. Rendered by AppShell
 * between the topbar and the page, outside the scroll area, so it also sits
 * correctly above the full-height tree pages.
 */
import { useNavigate } from 'react-router-dom';
import { useGame, gameShortLabel } from '../contexts/GameContext';
import { DEFAULT_GAME, isGameLegacy } from '../config/gameAvailability';

export default function LegacyGameBanner() {
  const { game, setGame } = useGame();
  const navigate = useNavigate();
  if (!isGameLegacy(game)) return null;

  const goToDefault = () => {
    setGame(DEFAULT_GAME);
    navigate(DEFAULT_GAME === 'poe2' ? '/poe2' : '/');
  };

  return (
    <div role="note" className="shrink-0 px-3 sm:px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 text-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 text-amber-200">
          <span className="font-semibold text-amber-100">
            The {gameShortLabel(game)} tools haven&apos;t been updated in a while.
          </span>{' '}
          <span className="text-amber-200/90">
            They may not match the current patch. Omnilyth is built around {gameShortLabel(DEFAULT_GAME)} now.
          </span>
        </p>
        <button
          type="button"
          onClick={goToDefault}
          className="shrink-0 min-h-9 px-3 py-1 rounded-md text-xs font-semibold bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-100 motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          Go to {gameShortLabel(DEFAULT_GAME)} tools
        </button>
      </div>
    </div>
  );
}
