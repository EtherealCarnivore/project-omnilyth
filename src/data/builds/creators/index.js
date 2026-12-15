/**
 * Creator build files — one JSON file per featured creator, edited through
 * the creator portal (creators.omnilyth.app): a creator's submit commits only
 * their own file, src/data/builds/creators/<id>.json, straight to master.
 *
 * Plain ESM with JSON import attributes so both Vite and Node (the prerender
 * script reads seoMeta.js, which reads this) can load it. Adding a creator:
 * create <id>.json and import it here.
 *
 * File shape: { creator: "<id>", builds: [ { slug: "<id>-...", title, subtitle,
 * featured?, leagueStart?, addedAt, updatedAt, videoId (null for a
 * guide-only build), guides: [{ kind, label, url }], ascendancy, primarySkill,
 * patch, staleAfter, lastVerifiedPatch, summary: [], buildFile, tags: [],
 * seoTitle?, seoDescription? } ] }
 */
import { cutAtWord } from '../../../lib/creatorBuildForm.js';
import iva from './iva.json' with { type: 'json' };

export const CREATOR_BUILD_FILES = [iva];

/** Every creator build, with its creator id. */
export function creatorBuildRecords() {
  return CREATOR_BUILD_FILES.flatMap((file) => file.builds.map((b) => ({ ...b, creatorId: file.creator })));
}

/** SEO title/description for a creator build, from its own fields when set. */
export function creatorBuildSeo(build, creatorName) {
  const title = build.seoTitle || `${build.title} — ${creatorName}'s PoE 2 Build`;
  const lead = build.summary?.[0]?.trim() || `${creatorName}'s Path of Exile 2 build.`;
  const hasGuide = !!build.guides?.length;
  let tail = '';
  if (build.videoId) tail = ` Video walkthrough on YouTube${hasGuide ? ' and the full guide on Mobalytics' : ''}.`;
  else if (hasGuide) tail = ' Full guide on Mobalytics with gear, passive tree and gems.';
  const sentence = /[.!?…]["'”’)\]]*$/.test(lead) ? lead : `${lead.replace(/[\s,;:–—-]+$/, '')}.`;
  const description = build.seoDescription || cutAtWord(`${sentence}${tail}`, 200);
  return { title, description };
}
