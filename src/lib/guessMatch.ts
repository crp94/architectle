import type { GameArchitect } from '@/types/game';

type Named = Pick<GameArchitect, 'id' | 'name' | 'alternativeNames'>;

/** Case- and accent-insensitive form, with punctuation as spaces. */
export function fold(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/ø/g, 'o')
    .replace(/ł/g, 'l')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const namesOf = (a: Named) => [a.name, ...a.alternativeNames].map(fold);

/** Architects any of whose names contain the query; whole-word starts first. */
export function searchArchitects<T extends Named>(roster: T[], input: string): T[] {
  const query = fold(input);
  if (!query) return [];
  const rank = (a: T) => {
    const names = namesOf(a);
    if (names.includes(query)) return 0;
    if (names.some((n) => ` ${n}`.includes(` ${query}`))) return 1;
    return names.some((n) => n.includes(query)) ? 2 : 3;
  };
  return roster
    .map((a) => ({ a, r: rank(a) }))
    .filter(({ r }) => r < 3)
    .sort((x, y) => x.r - y.r || x.a.name.localeCompare(y.a.name))
    .map(({ a }) => a);
}

export type Resolution<T> =
  | { kind: 'match'; architect: T }
  | { kind: 'ambiguous'; count: number }
  | { kind: 'none' };

/**
 * What pressing Enter means: a full name, or any part that fits exactly one
 * architect ("nouvel"), is a guess. A part that fits several is a question,
 * never a refusal.
 */
export function resolveGuess<T extends Named>(roster: T[], input: string): Resolution<T> {
  const query = fold(input);
  const found = searchArchitects(roster, input);
  const exact = found.filter((a) => namesOf(a).includes(query));
  const words = found.filter((a) => namesOf(a).some((n) => ` ${n} `.includes(` ${query} `)));
  for (const tier of [exact, words, found]) {
    if (tier.length === 1) return { kind: 'match', architect: tier[0] };
    if (tier.length > 1) return { kind: 'ambiguous', count: tier.length };
  }
  return { kind: 'none' };
}
