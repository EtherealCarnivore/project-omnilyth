/**
 * Poe2BuildDetail.jsx — /poe2/builds/:slug detail page body.
 *
 * Creator builds lead with the video and the creator: the thumbnail opens
 * the video on YouTube (no embedded player, so no YouTube scripts or
 * cookies load here), Subscribe is the main button, the Mobalytics guide
 * the second. A build without a video (a guide-only league starter) leads
 * with the guide instead; adding a video later swaps the hero, same URL. Every outbound link reports a click to the cookieless page
 * statistics (trackClick).
 *
 * The .build download shows greyed out while `buildFile` is null (the
 * format is on hold until 1.0). The patch badge reads cyan "PoE 2 · <patch>"
 * while current; after `staleAfter` (isStale) it turns amber "Made for
 * <patch>", matching the list card, and a notice says the build was made
 * for an earlier patch.
 *
 * BuildDetailView renders a build record and is also the creator portal's
 * editor preview (inside its own MemoryRouter); the default export is the
 * route wrapper that looks the build up by slug.
 */
import { useParams, Link, Navigate } from 'react-router-dom';
import { getBuildBySlug, isStale } from '../data/builds';
import { trackClick } from '../hooks/usePageAnalytics';

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' };

function VideoThumbnail({ videoId, title, slug }) {
  const href = `https://www.youtube.com/watch?v=${videoId}`;
  return (
    <a
      href={href}
      {...EXTERNAL}
      onClick={() => trackClick('yt-video', 'build-page', slug)}
      aria-label={`Watch "${title}" on YouTube (opens in a new tab)`}
      className="group relative block aspect-video w-full rounded-lg overflow-hidden border border-white/[0.06] bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/60"
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
        alt=""
        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 motion-safe:transition-opacity"
        onError={(e) => {
          // Not every video has a max-resolution thumbnail.
          if (!e.currentTarget.src.endsWith('/hqdefault.jpg')) {
            e.currentTarget.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
          }
        }}
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 motion-safe:transition-colors">
        <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 group-hover:bg-red-500 text-white text-sm font-semibold shadow-lg motion-safe:transition-colors">
          <span aria-hidden="true">▶</span> Watch on YouTube
        </span>
      </span>
    </a>
  );
}

