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

/** A page-with-lines icon for builds that have a written guide but no video. */
function GuideIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v13H7z M14 3v5h5 M10 12h6 M10 16h6" />
    </svg>
  );
}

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
  // "New" while the newest current build is under a week old.
  const newest = current.reduce((d, b) => (b.addedAt && b.addedAt > d ? b.addedAt : d), '');
  const fresh = !!newest && Date.now() - Date.parse(newest) < 7 * 24 * 60 * 60 * 1000;
  return (
    <div className="border-t border-white/5 px-3 py-2 space-y-0.5">
      <div className="px-2 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
        Creator builds
      </div>
      {build && (
        <Link
          to={`/poe2/builds/${build.slug}`}
          onClick={() => trackClick('featured-build', 'sidebar', build.slug)}
          className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] motion-safe:transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
        >
          {build.videoId ? (
            <img
              src={`https://i.ytimg.com/vi/${build.videoId}/mqdefault.jpg`}
              alt=""
              loading="lazy"
              className="w-14 aspect-video rounded-md object-cover shrink-0 bg-zinc-800 border border-white/[0.08]"
            />
          ) : (
            <span className="w-8 h-8 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shrink-0" aria-hidden="true">
              <GuideIcon className="w-4 h-4" />
            </span>
          )}
          <span className="flex-1 min-w-0">
            <span className="block text-zinc-200 font-medium text-sm truncate group-hover:text-white">{build.title}</span>
            <span className="block text-zinc-500 text-[10px] truncate">
              {build.leagueStart ? 'League start' : 'Build'} · PoE 2 {build.patch}{build.creator?.name ? ` · ${build.creator.name}` : ''}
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
        aria-label={`All builds${total > 1 ? ` (${total})` : ''}${fresh ? ', new build added' : ''}`}
        className="group relative mt-1.5 flex items-center gap-2.5 min-h-11 px-3 rounded-lg overflow-hidden border border-cyan-400/30 bg-gradient-to-r from-cyan-500/15 via-cyan-500/[0.06] to-red-500/15 hover:border-cyan-300/60 hover:from-cyan-500/25 hover:to-red-500/25 hover:shadow-[0_0_18px_-4px_rgba(34,211,238,0.55)] motion-safe:transition-all motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
      >
        {/* Light sweep across the button on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 motion-safe:group-hover:translate-x-[300%] motion-safe:transition-transform motion-safe:duration-700"
        />
        <span aria-hidden="true" className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5 shrink-0">
          <span className="rounded-[2px] bg-cyan-300/90" />
          <span className="rounded-[2px] bg-cyan-300/50" />
          <span className="rounded-[2px] bg-red-400/60" />
          <span className="rounded-[2px] bg-cyan-300/90" />
        </span>
        <span className="flex-1 min-w-0 text-sm font-semibold text-cyan-50 group-hover:text-white truncate">All builds</span>
        {fresh && (
          <span className="shrink-0 px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-bold uppercase tracking-wider">
            New
          </span>
        )}
        {total > 1 && (
          <span className="shrink-0 min-w-5 px-1.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-100 text-[10px] font-bold text-center tabular-nums">
            {total}
          </span>
        )}
        <span aria-hidden="true" className="shrink-0 text-cyan-300 group-hover:text-white motion-safe:transition-transform group-hover:translate-x-0.5">
          →
        </span>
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
            {build.videoId ? (
              <img
                src={`https://i.ytimg.com/vi/${build.videoId}/mqdefault.jpg`}
                alt=""
                loading="lazy"
                className="w-24 aspect-video rounded-md object-cover shrink-0 bg-zinc-800"
              />
            ) : (
              <span className="w-24 aspect-video rounded-md shrink-0 bg-gradient-to-br from-cyan-950/70 to-zinc-900 border border-cyan-500/20 text-cyan-300 flex items-center justify-center" aria-hidden="true">
                <GuideIcon className="w-6 h-6" />
              </span>
            )}
            <span className="flex-1 min-w-0">
              <span className="block text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                {creator?.name ? `${creator.name}'s ${build.leagueStart ? 'league start build' : 'build'}` : 'Creator build'} · PoE 2 {build.patch}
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
