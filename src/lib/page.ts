// Helpers for the server-rendered routes under app/[lang].
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/lib/i18n';
import { isLocale, languageAlternates, localeUrl } from '@/lib/locale';

/** The `[lang]` route segment as a Locale; anything else is a 404. */
export async function localeParam(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_ES', it: 'it_IT' };

/** Cuts at a word boundary so a search snippet never ends mid-word. */
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–—-]+$/, '')}…`;
}

export type PageMetaInput = {
  pathname: string;
  locale: Locale;
  /** Omit on the home page, which uses the bare brand name. */
  title?: string;
  description: string;
  /** Path of a 1200x630 image; defaults to the site card. */
  image?: { url: string; alt: string };
  type?: 'website' | 'article' | 'profile';
};

/**
 * One definition of canonical, hreflang, Open Graph and Twitter tags for
 * every route, so no page can lose its share image or point a translation
 * at the English original.
 */
export function pageMetadata({
  pathname, locale, title, description, image, type = 'website',
}: PageMetaInput): Metadata {
  const url = localeUrl(pathname, locale);
  const images = [{
    url: image?.url ?? `/og/site-${locale}.jpg`, width: 1200, height: 630, alt: image?.alt ?? 'Architectle',
  }];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages: languageAlternates(pathname) },
    openGraph: {
      title: title ?? 'Architectle',
      description,
      url,
      type,
      siteName: 'Architectle',
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images,
    },
    twitter: { card: 'summary_large_image', title: title ?? 'Architectle', description, images },
  };
}
