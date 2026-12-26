import { LOCALES, t, type Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';

const LABEL_KEYS: Record<Locale, 'languageEnglish' | 'languageSpanish' | 'languageItalian'> = {
  en: 'languageEnglish', es: 'languageSpanish', it: 'languageItalian',
};

/**
 * Links to the same page in the other languages, each named in its own
 * language. Plain anchors: the root layout sets `<html lang>`, so changing
 * language is a full page load anyway.
 */
export function LocaleSwitcher({ locale, pathname = '/' }: { locale: Locale; pathname?: string }) {
  return (
    <nav aria-label={t(locale, 'languageLabel')} className="flex items-center gap-1">
      {LOCALES.map((l) => (
        <a
          key={l}
          href={localeHref(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-label={t(l, LABEL_KEYS[l])}
          data-testid={`locale-link-${l}`}
          aria-current={l === locale ? 'true' : undefined}
          className={`min-w-9 px-2 py-2 text-center text-xs uppercase tracking-wide ${
            l === locale ? 'bg-ink text-paper' : 'text-ink underline'
          }`}
          style={{ fontFamily: theme.type.ui }}
        >
          {l}
        </a>
      ))}
    </nav>
  );
}
