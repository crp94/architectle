import { m49For } from '@/lib/m49';
import type { GameArchitect } from '@/types/game';

/** How near the two practices were based. UNKNOWN when either has none on record. */
export type BaseResult = 'COUNTRY' | 'REGION' | 'CONTINENT' | 'NONE' | 'UNKNOWN';

/**
 * Compares where the architects' offices were, a sourced fact about each
 * (src/scripts/curated/practice.ts), not where this pool's few buildings by
 * them happen to stand. The closest pair of places wins.
 */
export function compareBase(guess: Pick<GameArchitect, 'bases'>, target: Pick<GameArchitect, 'bases'>): BaseResult {
  const places = (a: Pick<GameArchitect, 'bases'>) => a.bases.map((b) => ({ country: b.countryCode, m49: m49For(b.countryCode) }));
  const pairs = places(guess).flatMap((g) => places(target).map((p) => ({ g, p })));
  if (pairs.length === 0) return 'UNKNOWN';
  if (pairs.some(({ g, p }) => g.country === p.country)) return 'COUNTRY';
  if (pairs.some(({ g, p }) => g.m49 && g.m49.subregion === p.m49?.subregion)) return 'REGION';
  if (pairs.some(({ g, p }) => g.m49 && g.m49.region === p.m49?.region)) return 'CONTINENT';
  return 'NONE';
}
