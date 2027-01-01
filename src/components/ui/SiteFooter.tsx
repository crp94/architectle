import Link from 'next/link';
import { t, type Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';

const LINKS = [
  { path: '/', label: 'dailyGame', testId: 'footer-link-home' },
  { path: '/past', label: 'navPast', testId: 'footer-link-past' },
  { path: '/themes', label: 'navThemes', testId: 'footer-link-themes' },
  { path: '/buildings', label: 'navBuildingsLink', testId: 'footer-link-buildings' },
  { path: '/architects', label: 'navArchitectsLink', testId: 'footer-link-architects' },
  { path: '/movements', label: 'navMovementsLink', testId: 'footer-link-movements' },
  { path: '/about', label: 'navAbout', testId: 'footer-link-about' },
];

const OTHER_GAMES = [
  { name: 'Partido a Partido', href: 'https://atletixi.carlosrodriguezpardo.es' },
  { name: 'Cityle', href: 'https://cityle.carlosrodriguezpardo.es' },
  { name: 'Climatle', href: 'https://climatle.carlosrodriguezpardo.es' },
  { name: 'GeoFauna', href: 'https://geofauna.carlosrodriguezpardo.es' },
  { name: 'P-hackle', href: 'https://phackle.carlosrodriguezpardo.es' },
  { name: 'Slice', href: 'https://slice.carlosrodriguezpardo.es' },
  { name: 'Tileable', href: 'https://tileable.carlosrodriguezpardo.es' },
];

/** Shared by every page through the root layout. */
export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer
      data-testid="site-footer"
      className="mt-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-frame-line bg-paper px-4 py-6 text-xs uppercase tracking-wide text-ink"
      style={{ fontFamily: theme.type.ui }}
    >
      {LINKS.map((link) => (
        <Link key={link.path} data-testid={link.testId} href={localeHref(link.path, locale)} className="py-1 underline">
          {t(locale, link.label)}
        </Link>
      ))}
      <a data-testid="footer-link-author" href="https://carlosrodriguezpardo.es" rel="author" className="py-1 underline">
        carlosrodriguezpardo.es
      </a>
      <p data-testid="footer-other-games" className="flex basis-full flex-wrap justify-center gap-x-6 gap-y-2">
        <span className="py-1">{t(locale, 'moreGames')}</span>
        {OTHER_GAMES.map((game) => (
          <a key={game.href} href={game.href} className="py-1 underline">
            {game.name}
          </a>
        ))}
      </p>
    </footer>
  );
}
