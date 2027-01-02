/**
 * pob-source.mjs — the Path of Building (PoE 2) commit the data builders read.
 *
 * Pinned so a rebuild is repeatable; PoB's dev branch moves and renames files.
 * Bump SOURCE_COMMIT and PATCH together after PoB ships an export for a patch.
 *
 *   1c42e59, 2026-12-30: dev after "Export from 1.0.1" (3efe42d, 2026-12-24) and
 *   the shield / staff base file split (4e6c7b1).
 */
import fs from 'node:fs';
import path from 'node:path';

export const PATCH = '1.0.1';
export const SOURCE_COMMIT = '1c42e596f2306aa6a456bae393bdf51070f0472b';
export const SOURCE_REPO = 'PathOfBuildingCommunity/PathOfBuilding-PoE2';
export const SOURCE_REF = `${SOURCE_REPO}@${SOURCE_COMMIT}`;

const RAW = `https://raw.githubusercontent.com/${SOURCE_REPO}/${SOURCE_COMMIT}/src/Data/`;
const API = `https://api.github.com/repos/${SOURCE_REPO}/contents/src/Data/`;

/**
 * Reader for files under PoB's src/Data. With a cache dir (a copy of src/Data
 * from the same commit) nothing is fetched.
 */
export function pobReader(cacheDir) {
  return {
    async read(file) {
      if (cacheDir) return fs.readFileSync(path.join(cacheDir, file), 'utf8');
      const res = await fetch(RAW + file);
      if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
      return res.text();
    },
    /** Names of the .lua files directly inside a folder. */
    async list(dir) {
      let names;
      if (cacheDir) {
        names = fs.readdirSync(path.join(cacheDir, dir));
      } else {
        const res = await fetch(`${API}${dir}?ref=${SOURCE_COMMIT}`, { headers: { 'User-Agent': 'data-build' } });
        if (!res.ok) throw new Error(`${dir}/: HTTP ${res.status}`);
        names = (await res.json()).filter((e) => e.type === 'file').map((e) => e.name);
      }
      return names.filter((n) => n.endsWith('.lua')).sort();
    },
  };
}
