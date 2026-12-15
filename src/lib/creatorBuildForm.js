/**
 * creatorBuildForm.js — the creator portal editor's form logic: link parsing,
 * slug preview and the same checks the Worker makes (workers/creatorBuilds.js
 * is the authority; these only give instant feedback). Pure functions.
 */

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
    else id = url.pathname.match(/^\/(shorts|live|embed)\/([^/]+)/)?.[2] || null;
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

export function isMobalyticsLink(input) {
  try {
    const url = new URL(String(input ?? '').trim());
    return url.protocol === 'https:' && url.hostname === 'mobalytics.gg' && url.pathname.startsWith('/poe-2/');
  } catch {
    return false;
  }
}

export function slugify(title) {
  return String(title ?? '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/g, '');
}

export const paragraphs = (text) => String(text ?? '').split(/\n\s*\n/).map((p) => p.replace(/\s+/g, ' ').trim()).filter(Boolean);

export const EMPTY_FORM = { videoUrl: '', title: '', description: '', guides: [''], subtitle: '', ascendancy: '', primarySkill: '', leagueStart: false };

/** Form state from a build as /api/builds returns it. */
export function formFromBuild(b) {
  if (!b) return { ...EMPTY_FORM };
  return {
    videoUrl: b.videoId ? `https://www.youtube.com/watch?v=${b.videoId}` : '',
    title: b.title || '',
    description: b.description || '',
    guides: b.guides?.length ? [...b.guides] : [''],
    subtitle: b.subtitle || '',
    ascendancy: b.ascendancy || '',
    primarySkill: b.primarySkill || '',
    leagueStart: !!b.leagueStart,
  };
}

/** Field errors, keyed by field; empty object when the form can be sent. */
export function validate(form) {
  const errors = {};
  if (form.videoUrl.trim() && !youtubeId(form.videoUrl)) errors.videoUrl = "That doesn't look like a YouTube video link. Copy it from the Share button under the video.";
  const title = form.title.trim();
  if (title.length < 3) errors.title = 'Add a title for the build.';
  else if (title.length > 70) errors.title = "Keep the title under 70 characters. It's shown on the build card.";
  else if (!slugify(title)) errors.title = 'The title needs some letters or numbers.';
  const paras = paragraphs(form.description);
  if (!paras.length) errors.description = 'Add a short description.';
  else if (paras.length > 3) errors.description = 'Keep it to three short paragraphs.';
  else if (paras.some((p) => p.length > 600)) errors.description = 'Each paragraph: keep it under 600 characters.';
  const links = form.guides.map((g) => g.trim()).filter(Boolean);
  if (!links.length) errors.guides = 'Add the link to your Mobalytics guide.';
  else if (links.some((l) => !isMobalyticsLink(l))) errors.guides = 'This link should open a build guide on Mobalytics (it usually contains /builds/).';
  if (form.subtitle.trim().length > 80) errors.subtitle = 'Keep it under 80 characters.';
  if (form.ascendancy.trim().length > 60) errors.ascendancy = 'Keep it under 60 characters.';
  if (form.primarySkill.trim().length > 80) errors.primarySkill = 'Keep it under 80 characters.';
  return errors;
}

/** The request body for POST /api/builds. */
export function toSubmission(form, slug) {
  return {
    ...(slug ? { slug } : {}),
    videoUrl: form.videoUrl.trim(),
    title: form.title.trim(),
    description: form.description,
    guides: form.guides.map((g) => g.trim()).filter(Boolean),
    subtitle: form.subtitle.trim(),
    ascendancy: form.ascendancy.trim(),
    primarySkill: form.primarySkill.trim(),
    leagueStart: !!form.leagueStart,
  };
}

/** A build record shaped like src/data/builds for the preview (BuildDetailView). */
export function previewBuild(form, { slug, creator, profile, patch = '1.0', featured = false }) {
  const videoId = youtubeId(form.videoUrl);
  return {
    slug: slug || `${creator}-${slugify(form.title) || 'new-build'}`,
    title: form.title.trim() || 'Your build title',
    subtitle: form.subtitle.trim() || null,
    games: ['poe2'],
    featured,
    leagueStart: !!form.leagueStart,
    creator: profile ? { ...profile, channelUrl: profile.url, kind: 'creator' } : null,
    videoId,
    video: videoId ? `https://www.youtube.com/watch?v=${videoId}` : null,
    guides: form.guides.map((g) => g.trim()).filter(isMobalyticsLink).map((url) => ({ kind: 'mobalytics', label: 'Full guide on Mobalytics', url })),
    ascendancy: form.ascendancy.trim() || null,
    primarySkill: form.primarySkill.trim() || null,
    levelBand: null,
    patch,
    staleAfter: null,
    lastVerifiedPatch: patch,
    summary: paragraphs(form.description),
    buildFile: null,
    tags: [],
    sourceUrl: null,
  };
}

/**
 * Shorten text to at most `max` characters at a word boundary, ending with
 * `mark` ("…" by default; '' for a field the user edits) when something was
 * cut. When the last word break is in the first half (one very long word),
 * or nothing would be left, the text is cut hard instead.
 */
export function cutAtWord(text, max, mark = '…') {
  const s = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const limit = max - mark.length;
  let room = s.slice(0, limit);
  // Don't leave half of a surrogate pair (emoji) at a hard cut.
  if (/[\uD800-\uDBFF]$/.test(room)) room = room.slice(0, -1);
  let head = room;
  if (s[limit] !== ' ') {
    const space = room.lastIndexOf(' ');
    if (space >= limit / 2) head = room.slice(0, space);
  }
  head = head.replace(/[\s,;:|/&+([{–—-]+$/, '');
  if (!head) head = room.trim();
  if (mark && /[.!?…]$/.test(head)) return head;
  return `${head}${mark}`;
}
