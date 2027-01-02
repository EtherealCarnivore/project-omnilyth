/**
 * PrivacyPage — Privacy, Legal, Open Source Credits & Disclaimer
 * One page that covers everything: what this project is, what it isn't,
 * what data it touches, and who built the things it's built on.
 */
import { useEffect, useRef, useState } from 'react';
import { browserBlocksAnalytics, excludedByLink, isOptedOut, setOptedOut } from '../hooks/usePageAnalytics';

function AnalyticsToggle() {
  const [optedOut, setState] = useState(isOptedOut);
  const confirmRef = useRef(null);

  // Arrived from the creator portal's "Don't count my visits" link.
  useEffect(() => {
    if (excludedByLink) confirmRef.current?.scrollIntoView({ block: 'center' });
  }, []);

  if (excludedByLink && optedOut) {
    return (
      <p ref={confirmRef} role="status" className="text-emerald-300">
        Done. Your visits from this browser are no longer counted. Do the same on each
        browser and device you use.{' '}
        <button type="button" className="underline text-zinc-400 hover:text-zinc-200" onClick={() => { setOptedOut(false); setState(false); }}>
          Undo
        </button>
      </p>
    );
  }

  if (browserBlocksAnalytics) {
    return (
      <p className="text-zinc-400">
        Your browser sends Global Privacy Control or Do Not Track, so no statistics
        are sent from this browser.
      </p>
    );
  }

  const toggle = () => {
    setOptedOut(!optedOut);
    setState(!optedOut);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={!optedOut}
        className={`min-h-[44px] px-4 rounded-lg text-sm font-medium transition-colors ${
          optedOut
            ? 'bg-zinc-800/40 border border-white/[0.04] text-zinc-400 hover:text-zinc-200'
            : 'bg-amber-500/20 border-2 border-amber-500/50 text-amber-400 hover:bg-amber-500/30'
        }`}
      >
        {optedOut ? 'Turn anonymous statistics back on' : 'Opt out of anonymous statistics'}
      </button>
      <span className="text-zinc-500 text-sm" role="status">
        {optedOut
          ? 'Opted out: nothing is sent from this browser.'
          : 'On: anonymous page counts are sent from this browser.'}
      </span>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-10 pb-12">
      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-zinc-100">About, Privacy & Legal</h1>
        <p className="text-sm text-zinc-500">Last Updated: December 30, 2026</p>
      </div>

      {/* ═══ What Is Omnilyth ═══ */}
      <Section title="What Is Omnilyth?">
        <p>
          Omnilyth is a <strong>fan-made toolkit for Path of Exile</strong> players.
          It provides crafting calculators, regex generators, atlas tools, a timeless
          jewel seed calculator, and leveling utilities — all running entirely in your
          browser.
        </p>
        <Callout color="amber">
          <strong>Omnilyth is not affiliated with, endorsed by, or connected to
          Grinding Gear Games (GGG) in any way.</strong> Path of Exile and all related
          content, names, and imagery are trademarks and copyrights of Grinding Gear
          Games.
        </Callout>
      </Section>

      {/* ═══ Open Source ═══ */}
      <Section title="Is Omnilyth Open Source?">
        <p>
          <strong>Yes.</strong> Omnilyth's original source code is licensed under the{' '}
          <strong>GNU General Public License v3.0 or later</strong> — full text in the{' '}
          <ExtLink href="https://github.com/EtherealCarnivore/project-omnilyth/blob/master/LICENSE">LICENSE</ExtLink>{' '}
          file. The Cloudflare Worker proxy under <code>workers/</code> is licensed
          separately under <strong>MIT</strong> so other PoE community tools may fork
          the proxy logic. It remains a personal project maintained by{' '}
          <ExtLink href="https://github.com/EtherealCarnivore">EtherealCarnivore</ExtLink>{' '}
          — being open source doesn't mean every PR is accepted, but you are free to
          read, fork, and adapt the code under the GPL-3.0 terms.
        </p>
        <p>
          Omnilyth is <strong>built on top of open-source work</strong> from the PoE
          community. Every third-party library, algorithm, and data source used is
          credited below with its respective license. If you believe attribution is
          missing for something, please{' '}
          <ExtLink href="https://github.com/EtherealCarnivore/project-omnilyth/issues">
            open an issue
          </ExtLink>.
        </p>
      </Section>

      {/* ═══ Privacy ═══ */}
      <div className="border-t border-white/5 pt-8 space-y-6">
        <h2 className="text-2xl font-bold text-zinc-100">Privacy</h2>

        <Callout color="green">
          <strong>The short version:</strong> We don't collect any information about you.
          We count which pages get used and for how long, anonymously and without cookies,
          so we know which tools to improve. No tracking, no accounts, no ads. Everything
          else stays in your own browser (localStorage).
        </Callout>

        <Section title="No Personal Data" level={3}>
          <p>
            Omnilyth does not collect, transmit, or store any personal information.
            There are no user accounts, no registration, no cookies, and nothing that
            identifies you or links one visit to another. We have no way to identify
            who you are.
          </p>
        </Section>

        <Section title="Anonymous Page Statistics" level={3}>
          <p>
            When you open a page, your browser sends one small anonymous record to our
            own server (api.omnilyth.app), and another when you leave it. Each record
            contains only:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>The page path (for example <code>/crafting/fusing</code>)</li>
            <li>How long the page was visible on screen</li>
            <li>Which game mode was active (PoE 1 or PoE 2)</li>
            <li>Screen size class (mobile, tablet or desktop)</li>
            <li>Your country, as two letters, added by Cloudflare's network</li>
            <li>
              On the first page of a visit only: the name of the site that linked you here
              (for example <code>reddit.com</code>), or "direct". Only the site name is kept,
              never the address of the page you came from. If the link you followed carried a
              tag (an address ending in <code>?ref=</code>, for example the id of the YouTube
              video whose description linked here), that tag is kept too, and then removed
              from the address bar.
            </li>
          </ul>
          <p className="mt-2">
            When you follow a featured-creator or featured-build link (for example to
            YouTube or Mobalytics), one more record of the same kind is sent, naming which
            link it was, where on the page it sat and which featured build it belongs to.
          </p>
          <p className="mt-2">
            When you open an Omnilyth short link (an address starting{' '}
            <code>omnilyth.app/s/</code>), our server sends you on to its destination and
            records which short link it was, your country as two letters, whether the device
            was a phone or a computer, whether the request looked like a link-preview bot,
            and the hour of day on your clock with its difference from UTC (the name of
            your time zone is not kept). A short link never loads this site, so the switch below can't be read for
            it; Global Privacy Control and Do Not Track are honoured and then nothing is
            recorded.
          </p>
          <p className="mt-2">
            No IP address, cookie, user ID, session ID or browser fingerprint is stored,
            and records can't be joined into a history of one person. Statistics are kept
            for 90 days and are never shared or sold. If your browser sends Global Privacy
            Control or Do Not Track, nothing is sent at all.
          </p>
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-lg p-4 mt-3" id="analytics-opt-out">
            <AnalyticsToggle />
          </div>
        </Section>

        <Section title="Local Browser Storage" level={3}>
          <p>
            To make the tools useful between visits, Omnilyth saves preferences using
            your browser's <strong>localStorage</strong>. This data never leaves your
            device.
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Saved regex patterns (Regex Library)</li>
            <li>League selection preference</li>
            <li>Pinned/favorite calculators</li>
            <li>Leveling progress and act tracking</li>
            <li>Patch notes read/unread status</li>
            <li>Your anonymous-statistics opt-out, if you choose it</li>
            <li>Layout and display preferences</li>
          </ul>
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-lg p-4 mt-3">
            <p className="text-zinc-400">
              <strong className="text-zinc-300">Verify it yourself:</strong> Open DevTools
              (F12) &rarr; Application tab &rarr; Local Storage. Everything is plain-text
              key-value pairs. You can inspect, edit, or delete any of it.
            </p>
          </div>
        </Section>

        <Section title="No Cookies, No Ads, No Tracking" level={3}>
          <p>
            Omnilyth does not set cookies, does not serve ads, and does not use any
            third-party analytics service. No third-party cookies, no ad networks, no
            tracking pixels, no affiliate links.
          </p>
        </Section>

        <Section title="External API Requests" level={3}>
          <p>Some tools fetch publicly available data from external services:</p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li><strong>poe.ninja</strong> — Public item price data (no user info sent)</li>
            <li><strong>web.poecdn.com</strong> — Official GGG CDN for gem/item icons and PoE 2 passive tree art (loaded directly by your browser)</li>
            <li><strong>poewiki.net</strong> — Patch notes via MediaWiki API</li>
            <li><strong>pathofexile.com</strong> — Trade search links (opened in your browser)</li>
          </ul>
          <p className="mt-2">
            These requests are made from your browser or through a serverless proxy to
            avoid CORS restrictions. No personal data is included.
          </p>
        </Section>
      </div>

      {/* ═══ Open Source Credits ═══ */}
      <div className="border-t border-white/5 pt-8 space-y-6">
        <h2 className="text-2xl font-bold text-zinc-100">Open Source Credits & Licenses</h2>
        <p className="text-sm text-zinc-400">
          Omnilyth is built on the work of the PoE community. The following projects,
          tools, and data sources are used with credit to their original authors.
        </p>

        {/* GPL-3.0 — drives the project license; calculator is currently disabled */}
        <LicenseSection
          badge="GPL-3.0"
          badgeColor="violet"
          title="GNU General Public License v3.0"
          note={<>
            The Timeless Jewel Calculator's TinyMT32 PRNG and seed-search algorithm
            are ported from{' '}
            <ExtLink href="https://github.com/Vilsol/timeless-jewels">vilsol/timeless-jewels</ExtLink>,
            licensed under GPL-3.0. Because the calculator is a derivative work of that
            upstream, the entire Omnilyth source is licensed under GPL-3.0 or later — see the
            project{' '}
            <ExtLink href="https://github.com/EtherealCarnivore/project-omnilyth/blob/master/LICENSE">LICENSE</ExtLink>.
            The corresponding source for the calculator is available in the public
            repository; this satisfies GPL-3.0's source-availability obligation.
          </>}
        >
          <CreditRow
            name="Timeless Jewel Calculator"
            author="vilsol"
            description="TinyMT32 PRNG algorithm and timeless jewel seed calculation engine, ported from Go to JavaScript."
            href="https://github.com/Vilsol/timeless-jewels"
          />
        </LicenseSection>

        {/* CC BY-NC-SA 3.0 */}
        <LicenseSection
          badge="CC BY-NC-SA 3.0"
          badgeColor="blue"
          title="Creative Commons Attribution-NonCommercial-ShareAlike"
        >
          <CreditRow
            name="Path of Exile Wiki"
            author="poewiki.net"
            description="Gem availability data, quest reward tables, skill gem metadata, and game mechanics reference."
            href="https://www.poewiki.net"
          />
        </LicenseSection>

        {/* CC0 */}
        <LicenseSection badge="CC0" badgeColor="green" title="Public Domain">
          <CreditRow
            name="Chromatic Calculator"
            author="Siveran"
            description="Original chromatic orb probability calculations that formed the foundation for Omnilyth's crafting tools."
            href="https://github.com/Siveran/siveran.github.io"
          />
        </LicenseSection>

        {/* MIT */}
        <LicenseSection badge="MIT" badgeColor="zinc" title="MIT License">
          <CreditRow
            name="React"
            description="UI framework."
            href="https://react.dev"
          />
          <CreditRow
            name="Vite"
            description="Build tool and dev server."
            href="https://vite.dev"
          />
          <CreditRow
            name="Tailwind CSS"
            description="Utility-first CSS framework."
            href="https://tailwindcss.com"
          />
          <CreditRow
            name="Pako"
            description="zlib compression for atlas tree URL sharing."
            href="https://github.com/nodeca/pako"
          />
          <CreditRow
            name="Path of Building (PoE 2)"
            author="Path of Building Community"
            description="Gem and unique names for PoE 2 .build files, and item mod data."
            href="https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2"
          />
        </LicenseSection>

        {/* Apache 2.0 */}
        <LicenseSection badge="Apache 2.0" badgeColor="orange" title="Apache License 2.0">
          <CreditRow
            name="Fuse.js"
            description="Fuzzy search library for gem browser quick search."
            href="https://www.fusejs.io"
          />
        </LicenseSection>

        {/* Community / Public API */}
        <section>
          <h3 className="text-lg font-semibold text-zinc-200 mb-3">Community Data & Public APIs</h3>
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-lg divide-y divide-white/[0.04]">
            <CreditRow
              name="exile-leveling"
              author="HeartofPhos"
              description="Structured leveling zone and quest progression data."
              href="https://github.com/HeartofPhos/exile-leveling"
            />
            <CreditRow
              name="poe-leveling.com"
              description="Leveling guide reference and community tips."
              href="https://www.poe-leveling.com"
            />
            <CreditRow
              name="poe.ninja"
              description="Public economy data API for real-time item and currency pricing."
              href="https://poe.ninja"
            />
            <CreditRow
              name="GGG Atlas Tree Export"
              description="Official atlas passive tree data published by Grinding Gear Games."
              href="https://github.com/grindinggear/atlastree-export"
            />
            <CreditRow
              name="GGG Passive Skill Tree"
              description="Official passive skill tree data and node sprites from Grinding Gear Games."
            />
            <CreditRow
              name="Leveling Playbook Strategies"
              description="Speedrunning strategies credited to their respective authors (TytyKiller, BigDaddy Gaming) on each playbook's page."
            />
          </div>
        </section>

        <p className="text-xs text-zinc-500">
          For the complete list of third-party dependencies, embedded data
          attributions, and full license texts, see{' '}
          <ExtLink href="https://github.com/EtherealCarnivore/project-omnilyth/blob/master/THIRD_PARTY_LICENSES.md">
            THIRD_PARTY_LICENSES.md
          </ExtLink>{' '}
          in the source repository.
        </p>
      </div>

      {/* ═══ Disclaimer ═══ */}
      <div className="border-t border-white/5 pt-8 space-y-6">
        <h2 className="text-2xl font-bold text-zinc-100">Disclaimer</h2>
        <div className="text-sm text-zinc-300 space-y-3">
          <p>
            Omnilyth is provided <strong>"as is"</strong> without warranty of any kind.
            Calculator results are based on known game mechanics and community-sourced
            data — they may not perfectly reflect in-game outcomes, especially after
            patches.
          </p>
          <p>
            We are not responsible for any in-game decisions made based on calculator
            results, including but not limited to currency spent on crafting, items
            purchased via trade, or build choices.
          </p>
          <p>
            All game data, item names, skill names, icons, and related imagery are the
            property of <strong>Grinding Gear Games</strong>. Their use here falls under
            fair use for the purpose of building community tools.
          </p>
          <p>
            <strong>Note on the GPL-3.0 license scope:</strong> the project's GPL-3.0
            license covers Omnilyth's original source code only — the React app, the
            calculators, the regex generators, and surrounding tooling. It does not
            cover Path of Exile's sprite icons, atlas tree layout, passive tree layout,
            item mod text, or any other content owned by Grinding Gear Games. Those
            remain GGG's intellectual property and are used here under their fan content
            policy. If you fork or redistribute Omnilyth, the GPL-3.0 obligation applies
            only to the original source code; you remain independently responsible for
            compliance with GGG's policy regarding any embedded GGG assets.
          </p>
          <p>
            If you are a rights holder and believe something is incorrectly attributed
            or should be removed, please{' '}
            <ExtLink href="https://github.com/EtherealCarnivore/project-omnilyth/issues">
              contact us via GitHub
            </ExtLink>.
          </p>
        </div>
      </div>

      {/* Footer */}
      <p className="text-xs text-zinc-600 text-center pt-4 border-t border-white/5">
        Omnilyth is a fan-made tool. Not affiliated with Grinding Gear Games.
      </p>
    </div>
  );
}

