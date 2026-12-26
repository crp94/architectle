import type { Metadata } from 'next';
import Link from 'next/link';
import { THEMES } from '@/data/themes';
import { t } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { localeParam, pageMetadata } from '@/lib/page';
import { theme as ui } from '@/lib/theme';
import { themeContent } from '@/lib/themeRounds';
import { GameHeader } from '@/components/game/GameHeader';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeParam(params);
  return pageMetadata({ pathname: '/themes', locale, title: t(locale, 'themesTitle'), description: t(locale, 'themesNote') });
}

export default async function ThemesPage({ params }: Props) {
  const locale = await localeParam(params);
  return (
    <main className="flex flex-1 flex-col bg-paper">
      <GameHeader locale={locale} pathname="/themes" title={t(locale, 'themesTitle')} note={t(locale, 'themesNote')} />
      <ul className="flex max-w-3xl flex-col px-4 py-4 sm:px-6 lg:px-10">
        {THEMES.map((theme) => {
          const { buildings, roster } = themeContent(theme);
          return (
            <li key={theme.id} className="border-b border-frame-line last:border-b-0">
              <Link href={localeHref(`/themes/${theme.id}`, locale)} className="group flex flex-col gap-1 py-4">
                <span className="text-2xl group-hover:underline" style={{ fontFamily: ui.type.display }}>{theme.name[locale]}</span>
                <span className="text-base" style={{ fontFamily: ui.type.body }}>{theme.blurb[locale]}</span>
                <span className="text-sm text-ink/70" style={{ fontFamily: ui.type.ui }}>
                  {t(locale, 'themeCount', { buildings: buildings.length, architects: roster.length })}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
