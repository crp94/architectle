// What every building and architect in the GAME must carry, beyond what the
// archive needs: details to read, and a sourced place of practice.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { m49For } from '@/lib/m49';
import { hasPhoto } from '@/types/building';
import { LOCALES } from '@/lib/i18n';
import type { Pool, Violation } from './schema';
import { DETAIL_DIR, detailRect, type DetailFile } from '../curated/details/shape';
import type { Practice } from '@/types/game';
import { detailKey } from '../gameFiles';

const MIN_DETAILS = 3;
const MAX_DETAILS = 4;
const MAX_LABEL = 14;
const EPSILON = 0.002;

export type GameContent = { buildingIds: string[]; architectIds: string[]; details: DetailFile; practice: Record<string, Practice> };

export function validateGame(
  pool: Pool, { buildingIds, architectIds, details, practice }: GameContent, detailDir: string = DETAIL_DIR,
): Violation[] {
  const out: Violation[] = [];
  const fail = (rule: string, subject: string, detail: string) => out.push({ rule, subject, detail });

  for (const id of buildingIds) {
    const b = pool.buildings.find((x) => x.id === id);
    if (!b) { fail('game-building-exists', id, `"${id}" is not in the pool`); continue; }
    if (!hasPhoto(b)) { fail('game-building-photo', id, 'has no photo, so no round can use it'); continue; }
    const own = details[id] ?? [];
    if (own.length < MIN_DETAILS || own.length > MAX_DETAILS) {
      fail('details-count', id, `${own.length} details; ${MIN_DETAILS} to ${MAX_DETAILS} required`);
    }
    own.forEach((d, i) => {
      const r = detailRect(d, b.image.width / b.image.height);
      if (r.x < 0 || r.y < 0 || r.w <= 0 || r.x + r.w > 1 + EPSILON || r.y + r.h > 1 + EPSILON) {
        fail('detail-in-bounds', id, `detail ${i + 1} leaves the photo`);
      }
      if (!existsSync(path.join(detailDir, `${detailKey(b, d)}.avif`))) {
        fail('detail-cut-exists', id, `detail ${i + 1} has no picture; run npm run data:details`);
      }
      for (const l of LOCALES) {
        if (!d.label[l].trim() || !d.note[l].trim()) fail('localized-complete', id, `detail ${i + 1} lacks its ${l} label or note`);
        if (d.label[l].length > MAX_LABEL) fail('detail-label-length', id, `"${d.label[l]}" is over ${MAX_LABEL} characters`);
      }
    });
    for (const l of LOCALES) {
      if (new Set(own.map((d) => d.label[l].toLowerCase())).size < own.length) fail('detail-labels-differ', id, `two details share a ${l} label`);
    }
  }

  for (const id of architectIds) {
    const p = practice[id];
    if (!p) { fail('practice-recorded', id, 'no entry in curated/practice.ts (an empty one is fine)'); continue; }
    if (p.bases.length > 0 && p.sources.length === 0) fail('practice-requires-source', id, 'a base is given without a source');
    for (const b of p.bases) if (!m49For(b.countryCode)) fail('practice-country', id, `unknown country code "${b.countryCode}"`);
  }
  return out;
}
