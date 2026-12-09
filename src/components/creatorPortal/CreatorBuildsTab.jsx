/**
 * CreatorBuildsTab.jsx — "My builds" in the creator portal: a list of the
 * creator's builds with their review status, and an editor (form + live
 * preview of the real build page) for adding, editing or taking one down.
 *
 * Changes are sent to /api/builds (workers/creatorBuilds.js), which turns
 * them into one review for the site owner; the creator never sees the word
 * "pull request". Unsent edits are kept as drafts in this browser.
 * `view` is 'list', 'new' or a build slug (from the #builds/... hash).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { BuildDetailView } from '../Poe2BuildDetail';
import {
  EMPTY_FORM, formFromBuild, validate, toSubmission, previewBuild, youtubeId, slugify,
} from '../../lib/creatorBuildForm';

const CARD = 'bg-zinc-900/60 backdrop-blur-sm border border-white/[0.06] rounded-lg p-4 sm:p-5';
const INPUT = 'w-full rounded-md bg-zinc-950 border border-white/[0.08] px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-400/50';
const BTN = 'inline-flex items-center justify-center min-h-10 px-4 rounded-md text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 disabled:opacity-50';
const BADGES = {
  draft: ['Draft, only on this device', 'bg-zinc-700/60 text-zinc-200'],
  new: ['Waiting for review', 'bg-amber-500/15 text-amber-300'],
  changed: ['Live, with changes waiting for review', 'bg-amber-500/15 text-amber-300'],
  removal: ['Waiting to be taken down', 'bg-zinc-700/60 text-zinc-300'],
  live: ['Live', 'bg-emerald-500/15 text-emerald-300'],
};

// ─── Drafts (this browser only) ────────────────────────────────────────────

const draftKey = (creator) => `omnilyth-creator-drafts-${creator}`;
function loadDrafts(creator) {
  try {
    return JSON.parse(localStorage.getItem(draftKey(creator)) || '{}');
  } catch {
    return {};
  }
}
function saveDraft(creator, key, form) {
  try {
    const all = loadDrafts(creator);
    if (form) all[key] = { form, at: Date.now() };
    else delete all[key];
    localStorage.setItem(draftKey(creator), JSON.stringify(all));
  } catch {
    // Storage blocked: the form still works, it just isn't kept.
  }
}

// ─── Small pieces ──────────────────────────────────────────────────────────

function Badge({ kind }) {
  const [label, cls] = BADGES[kind] || BADGES.live;
  return <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${cls}`}>{label}</span>;
}

function Field({ id, label, hint, error, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-200">{label}</label>
      {hint && <p id={`${id}-hint`} className="text-xs text-zinc-500">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} role="alert" className="text-xs text-red-300">{error}</p>}
    </div>
  );
}

function Thumb({ videoId }) {
  if (!videoId) return <div className="w-28 aspect-video rounded bg-zinc-800 shrink-0" />;
  return (
    <img
      src={`https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`}
      alt=""
      referrerPolicy="no-referrer"
      loading="lazy"
      className="w-28 aspect-video rounded object-cover bg-zinc-800 shrink-0"
    />
  );
}

// ─── List ──────────────────────────────────────────────────────────────────

function BuildList({ data, drafts, go }) {
  const rows = data.builds.map((b) => {
    const shown = b.pending || b.live;
    return { key: b.slug, slug: b.slug, title: shown.title, videoId: shown.videoId, status: b.status, live: !!b.live, draft: !!drafts[b.slug] };
  });
  const newDraft = drafts.new;

  return (
    <div className="space-y-4">
      {data.review?.state === 'changesRequested' && (
        <div role="status" className="rounded-lg border border-amber-500/40 bg-amber-950/30 p-4 text-sm text-amber-100">
          <p className="font-semibold">Changes requested</p>
          {data.review.note && <p className="mt-1 whitespace-pre-line">{data.review.note}</p>}
          <p className="mt-2 text-amber-200/80">Edit the build and send it again; it updates the same review.</p>
        </div>
      )}
      {data.declined && !data.review && (
        <div role="status" className="rounded-lg border border-white/[0.08] bg-zinc-900 p-4 text-sm text-zinc-300">
          Your last changes weren't accepted. Your live builds are unchanged; you can edit and send again.
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-zinc-400">
          {data.review ? 'Your changes are waiting for review. You can keep editing; it updates the same review.' : 'Add a build or edit one. Every change is checked before it goes live.'}
        </p>
        <a href="#builds/new" className={`${BTN} bg-red-600 hover:bg-red-500 text-white shrink-0`}>Add a build</a>
      </div>

      <ul className="space-y-3">
        {newDraft && (
          <li className={`${CARD} flex items-center gap-4`}>
            <Thumb videoId={youtubeId(newDraft.form.videoUrl)} />
            <div className="flex-1 min-w-0 space-y-1">
              <div className="font-medium text-zinc-100 truncate">{newDraft.form.title || 'New build'}</div>
              <Badge kind="draft" />
            </div>
            <a href="#builds/new" className={`${BTN} bg-zinc-800 hover:bg-zinc-700 text-zinc-100`}>Continue</a>
          </li>
        )}
        {rows.map((r) => (
          <li key={r.key} className={`${CARD} flex flex-wrap items-center gap-4`}>
            <Thumb videoId={r.videoId} />
            <div className="flex-1 min-w-[10rem] space-y-1">
              <div className="font-medium text-zinc-100">{r.title}</div>
              <div className="flex flex-wrap gap-2">
                <Badge kind={r.status} />
                {r.draft && <Badge kind="draft" />}
              </div>
            </div>
            <div className="flex gap-2">
              {r.live && (
                <a href={`https://omnilyth.app/poe2/builds/${r.slug}`} target="_blank" rel="noopener noreferrer" className={`${BTN} bg-zinc-900 border border-white/[0.08] text-zinc-300 hover:text-white`}>
                  View page
                </a>
              )}
              {r.status !== 'removal' && (
                <button type="button" onClick={() => go(`#builds/${r.slug}`)} className={`${BTN} bg-zinc-800 hover:bg-zinc-700 text-zinc-100`}>Edit</button>
              )}
            </div>
          </li>
        ))}
        {!rows.length && !newDraft && <li className={`${CARD} text-sm text-zinc-500`}>No builds yet. Add your first one.</li>}
      </ul>
    </div>
  );
}

// ─── Editor ────────────────────────────────────────────────────────────────

function Editor({ creator, profile, entry, go, onSent }) {
  const slug = entry?.slug || null;
  const draftId = slug || 'new';
  const isLive = !!entry?.live;
  const [form, setForm] = useState(() => loadDrafts(creator)[draftId]?.form || formFromBuild(entry?.pending || entry?.live) || { ...EMPTY_FORM });
  const [touched, setTouched] = useState({});
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(null);
  const [mobileView, setMobileView] = useState('edit');
  const [videoTitle, setVideoTitle] = useState(null);
  const [showMore, setShowMore] = useState(() => !!(form.subtitle || form.ascendancy || form.primarySkill));
  const [takeDown, setTakeDown] = useState({ open: false, text: '', sending: false, error: null });
  const firstRender = useRef(true);

  const errors = useMemo(() => validate(form), [form]);
  const shown = (k) => (touched[k] || touched.all) && errors[k];
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  // Keep a draft of unsent edits in this browser.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return undefined; }
    const t = setTimeout(() => saveDraft(creator, draftId, form), 400);
    return () => clearTimeout(t);
  }, [form, creator, draftId]);

  // Fill the title from the video when the link changes.
  const vid = youtubeId(form.videoUrl);
  useEffect(() => {
    if (!vid) { setVideoTitle(null); return undefined; }
    let live = true;
    fetch(`/api/video?id=${vid}`, { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : null))
      .then((v) => {
        if (!live || !v?.title) return;
        setVideoTitle(v.title);
        setForm((f) => (f.title ? f : { ...f, title: v.title.slice(0, 70) }));
      })
      .catch(() => {});
    return () => { live = false; };
  }, [vid]);

  const submit = async (e) => {
    e.preventDefault();
    setTouched({ all: true });
    if (Object.keys(errors).length) return;
    setSending(true);
    setMessage(null);
    try {
      const res = await fetch('/api/builds', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toSubmission(form, slug)),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Couldn't send. Nothing was lost. Try again.");
      saveDraft(creator, draftId, null);
      onSent("Sent! We'll check it and it'll be live within a day or so. You'll see the status here.");
    } catch (err) {
      setMessage({ kind: 'error', text: err.message === 'Failed to fetch' ? "Couldn't send. Nothing was lost. Try again." : err.message });
    } finally {
      setSending(false);
    }
  };

  const sendTakeDown = async () => {
    setTakeDown((t) => ({ ...t, sending: true, error: null }));
    try {
      const res = await fetch('/api/builds/remove', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, confirmTitle: takeDown.text }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Couldn't send. Try again.");
      saveDraft(creator, draftId, null);
      onSent("Sent! We'll check it before the page goes down.");
    } catch (err) {
      setTakeDown((t) => ({ ...t, sending: false, error: err.message }));
    }
  };

  const discardDraft = () => {
    saveDraft(creator, draftId, null);
    setForm(formFromBuild(entry?.pending || entry?.live));
    setTouched({});
  };

  const preview = previewBuild(form, { slug, creator, profile, patch: entry?.live?.patch || entry?.pending?.patch || '1.0' });
  const address = slug ? `omnilyth.app/poe2/builds/${slug}` : `omnilyth.app/poe2/builds/${creator}-${slugify(form.title) || '…'}`;
  const inputProps = (k) => ({
    id: `f-${k}`,
    value: form[k],
    onChange: (e) => set(k, e.target.value),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    'aria-invalid': shown(k) ? 'true' : undefined,
    'aria-describedby': [shown(k) ? `f-${k}-error` : null].filter(Boolean).join(' ') || undefined,
    className: INPUT,
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href="#builds" className="text-sm text-zinc-400 hover:text-zinc-200">← My builds</a>
        <div className="lg:hidden inline-flex rounded-lg border border-white/[0.06] bg-zinc-900 p-1" role="group" aria-label="Edit or preview">
          {['edit', 'preview'].map((v) => (
            <button key={v} type="button" aria-pressed={mobileView === v} onClick={() => setMobileView(v)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium ${mobileView === v ? 'bg-zinc-700 text-white' : 'text-zinc-400'}`}>
              {v === 'edit' ? 'Edit' : 'Preview'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <form onSubmit={submit} noValidate className={`${CARD} space-y-5 ${mobileView === 'preview' ? 'hidden lg:block' : ''}`}>
          <h2 className="text-lg font-semibold">{slug ? 'Edit build' : 'Add a build'}</h2>

          <Field id="f-videoUrl" label="YouTube video link" hint="Paste the link from the Share button under the video." error={shown('videoUrl')}>
            <input {...inputProps('videoUrl')} inputMode="url" placeholder="https://youtu.be/…" autoComplete="off" />
            {vid && videoTitle && <p className="text-xs text-emerald-300">Found: {videoTitle}</p>}
          </Field>

          <Field id="f-title" label="Build title" error={shown('title')}>
            <input {...inputProps('title')} maxLength={90} />
            <p className={`text-xs text-right ${form.title.trim().length > 70 ? 'text-red-300' : 'text-zinc-500'}`}>{form.title.trim().length}/70</p>
          </Field>

          <p className="text-xs text-zinc-500 -mt-3">
            Your page: <span className="text-zinc-300">{address}</span>
            {slug ? " · This address is in your video descriptions, so it can't change." : ''}
          </p>

          <Field id="f-description" label="Short description" hint="One to three short paragraphs. Leave an empty line between paragraphs." error={shown('description')}>
            <textarea {...inputProps('description')} rows={6} />
          </Field>

          <Field id="f-guides" label="Mobalytics guide link" error={(touched.guides || touched.all) && errors.guides}>
            <div className="space-y-2">
              {form.guides.map((g, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    id={i === 0 ? 'f-guides' : undefined}
                    aria-label={i === 0 ? undefined : `Mobalytics link ${i + 1}`}
                    className={INPUT}
                    inputMode="url"
                    placeholder="https://mobalytics.gg/poe-2/…"
                    value={g}
                    onChange={(e) => set('guides', form.guides.map((x, j) => (j === i ? e.target.value : x)))}
                    onBlur={() => setTouched((t) => ({ ...t, guides: true }))}
                  />
                  {form.guides.length > 1 && (
                    <button type="button" aria-label={`Remove link ${i + 1}`} onClick={() => set('guides', form.guides.filter((_, j) => j !== i))}
                      className={`${BTN} bg-zinc-800 text-zinc-300 px-3`}>×</button>
                  )}
                </div>
              ))}
              {form.guides.length < 3 && (
                <button type="button" onClick={() => set('guides', [...form.guides, ''])} className="text-xs text-zinc-400 hover:text-zinc-200 underline">
                  Add another Mobalytics link
                </button>
              )}
            </div>
          </Field>

          <div className="space-y-4">
            <button type="button" aria-expanded={showMore} onClick={() => setShowMore((s) => !s)} className="text-sm text-zinc-300 hover:text-white">
              {showMore ? '▾' : '▸'} More details (optional)
            </button>
            {showMore && (
              <div className="space-y-4">
                <Field id="f-subtitle" label="Subtitle" hint={`For example "${profile?.name || 'Your'}'s Stormweaver Sorceress".`} error={shown('subtitle')}>
                  <input {...inputProps('subtitle')} />
                </Field>
                <Field id="f-ascendancy" label="Ascendancy" error={shown('ascendancy')}>
                  <input {...inputProps('ascendancy')} placeholder="Stormweaver (Sorceress)" />
                </Field>
                <Field id="f-primarySkill" label="Main skill" error={shown('primarySkill')}>
                  <input {...inputProps('primarySkill')} placeholder="Spark · Cast on Critical · Comet" />
                </Field>
              </div>
            )}
          </div>

          {message && <p role="alert" className="text-sm text-red-300">{message.text}</p>}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button type="submit" disabled={sending} className={`${BTN} bg-red-600 hover:bg-red-500 text-white`}>
              {sending ? 'Sending…' : entry?.pending ? 'Update submission' : 'Submit for review'}
            </button>
            {loadDrafts(creator)[draftId] && (
              <button type="button" onClick={discardDraft} className="text-sm text-zinc-400 hover:text-zinc-200 underline">Discard unsent edits</button>
            )}
          </div>

          {isLive && (
            <div className="border-t border-white/[0.06] pt-4 space-y-3">
              {!takeDown.open ? (
                <button type="button" onClick={() => setTakeDown((t) => ({ ...t, open: true }))} className="text-sm text-zinc-500 hover:text-zinc-300 underline">
                  Take this page down
                </button>
              ) : (
                <div className="space-y-2 text-sm">
                  <p className="text-zinc-300">
                    Visitors using your video links will land on the builds list instead. We'll review this before it goes down.
                  </p>
                  <label htmlFor="f-takedown" className="block text-zinc-400">Type the build title to confirm: <b className="text-zinc-200">{entry.live.title}</b></label>
                  <input id="f-takedown" className={INPUT} value={takeDown.text} onChange={(e) => setTakeDown((t) => ({ ...t, text: e.target.value }))} />
                  {takeDown.error && <p role="alert" className="text-red-300">{takeDown.error}</p>}
                  <div className="flex gap-3">
                    <button type="button" disabled={takeDown.sending || takeDown.text.trim().toLowerCase() !== entry.live.title.toLowerCase()}
                      onClick={sendTakeDown} className={`${BTN} bg-zinc-700 hover:bg-zinc-600 text-white`}>
                      {takeDown.sending ? 'Sending…' : 'Take it down'}
                    </button>
                    <button type="button" onClick={() => setTakeDown({ open: false, text: '', sending: false, error: null })} className="text-zinc-400 underline">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </form>

        <div className={`space-y-2 ${mobileView === 'edit' ? 'hidden lg:block' : ''}`}>
          <div className="rounded-md bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 text-xs text-amber-200">Preview, not live yet</div>
          <div inert className="rounded-lg border border-white/[0.06] bg-zinc-950 p-4 sm:p-5 select-none">
            <MemoryRouter>
              <BuildDetailView build={preview} />
            </MemoryRouter>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tab ───────────────────────────────────────────────────────────────────

export default function CreatorBuildsTab({ creator, profile, view }) {
  const [state, setState] = useState({ status: 'loading' });
  const [notice, setNotice] = useState(null);
  const [drafts, setDrafts] = useState(() => loadDrafts(creator));
  const go = (hash) => { window.location.hash = hash; };

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/builds', { credentials: 'same-origin' });
      if (res.status === 503) return setState({ status: 'off' });
      if (!res.ok) throw new Error(String(res.status));
      setState({ status: 'ready', data: await res.json() });
    } catch {
      setState({ status: 'error' });
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setDrafts(loadDrafts(creator)); }, [view, creator]);

  if (state.status === 'loading') return <div className={`${CARD} text-zinc-400`}>Loading your builds…</div>;
  if (state.status === 'off') return <div className={CARD}>Editing builds isn't switched on yet.</div>;
  if (state.status === 'error') {
    return <div className={CARD}>Couldn't load your builds. <button type="button" className="underline" onClick={load}>Try again</button></div>;
  }

  const { data } = state;
  if (view === 'list') {
    return (
      <div className="space-y-4">
        {notice && <div role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-4 text-sm text-emerald-100">{notice}</div>}
        <BuildList data={data} drafts={drafts} go={go} />
      </div>
    );
  }

  const entry = view === 'new' ? null : data.builds.find((b) => b.slug === view);
  if (view !== 'new' && !entry) {
    return <div className={CARD}>That build wasn't found. <a href="#builds" className="underline">Back to my builds</a></div>;
  }
  return (
    <Editor
      key={view}
      creator={creator}
      profile={profile}
      entry={entry}
      go={go}
      onSent={(text) => { setNotice(text); go('#builds'); load(); }}
    />
  );
}