function GuideHero({ guides, slug }) {
  const [main, ...more] = guides.filter((g) => g.kind === 'mobalytics');
  if (!main) return null;
  return (
    <section className="rounded-lg border border-cyan-500/30 bg-gradient-to-br from-cyan-950/40 to-zinc-900/60 p-5 space-y-3">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-zinc-100 uppercase tracking-wide">Full guide</h2>
        <p className="text-sm text-zinc-400">Gear, passive tree and gem setup, step by step on Mobalytics.</p>
      </div>
      <a
        href={main.url}
        {...EXTERNAL}
        onClick={() => trackClick('mob-guide', 'build-page', slug)}
        className="flex items-center justify-center gap-2 w-full min-h-12 px-4 rounded-md bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-sm font-bold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
      >
        Read the full guide on Mobalytics ↗
      </a>
      {more.length > 0 && (
        <ul className="space-y-1 text-sm">
          {more.map((g, i) => (
            <li key={g.url}>
              <a
                href={g.url}
                {...EXTERNAL}
                onClick={() => trackClick('mob-guide', 'build-page', slug)}
                className="text-cyan-300 hover:text-cyan-200 underline decoration-cyan-800 underline-offset-2"
              >
                Guide part {i + 2} on Mobalytics ↗
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function CreatorBlock({ creator, guides, slug, guideShown = false }) {
  const mobalyticsGuide = guideShown ? null : guides?.find((g) => g.kind === 'mobalytics');
  return (
    <section className="bg-zinc-900/60 backdrop-blur-sm border border-white/[0.06] rounded-lg p-4 space-y-4">
      <div className="flex items-center gap-3">
        {creator.avatar && (
          <img src={creator.avatar} alt="" className="w-11 h-11 rounded-full object-cover bg-zinc-800 shrink-0" />
        )}
        <div className="min-w-0">
          <p className="text-zinc-100 font-semibold">{creator.name}</p>
          <a
            href={creator.url}
            {...EXTERNAL}
            onClick={() => trackClick('yt-channel', 'build-page', slug)}
            className="text-xs text-zinc-400 hover:text-zinc-200 underline decoration-zinc-700 underline-offset-2"
          >
            {creator.handle} on YouTube
          </a>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        {creator.subscribeUrl && (
          <a
            href={creator.subscribeUrl}
            {...EXTERNAL}
            onClick={() => trackClick('yt-subscribe', 'build-page', slug)}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-md bg-red-600 hover:bg-red-500 text-white text-sm font-semibold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/60"
          >
            Subscribe on YouTube
          </a>
        )}
        {mobalyticsGuide && (
          <a
            href={mobalyticsGuide.url}
            {...EXTERNAL}
            onClick={() => trackClick('mob-guide', 'build-page', slug)}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-md bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/[0.08] text-zinc-100 text-sm font-semibold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
          >
            Read the guide on Mobalytics ↗
          </a>
        )}
      </div>

      {creator.mobalyticsProfileUrl && (
        <a
          href={creator.mobalyticsProfileUrl}
          {...EXTERNAL}
          onClick={() => trackClick('mob-profile', 'build-page', slug)}
          className="inline-block text-xs text-zinc-400 hover:text-zinc-200 underline decoration-zinc-700 underline-offset-2"
        >
          More builds by {creator.name} on Mobalytics →
        </a>
      )}
    </section>
  );
}

function DownloadSection({ build }) {
  if (!build.buildFile) {
    return (
      <section
        aria-disabled="true"
        className="bg-zinc-900/40 border border-white/[0.04] rounded-lg p-4 flex items-center justify-between gap-3 flex-wrap opacity-60"
      >
        <div className="space-y-0.5">
          <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wide">.build file</h2>
          <p className="text-xs text-zinc-500">This build's .build file isn't available yet.</p>
        </div>
        <span className="inline-flex items-center px-4 py-2 rounded-md bg-zinc-800/60 border border-white/[0.04] text-zinc-500 text-sm font-semibold cursor-not-allowed">
          ↓ Download .build
        </span>
      </section>
    );
  }

  return (
    <section className="bg-zinc-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg p-5 space-y-3">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-zinc-100 uppercase tracking-wide">.build file</h2>
          <p className="text-xs text-zinc-400">
            Drop the file in <code className="text-zinc-300 text-[0.95em] px-1 py-0.5 rounded bg-black/40 border border-white/[0.04]">Documents/My Games/Path of Exile 2/BuildPlanner/</code> to load it in-game.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/poe2/build/passive-tree?build=${build.slug}`}
            className="inline-flex items-center min-h-11 lg:min-h-0 gap-2 px-4 py-2 rounded-md bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-sm font-semibold transition-colors"
          >
            Open in planner
          </Link>
          <a
            href={build.buildFile}
            download
            className="inline-flex items-center min-h-11 lg:min-h-0 gap-2 px-4 py-2 rounded-md bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/[0.08] text-zinc-100 text-sm font-semibold transition-colors"
          >
            ↓ Download .build
          </a>
        </div>
      </div>
    </section>
  );
}

const TOOL_LINK =
  'px-3 py-1.5 rounded bg-zinc-900/60 border border-white/[0.06] hover:border-cyan-500/40 text-zinc-300 hover:text-cyan-300 transition-colors';

export default function Poe2BuildDetail() {
  const { slug } = useParams();
  const build = getBuildBySlug(slug);

  if (!build) {
    return <Navigate to="/poe2/builds" replace />;
  }
  return <BuildDetailView build={build} />;
}

export function BuildDetailView({ build }) {
  const isOfficial = build.creator?.kind === 'official';
  const isCreator = build.creator?.kind === 'creator';
  const stale = isStale(build);
  const guideHero = isCreator && !build.videoId && build.guides?.some((g) => g.kind === 'mobalytics');

  return (
    <div className="space-y-6 max-w-4xl">
      <Link
        to="/poe2/builds"
        className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors inline-flex items-center gap-1"
      >
        ← All builds
      </Link>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
          {build.patch && (
            <span
              className={`px-2 py-0.5 rounded ${stale ? 'bg-amber-500/20 text-amber-300' : 'bg-cyan-500/20 text-cyan-300'}`}
            >
              {stale ? `Made for ${build.patch}` : `PoE 2 · ${build.patch}`}
            </span>
          )}
          {build.leagueStart && !stale && (
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">League start</span>
          )}
          {build.featured && (
            <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-300">Featured</span>
          )}
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-zinc-100">{build.title}</h1>
          {build.subtitle && <p className="text-sm text-zinc-400">{build.subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[build.ascendancy, build.primarySkill, build.levelBand].filter(Boolean).map((t) => (
            <span key={t} className="px-2 py-0.5 rounded bg-zinc-800/80 border border-white/[0.04] text-zinc-300">
              {t}
            </span>
          ))}
          {!build.patch && (
            <>
              <span className="text-zinc-500">·</span>
              <span className="text-zinc-500">Verified against {build.lastVerifiedPatch}</span>
            </>
          )}
        </div>

        {!isCreator && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-zinc-500">by</span>
            <span className="text-zinc-300 font-medium">
              {build.creator?.name || 'Unknown'}
              {isOfficial && <span className="ml-1 text-[10px] uppercase tracking-widest text-zinc-500">Official</span>}
            </span>
          </div>
        )}
      </header>

      {stale && (
        <div role="note" className="rounded-lg border border-amber-500/40 bg-amber-950/30 p-3 text-sm text-amber-100/90">
          Made for PoE 2 {build.patch}. It hasn&apos;t been updated for the current patch yet, so some skills, passives or
          items may have changed. It still works as a starting point on Standard.
        </div>
      )}

      {build.videoId && <VideoThumbnail videoId={build.videoId} title={build.title} slug={build.slug} />}

      {guideHero && <GuideHero guides={build.guides} slug={build.slug} />}

      {isCreator && <CreatorBlock creator={build.creator} guides={build.guides} slug={build.slug} guideShown={guideHero} />}

      {build.summary?.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">Summary</h2>
          <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
            {build.summary.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>
      )}

      <DownloadSection build={build} />

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">Related tools</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          {isCreator && (
            <span
              aria-disabled="true"
              title="Coming soon"
              className="px-3 py-1.5 rounded bg-zinc-900/40 border border-white/[0.04] text-zinc-600 cursor-not-allowed"
            >
              Atlas tree · coming soon
            </span>
          )}
          <Link to="/poe2/build/anointing" className={TOOL_LINK}>Liquid Emotion Anointing →</Link>
          <Link to="/poe2/crafting/item-regex" className={TOOL_LINK}>Item Regex →</Link>
          <Link to="/poe2/atlas/waystone-regex" className={TOOL_LINK}>Waystone Mod Regex →</Link>
        </div>
      </section>

      {build.sourceUrl && (
        <p className="text-xs text-zinc-500 pt-2">
          Source:{' '}
          <a
            href={build.sourceUrl}
            {...EXTERNAL}
            className="text-zinc-400 hover:text-zinc-200 underline decoration-zinc-700 underline-offset-2 transition-colors"
          >
            {new URL(build.sourceUrl).hostname}
          </a>{' '}
          ↗
        </p>
      )}
    </div>
  );
}
