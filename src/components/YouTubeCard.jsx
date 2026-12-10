/**
 * YouTubeCard.jsx — the creator + creator build slot, two variants.
 *
 * variant="sidebar": pinned at the top of the sidebar on every page, under
 * "Creator builds". A build row (to /poe2/builds/<slug>, shown in both games
 * and labelled PoE 2), a compact creator row (to YouTube) and an
 * "All builds" link to /poe2/builds.
 *
 * variant="dashboard" (default): big creator card with banner, avatar,
 * handle and Subscribe pill, wrapped in the signature runic framing
 * (`ᛃ IV ᛃ` / `❤️`), plus a build tile under it. Mounted on both
 * home pages.
 *
 * The build shown is spotlightBuild(): the owner's pin, otherwise the newest
 * build made for the current patch; never one made for an earlier patch, so
 * the build row is left out until a current one exists.
 *
 * One slot for one creator: the build and the creator card never render as
 * two separate promos. Every link reports a click to the cookieless page
 * statistics (trackClick).
 *
 * Game-aware via useGame() + src/config/featuredCreators.js. When the
 * active game's creator is null, the creator part renders nothing.
 */
import { Link } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { FEATURED_CREATORS } from '../config/featuredCreators';
import { buildSections, spotlightBuild } from '../data/builds';
import { trackClick } from '../hooks/usePageAnalytics';

function avatarFallback(creator) {
  return (e) => {
    const parent = e.target.parentElement;
    e.target.style.display = 'none';
    const fb = document.createElement('div');
    fb.className = 'w-full h-full flex items-center justify-center font-bold text-red-400 bg-zinc-800/60';
    fb.textContent = creator.name[0];
    parent.appendChild(fb);
  };
}

export default function YouTubeCard({ variant = 'dashboard' }) {
  const { game } = useGame();
  const creator = FEATURED_CREATORS[game];
  const build = spotlightBuild();
  if (!creator && !build) return null;

  if (variant === 'sidebar') return <SidebarSlot creator={creator} build={build} />;
  return <DashboardTile creator={creator} build={build} />;
}

function SidebarSlot({ creator, build }) {
  const { current, earlier } = buildSections();
  const total = current.length + earlier.length;
  return (
    <div className="border-b border-white/5 px-3 py-2 space-y-0.5">
      <div className="px-2 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
        Creator builds
      </div>
      {build && (
        <Link
          to={`/poe2/builds/${build.slug}`}
          onClick={() => trackClick('featured-build', 'sidebar', build.slug)}
          className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] motion-safe:transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
        >
          <span className="w-8 h-8 rounded-md bg-red-600/20 border border-red-500/30 text-red-300 flex items-center justify-center text-xs shrink-0" aria-hidden="true">
            ▶
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-zinc-200 font-medium text-sm truncate group-hover:text-white">{build.title}</span>
            <span className="block text-zinc-500 text-[10px] truncate">
              Build · PoE 2 {build.patch}{build.creator?.name ? ` · ${build.creator.name}` : ''}
            </span>
          </span>
        </Link>
      )}
      {creator && (
        <a
          href={creator.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackClick('yt-channel', 'sidebar')}
          aria-label={`${creator.name} on YouTube — opens in a new tab`}
          className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] motion-safe:transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/50"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-800/60 shrink-0">
            <img
              src={creator.avatar}
              alt=""
              className="w-full h-full object-cover"
              onError={avatarFallback(creator)}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-zinc-200 font-medium text-sm truncate">{creator.name}</p>
            <p className="text-zinc-500 text-[10px] truncate">{creator.handle}</p>
          </div>
          <svg
            className="w-3 h-3 text-zinc-600 group-hover:text-red-400 motion-safe:transition-colors shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      )}
      <Link
        to="/poe2/builds"
        onClick={() => trackClick('builds-index', 'sidebar')}
        className="flex items-center min-h-8 px-2 rounded-lg text-xs text-zinc-400 hover:text-cyan-300 hover:bg-white/[0.04] motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
      >
        {total > 1 ? `All builds (${total}) →` : 'All builds →'}
      </Link>
    </div>
  );
}

function DashboardTile({ creator, build }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-1">
        <span className="text-red-500/70" aria-hidden="true">▶</span>
        <h2 className="text-xs font-semibold text-red-500/70 uppercase tracking-widest">
          Featured Creator
        </h2>
      </div>
      <div className="max-w-md mx-auto space-y-3">
        <p className="text-2xl text-center" aria-hidden="true">ᛃ IV ᛃ</p>
        {creator && (
          <a
            href={creator.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick('yt-channel', 'dashboard')}
            aria-label={`${creator.name} on YouTube — opens in a new tab`}
            className="block rounded-2xl overflow-hidden border border-white/[0.08] bg-zinc-900/40 hover:border-red-500/40 motion-safe:transition-all motion-safe:duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            {/* Banner */}
            <div className="h-20 sm:h-24 overflow-hidden bg-gradient-to-r from-red-900/40 via-zinc-900/40 to-red-900/40">
              <img
                src={creator.banner}
                alt=""
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>

            {/* Profile section */}
            <div className="px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-800/60 shrink-0">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-full h-full object-cover"
                  onError={avatarFallback(creator)}
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-zinc-100 font-semibold text-sm truncate">{creator.name}</p>
                <p className="text-zinc-400 text-xs">{creator.handle}</p>
              </div>

              <span className="shrink-0 px-3 py-1.5 rounded-full bg-red-600 text-white text-xs font-semibold group-hover:bg-red-500 motion-safe:transition-colors">
                Subscribe
              </span>
            </div>
          </a>
        )}
        {build && (
          <Link
            to={`/poe2/builds/${build.slug}`}
            onClick={() => trackClick('featured-build', 'dashboard', build.slug)}
            className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-zinc-900/40 hover:border-cyan-500/40 p-2 motion-safe:transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
          >
            {build.videoId && (
              <img
                src={`https://i.ytimg.com/vi/${build.videoId}/mqdefault.jpg`}
                alt=""
                loading="lazy"
                className="w-24 aspect-video rounded-md object-cover shrink-0 bg-zinc-800"
              />
            )}
            <span className="flex-1 min-w-0">
              <span className="block text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                {creator?.name ? `${creator.name}'s build` : 'Creator build'} · PoE 2 {build.patch}
              </span>
              <span className="block text-zinc-100 font-semibold text-sm truncate group-hover:text-cyan-300">
                {build.title}
              </span>
            </span>
            <span className="text-zinc-500 group-hover:text-cyan-300 shrink-0 pr-1" aria-hidden="true">→</span>
          </Link>
        )}
        <p className="text-2xl text-center" aria-hidden="true">❤️</p>
      </div>
    </div>
  );
}
