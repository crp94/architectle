// Presentational data shared between the post-game reveal
// (src/components/reveal/Reveal.tsx, Task 12) and the static archive pages
// (Task 13): the four-cell fact strip, the provenance line, and the
// architect subtitle (span + movement label). Pulled out to one place so
// the archive doesn't reimplement — and drift from — the reveal's reading
// of the same `Building`/`Architect` fields.
import type { Building } from '@/types/building';
import type { Architect } from '@/types/architect';
import type { ImageRecord, Material, Typology } from '@/types/common';
import type { FamilyId } from '@/types/movement';
import type { Stats } from '@/lib/storage';
import { t, type Locale } from '@/lib/i18n';
import { movementName } from '@/lib/movementIndex';

export const TYPOLOGY_KEY: Record<Typology, string> = {
  housing: 'typologyHousing',
  civic: 'typologyCivic',
  sacral: 'typologySacral',
  cultural: 'typologyCultural',
  commercial: 'typologyCommercial',
  industrial: 'typologyIndustrial',
  educational: 'typologyEducational',
  infrastructure: 'typologyInfrastructure',
  tower: 'typologyTower',
  domestic: 'typologyDomestic',
};

export const MATERIAL_KEY: Record<Material, string> = {
  concrete: 'materialConcrete',
  brick: 'materialBrick',
  'steel-and-glass': 'materialSteelGlass',
  timber: 'materialTimber',
  stone: 'materialStone',
  earth: 'materialEarth',
  mixed: 'materialMixed',
};

/** Best-effort human label for the architect's dominant movement (design
 * spec §4.4's "unaffiliated never matches anything" carries over here: an
 * unaffiliated architect gets a plain label, never an invented one).
 * Movement names (`Movement.name` in src/data/movements.ts) are not
 * localized in the data — they're proper nouns treated the same across
 * locales, the same way "Brutalism" reads unchanged in en/es/it prose. */
export function architectMovementLabel(architect: Pick<Architect, 'movements'>, locale: Locale): string {
  if (architect.movements === 'unaffiliated') return t(locale, 'architectUnaffiliated');
  const primary = architect.movements.find((m) => m.primary) ?? architect.movements[0];
  if (!primary) return t(locale, 'architectUnaffiliated');
  return movementName(primary.id);
}

/**
 * Life dates as a reader would write them. A missing death year is never
 * shown as a claim that the architect is alive: it may simply not be known.
 */
export function architectSpan(architect: Pick<Architect, 'born' | 'died' | 'floruit'>, locale: Locale): string {
  const { born, died, floruit } = architect;
  if (born !== null && died !== null) return `${born}–${died}`;
  if (born !== null) return t(locale, 'spanBorn', { year: born });
  if (died !== null) return t(locale, 'spanDied', { year: died });
  return t(locale, 'spanActive', { start: floruit.start, end: floruit.end });
}

export type FactCell = { key: string; label: string; value: string };

type FactSource = Pick<Building, 'completed' | 'inception' | 'typology' | 'materials'>
  & { location: Pick<Building['location'], 'city' | 'countryCode'> };

/** Country names in the reader's language, e.g. "IT" as "Italia". */
export function countryName(countryCode: string, locale: Locale): string {
  return new Intl.DisplayNames([locale], { type: 'region' }).of(countryCode) ?? countryCode;
}

export function buildFacts(building: FactSource, locale: Locale): FactCell[] {
  // An unfinished building shows when it was begun, labelled as such.
  const year = building.completed !== null
    ? { key: 'completed', label: t(locale, 'factCompleted'), value: String(building.completed) }
    : { key: 'completed', label: t(locale, 'clueYearBegun'), value: String(building.inception) };
  const location = `${building.location.city}, ${countryName(building.location.countryCode, locale)}`;
  const typology = t(locale, TYPOLOGY_KEY[building.typology]);
  const material = building.materials.map((m) => t(locale, MATERIAL_KEY[m])).join(' / ');
  return [
    year,
    { key: 'location', label: t(locale, 'factLocation'), value: location },
    { key: 'typology', label: t(locale, 'factTypology'), value: typology },
    { key: 'material', label: t(locale, 'factMaterial'), value: material },
  ];
}

