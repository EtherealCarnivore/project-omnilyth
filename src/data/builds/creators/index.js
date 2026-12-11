/**
 * Creator build files — one JSON file per featured creator, edited through
 * the creator portal (creators.omnilyth.app): a creator's submit opens a pull
 * request that changes only their own file, src/data/builds/creators/<id>.json.
 *
 * Plain ESM with JSON import attributes so both Vite and Node (the prerender
 * script reads seoMeta.js, which reads this) can load it. Adding a creator:
 * create <id>.json and import it here.
 *
 * File shape: { creator: "<id>", builds: [ { slug: "<id>-...", title, subtitle,
 * featured?, videoId, guides: [{ kind, label, url }], ascendancy, primarySkill,
 * patch, staleAfter, lastVerifiedPatch, summary: [], buildFile, tags: [],
 * seoTitle?, seoDescription? } ] }
 */
import iva from './iva.json' with { type: 'json' };

export const CREATOR_BUILD_FILES = [iva];

/** Every creator build, with its creator id. */
export function creatorBuildRecords() {
  return CREATOR_BUILD_FILES.flatMap((file) => file.builds.map((b) => ({ ...b, creatorId: file.creator })));
}

/** SEO title/description for a creator build, from its own fields when set. */
export function creatorBuildSeo(build, creatorName) {
  const title = build.seoTitle || `${build.title} — ${creatorName}'s PoE 2 Build`;
  const lead = build.summary?.[0] || `${creatorName}'s Path of Exile 2 build.`;
  const description = build.seoDescription
    || `${lead} Video walkthrough on YouTube${build.guides?.length ? ' and the full guide on Mobalytics' : ''}.`.slice(0, 200);
  return { title, description };
}
