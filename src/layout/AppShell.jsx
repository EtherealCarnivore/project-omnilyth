/*
 * AppShell.jsx — The main layout skeleton.
 *
 * Sidebar + Topbar + content area. Classic dashboard layout that every
 * frontend framework has reinvented 47 times. This is attempt #48.
 * I write low-latency order execution systems in Java. I can route a market order
 * through three exchanges in under 200 microseconds. But positioning a sidebar
 * next to a content area? That took me 45 minutes and a Stack Overflow tab.
 */
import { useState, useEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import LevelingSidebar from './LevelingSidebar';
import Topbar from './Topbar';
import LevelingModeBanner from '../components/LevelingModeBanner';
import LegacyGameBanner from '../components/LegacyGameBanner';
import GuideOverlay from '../components/guides/GuideOverlay';
import RouteHead from '../components/RouteHead';
import FirstVisitGamePicker from '../components/FirstVisitGamePicker';
import { useLevelingMode } from '../contexts/LevelingModeContext';
import { useGame } from '../contexts/GameContext';
import usePageAnalytics from '../hooks/usePageAnalytics';
import modules from '../modules/registry';

// Hand-written PoE 1 overview routes (App.jsx); not registry entries.
const POE1_OVERVIEW_ROUTES = ['/crafting', '/atlas', '/build', '/leveling'];

// The one game a path belongs to, or null for shared pages, the index and
// unknown paths (a 404 must not change the visitor's game).
function gameForRoute(pathname) {
  if (pathname === '/poe2' || pathname.startsWith('/poe2/')) return 'poe2';
  if (POE1_OVERVIEW_ROUTES.includes(pathname)) return 'poe1';
  const mod = modules.find(m =>
    m.route === pathname || (m.dynamicChildren && pathname.startsWith(`${m.route}/`)));
  const games = mod?.games || (mod ? ['poe1'] : []);
  return games.length === 1 ? games[0] : null;
}

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { isActive: levelingActive } = useLevelingMode();
  const { game, setGame } = useGame();
  usePageAnalytics(game);

  // The URL decides the game on game-specific pages: an old PoE 1 link opens
  // in PoE 1 (with the legacy banner) and a PoE 2 link opens in PoE 2, so the
  // sidebar and topbar always match the page being shown.
  const routeGame = gameForRoute(location.pathname);
  useEffect(() => {
    if (routeGame && routeGame !== game) setGame(routeGame);
  }, [routeGame, game, setGame]);

  // The focused LevelingSidebar shell is PoE 1-only (its links, trials tracker, and
  // tips are all PoE 1). The persisted leveling-mode flag can outlive a game switch,
  // so gate the focused shell on the active game to avoid leaking PoE 1 chrome into PoE 2.
  const isLevelingMode = levelingActive && game === 'poe1';

  // Look up current module to check if it needs fullWidth (e.g., Timeless Jewel tree)
  const currentModule = modules.find(m => m.route === location.pathname);
  const isFullWidth = currentModule?.fullWidth;

  // Choose which sidebar to render based on leveling mode
  const SidebarComponent = isLevelingMode ? LevelingSidebar : Sidebar;

  return (
    <div className="flex h-screen overflow-hidden">
      <RouteHead />
      {/* The G-key guide overlay is PoE 1 content (leveling, atlas, mechanics). */}
      {game === 'poe1' && <GuideOverlay />}
      <FirstVisitGamePicker />
      <SidebarComponent open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Show banner when in leveling mode */}
        {isLevelingMode && <LevelingModeBanner />}

        <Topbar menuOpen={sidebarOpen} onMenuClick={() => setSidebarOpen(prev => !prev)} />
        <LegacyGameBanner />

        <main className={`flex-1 ${isFullWidth ? 'overflow-hidden' : 'overflow-y-auto'}`}>
          <div className={isFullWidth ? 'h-full px-4 sm:px-6 py-6 sm:py-8' : 'max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8'}>
            {/* Suspense boundary for lazy-loaded modules. The spinner is pure CSS — */}
            {/* because importing a spinner library to show while other things load felt too ironic */}
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-20">
                  <div className="w-6 h-6 border-2 border-sky-400/30 border-t-sky-400 rounded-full animate-spin" />
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
}
