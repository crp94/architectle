import type { Locale } from '@/lib/i18n';
import type { GameDossier } from '@/types/game';

type Loader = () => Promise<{ default: unknown }>;

const DAILY: Record<Locale, Loader> = {
  en: () => import('@/data/curated-dossiers-en.json'),
  es: () => import('@/data/curated-dossiers-es.json'),
  it: () => import('@/data/curated-dossiers-it.json'),
};
const GUESTS: Record<Locale, Loader> = {
  en: () => import('@/data/curated-dossiers-guests-en.json'),
  es: () => import('@/data/curated-dossiers-guests-es.json'),
  it: () => import('@/data/curated-dossiers-guests-it.json'),
};

/** The building's story, fetched only when a round is under way. */
export async function loadDossier(locale: Locale, buildingId: string): Promise<GameDossier | null> {
  try {
    for (const load of [DAILY[locale], GUESTS[locale]]) {
      const all = (await load()).default as Record<string, GameDossier>;
      if (all[buildingId]) return all[buildingId];
    }
  } catch {
    // Offline or a stale deploy: the reveal still works without the prose.
  }
  return null;
}
