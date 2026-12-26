// Derives everything the browser downloads from the curated pool.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { LOCALES, type Locale } from '@/lib/i18n';
import type { ImageRecord } from '@/types/common';
import type { GameBuilding, GameData, GameDossier, GameImage } from '@/types/game';
import type { Pool } from './validators/schema';
import type { GameContent } from './validators/game';
import { hasPhoto, type PhotographedBuilding } from '@/types/building';
import { GUEST_BUILDING_IDS } from './curated/guests';
import { FEATURED_ARCHITECT_IDS } from './curated/featured';
import { CURATED_DETAILS } from './curated/details';
import { detailRect } from './curated/details/shape';
import { PRACTICE } from './curated/practice';

/** A stable file name that does not say which building it shows. */
export function photoKey(buildingId: string): string {
  return createHash('sha256').update(`architectle:${buildingId}`).digest('hex').slice(0, 12);
}

/** File name of one cut detail, tied to its photo and exactly where it was cut. */
export function detailKey(b: { id: string; image: Pick<ImageRecord, 'commonsFile'> }, d: { x: number; y: number; w: number }): string {
  return photoKey(`${b.id}:${b.image.commonsFile}:${d.x}:${d.y}:${d.w}`);
}

function gameImage({
  photographer, license, sourceUrl, width, height,
}: ImageRecord): GameImage {
  return { photographer, license, sourceUrl, width, height };
}

/** The daily game's buildings, and those only themed rounds use. All need a photo. */
function casts(pool: Pool): { main: PhotographedBuilding[]; guests: PhotographedBuilding[] } {
  const featured = new Set(FEATURED_ARCHITECT_IDS);
  const guests = new Set(GUEST_BUILDING_IDS);
  const photographed = pool.buildings.filter(hasPhoto);
  return {
    main: photographed.filter((b) => featured.has(b.architectId)),
    guests: photographed.filter((b) => guests.has(b.id) && !featured.has(b.architectId)),
  };
}

/** Which curated records the game uses, and the extra material they need. */
export function gameContent(pool: Pool): GameContent {
  const { guests } = casts(pool);
  const featured = new Set(FEATURED_ARCHITECT_IDS);
  return {
    // Every building the game counts on, so one that lost its photo or left the
    // pool is reported instead of dropping out of the puzzles.
    buildingIds: [...new Set([...pool.buildings.filter((b) => featured.has(b.architectId)).map((b) => b.id), ...GUEST_BUILDING_IDS])],
    architectIds: [...new Set([...FEATURED_ARCHITECT_IDS, ...guests.map((b) => b.architectId)])],
    details: CURATED_DETAILS,
    practice: PRACTICE,
  };
}

type Dossiers = Record<Locale, Record<string, GameDossier>>;

function gameData(pool: Pool, source: PhotographedBuilding[]): GameData {
  const names = new Map(pool.architects.map((a) => [a.id, a.name]));
  const wanted = new Set(source.map((b) => b.architectId));

  const buildings: GameBuilding[] = source.map((b) => ({
    id: b.id,
    key: photoKey(b.id),
    name: b.name,
    architectId: b.architectId,
    coArchitects: (b.coArchitects ?? []).map((id) => ({ id, name: names.get(id) ?? id })),
    location: { city: b.location.city, countryCode: b.location.countryCode },
    inception: b.inception,
    completed: b.completed,
    typology: b.typology,
    materials: b.materials,
    image: gameImage(b.image),
    extraImages: (b.extraImages ?? []).map(gameImage),
    details: (CURATED_DETAILS[b.id] ?? []).map((d) => ({
      ...detailRect(d, b.image.width / b.image.height), file: detailKey(b, d), label: d.label,
    })),
  }));

  const architects = pool.architects.filter((a) => wanted.has(a.id)).map((a) => ({
    id: a.id,
    name: a.name,
    alternativeNames: a.alternativeNames,
    born: a.born,
    died: a.died,
    floruit: a.floruit,
    movements: a.movements,
    primaryTypology: a.primaryTypology,
    signatureMaterial: a.signatureMaterial,
    bases: PRACTICE[a.id]?.bases ?? [],
  }));

  return { buildings, architects };
}

function dossiersOf(source: PhotographedBuilding[]): Dossiers {
  return Object.fromEntries(LOCALES.map((locale) => [locale, Object.fromEntries(source.map((b) => [b.id, {
    dossier: b.dossier[locale],
    context: b.context && { body: b.context.body[locale], sources: b.context.sources },
    sources: b.sources,
    notes: (CURATED_DETAILS[b.id] ?? []).map((d) => d.note[locale]),
  }]))])) as Dossiers;
}

export type Cast = { data: GameData; dossiers: Dossiers };

export function buildGameFiles(pool: Pool): { game: Cast; guests: Cast } {
  const { main, guests } = casts(pool);
  const cast = (source: PhotographedBuilding[]) => ({ data: gameData(pool, source), dossiers: dossiersOf(source) });
  return { game: cast(main), guests: cast(guests) };
}

/** Copies the game's photos to neutral names (public/p, not committed). */
export function copyGamePhotos(buildings: GameBuilding[], root = process.cwd()): void {
  const out = path.join(root, 'public/p');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const b of buildings) {
    for (let n = 1; n <= 1 + b.extraImages.length; n += 1) {
      const suffix = n > 1 ? `-${n}` : '';
      const from = path.join(root, 'public/buildings', `${b.id}${suffix}.avif`);
      if (existsSync(from)) copyFileSync(from, path.join(out, `${b.key}${suffix}.avif`));
    }
  }
}
