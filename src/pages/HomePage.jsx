/*
 * HomePage.jsx — The dashboard landing page.
 *
 * A grid of module cards with search, pinning, icons, and hover animations.
 * This file contains more inline SVG path data than actual business logic.
 * In Java, my UI is a terminal with colored log lines. It's beautiful.
 * Here I'm hand-placing SVG coordinates like a graphic designer.
 * My matching engine's entire codebase has fewer magic numbers than this
 * file has SVG path coordinates. Frontend devs have my eternal respect.
 */
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { modulesForGame } from '../modules/registry';
import PatchNotesWidget from '../components/PatchNotesWidget';
import LeagueCountdown from '../components/LeagueCountdown';
import LevelingModeEntryCard from '../components/LevelingModeEntryCard';
import Poe2DiscoveryRibbon from '../components/Poe2DiscoveryRibbon';
import HomeIntro from '../components/HomeIntro';
import YouTubeCard from '../components/YouTubeCard';
import { usePinned } from '../contexts/PinnedContext';
import { useLevelingMode } from '../contexts/LevelingModeContext';
import { useGame } from '../contexts/GameContext';
import { useAuth, canSeeModule } from '../contexts/AuthContext';
import LEAGUE_CONFIG from '../config/leagueConfig';

const CATEGORY_COLORS = {
  'Crafting': 'from-sky-500/20 to-sky-500/5 border-sky-500/20',
  'Atlas': 'from-teal-500/20 to-teal-500/5 border-teal-500/20',
  'Jewels': 'from-violet-500/20 to-violet-500/5 border-violet-500/20',
};

const CATEGORY_HUBS = [
  {
    name: 'Crafting',
    route: '/crafting',
    description: 'Socket coloring, linking, and item crafting calculators',
    colors: 'from-sky-500/20 to-sky-500/5 border-sky-500/20',
    hoverAccent: 'group-hover:text-sky-400',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    name: 'Atlas',
    route: '/atlas',
    description: 'Map mod filtering, scarab regex, and atlas tree planner',
    colors: 'from-teal-500/20 to-teal-500/5 border-teal-500/20',
    hoverAccent: 'group-hover:text-teal-400',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M9 2L3 7v13l6-4 6 4 6-4V3l-6 4-6-4z" />
      </svg>
    ),
  },
  {
    name: 'Jewels',
    route: '/build',
    description: 'Cluster jewel and timeless jewel calculators',
    colors: 'from-violet-500/20 to-violet-500/5 border-violet-500/20',
    hoverAccent: 'group-hover:text-violet-400',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
];

const SUBCATEGORY_ICONS = {
  Coloring: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />
    </svg>
  ),
  'Links & Sockets': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  ),
  Maps: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M9 2L3 7v13l6-4 6 4 6-4V3l-6 4-6-4z" />
    </svg>
  ),
  'Cluster Jewels': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="8" r="3" /><circle cx="7" cy="16" r="3" /><circle cx="17" cy="16" r="3" />
    </svg>
  ),
  'Timeless Jewels': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
};

const PIN_ICON = (
  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
    <path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1-.707.707l-.71-.71-3.18 3.18a5.5 5.5 0 0 1-1.062 3.044l-.216.27a.5.5 0 0 1-.764.02L6.17 10.106l-3.64 3.647a.5.5 0 1 1-.707-.707l3.64-3.647L3.24 7.176a.5.5 0 0 1 .02-.764l.27-.216a5.5 5.5 0 0 1 3.044-1.062l3.18-3.18-.71-.71a.5.5 0 0 1 .146-.854l.636-.318z" />
  </svg>
);

function PinButton({ pinned, onToggle }) {
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggle(); }}
      title={pinned ? 'Unpin' : 'Pin to top'}
      className={`absolute top-3 right-3 p-1.5 rounded-lg transition-all ${
        pinned
          ? 'text-amber-400 opacity-100 bg-amber-400/10'
          : 'text-zinc-600/50 group-hover:opacity-100 hover:text-zinc-300 hover:bg-white/[0.06]'
      }`}
    >
      {PIN_ICON}
    </button>
  );
}

