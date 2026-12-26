import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { THEMES } from '@/data/themes';
import { localeParam, pageMetadata } from '@/lib/page';
import { themeById, themeContent } from '@/lib/themeRounds';
import { GameHeader } from '@/components/game/GameHeader';
import { GameBoard } from '@/components/game/GameBoard';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return THEMES.map((theme) => ({ slug: theme.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeParam(params);
  const theme = themeById((await params).slug) ?? notFound();
  return pageMetadata({ pathname: `/themes/${theme.id}`, locale, title: theme.name[locale], description: theme.blurb[locale] });
}

export default async function ThemePage({ params }: Props) {
  const locale = await localeParam(params);
  const theme = themeById((await params).slug) ?? notFound();
  const { buildings, roster } = themeContent(theme);
  return (
    <main className="flex flex-1 flex-col bg-paper">
      <GameHeader locale={locale} pathname={`/themes/${theme.id}`} title={theme.name[locale]} note={theme.blurb[locale]} />
      <GameBoard mode="theme" locale={locale} buildings={buildings} roster={roster} theme={{ id: theme.id, name: theme.name[locale] }} />
    </main>
  );
}
