/*
 * Sidebar.jsx — Navigation UI with collapsible categories, pinned modules,
 * search filtering, and planned features section.
 */
import { useState, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { getModuleTree, modulesForGame } from '../modules/registry';
import { usePinned } from '../contexts/PinnedContext';
import { useLevelingMode } from '../contexts/LevelingModeContext';
import { useGame } from '../contexts/GameContext';
import { useAuth, canSeeModule } from '../contexts/AuthContext';
import YouTubeCard from '../components/YouTubeCard';

const CATEGORY_ROUTES = {
  'Crafting': '/crafting',
  'Atlas': '/atlas',
  'Jewels': '/build',
  'Leveling': '/leveling',
};

const PLANNED_FEATURES = ['Passive Planner', 'Stash Valuation', 'Seed Finder'];

// A tool set this small is shown as one flat list: no category headers, no search.
const FLAT_NAV_MAX = 10;

function PinButton({ isPinned, onClick, label }) {
  return (
    <button
      onClick={onClick}
      title={isPinned ? 'Unpin' : 'Pin to top'}
      aria-label={isPinned ? `Unpin ${label}` : `Pin ${label} to top`}
      aria-pressed={isPinned}
      className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded transition-all ${
        isPinned
          ? 'text-amber-400 opacity-100'
          : 'text-zinc-500 group-hover:opacity-100 hover:text-zinc-300'
      }`}
    >
      <svg aria-hidden="true" className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
        <path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1-.707.707l-.71-.71-3.18 3.18a5.5 5.5 0 0 1-1.062 3.044l-.216.27a.5.5 0 0 1-.764.02L6.17 10.106l-3.64 3.647a.5.5 0 1 1-.707-.707l3.64-3.647L3.24 7.176a.5.5 0 0 1 .02-.764l.27-.216a5.5 5.5 0 0 1 3.044-1.062l3.18-3.18-.71-.71a.5.5 0 0 1 .146-.854l.636-.318z" />
      </svg>
    </button>
  );
}

function SidebarLink({ mod, onClose, isPinned, onTogglePin, title = mod.title }) {
  if (mod.external) {
    return (
      <div className="group flex items-stretch">
        <a
          href={mod.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="flex-1 flex min-h-11 items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-150 text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]"
        >
          {mod.title}
          <span className="sr-only">(opens in a new tab)</span>
          <svg aria-hidden="true" className="w-3 h-3 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
        <PinButton isPinned={isPinned} onClick={onTogglePin} label={mod.title} />
      </div>
    );
  }

  // `retired` differs from `wip`: wip is still navigable (it's coming back),
  // retired models a mechanic the game deleted, so there is nothing to go to.
  // Rendered as a non-interactive div — no NavLink, no pin, not tabbable.
  // The route stays registered so existing bookmarks land on the explanation
  // page rather than a 404.
  if (mod.retired) {
    return (
      <div
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-zinc-500 cursor-not-allowed select-none"
        aria-disabled="true"
        title={mod.retiredReason || 'Removed from the game — no longer craftable'}
      >
        <span className="flex-1 line-through decoration-zinc-700">{mod.title}</span>
        <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-700/20 border border-zinc-600/30 text-zinc-500">
          3.29
        </span>
      </div>
    );
  }

  if (mod.wip) {
    return (
      <div className="group flex items-stretch">
        <NavLink
          to={mod.route}
          onClick={onClose}
          title="Being rebuilt — placeholder page only"
          className={({ isActive }) => `
            flex-1 flex min-h-11 items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-150
            ${isActive
              ? 'text-amber-400/80 bg-amber-400/5'
              : 'text-zinc-500 hover:text-zinc-400 hover:bg-white/[0.02]'
            }
          `}
        >
          <span className="flex-1">{mod.title}</span>
          <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400/70">
            WIP
          </span>
        </NavLink>
        <PinButton isPinned={isPinned} onClick={onTogglePin} label={mod.title} />
      </div>
    );
  }

  return (
    <div className="group flex items-stretch">
      <NavLink
        to={mod.route}
        onClick={onClose}
        className={({ isActive }) => `
          flex-1 flex min-h-11 items-center px-3 py-1.5 rounded-lg text-sm transition-all duration-150
          ${isActive
            ? 'text-sky-400 bg-sky-400/10 font-medium'
            : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
          }
        `}
      >
        {title}
      </NavLink>
      <PinButton isPinned={isPinned} onClick={onTogglePin} label={mod.title} />
    </div>
  );
}

export default function Sidebar({ open, onClose }) {
  const [search, setSearch] = useState('');
  const [collapsed, setCollapsed] = useState({});
  const { pinnedIds, togglePin, isPinned } = usePinned();
  const { isActive: isLevelingMode, enterLevelingMode } = useLevelingMode();
  const { game } = useGame();
  const { isAuthed, isAdmin, user, logout } = useAuth();

  const inGameModules = useMemo(
    () => modulesForGame(game).filter(m => canSeeModule(m, { isAuthed, isAdmin })),
    [game, isAuthed, isAdmin]
  );

  const flatNav = inGameModules.length <= FLAT_NAV_MAX;

  // The flat list, with tools that share a `navGroup` gathered under one
  // heading at the place of the first of them.
  const flatItems = useMemo(() => {
    const items = [];
    const groups = new Map();
    for (const mod of inGameModules) {
      if (!mod.navGroup) {
        items.push({ mod });
      } else if (groups.has(mod.navGroup)) {
        groups.get(mod.navGroup).push(mod);
      } else {
        groups.set(mod.navGroup, [mod]);
        items.push({ group: mod.navGroup, mods: groups.get(mod.navGroup) });
      }
    }
    return items;
  }, [inGameModules]);

  // Hide requiresAuth entries from the grouped nav until signed in.
  const tree = useMemo(() => {
    const auth = { isAuthed, isAdmin };
    const full = getModuleTree(game);
    const out = {};
    for (const [cat, subs] of Object.entries(full)) {
      for (const [sub, mods] of Object.entries(subs)) {
        const vis = mods.filter(m => canSeeModule(m, auth));
        if (vis.length) {
          if (!out[cat]) out[cat] = {};
          out[cat][sub] = vis;
        }
      }
    }
    return out;
  }, [game, isAuthed, isAdmin]);

  // Pins are dropped if the pinned tool isn't available in the current game.
  // PinnedContext stores raw IDs that can be from either game; here we only
  // surface ones that exist in the current game's tool set.
  const pinnedModules = useMemo(
    () => pinnedIds.map(id => inGameModules.find(m => m.id === id)).filter(Boolean),
    [pinnedIds, inGameModules]
  );

  // Case-insensitive search because JavaScript doesn't believe in enums or proper search indices
  const filtered = search
    ? inGameModules.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase()) ||
        m.subcategory.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  function toggleCategory(cat) {
    setCollapsed(prev => {
      const current = cat in prev ? prev[cat] : !!CATEGORY_ROUTES[cat];
      return { ...prev, [cat]: !current };
    });
  }

  // All categories expanded by default for discoverability.
  // Users can collapse them manually via the chevron.
  function isCategoryCollapsed(category) {
    if (category in collapsed) return collapsed[category];
    return false;
  }

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="app-sidebar"
        aria-label="Tool navigation"
        className={`
        fixed top-0 left-0 bottom-0 w-64 bg-zinc-950/95 backdrop-blur-xl border-r border-white/5 z-50
        flex flex-col motion-safe:transition-transform motion-safe:duration-300 ease-out
        lg:translate-x-0 lg:static lg:z-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand text */}
        <div className="px-5 pt-5 pb-3">
          <NavLink to={game === 'poe2' ? '/poe2' : '/'} onClick={onClose} className="block">
            <h1 className="text-lg font-bold text-zinc-100 tracking-tight">Project Omnilyth</h1>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 mt-0.5">{game === 'poe2' ? 'Path of Exile 2 Toolkit' : 'PoE Toolkit'}</p>
          </NavLink>
        </div>

        {/* Search */}
        {!flatNav && <div className="px-3 py-3">
          <div className="relative">
            <svg aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tools..."
              aria-label="Search tools"
              className="w-full min-h-11 bg-zinc-900/80 border border-white/[0.10] rounded-lg text-sm py-2 pl-9 pr-3 text-zinc-300 placeholder:text-zinc-400 outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 focus:border-sky-400/30 transition-colors"
            />
          </div>
        </div>}

        {/* Nav */}
        <nav className={`flex-1 overflow-y-auto px-3 pb-3 space-y-1 ${flatNav ? 'pt-2' : ''}`}>

          {/* Pinned section */}
          {!filtered && pinnedModules.length > 0 && (
            <div className="mb-1">
              <div className="px-3 py-2 text-[11px] uppercase tracking-wider text-amber-500/70 font-semibold flex items-center gap-1.5">
                <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1-.707.707l-.71-.71-3.18 3.18a5.5 5.5 0 0 1-1.062 3.044l-.216.27a.5.5 0 0 1-.764.02L6.17 10.106l-3.64 3.647a.5.5 0 1 1-.707-.707l3.64-3.647L3.24 7.176a.5.5 0 0 1 .02-.764l.27-.216a5.5 5.5 0 0 1 3.044-1.062l3.18-3.18-.71-.71a.5.5 0 0 1 .146-.854l.636-.318z" />
                </svg>
                Pinned
              </div>
              {pinnedModules.map(mod => (
                <div key={mod.id} className="ml-2">
                  <SidebarLink
                    mod={mod}
                    onClose={onClose}
                    isPinned={true}
                    onTogglePin={() => togglePin(mod.id)}
                  />
                </div>
              ))}
              <div className="mx-3 my-2 border-t border-white/5" />
            </div>
          )}

          {filtered ? (
            /* Search results */
            filtered.map(mod => (
              <div key={mod.id} className="ml-0">
                <SidebarLink
                  mod={mod}
                  onClose={onClose}
                  isPinned={isPinned(mod.id)}
                  onTogglePin={() => togglePin(mod.id)}
                />
              </div>
            ))
          ) : flatNav ? (
            flatItems.map(({ mod, group, mods }) => (
              mod ? (
                <SidebarLink
                  key={mod.id}
                  mod={mod}
                  onClose={onClose}
                  isPinned={isPinned(mod.id)}
                  onTogglePin={() => togglePin(mod.id)}
                />
              ) : (
                <div key={group}>
                  <button
                    onClick={() => toggleCategory(group)}
                    aria-expanded={!isCategoryCollapsed(group)}
                    aria-controls={`sidebar-group-${group}`}
                    className="w-full min-h-11 flex items-center justify-between px-3 py-1.5 rounded-lg text-sm text-zinc-300 font-medium hover:text-zinc-100 hover:bg-white/[0.04] transition-colors"
                  >
                    {group}
                    <svg
                      aria-hidden="true"
                      className={`w-3 h-3 text-zinc-500 transition-transform duration-200 ${isCategoryCollapsed(group) ? '' : 'rotate-90'}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  {!isCategoryCollapsed(group) && (
                    <div id={`sidebar-group-${group}`} className="ml-3 pl-2 border-l border-white/[0.06]">
                      {mods.map(m => (
                        <SidebarLink
                          key={m.id}
                          mod={m}
                          title={m.navTitle}
                          onClose={onClose}
                          isPinned={isPinned(m.id)}
                          onTogglePin={() => togglePin(m.id)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )
            ))
          ) : (
            /* Grouped navigation */
            Object.entries(tree).map(([category, subcategories]) => (
              <div key={category}>
                <button
                  onClick={() => toggleCategory(category)}
                  aria-expanded={!isCategoryCollapsed(category)}
                  aria-controls={`sidebar-cat-${category}`}
                  className="w-full min-h-11 flex items-center justify-between px-3 py-2 text-[11px] uppercase tracking-wider text-zinc-400 font-semibold hover:text-zinc-200 transition-colors"
                >
                  {category}
                  <svg
                    aria-hidden="true"
                    className={`w-3 h-3 transition-transform duration-200 ${isCategoryCollapsed(category) ? '' : 'rotate-90'}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {!isCategoryCollapsed(category) && (
                  <div id={`sidebar-cat-${category}`}>
                    {/* Special Leveling Mode Entry Button */}
                    {/* PoE 1 only: in PoE 2 it would repeat the Leveling Mode link below. */}
                    {category === 'Leveling' && game === 'poe1' && !isLevelingMode && (
                      <div className="mb-2 ml-2">
                        <NavLink
                          to={game === 'poe2' ? '/poe2/leveling/mode' : '/leveling/mode'}
                          onClick={() => {
                            // PoE 2 leveling is a self-contained fullWidth page; the focused
                            // LevelingSidebar shell is PoE 1-only (its links, trials tracker,
                            // and tips are all PoE 1), so PoE 2 navigates without swapping chrome.
                            if (game !== 'poe2') enterLevelingMode();
                            onClose();
                          }}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
                            game === 'poe2'
                              ? 'bg-gradient-to-r from-cyan-500/10 to-cyan-600/5 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/40'
                              : 'bg-gradient-to-r from-teal-500/10 to-teal-600/5 border border-teal-500/20 text-teal-400 hover:bg-teal-500/20 hover:border-teal-500/40'
                          }`}
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                          </svg>
                          <span>Enter Leveling Mode</span>
                          <span className={game === 'poe2' ? 'text-cyan-400' : 'text-teal-400'}>✨</span>
                        </NavLink>
                      </div>
                    )}

                    {Object.entries(subcategories).map(([sub, mods]) => (
                      <div key={sub} className="mb-1">
                        <div className="px-3 py-1 text-[10px] uppercase tracking-wider text-zinc-500">
                          {sub}
                        </div>
                        {mods.map(mod => (
                          <div key={mod.id} className="ml-2">
                            <SidebarLink
                              mod={mod}
                              onClose={onClose}
                              isPinned={isPinned(mod.id)}
                              onTogglePin={() => togglePin(mod.id)}
                            />
                          </div>
                        ))}
                      </div>
                    ))}

                    {/* View all link to category overview page */}
                    {game === 'poe1' && CATEGORY_ROUTES[category] && (
                      <NavLink
                        to={CATEGORY_ROUTES[category]}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex min-h-11 items-center ml-2 px-3 mb-1 rounded-lg text-xs transition-all duration-150 ${
                            isActive
                              ? 'text-sky-400'
                              : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                          }`
                        }
                      >
                        View all →
                      </NavLink>
                    )}
                  </div>
                )}
              </div>
            ))
          )}

          {/* Planned Features (a PoE 1 list) */}
          {!filtered && game === 'poe1' && (
            <div className="pt-4 border-t border-white/5 mt-4">
              <div className="px-3 py-2 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                Planned Features
              </div>
              {PLANNED_FEATURES.map(item => (
                <div
                  key={item}
                  className="px-3 py-1.5 ml-2 text-sm text-zinc-500 flex items-center gap-2"
                  aria-disabled="true"
                >
                  {item}
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800/60 border border-white/5 text-zinc-500">
                    Planned
                  </span>
                </div>
              ))}
            </div>
          )}
        </nav>

        {/* Featured build + creator: on every page, below the tools */}
        <YouTubeCard variant="sidebar" />

        {/* Footer */}
        <div className="border-t border-white/5 px-4 py-3 space-y-1">
          <NavLink
            to="/privacy"
            onClick={onClose}
            className={({ isActive }) =>
              `block text-center text-[10px] transition-colors ${
                isActive ? 'text-sky-400' : 'text-zinc-500 hover:text-zinc-300'
              }`
            }
          >
            About, Privacy & Legal
          </NavLink>
          <div className="text-center">
            <span className="text-[10px] text-zinc-500">EtherealCarnivore</span>
          </div>
          {isAuthed && (
            <div className="text-center">
              <span className="text-[10px] text-zinc-500">{user.username} · </span>
              <button onClick={logout} className="text-[10px] text-cyan-400/80 hover:text-cyan-300">
                Log out
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
