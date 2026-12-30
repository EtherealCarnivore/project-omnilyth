/*
 * Poe2HomePage.jsx — Path of Exile 2 landing page, and the site's front door
 * while PoE 2 is the default game (src/config/gameAvailability.js).
 *
 * Order is deliberate: what the site is, then the tools, then everything
 * else. A visitor should see something to click without scrolling.
 */
import { Link, useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import YouTubeCard from '../components/YouTubeCard';
import { isGameLegacy } from '../config/gameAvailability';

const TOOLS = [
  {
    to: '/poe2/crafting/item-regex',
    title: 'Item Regex',
    desc: 'Find gear by its mods, at vendors or in your stash. Ready-made leveling searches included.',
  },
  {
    to: '/poe2/atlas/waystone-regex',
    title: 'Waystone Mod Regex',
    desc: 'Find or avoid any waystone mod, filter by tier, drop chance, rarity and pack size, or paste a search to see what it does.',
  },
  {
    to: '/poe2/atlas/tablet-regex',
    title: 'Tablet Regex',
    desc: 'Find Precursor Tablets in your stash by type and by what they add to a map, or paste a search to see what it does.',
  },
  {
    to: '/poe2/build/passive-tree',
    title: 'Passive Tree Planner',
    desc: 'Plan a tree, or load a .build file and see its passives, skills and gear level by level.',
  },
  {
    to: '/poe2/build/anointing',
    title: 'Liquid Emotion Anointing',
    desc: 'Find the three Liquid Emotions for any passive tree notable, or work backwards from the emotions you have.',
  },
  {
    to: '/poe2/leveling/mode',
    title: 'Leveling Mode',
    desc: 'Campaign route with every permanent bonus pinned. Acts 1–4 so far; Acts 5 and 6 are still to come.',
  },
  {
    to: '/poe2/build/file-lint',
    title: 'Build File Checker',
    desc: 'Check a .build file for mistakes and see how its notes look in game.',
  },
  {
    to: '/poe2/builds',
    title: 'Builds',
    desc: 'Featured builds with downloadable .build files for the in-game planner.',
  },
  {
    to: '/library',
    title: 'Regex Library',
    desc: 'Suggested searches to copy, plus every pattern you have saved.',
  },
];

const ROADMAP = [
  { title: 'Atlas Tree Planner', desc: 'Plan and share allocations on the 1.0 Atlas passive tree.' },
  { title: 'Currency Divergence Tracker', desc: 'Week-over-week price shifts from poe.ninja with auto-flagged outliers.' },
  { title: 'Rune Combination Browser', desc: "Search the rune list by reward type, including the cross-build reference the in-client Runebook can't show." },
];

export default function Poe2HomePage() {
  const { setGame } = useGame();
  const navigate = useNavigate();
  const poe1Legacy = isGameLegacy('poe1');

  const openPoe1 = () => {
    setGame('poe1');
    navigate('/');
  };

  return (
    <div className="space-y-8">
      {/* Hero: what this site is */}
      <div className="rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-zinc-900/60 to-zinc-900/40 backdrop-blur-sm p-5 sm:p-6">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
          Path of Exile 2 · 1.0
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-100 mt-3 leading-tight">Tools for Path of Exile 2</h1>
        <p className="text-zinc-400 mt-2 text-sm sm:text-base leading-relaxed max-w-2xl">
          Search strings for gear and waystones, a passive tree planner that reads .build files,
          anoint recipes, a campaign route and creator builds. Current league:{' '}
          <span className="text-zinc-200 font-medium">Conquerors of Wraeclast</span>.
        </p>
      </div>

      {/* Tools */}
      <section>
        <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3">Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TOOLS.map(tool => <ToolCard key={tool.to} {...tool} />)}
        </div>
      </section>

      <YouTubeCard variant="dashboard" />

      {/* Roadmap */}
      <section>
        <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3">On the roadmap</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ROADMAP.map(item => (
            <div key={item.title} className="rounded-lg border border-white/[0.06] bg-zinc-900/40 p-4">
              <h3 className="text-sm font-semibold text-zinc-300 mb-1.5">{item.title}</h3>
              <p className="text-sm sm:text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PoE 1: reachable, but plainly the lesser option while it is legacy */}
      <section className="rounded-xl border border-white/[0.06] bg-zinc-900/40 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-zinc-300">Path of Exile 1 tools</h2>
          {poe1Legacy && (
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-800/60 border border-white/[0.08] text-zinc-400">
              Legacy
            </span>
          )}
        </div>
        <p className="text-sm text-zinc-400 mt-1.5 max-w-2xl">
          {poe1Legacy
            ? "The Path of Exile 1 calculators, regex generators and planners are still here, but they haven't been updated in a while and may not match the current patch."
            : 'The full PoE 1 toolkit (chromatic, fusing, atlas tree, leveling guide, regex generators and the rest) is one click away.'}
        </p>
        <button
          type="button"
          onClick={openPoe1}
          className="mt-3 inline-flex min-h-11 items-center px-3 py-2 rounded-lg border border-white/[0.08] bg-zinc-800/40 hover:bg-zinc-800/70 text-zinc-300 hover:text-zinc-100 text-sm motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        >
          {poe1Legacy ? 'Open the PoE 1 tools anyway' : 'Switch to PoE 1'}
        </button>
      </section>

      <p className="text-center text-xs text-zinc-400">
        Have a PoE 2 tool you want? Use the feedback button at the top of the page.{' '}
        <Link to="/poe2/runes-of-aldur" className="text-cyan-400/90 hover:text-cyan-300">Previous league (0.5) &rarr;</Link>
      </p>

      <p className="text-center text-xs text-zinc-400">This product isn&apos;t affiliated with or endorsed by Grinding Gear Games in any way.</p>
    </div>
  );
}

function ToolCard({ to, title, desc }) {
  return (
    <Link
      to={to}
      className="group rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] p-4 hover:border-cyan-400/40 hover:bg-cyan-500/[0.08] motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-cyan-200 motion-safe:transition-colors">{title}</h3>
        <span aria-hidden="true" className="shrink-0 text-sm text-cyan-300/70 group-hover:text-cyan-200 motion-safe:transition-colors">→</span>
      </div>
      <p className="text-sm sm:text-xs text-zinc-400 leading-relaxed">{desc}</p>
    </Link>
  );
}
