/*
 * creatorBuilds.js — the creator portal's build editor, server side.
 *
 * A creator's builds live in src/data/builds/creators/<id>.json on master.
 * Changes never go to master directly: each creator has one branch,
 * creator/<id>, and one open pull request from it. Every submit (add, edit,
 * take down) rewrites <id>.json on that branch and opens the pull request if
 * none is open, so several pending changes collect in one review and can't
 * conflict with each other. The site owner merges it; the site deploys.
 *
 * Only the creator's own file is ever written. Every field is validated and
 * normalised here; the fields a creator doesn't see (patch, tags, featured, dates,
 * buildFile, slug prefix) are set or kept here too.
 *
 * Env: GITHUB_PR_TOKEN (secret; fine-grained, this repo only, Contents +
 * Pull requests read/write), CURRENT_POE2_PATCH (var), GITHUB_REPO (var,
 * "owner/name"). Called from creatorPortal.js after the Access token check.
 */

const API = 'https://api.github.com';
const BASE = 'master';
const MAX_BODY = 16_384;
const COMMIT_IDENTITY = {
  name: 'EtherealCarnivore',
  email: '42915554+EtherealCarnivore@users.noreply.github.com',
};

// ─── GitHub ────────────────────────────────────────────────────────────────

class GitHubError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function gh(env, path, { method = 'GET', body } = {}) {
  const res = await fetch(`${API}/repos/${env.GITHUB_REPO}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${String(env.GITHUB_PR_TOKEN).trim()}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'omnilyth-creator-portal',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new GitHubError(res.status, `GitHub ${method} ${path} -> ${res.status}`);
  return res.status === 204 ? {} : res.json();
}

function decodeBase64Utf8(b64) {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function encodeBase64Utf8(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

const filePath = (creator) => `src/data/builds/creators/${creator}.json`;
const branchName = (creator) => `creator/${creator}`;

async function readFile(env, creator, ref) {
  const res = await gh(env, `/contents/${filePath(creator)}?ref=${encodeURIComponent(ref)}`);
  if (!res) return { file: { creator, builds: [] }, sha: null };
  const file = JSON.parse(decodeBase64Utf8(res.content));
  if (file.creator !== creator || !Array.isArray(file.builds)) throw new GitHubError(500, 'creator file has an unexpected shape');
  return { file, sha: res.sha };
}

async function openPull(env, creator) {
  const owner = env.GITHUB_REPO.split('/')[0];
  const pulls = await gh(env, `/pulls?state=open&head=${encodeURIComponent(`${owner}:${branchName(creator)}`)}&base=${BASE}`);
  return pulls && pulls[0] ? pulls[0] : null;
}

/**
 * A note for the creator: the newest comment on the pull request made after
 * the creator's latest submission. (The pull request is opened with the
 * owner's token, so GitHub won't let the owner "request changes" on it; a
 * plain comment does the job, and the creator's next submit clears it.)
 */
async function changesRequested(env, pr) {
  const commit = await gh(env, `/commits/${pr.head.sha}`);
  const since = Date.parse(commit?.commit?.committer?.date || pr.updated_at);
  const comments = (await gh(env, `/issues/${pr.number}/comments?per_page=100`)) || [];
  const latest = comments.filter((c) => Date.parse(c.created_at) > since).pop();
  return latest ? String(latest.body || '').slice(0, 2000) : null;
}

/** The last closed-without-merging pull request in the past two weeks, if any. */
async function recentlyDeclined(env, creator) {
  const owner = env.GITHUB_REPO.split('/')[0];
  const pulls = (await gh(env, `/pulls?state=closed&head=${encodeURIComponent(`${owner}:${branchName(creator)}`)}&base=${BASE}&sort=updated&direction=desc&per_page=5`)) || [];
  const cutoff = Date.now() - 14 * 86400_000;
  const pr = pulls.find((p) => !p.merged_at && Date.parse(p.closed_at) > cutoff);
  return pr ? { closedAt: pr.closed_at, number: pr.number } : null;
}

// ─── Validation ────────────────────────────────────────────────────────────

class InputError extends Error {}

const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g;
const cleanLine = (v) => String(v ?? '').replace(CONTROL_RE, '').replace(/\s+/g, ' ').trim();

function text(v, field, { min = 0, max }) {
  const s = cleanLine(v);
  if (s.length < min) throw new InputError(min > 0 && !s ? `${field} is required.` : `${field} is too short.`);
  if (s.length > max) throw new InputError(`${field}: keep it under ${max} characters.`);
  return s;
}

/** YouTube video id from any common link form, or a bare id. */
export function youtubeId(input) {
  const s = String(input ?? '').trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  let url;
  try {
    url = new URL(s);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  const host = url.hostname.replace(/^(www|m|music)\./, '');
  let id = null;
  if (host === 'youtu.be') id = url.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com') {
    if (url.pathname === '/watch') id = url.searchParams.get('v');
    else {
      const m = url.pathname.match(/^\/(shorts|live|embed)\/([^/]+)/);
      if (m) id = m[2];
    }
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

/** A Mobalytics PoE 2 link, normalised; null when it isn't one. */
export function mobalyticsUrl(input) {
  let url;
  try {
    url = new URL(String(input ?? '').trim());
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.hostname !== 'mobalytics.gg' || !url.pathname.startsWith('/poe-2/')) return null;
  if (url.username || url.password || url.port) return null;
  const out = url.toString();
  return out.length <= 600 ? out : null;
}

export function slugify(title) {
  return title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/g, '');
}

/** Validate a submitted build and return the record to store. */
export function normaliseBuild(input, { creator, existing, patch, today = new Date().toISOString().slice(0, 10) }) {
  if (!input || typeof input !== 'object') throw new InputError('Nothing was sent.');
  const videoId = youtubeId(input.videoUrl);
  if (!videoId) throw new InputError("That doesn't look like a YouTube video link. Copy it from the Share button under the video.");

  const title = text(input.title, 'Build title', { min: 3, max: 70 });
  const paragraphs = String(input.description ?? '').replace(CONTROL_RE, '').split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!paragraphs.length) throw new InputError('Add a short description.');
  if (paragraphs.length > 3) throw new InputError('Keep the description to three short paragraphs.');
  if (paragraphs.some((p) => p.length > 600)) throw new InputError('Each description paragraph: keep it under 600 characters.');

  const links = Array.isArray(input.guides) ? input.guides.filter((g) => String(g ?? '').trim()) : [];
  if (!links.length) throw new InputError('Add the link to your Mobalytics guide.');
  if (links.length > 3) throw new InputError('Up to three Mobalytics links.');
  const guides = links.map((l) => {
    const url = mobalyticsUrl(l);
    if (!url) throw new InputError('This link should open a build guide on Mobalytics (it usually contains /builds/).');
    return { kind: 'mobalytics', label: 'Full guide on Mobalytics', url };
  });

  const subtitle = text(input.subtitle, 'Subtitle', { max: 80 });
  const ascendancy = text(input.ascendancy, 'Ascendancy', { max: 60 });
  const primarySkill = text(input.primarySkill, 'Main skill', { max: 80 });

  const words = `${title} ${ascendancy}`.toLowerCase().match(/[a-z0-9]+/g) || [];
  const tags = [...new Set([...words.filter((w) => w.length > 2), creator])].slice(0, 12);

  const record = {
    slug: existing?.slug,
    title,
    subtitle: subtitle || null,
    featured: existing?.featured || false,
    // The day it was submitted (not merged); the Builds page sorts newest first.
    addedAt: existing?.addedAt || today,
    updatedAt: today,
    videoId,
    guides,
    ascendancy: ascendancy || null,
    primarySkill: primarySkill || null,
    patch: existing?.patch || patch,
    staleAfter: existing?.staleAfter || null,
    lastVerifiedPatch: existing?.lastVerifiedPatch || patch,
    summary: paragraphs,
    buildFile: existing?.buildFile || null,
    tags,
  };
  // Hand-tuned search titles stay only while the text they describe is unchanged.
  if (existing?.seoTitle && existing.title === title && JSON.stringify(existing.summary) === JSON.stringify(paragraphs)) {
    record.seoTitle = existing.seoTitle;
    if (existing.seoDescription) record.seoDescription = existing.seoDescription;
  }
  return record;
}

// ─── Handlers ──────────────────────────────────────────────────────────────

const strip = (b) => ({
  slug: b.slug, title: b.title, subtitle: b.subtitle || '', videoId: b.videoId,
  guides: (b.guides || []).map((g) => g.url), ascendancy: b.ascendancy || '', primarySkill: b.primarySkill || '',
  description: (b.summary || []).join('\n\n'), patch: b.patch || null,
});

/** GET /api/builds — live builds, the pending version, and review status. */
export async function listBuilds(env, creator) {
  const live = await readFile(env, creator, BASE);
  const pr = await openPull(env, creator);
  const pending = pr ? await readFile(env, creator, branchName(creator)) : null;
  const note = pr ? await changesRequested(env, pr) : null;
  const declined = pr ? null : await recentlyDeclined(env, creator);

  const liveBySlug = new Map(live.file.builds.map((b) => [b.slug, b]));
  const pendingBySlug = pending ? new Map(pending.file.builds.map((b) => [b.slug, b])) : null;
  const slugs = [...new Set([...liveBySlug.keys(), ...(pendingBySlug ? pendingBySlug.keys() : [])])];

  const builds = slugs.map((slug) => {
    const l = liveBySlug.get(slug) || null;
    const p = pendingBySlug ? pendingBySlug.get(slug) || null : l;
    let status = 'live';
    if (!l && p) status = 'new';
    else if (l && !p) status = 'removal';
    else if (l && p && JSON.stringify(l) !== JSON.stringify(p)) status = 'changed';
    return { slug, status, live: l ? strip(l) : null, pending: p && status !== 'live' ? strip(p) : null };
  });

  return {
    builds,
    review: pr ? { state: note ? 'changesRequested' : 'waiting', note, since: pr.created_at, updated: pr.updated_at } : null,
    declined: declined ? { closedAt: declined.closedAt } : null,
    reserved: [...new Set([...(live.file.retired || []), ...(pending?.file.retired || [])])],
  };
}

async function readJsonBody(request) {
  const type = request.headers.get('content-type') || '';
  if (!type.startsWith('application/json')) throw new InputError('Send JSON.');
  // Refuse a declared oversize body before reading it; the length check below covers the rest.
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY) throw new InputError('That is too long.');
  const raw = await request.text();
  if (raw.length > MAX_BODY) throw new InputError('That is too long.');
  try {
    return JSON.parse(raw);
  } catch {
    throw new InputError('Send JSON.');
  }
}

/** Write the new file to creator/<id> and make sure a pull request is open. */
async function commitChange(env, creator, mutate, summary) {
  let pr = await openPull(env, creator);
  const branch = branchName(creator);

  if (!pr) {
    // Start the branch from master (also resets a leftover branch from an old review).
    const head = await gh(env, `/git/ref/heads/${BASE}`);
    if (!head) throw new GitHubError(500, 'master not found');
    const existing = await gh(env, `/git/ref/heads/${branch}`);
    if (existing) await gh(env, `/git/refs/heads/${branch}`, { method: 'PATCH', body: { sha: head.object.sha, force: true } });
    else await gh(env, '/git/refs', { method: 'POST', body: { ref: `refs/heads/${branch}`, sha: head.object.sha } });
  }

  const { file, sha } = await readFile(env, creator, branch);
  const next = mutate(structuredClone(file));
  await gh(env, `/contents/${filePath(creator)}`, {
    method: 'PUT',
    body: {
      message: `Creator portal (${creator}): ${summary}`,
      content: encodeBase64Utf8(`${JSON.stringify(next, null, 2)}\n`),
      branch,
      ...(sha ? { sha } : {}),
      author: COMMIT_IDENTITY,
      committer: COMMIT_IDENTITY,
    },
  });

  if (!pr) {
    pr = await gh(env, '/pulls', {
      method: 'POST',
      body: {
        title: `Creator portal: ${creator} build changes`,
        head: branch,
        base: BASE,
        body: `Submitted by the creator through creators.omnilyth.app. Only \`${filePath(creator)}\` changes.\n\nCheck the text and links, then merge to publish (pushing master deploys). To send a note back to the creator's portal, comment on this pull request; it clears when they submit again.`,
      },
    });
  }
  return pr;
}

