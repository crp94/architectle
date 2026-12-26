import { LOCALES, type Locale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * The public address of `pathname` in `locale`. English keeps the bare
 * paths the site launched with (next.config.ts rewrites them to `/en/...`);
 * Spanish and Italian live under `/es` and `/it`.
 */
export function localeHref(pathname: string, locale: Locale): string {
  if (locale === 'en') return pathname;
  return pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
}

export function localeUrl(pathname: string, locale: Locale): string {
  return `${SITE_URL}${localeHref(pathname, locale)}`;
}

/** hreflang alternates for one page; every page exists in all locales. */
export function languageAlternates(pathname: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [l, localeUrl(pathname, l)])),
    'x-default': localeUrl(pathname, 'en'),
  };
}