// ─── Reusable sub-components ─────────────────────────────────────────────────

function Section({ title, level = 2, children }) {
  const Tag = level === 2 ? 'h2' : 'h3';
  const size = level === 2 ? 'text-xl' : 'text-lg';
  return (
    <section>
      <Tag className={`${size} font-semibold text-zinc-200 mb-3`}>{title}</Tag>
      <div className="text-sm leading-relaxed text-zinc-300 space-y-3">{children}</div>
    </section>
  );
}

function Callout({ color, children }) {
  const colors = {
    green: 'bg-green-500/10 border-green-500/30 text-green-300',
    amber: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
  };
  return (
    <div className={`border rounded-lg p-4 text-sm ${colors[color]}`}>{children}</div>
  );
}

function ExtLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-amber-400 hover:text-amber-300"
    >
      {children}
    </a>
  );
}

function LicenseSection({ badge, badgeColor, title, note, children }) {
  const badgeColors = {
    violet: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    blue: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    green: 'bg-green-500/15 text-green-300 border-green-500/30',
    zinc: 'bg-zinc-700/40 text-zinc-300 border-zinc-500/30',
    orange: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  };
  return (
    <section>
      <h3 className="text-lg font-semibold text-zinc-200 mb-3 flex items-center gap-2">
        <span className={`px-2 py-0.5 text-xs font-mono border rounded ${badgeColors[badgeColor]}`}>
          {badge}
        </span>
        {title}
      </h3>
      <div className="bg-zinc-900/60 border border-white/[0.06] rounded-lg divide-y divide-white/[0.04]">
        {children}
      </div>
      {note && <p className="text-xs text-zinc-500 mt-2">{note}</p>}
    </section>
  );
}

function CreditRow({ name, author, description, href }) {
  return (
    <div className="p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <strong className="text-zinc-200">{name}</strong>
          {author && (
            <>
              <span className="text-zinc-500"> by </span>
              <span className="text-teal-300">{author}</span>
            </>
          )}
          {description && (
            <p className="text-xs text-zinc-500 mt-1">{description}</p>
          )}
        </div>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-amber-400 hover:text-amber-300 whitespace-nowrap flex-shrink-0"
          >
            Source &rarr;
          </a>
        )}
      </div>
    </div>
  );
}