// Each card is either a <Link> or an <a> depending on whether the module is external.
// In Java I'd use a sealed interface with pattern matching: case Internal i -> ... case External e -> ...
// In JS I use `mod.external ? ... : ...` and trust that the field exists. No compiler, no safety net.
function ModuleCard({ mod, pinned, onTogglePin }) {
  const cardClass = `group relative rounded-2xl border bg-gradient-to-br p-5 transition-all duration-150 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20 ${
    CATEGORY_COLORS[mod.category] || 'from-zinc-800/40 to-zinc-900/40 border-white/5'
  }`;

  const cardContent = (
    <>
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-0.5 text-zinc-400 group-hover:text-sky-400 transition-colors">
          {SUBCATEGORY_ICONS[mod.subcategory] || SUBCATEGORY_ICONS.Coloring}
        </div>
        <div className="min-w-0 pr-6">
          <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-sky-400 transition-colors flex items-center gap-1.5">
            {mod.title}
            {mod.external && (
              <svg className="w-3 h-3 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            )}
          </h3>
          <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
            {mod.description}
          </p>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">
              {mod.category}
            </span>
            <span className="text-zinc-500">&middot;</span>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500">
              {mod.subcategory}
            </span>
          </div>
        </div>
      </div>
      <PinButton pinned={pinned} onToggle={onTogglePin} />
    </>
  );

  // Retired modules model a mechanic the game removed. Render as a dead card:
  // no link, no hover lift, struck-through title. Matches the sidebar treatment.
  if (mod.retired) {
    return (
      <div
        className="relative rounded-2xl border border-white/5 bg-zinc-900/30 p-5 opacity-50 cursor-not-allowed select-none"
        title={mod.retiredReason || 'Removed from the game'}
      >
        <div className="flex items-start gap-3">
          <div className="shrink-0 mt-0.5 text-zinc-600">
            {SUBCATEGORY_ICONS[mod.subcategory] || SUBCATEGORY_ICONS.Coloring}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-zinc-400 line-through decoration-zinc-700">
              {mod.title}
            </h3>
            <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
              {mod.retiredReason || 'Removed from the game'}
            </p>
            <span className="inline-block mt-3 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-700/20 border border-zinc-600/30 text-zinc-500">
              Retired in 3.29
            </span>
          </div>
        </div>
      </div>
    );
  }

  return mod.external ? (
    <a
      href={mod.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClass}
    >
      {cardContent}
    </a>
  ) : (
    <Link to={mod.route} className={cardClass}>
      {cardContent}
    </Link>
  );
}

function CategoryHubCard({ hub }) {
  const { game } = useGame();
  const { isAuthed, isAdmin } = useAuth();
  const toolCount = modulesForGame(game)
    .filter(m => m.category === hub.name && canSeeModule(m, { isAuthed, isAdmin })).length;

  return (
    <Link
      to={hub.route}
      className={`group relative rounded-2xl border bg-gradient-to-br p-8 transition-all duration-150 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20 ${hub.colors}`}
    >
      <div className="flex items-start gap-4">
        <div className={`shrink-0 text-zinc-400 ${hub.hoverAccent} transition-colors`}>
          {hub.icon}
        </div>
        <div className="min-w-0">
          <h3 className={`text-lg font-semibold text-zinc-100 ${hub.hoverAccent} transition-colors`}>
            {hub.name}
          </h3>
          <p className="text-sm text-zinc-500 mt-1 leading-relaxed">
            {hub.description}
          </p>
          <div className="flex items-center gap-2 mt-4">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">
              {toolCount} {toolCount === 1 ? 'tool' : 'tools'}
            </span>
            <span className={`text-xs ${hub.hoverAccent} text-zinc-500 transition-colors flex items-center gap-1`}>
              Explore
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [showCredits, setShowCredits] = useState(false);
  const { pinnedIds, togglePin, isPinned } = usePinned();
  const { isActive: isLevelingMode } = useLevelingMode();
  const { game } = useGame();
  const { isAuthed, isAdmin } = useAuth();

  // Same visibility rule as the sidebar: requiresAuth / adminOnly entries
  // stay hidden (tiles, search, pins) until the visitor may see them.
  const inGameModules = useMemo(
    () => modulesForGame(game).filter(m => canSeeModule(m, { isAuthed, isAdmin })),
    [game, isAuthed, isAdmin]
  );

  // Pins from the other game silently drop out — they're still in the
  // localStorage list (so a return-to-PoE-1 visitor sees their PoE 1 pins),
  // but they don't render here while the user is in the other game.
  const pinnedModules = useMemo(
    () => pinnedIds.map(id => inGameModules.find(m => m.id === id)).filter(Boolean),
    [pinnedIds, inGameModules]
  );

  const filtered = useMemo(() => {
    if (!search) return [];
    const q = search.toLowerCase();
    return inGameModules.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q)
    );
  }, [search, inGameModules]);

  return (
    <div className="space-y-8">
      {/* PoE 2 discovery ribbon — shown to first-time visitors only, dismissible */}
      <Poe2DiscoveryRibbon />

      {/* Banner — negative margins to crop the image. CSS crimes in broad daylight. */}
      <a
        href="https://github.com/EtherealCarnivore"
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 group"
        style={{ maxHeight: '120px' }}
      >
        <div className="overflow-hidden" style={{ margin: '-25% 0' }}>
          <img
            src={`${import.meta.env.BASE_URL}BANNER.png`}
            alt="Project Omnilyth"
            className="w-full h-auto object-cover group-hover:brightness-110 transition-all duration-300"
          />
        </div>
      </a>

      {/* Info bar */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-zinc-500">
        <span>Fan-made PoE toolkit — not affiliated with GGG</span>
        <span className="text-zinc-700">&bull;</span>
        <Link to="/privacy" className="text-amber-400/70 hover:text-amber-300 transition-colors">
          About, Privacy & Legal
        </Link>
      </div>

      {/* SEO-meaningful intro — H1 + lead + collapsible details. Pre-rendered */}
      {/* by react-snap (commit 6 of the SEO pass). */}
      <HomeIntro />

      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search modules..."
          className="w-full bg-zinc-900/80 border border-white/[0.12] rounded-xl py-3 pl-11 pr-4 text-zinc-100 placeholder:text-zinc-400 outline-none focus:border-sky-400/40 focus:ring-2 focus:ring-sky-400/15 transition-all"
        />
      </div>

      {/* League Countdown (dashboard variant) */}
      {!search && LEAGUE_CONFIG.showCountdown && <LeagueCountdown variant="dashboard" />}

      {/* Leveling Mode Entry Card - Only show when not in mode and not searching */}
      {!search && !isLevelingMode && <LevelingModeEntryCard />}

      {/* Patch Notes Widget */}
      {!search && <PatchNotesWidget />}

      {/* Pinned Section */}
      {!search && pinnedModules.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="text-amber-500/70">{PIN_ICON}</span>
            <h2 className="text-xs font-semibold text-amber-500/70 uppercase tracking-widest">Pinned</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pinnedModules.map(mod => (
              <ModuleCard
                key={`pinned-${mod.id}`}
                mod={mod}
                pinned={true}
                onTogglePin={() => togglePin(mod.id)}
              />
            ))}
          </div>
          <div className="border-t border-white/5" />
        </div>
      )}

      {/* Featured creator — game-aware; hidden during search */}
      {!search && <YouTubeCard variant="dashboard" />}

      {/* Search results or all tools by category */}
      {search ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(mod => (
              <ModuleCard
                key={mod.id}
                mod={mod}
                pinned={isPinned(mod.id)}
                onTogglePin={() => togglePin(mod.id)}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-zinc-500 text-sm py-8">No modules match your search.</p>
          )}
        </>
      ) : (
        <>
          {/* All tools grouped by category — visible immediately */}
          {CATEGORY_HUBS.map(hub => {
            const categoryModules = inGameModules.filter(m => m.category === hub.name);
            return (
              <div key={hub.name} className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <div className={`text-zinc-400 ${hub.hoverAccent?.replace('group-hover:', '') || ''}`}>
                    {hub.icon}
                  </div>
                  <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{hub.name}</h2>
                  <span className="text-[10px] text-zinc-600">{categoryModules.length} tools</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryModules.map(mod => (
                    <ModuleCard
                      key={mod.id}
                      mod={mod}
                      pinned={isPinned(mod.id)}
                      onTogglePin={() => togglePin(mod.id)}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          {/* Remaining categories not in CATEGORY_HUBS */}
          {(() => {
            const hubNames = new Set(CATEGORY_HUBS.map(h => h.name));
            const otherCategories = [...new Set(inGameModules.filter(m => !hubNames.has(m.category)).map(m => m.category))];
            return otherCategories.map(cat => {
              const catModules = inGameModules.filter(m => m.category === cat);
              return (
                <div key={cat} className="space-y-3">
                  <div className="flex items-center gap-2 px-1">
                    <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{cat}</h2>
                    <span className="text-[10px] text-zinc-600">{catModules.length} tools</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {catModules.map(mod => (
                      <ModuleCard
                        key={mod.id}
                        mod={mod}
                        pinned={isPinned(mod.id)}
                        onTogglePin={() => togglePin(mod.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            });
          })()}
        </>
      )}

      {/* Credits spoiler */}
      <div className="text-center pb-4">
        <button
          onClick={() => setShowCredits(prev => !prev)}
          className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          {showCredits ? 'Hide credits ▲' : 'Credits ▼'}
        </button>
        {showCredits && (
          <footer className="text-xs text-zinc-500 space-y-1 mt-2 animate-in fade-in">
            <p>
              Originally made by <a href="https://www.pathofexile.com/account/view-profile/Siveran" className="underline hover:text-zinc-300 transition-colors">Siveran</a>.
              Tainted, Blanching, Jeweller's &amp; Fusing by <a href="https://github.com/EtherealCarnivore" className="underline hover:text-zinc-300 transition-colors">Carnivore</a>.
            </p>
            <p>
              Prices from <a href="https://poe.ninja" className="underline hover:text-zinc-300 transition-colors">poe.ninja</a>
              {' '}&bull;{' '}
              <a href="https://github.com/Siveran/siveran.github.io" className="underline hover:text-zinc-300 transition-colors">Source Code</a>
              {' '}&bull;{' '}CC0 2026
            </p>
            <div className="mt-3 pt-3 border-t border-zinc-800">
              <Link to="/privacy" className="text-amber-400 hover:text-amber-300 transition-colors">
                Privacy & Open Source Credits
              </Link>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
