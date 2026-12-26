import type { Architect } from '@/types/architect';
import type { GameArchitect } from '@/types/game';

// A minimal architect for the axis tests.
export function architect(patch: Partial<Architect & GameArchitect> = {}): Architect & GameArchitect {
  return {
    id: 'base-architect',
    wikidataId: 'Q0',
    name: 'Base Architect',
    alternativeNames: [],
    gender: 'unknown',
    born: 1920,
    died: 1990,
    floruit: { start: 1950, end: 1980, override: false },
    movements: 'unaffiliated',
    primaryTypology: 'civic',
    signatureMaterial: 'concrete',
    portrait: { en: '', es: '', it: '' },
    awards: [],
    tier: 'canon',
    context: null,
    sources: [],
    bases: [{ city: 'Paris', countryCode: 'FR' }],
    ...patch,
  };
}
