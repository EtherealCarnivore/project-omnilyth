/**
 * Poe2BuildsIndex.jsx — /poe2/builds, the creator builds page.
 *
 * Built for one creator (FEATURED_CREATORS.poe2). Three sections from
 * buildSections(): builds made for the current patch (newest first), builds
 * made for earlier patches (newest first, collapsed once there are more
 * than six) and the official reference build. Earlier-patch builds stay
 * listed because each one is its own search-indexed page.
 */
import { FEATURED_CREATORS } from '../config/featuredCreators';
import { buildSections } from '../data/builds';
import { trackClick } from '../hooks/usePageAnalytics';
import Poe2BuildCard from './Poe2BuildCard';

const COLLAPSE_EARLIER_AFTER = 6;

const CODE = 'text-zinc-300 text-[0.85em] px-1 py-0.5 rounded bg-zinc-900/80 border border-white/[0.04]';

function Grid({ builds, stale = false }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {builds.map((b) => (
        <Poe2BuildCard key={b.slug} build={b} stale={stale} />
      ))}
    </div>
  );
}

function SectionHeading({ id, title, count, children }) {
  return (
    <div className="space-y-1">
      <h2 id={id} className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">
        {title}
        {count > 0 && <span className="ml-2 text-zinc-500 font-normal">{count}</span>}
      </h2>
      {children && <p className="text-xs text-zinc-500 max-w-2xl">{children}</p>}
    </div>
  );
}

export default function Poe2BuildsIndex() {
  const creator = FEATURED_CREATORS.poe2;
  const name = creator?.name || 'the creator';
  const { current, earlier, reference } = buildSections();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-2xl font-bold text-zinc-100">Creator builds</h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          Path of Exile 2 builds by {name}. Each one has a video walkthrough on YouTube and the full
          guide (gear, passive tree and gems) on Mobalytics.
        </p>
        {creator?.subscribeUrl && (
          <a
            href={creator.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick('yt-subscribe', 'builds-index')}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-md bg-red-600 hover:bg-red-500 text-white text-sm font-semibold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/60"
          >
            Subscribe to {name} on YouTube
          </a>
        )}
      </header>

      <section aria-labelledby="builds-current" className="space-y-3">
        <SectionHeading id="builds-current" title="Latest builds" count={current.length} />
        {current.length > 0 ? (
          <Grid builds={current} />
        ) : (
          <p className="rounded-lg border border-dashed border-white/[0.08] bg-zinc-900/40 p-4 text-sm text-zinc-400">
            New builds appear here as {name} publishes them.
          </p>
        )}
      </section>

      {earlier.length > 0 && (
        <section aria-labelledby="builds-earlier" className="space-y-3">
          <SectionHeading id="builds-earlier" title="Made for earlier patches" count={earlier.length}>
            Some skills, passives or items may have changed since. They still work as a starting point on Standard.
          </SectionHeading>
          {earlier.length > COLLAPSE_EARLIER_AFTER ? (
            <details className="group">
              <summary className="cursor-pointer inline-flex items-center min-h-11 text-sm text-zinc-400 hover:text-zinc-200">
                Show {earlier.length} builds made for earlier patches
              </summary>
              <div className="pt-3">
                <Grid builds={earlier} stale />
              </div>
            </details>
          ) : (
            <Grid builds={earlier} stale />
          )}
        </section>
      )}

      {reference.length > 0 && (
        <section aria-labelledby="builds-reference" className="space-y-3">
          <SectionHeading id="builds-reference" title="Reference build">
            GGG&apos;s example of the official <code className={CODE}>.build</code> file format. Drop a{' '}
            <code className={CODE}>.build</code> file into{' '}
            <code className={CODE}>Documents/My Games/Path of Exile 2/BuildPlanner/</code> to load it in-game.
          </SectionHeading>
          <Grid builds={reference} />
        </section>
      )}
    </div>
  );
}
