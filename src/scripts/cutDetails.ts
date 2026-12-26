// `npm run data:details`: cuts every curated detail from a large
// Commons copy of its photograph into public/d (committed). A detail is about 4%
// of the photo, too few pixels to cut from the 1600px copy in
// public/buildings. Safe to re-run: only missing cuts are fetched, and cuts
// no curated detail refers to any more are removed.
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { CURATED_BUILDINGS } from './curated';
import { CURATED_DETAILS } from './curated/details';
import { DETAIL_DIR, detailRect } from './curated/details/shape';
import { hasPhoto } from '@/types/building';
import { USER_AGENT, commonsOriginalUrl, fetchOriginal } from './fetchImages';
import { detailKey } from './gameFiles';

const MAX_WIDTH = 960;
const PAUSE_MS = 1000;

/** Commons' own 3840px copy: a detail cut from it is as sharp as the game can
 * show, at a tenth of the download. Smaller originals have no such copy. */
async function fetchLarge(commonsFile: string): Promise<Buffer> {
  const url = commonsOriginalUrl(commonsFile);
  const name = url.slice(url.lastIndexOf('/') + 1);
  const res = await fetch(`${url.replace('/commons/', '/commons/thumb/')}/3840px-${name}`, { headers: { 'User-Agent': USER_AGENT } });
  return res.ok ? Buffer.from(await res.arrayBuffer()) : fetchOriginal(url);
}

async function main(): Promise<void> {
  mkdirSync(DETAIL_DIR, { recursive: true });
  const wanted = new Set<string>();
  const failures: string[] = [];
  const buildings = new Map(CURATED_BUILDINGS.map((b) => [b.id, b]));
  const entries = Object.entries(CURATED_DETAILS);

  for (const [n, [id, details]] of entries.entries()) {
    const building = buildings.get(id);
    if (!building || !hasPhoto(building)) throw new Error(`details given for "${id}", which is unknown or has no photo`);
    const cuts = details.map((d) => ({ d, file: `${detailKey(building, d)}.avif` }));
    cuts.forEach(({ file }) => wanted.add(file));
    const missing = cuts.filter(({ file }) => !existsSync(path.join(DETAIL_DIR, file)));
    if (missing.length === 0) continue;
    try {
      const original = await fetchLarge(building.image.commonsFile);
      const { data, info } = await sharp(original, { limitInputPixels: false }).rotate().toColourspace('srgb')
        .removeAlpha().raw().toBuffer({ resolveWithObject: true });
      const aspect = info.width / info.height;
      // The rectangles were drawn on our copy; a re-cropped upload would not match.
      if (Math.abs(aspect / (building.image.width / building.image.height) - 1) > 0.02) throw new Error('original has a different shape now');
      let widths = '';
      for (const { d, file } of missing) {
        const r = detailRect(d, aspect);
        const cut = await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels as 3 }, limitInputPixels: false })
          .extract({
            left: Math.round(r.x * info.width),
            top: Math.round(r.y * info.height),
            width: Math.floor(r.w * info.width),
            height: Math.min(Math.floor(r.h * info.height), info.height - Math.round(r.y * info.height)),
          })
          .resize({ width: MAX_WIDTH, withoutEnlargement: true })
          .avif({ quality: 55 })
          .toFile(path.join(DETAIL_DIR, file));
        widths += ` ${cut.width}`;
      }
      console.log(`[${n + 1}/${entries.length}] ${id}${widths}`);
    } catch (err) {
      failures.push(id);
      console.error(`[${n + 1}/${entries.length}] ${id} FAILED: ${(err as Error).message}`);
    }
    await new Promise((resolve) => { setTimeout(resolve, PAUSE_MS); });
  }

  if (failures.length > 0) {
    console.error(`${failures.length} failed: ${failures.join(' ')}`);
    process.exitCode = 1;
    return;
  }
  for (const file of readdirSync(DETAIL_DIR)) if (!wanted.has(file)) rmSync(path.join(DETAIL_DIR, file));
}

main();
