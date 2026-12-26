/**
 * NotFoundPage — real 404 surface, replacing the soft-404 catch-all that
 * used to render <HomePage /> for any unrecognised path. Crawlers read the
 * actual content here instead of getting a homepage clone with a wrong URL.
 *
 * RouteHead automatically emits a `noindex` meta for any pathname not in
 * the seoMeta table (see src/lib/seoMeta.js → resolveMeta).
 */
import { Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { modulesForGame } from '../modules/registry';

const LINK_CLASS = 'text-xs text-zinc-400 hover:text-zinc-200 transition-colors';

// PoE 1 has hand-written category overview routes in App.jsx; PoE 2 has none
// (the overview pages filter on PoE 1 categories/subcategories and render empty
// for PoE 2), so its links come straight from the registry — every entry there
// is a wired route, so none of these can 404.
const POE1_LINKS = [
  { to: '/crafting', label: 'Crafting' },
  { to: '/atlas', label: 'Atlas' },
  { to: '/build', label: 'Build' },
  { to: '/leveling', label: 'Leveling' },
  { to: '/library', label: 'Regex Library' },
];
const POE2_LINKS = modulesForGame('poe2')
  .filter(m => !m.external && !m.wip && !m.retired && !m.requiresAuth)
  .map(m => ({ to: m.route, label: m.title }));

export default function NotFoundPage() {
  const location = useLocation();
  const { game, setGame } = useGame();
  // A /poe2/... miss is unambiguously PoE 2, whatever the stored game says;
  // any other miss follows the active game.
  const isPoe2 = /^\/poe2(\/|$)/.test(location.pathname) || game === 'poe2';
  const links = isPoe2 ? POE2_LINKS : POE1_LINKS;
  // A /poe2/... miss with PoE 1 stored: switch to PoE 2 only when the user
  // follows a link (never on load — a typo shouldn't change their game), so
  // the destination doesn't open in the wrong game.
  const onFollow = isPoe2 && game !== 'poe2' ? () => setGame('poe2') : undefined;
  return (
    <div className="max-w-2xl mx-auto pt-12 pb-20 text-center space-y-6">
      <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold">
        404 · Path not found
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
        That route isn't a tool.
      </h1>
      <p className="text-sm text-zinc-400 leading-relaxed">
        Either the URL has a typo, or the tool you're looking for has been moved or
        retired. Try the homepage, or one of the {isPoe2 ? 'PoE 2 tools' : 'category overviews'} below.
      </p>
      <p className="text-xs text-zinc-600 font-mono break-all">
        {location.pathname}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <Link
          to={isPoe2 ? '/poe2' : '/'}
          onClick={onFollow}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-200 text-sm font-medium motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          Home
        </Link>
        {links.map((l, i) => (
          <Fragment key={l.to}>
            {i > 0 && <span className="text-zinc-700">·</span>}
            <Link to={l.to} onClick={onFollow} className={LINK_CLASS}>{l.label}</Link>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
