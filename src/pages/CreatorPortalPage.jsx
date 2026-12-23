/**
 * CreatorPortalPage.jsx — what a featured creator sees at creators.omnilyth.app.
 *
 * The whole host sits behind Cloudflare Access (email one-time code); the
 * page reads /api/me and /api/stats on the same host, and the Worker
 * (workers/creatorPortal.js) checks the Access token on every request.
 * Rendered by main.jsx instead of the site when the host is the portal's,
 * so it has no route on omnilyth.app. Wording is written for the creator,
 * not for us: a screenshot of it should explain itself.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import builds from '../data/builds';
import { FEATURED_CREATORS } from '../config/featuredCreators';
import { summarise, formatDuration, times } from '../lib/creatorStats';
import CreatorBuildsTab from '../components/creatorPortal/CreatorBuildsTab';

// #builds, #builds/new, #builds/<slug> → My builds; anything else → Stats.
function readHash() {
  const h = window.location.hash;
  if (h === '#builds') return { tab: 'builds', view: 'list' };
  if (h.startsWith('#builds/')) return { tab: 'builds', view: decodeURIComponent(h.slice(8)) || 'list' };
  return { tab: 'stats', view: null };
}

const RANGES = [7, 30, 90];
const DEST = {
  youtube: { bar: 'bg-red-500', text: 'text-red-300', label: 'YouTube' },
  mobalytics: { bar: 'bg-violet-400', text: 'text-violet-300', label: 'Mobalytics' },
  omnilyth: { bar: 'bg-amber-400', text: 'text-amber-300', label: 'your build page' },
};
const FOUND = { youtube: 'bg-red-500', site: 'bg-amber-400', inside: 'bg-zinc-500', direct: 'bg-zinc-600' };
const CARD = 'bg-zinc-900/60 backdrop-blur-sm border border-white/[0.06] rounded-lg p-4 sm:p-5';

const regionName = (() => {
  try {
    const dn = new Intl.DisplayNames(['en'], { type: 'region' });
    // Cloudflare also reports non-ISO codes (T1 = Tor), which make .of() throw.
    return (c) => {
      if (c === 'XX') return 'Unknown';
      if (c === 'T1') return 'Tor network';
      try {
        return dn.of(c) || c;
      } catch {
        return c;
      }
    };
  } catch {
    return (c) => c;
  }
})();

function creatorFor(id) {
  return Object.values(FEATURED_CREATORS).find((c) => c?.id === id) || null;
}

function BarList({ rows, colorOf, empty = 'Nothing in this range yet.' }) {
  if (!rows.length) return <p className="text-zinc-500 text-sm py-4">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.value));
  const total = rows.reduce((s, r) => s + r.value, 0);
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.key || r.label + (r.sub || '')} className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
          {r.icon !== undefined ? <span className="w-6 flex justify-center">{r.icon}</span> : <span />}
          <div className="min-w-0">
            <div className="text-sm text-zinc-200 break-words">{r.label}</div>
            {r.sub && <div className="text-xs text-zinc-500">{r.sub}</div>}
            <div className="h-2 mt-1.5 rounded bg-zinc-800 overflow-hidden">
              <div className={`h-full rounded ${colorOf(r)}`} style={{ width: `${Math.max(2, (100 * r.value) / max)}%` }} />
            </div>
          </div>
          <div className="text-right tabular-nums">
            <div className="text-sm font-semibold text-zinc-100">{r.value.toLocaleString('en')}</div>
            <div className="text-xs text-zinc-500">{Math.round((100 * r.value) / total)}%</div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Tile({ label, value, more, tone = 'text-white' }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-zinc-950/50 p-4">
      <div className="text-sm text-zinc-400">{label}</div>
      <div className={`text-3xl font-bold tabular-nums mt-0.5 ${tone}`}>{value}</div>
      <div className="text-xs text-zinc-500 mt-0.5">{more}</div>
    </div>
  );
}

function ClicksPerDay({ days }) {
  const max = Math.max(1, ...days.map((d) => d.youtube + d.mobalytics + d.omnilyth));
  const any = days.some((d) => d.youtube + d.mobalytics + d.omnilyth);
  if (!any) return <p className="text-zinc-500 text-sm py-4">No clicks in this range yet.</p>;
  const label = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  return (
    <div>
      <div className="flex items-end gap-[2px] h-32" role="img" aria-label="Clicks per day">
        {days.map((d) => {
          const total = d.youtube + d.mobalytics + d.omnilyth;
          return (
            <div key={d.day} className="flex-1 flex flex-col-reverse h-full" title={`${label(d.day)}: ${total} click${total === 1 ? '' : 's'}`}>
              {['youtube', 'mobalytics', 'omnilyth'].map((k) => d[k] > 0 && (
                <div key={k} className={DEST[k].bar} style={{ height: `${(100 * d[k]) / max}%` }} />
              ))}
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-zinc-500 mt-1">
        <span>{label(days[0].day)}</span>
        <span>{label(days[days.length - 1].day)}</span>
      </div>
      <div className="flex flex-wrap gap-4 text-xs text-zinc-400 mt-2">
        {Object.entries(DEST).map(([k, v]) => (
          <span key={k} className="flex items-center gap-1.5"><span className={`w-2.5 h-2.5 rounded-sm ${v.bar}`} />to {v.label}</span>
        ))}
      </div>
    </div>
  );
}

function CopyLink({ url }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="flex gap-2 items-stretch">
      <code className="flex-1 min-w-0 truncate rounded-md bg-zinc-950 border border-white/[0.06] px-3 py-2 text-xs text-zinc-300">{url}</code>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 min-h-9 px-3 rounded-md bg-zinc-800 hover:bg-zinc-700 border border-white/[0.08] text-xs font-semibold text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export default function CreatorPortalPage() {
  const [me, setMe] = useState(null);
  const [days, setDays] = useState(30);
  const [state, setState] = useState({ status: 'loading' });
  const [{ tab, view }, setRoute] = useState(readHash);

  useEffect(() => {
    const onHash = () => setRoute(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const load = useCallback(async (range) => {
    setState((s) => ({ ...s, status: 'loading' }));
    try {
      const [meRes, statsRes] = await Promise.all([
        fetch('/api/me', { credentials: 'same-origin' }),
        fetch(`/api/stats?days=${range}`, { credentials: 'same-origin' }),
      ]);
      if (meRes.status === 401 || statsRes.status === 401) return setState({ status: 'signedOut' });
      if (meRes.status === 403) return setState({ status: 'notCreator' });
      if (!meRes.ok) throw new Error(`me ${meRes.status}`);
      setMe(await meRes.json());
      if (statsRes.status === 503) return setState({ status: 'notConfigured' });
      if (!statsRes.ok) throw new Error(`stats ${statsRes.status}`);
      setState({ status: 'ready', data: await statsRes.json() });
    } catch {
      setState({ status: 'error' });
    }
  }, []);

  useEffect(() => { load(days); }, [days, load]);
  useEffect(() => { document.title = `${tab === 'builds' ? 'My builds' : 'Creator stats'} · Omnilyth`; }, [tab]);

  const creator = me ? creatorFor(me.creator) : null;
  const myBuilds = useMemo(
    () => (me ? builds.filter((b) => b.slug.startsWith(`${me.creator}-`)).map((b) => ({ slug: b.slug, title: b.title, videoId: b.videoId })) : []),
    [me],
  );
  const s = useMemo(() => (state.status === 'ready' ? summarise(state.data, myBuilds) : null), [state, myBuilds]);
  const name = creator?.name || 'there';

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-10 space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {creator?.avatar && <img src={creator.avatar} alt="" referrerPolicy="no-referrer" className="w-12 h-12 rounded-full object-cover bg-zinc-800" />}
            <div>
              <h1 className="text-2xl font-bold">Hi {name}</h1>
              <p className="text-sm text-zinc-400">Your page on Omnilyth{me ? ` · signed in as ${me.email}` : ''}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {tab === 'stats' && <div className="inline-flex rounded-lg border border-white/[0.06] bg-zinc-900 p-1" role="group" aria-label="Time range">
              {RANGES.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={days === r}
                  onClick={() => setDays(r)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${days === r ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                >
                  {r} days
                </button>
              ))}
            </div>}
            <a
              href="https://omnilyth.app/privacy?exclude=1"
              target="_blank"
              rel="noopener"
              title="Your own visits to the site count in these stats. Open this once on each browser and device you use."
              className="text-sm text-zinc-400 hover:text-zinc-200 underline decoration-zinc-700 underline-offset-2"
            >
              Don&apos;t count my visits
            </a>
            <a href="/cdn-cgi/access/logout" className="text-sm text-zinc-400 hover:text-zinc-200 underline decoration-zinc-700 underline-offset-2">Log out</a>
          </div>
        </header>

        <nav aria-label="Portal sections" className="flex gap-1 border-b border-white/[0.06]">
          {[['stats', 'Stats', '#stats'], ['builds', 'My builds', '#builds']].map(([id, label, href]) => (
            <a
              key={id}
              href={href}
              aria-current={tab === id ? 'page' : undefined}
              className={`px-4 py-2 -mb-px border-b-2 text-sm font-medium ${tab === id ? 'border-red-500 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-200'}`}
            >
              {label}
            </a>
          ))}
        </nav>

        {tab === 'builds' && me && <CreatorBuildsTab creator={me.creator} profile={creator} view={view} />}

        {(tab === 'stats' || !me) && state.status === 'loading' && !s && <div className={`${CARD} text-zinc-400`}>Loading…</div>}
        {state.status === 'signedOut' && (
          <div className={CARD}>Your sign-in has expired. <button type="button" className="underline" onClick={() => window.location.reload()}>Reload</button> to sign in again.</div>
        )}
        {state.status === 'notCreator' && <div className={CARD}>This email isn't linked to a creator page yet. Ask Omnilyth to add it.</div>}
        {tab === 'stats' && state.status === 'notConfigured' && <div className={CARD}>Your stats aren't switched on yet. They'll appear here soon.</div>}
        {(tab === 'stats' || !me) && state.status === 'error' && (
          <div className={CARD}>Couldn't load your numbers. <button type="button" className="underline" onClick={() => load(days)}>Try again</button></div>
        )}

        {tab === 'stats' && s && (
          <div className={state.status === 'loading' ? 'opacity-60 transition-opacity' : ''}>
            <section className="rounded-xl border border-red-900/40 bg-gradient-to-br from-red-950/40 to-zinc-900/60 p-5 sm:p-6 space-y-5">
              <p className="text-lg leading-relaxed text-zinc-200 max-w-3xl">
                {s.totals.opens || s.totals.clicks ? (
                  <>
                    In the last {days} days your build page was opened <b className="text-white">{times(s.totals.opens)}</b>.
                    Visitors clicked through to your YouTube <b className="text-white">{times(s.totals.yt)}</b>
                    {s.totals.subs ? ` (the Subscribe button ${times(s.totals.subs)})` : ''} and opened your Mobalytics guide or profile{' '}
                    <b className="text-white">{times(s.totals.mob)}</b>.
                    {s.totals.typicalMs != null && ` A typical visit to your page lasts ${formatDuration(s.totals.typicalMs)}.`}
                  </>
                ) : (
                  `Nobody has opened your build page or clicked your links in the last ${days} days yet.`
                )}
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <Tile label="Build page opened" value={s.totals.opens} more={s.totals.typicalMs != null ? `typical visit ${formatDuration(s.totals.typicalMs)}` : ' '} />
                <Tile label="Clicks to YouTube" value={s.totals.yt} more={s.totals.subs ? `${times(s.totals.subs)} on Subscribe` : 'Subscribe not pressed yet'} tone="text-red-300" />
                <Tile label="Clicks to Mobalytics" value={s.totals.mob} more="guide and profile links" tone="text-violet-300" />
                <Tile label="Arrived from YouTube" value={s.totals.fromYouTube} more="visits from a YouTube link" tone="text-red-300" />
              </div>
            </section>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <section className={CARD}>
                <h2 className="font-semibold">What people clicked</h2>
                <p className="text-sm text-zinc-500 mb-4">{times(s.totals.clicks)} in total. Each row is one link and where it sits.</p>
                <BarList rows={s.linkRows} colorOf={(r) => DEST[r.dest].bar} empty="No clicks in this range yet." />
              </section>
              <section className={CARD}>
                <h2 className="font-semibold">How people found your build page</h2>
                <p className="text-sm text-zinc-500 mb-4">Where each visitor came from when they opened it</p>
                <BarList rows={s.found} colorOf={(r) => FOUND[r.kind]} />
              </section>
              <section className={CARD}>
                <h2 className="font-semibold">Clicks per day</h2>
                <p className="text-sm text-zinc-500 mb-4">Every click on one of your links</p>
                <ClicksPerDay days={s.days} />
              </section>
              <section className={CARD}>
                <h2 className="font-semibold">Where your visitors are</h2>
                <p className="text-sm text-zinc-500 mb-4">Countries of the people who opened your build page</p>
                <BarList
                  rows={s.countries.slice(0, 10).map((c) => ({
                    key: c.country,
                    label: regionName(c.country),
                    value: c.value,
                    icon: /^[A-Z]{2}$/.test(c.country) && c.country !== 'XX'
                      ? <img src={`https://flagcdn.com/w40/${c.country.toLowerCase()}.png`} alt="" referrerPolicy="no-referrer" className="w-6 h-[18px] rounded-sm object-cover" loading="lazy" />
                      : <span aria-hidden="true">🌐</span>,
                  }))}
                  colorOf={() => 'bg-cyan-400'}
                />
              </section>
              <section className={`${CARD} md:col-span-2`}>
                <h2 className="font-semibold">Which videos sent visitors</h2>
                <p className="text-sm text-zinc-500 mb-4">
                  Put a tagged link in a video description and every visit through it is counted here. The tag is your video's id after <code className="text-zinc-300">?ref=</code>.
                </p>
                <BarList
                  rows={s.tagged.map((t) => ({ key: t.tag, label: t.label, sub: t.label === t.tag ? 'link tag' : `youtube.com/watch?v=${t.tag}`, value: t.value }))}
                  colorOf={() => 'bg-red-500'}
                  empty="No tagged links used yet. Copy one below into a video description."
                />
              </section>
            </div>

            <section className={`${CARD} mt-4`}>
              <h2 className="font-semibold">Your builds</h2>
              <p className="text-sm text-zinc-500 mb-4">Numbers for each build page, and the link to put in that video's description</p>
              <div className="space-y-5">
                {s.perBuild.map((b) => (
                  <div key={b.slug} className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <a href={`https://omnilyth.app/poe2/builds/${b.slug}`} target="_blank" rel="noopener noreferrer" className="font-medium text-zinc-100 hover:underline">
                        {b.title}
                      </a>
                      <span className="text-sm text-zinc-400 tabular-nums">
                        opened {times(b.opens)} · typical visit {formatDuration(b.typicalMs)} · {b.youtube} to YouTube · {b.mobalytics} to Mobalytics
                      </span>
                    </div>
                    <CopyLink url={`https://omnilyth.app/poe2/builds/${b.slug}${b.videoId ? `?ref=${b.videoId}` : ''}`} />
                  </div>
                ))}
                {!s.perBuild.length && <p className="text-zinc-500 text-sm">No builds yet.</p>}
              </div>
            </section>

            <section className="mt-4 border-l-2 border-zinc-800 pl-4 text-sm text-zinc-400 space-y-2 max-w-3xl">
              <p>
                A click is counted the moment someone presses one of your links on Omnilyth. The <b className="text-zinc-200">Subscribe</b> button opens
                YouTube's own subscribe prompt; whether they then confirm happens on YouTube, and no website can see it. In{' '}
                <b className="text-zinc-200">YouTube Studio → Analytics → Content → Traffic source → External</b> you can see the views that came from{' '}
                <b className="text-zinc-200">omnilyth.app</b>.
              </p>
              <p>
                Nothing here identifies a person: no names, accounts, cookies or IP addresses, only the page, the country and the site they came from.
                Visitors whose browser asks not to be tracked aren't counted at all.
              </p>
              <p>
                Your own visits count too. To leave them out, open{' '}
                <a
                  href="https://omnilyth.app/privacy?exclude=1"
                  target="_blank"
                  rel="noopener"
                  className="text-zinc-200 underline decoration-zinc-700 underline-offset-2 hover:text-white"
                >
                  Don&apos;t count my visits
                </a>{' '}
                once on each browser and device you use.
              </p>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
