// The slim records the browser downloads. Written by `data:curate` from the
// same curated source as the archive; prose lives in per-language files that
// load on demand (src/lib/dossiers.ts).
import type { Architect } from './architect';
import type { Building } from './building';
import type { ContextBlock, ImageRecord, LocalizedString, Rect, Source } from './common';

/** Where an architect's own practice was based, most important place first. */
export type PracticeBase = { city: string; countryCode: string };

export type Practice = { bases: PracticeBase[]; sources: Source[] };

export type GameArchitect = Pick<Architect,
  'id' | 'name' | 'alternativeNames' | 'born' | 'died' | 'floruit' | 'movements' | 'primaryTypology' | 'signatureMaterial'
> & { bases: PracticeBase[] };

export type GameImage = Pick<ImageRecord, 'photographer' | 'license' | 'sourceUrl' | 'width' | 'height'>;

export type GameBuilding = Pick<Building,
  'id' | 'name' | 'architectId' | 'inception' | 'completed' | 'typology' | 'materials'
> & {
  /** Names the photo files, so an image address does not give the answer. */
  key: string;
  location: Pick<Building['location'], 'city' | 'countryCode'>;
  coArchitects: { id: string; name: string }[];
  image: GameImage;
  extraImages: GameImage[];
  details: GameDetail[];
};

/** One hand-picked part of the photograph; `file` names its own picture. */
export type GameDetail = Rect & { file: string; label: LocalizedString };

export type GameData = { buildings: GameBuilding[]; architects: GameArchitect[] };

/** One building's prose in one language. */
export type GameDossier = {
  dossier: string;
  context: { body: string; sources: ContextBlock['sources'] } | null;
  sources: Source[];
  /** What each of the building's details shows, in the same order. */
  notes: string[];
};