/** POST /api/builds — add a build or edit one; body { slug?, videoUrl, title, description, guides[], subtitle?, ascendancy?, primarySkill? }. */
export async function submitBuild(request, env, creator) {
  const input = await readJsonBody(request);
  let saved;
  await commitChange(env, creator, (file) => {
    const reserved = new Set([...(file.retired || []), ...file.builds.map((b) => b.slug)]);
    const existing = input.slug ? file.builds.find((b) => b.slug === input.slug) : null;
    if (input.slug && !existing) throw new InputError("That build wasn't found. Reload the page and try again.");
    const record = normaliseBuild(input, { creator, existing, patch: env.CURRENT_POE2_PATCH || '1.0' });
    if (!existing) {
      const base = slugify(record.title);
      if (!base) throw new InputError('The title needs some letters or numbers.');
      let slug = `${creator}-${base}`;
      for (let n = 2; reserved.has(slug); n++) slug = `${creator}-${base}-${n}`;
      record.slug = slug;
      file.builds.push(record);
    } else {
      file.builds[file.builds.indexOf(existing)] = record;
    }
    saved = record;
    return file;
  }, input.slug ? `update ${input.slug}` : 'add a build');
  return { slug: saved.slug };
}

/** POST /api/builds/remove — take a build down; body { slug, confirmTitle }. The address stays reserved. */
export async function removeBuild(request, env, creator) {
  const input = await readJsonBody(request);
  await commitChange(env, creator, (file) => {
    const existing = file.builds.find((b) => b.slug === input.slug);
    if (!existing) throw new InputError("That build wasn't found. Reload the page and try again.");
    if (cleanLine(input.confirmTitle).toLowerCase() !== existing.title.toLowerCase()) {
      throw new InputError('Type the build title exactly to confirm.');
    }
    file.builds = file.builds.filter((b) => b !== existing);
    file.retired = [...new Set([...(file.retired || []), existing.slug])];
    return file;
  }, `take down ${input.slug}`);
  return { slug: input.slug };
}

export { InputError, GitHubError };
