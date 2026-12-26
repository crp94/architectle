import Link from 'next/link';
import { t, type Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';
import { LocaleSwitcher } from '@/components/game/LocaleSwitcher';

const INDEXES = [
  { path: '/buildings', label: 'navBuildingsLink' },
  { path: '/architects', label: 'navArchitectsLink' },
  { path: '/movements', label: 'navMovementsLink' },
];

/** The header every archive page shares: back to the game, across to the
 * three indexes, and the same page in the other languages. */
export function ArchiveNav({ locale, pathname }: { locale: Locale; pathname: string }) {
  return (
    <header
      data-testid="archive-nav"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-frame-line px-4 py-3 md:px-8"
      style={{ fontFamily: theme.type.ui }}
    >
      <Link href={localeHref('/', locale)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
        <img src="/brand/architectle-logo.svg" alt="Architectle" width={187} height={32} />
      </Link>
      <span className="sm:order-3"><LocaleSwitcher locale={locale} pathname={pathname} /></span>
      <nav aria-label={t(locale, 'navArchive')} className="flex w-full flex-wrap gap-x-5 text-sm sm:ml-auto sm:w-auto">
        {INDEXES.map((i) => (
          <Link
            key={i.path}
            href={localeHref(i.path, locale)}
            aria-current={i.path === pathname ? 'page' : undefined}
            className={`py-1.5 ${i.path === pathname ? 'font-semibold' : 'underline'}`}
          >
            {t(locale, i.label)}
          </Link>
        ))}
      </nav>
    </header>
  );
}
