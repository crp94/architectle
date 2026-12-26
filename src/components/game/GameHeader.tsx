import Link from 'next/link';
import { t, type Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';
import { LocaleSwitcher } from './LocaleSwitcher';

const MODES = [
  { path: '/', label: 'dailyGame' },
  { path: '/past', label: 'navPast' },
  { path: '/themes', label: 'navThemes' },
  { path: '/unlimited', label: 'unlimitedTitle' },
];

/** Logo, game modes and language on one or two short rows, so the photo
 * stays on a phone's first screen. */
export function GameHeader({
  locale, pathname, title, note,
}: { locale: Locale; pathname: string; title?: string; note?: string }) {
  return (
    <header className="flex flex-col gap-2 border-b border-frame-line px-4 py-3 sm:px-6 lg:px-10" style={{ fontFamily: theme.type.ui }}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <Link href={localeHref('/', locale)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
          <img src="/brand/architectle-logo.svg" alt="Architectle" width={187} height={32} />
        </Link>
        <span className="sm:order-3"><LocaleSwitcher locale={locale} pathname={pathname} /></span>
        <nav aria-label={t(locale, 'navGame')} className="flex w-full flex-wrap gap-x-4 text-sm sm:ml-auto sm:w-auto">
          {MODES.map((m) => (
            <Link
              key={m.path}
              href={localeHref(m.path, locale)}
              aria-current={m.path === pathname ? 'page' : undefined}
              className={`py-1.5 ${m.path === pathname ? 'font-semibold' : 'underline'}`}
            >
              {t(locale, m.label)}
            </Link>
          ))}
          <Link href={localeHref('/buildings', locale)} className="py-1.5 underline">{t(locale, 'navArchive')}</Link>
        </nav>
      </div>
      <h1 className={title ? 'text-2xl' : 'sr-only'} style={{ fontFamily: theme.type.display }}>
        {title ?? t(locale, 'metaHomeTitle')}
      </h1>
      {note && <p className="text-sm text-ink/70">{note}</p>}
    </header>
  );
}