export const FAMILY_KEY: Record<FamilyId, string> = {
  classical: 'familyClassical',
  medieval: 'familyMedieval',
  islamic: 'familyIslamic',
  'renaissance-baroque': 'familyRenaissanceBaroque',
  revivalist: 'familyRevivalist',
  modernism: 'familyModernism',
  postmodernism: 'familyPostmodernism',
  contemporary: 'familyContemporary',
  vernacular: 'familyVernacular',
};

/** Human label for a movement's `FamilyId` (used on the movement archive
 * page) — routed through i18n.ts like every other player-facing label,
 * rather than titlecasing the raw enum id. */
export function familyLabel(family: FamilyId, locale: Locale): string {
  return t(locale, FAMILY_KEY[family]);
}

/** Photographer and licence, short enough to sit under a photo in play. */
export function imageCredit(image: Pick<ImageRecord, 'photographer' | 'license'>, locale: Locale): string {
  return `${t(locale, 'provenancePhotographerLabel')}: ${image.photographer} · ${image.license}`;
}

/** Each licence's own deed, or null for the public domain, which has none. */
export function licenseUrl(license: ImageRecord['license']): string | null {
  if (license === 'PD') return null;
  if (license === 'CC0') return 'https://creativecommons.org/publicdomain/zero/1.0/';
  const [, kind, version] = license.split(' ');
  return `https://creativecommons.org/licenses/${kind.toLowerCase()}/${version}/`;
}

/** One-line autocomplete descriptor (design spec §4: "primary movement +
 * typology" — no new curated field, purely derived from data already on
 * `Architect`). Reuses `architectMovementLabel`'s `unaffiliated` handling
 * rather than inventing a movement label for an architect who has none. */
export function architectDescriptor(architect: Pick<Architect, 'movements' | 'primaryTypology'>, locale: Locale): string {
  const movement = architectMovementLabel(architect, locale);
  const typology = t(locale, TYPOLOGY_KEY[architect.primaryTypology]);
  return `${movement} · ${typology}`;
}

/** Path of a building's nth extra photo in the archive. */
export function extraImageSrc(buildingId: string, index: number): string {
  return `/buildings/${buildingId}-${index + 2}.avif`;
}

/** A guess count (1..6) paired with how many finished daily rounds took
 * exactly that many guesses — one row of the reveal's distribution bar. */
export type DistributionBar = { guesses: number; count: number; pct: number };

export type StatsSummary = {
  played: number;
  winPct: string;
  streak: number;
  maxStreak: number;
  distribution: DistributionBar[];
};

/**
 * Derives the reveal's stats-block display values from the raw, persistent
 * `Stats` record (src/lib/storage.ts — played/wins/streak/maxStreak/
 * distribution counts, kept independently of any single day's `GameState`
 * so they survive past the daily round that produced them) — pure
 * formatting, no game logic of its own. `winPct` is a bare
 * `"{n}%"` string (like `architectSpan`'s bare year range above): a
 * formatted statistic, not a sentence, so it isn't routed through
 * `t()`. Each distribution bar's `pct` is scaled against the single
 * largest bucket (never against `played`), so the most-common guess count
 * always draws a full-width bar and the rest read relative to it — the
 * same "distribution shape", not raw share of games played.
 */
export function statsSummary(stats: Stats): StatsSummary {
  const winPct = stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0;
  const max = Math.max(1, ...stats.distribution);
  const distribution = stats.distribution.map((count, i) => ({
    guesses: i + 1,
    count,
    pct: Math.round((count / max) * 100),
  }));
  return {
    played: stats.played,
    winPct: `${winPct}%`,
    streak: stats.streak,
    maxStreak: stats.maxStreak,
    distribution,
  };
}
