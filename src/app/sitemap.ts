import type { MetadataRoute } from 'next';
import { ARCHITECTS, BUILDINGS } from '@/lib/pool';
import { referencedMovementIds } from '@/lib/archive';
import { THEMES } from '@/data/themes';
import { LOCALES } from '@/lib/i18n';
import { languageAlternates, localeUrl } from '@/lib/locale';

/** Every page in every language, each listing its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; daily?: boolean }[] = [
    { path: '/', daily: true },
    ...['/unlimited', '/past', '/themes', ...THEMES.map((theme) => `/themes/${theme.id}`), '/buildings', '/architects', '/movements', '/about'].map((path) => ({ path })),
    ...BUILDINGS.map((b) => ({ path: `/building/${b.id}` })),
    ...ARCHITECTS.map((a) => ({ path: `/architect/${a.id}` })),
    ...referencedMovementIds().map((id) => ({ path: `/movement/${id}` })),
  ];
  return pages.flatMap(({ path, daily }) => LOCALES.map((locale) => ({
    url: localeUrl(path, locale),
    changeFrequency: daily ? 'daily' as const : 'monthly' as const,
    alternates: { languages: languageAlternates(path) },
  })));
}
