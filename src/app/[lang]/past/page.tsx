import type { Metadata } from 'next';
import { t } from '@/lib/i18n';
import { localeParam, pageMetadata } from '@/lib/page';
import { GameHeader } from '@/components/game/GameHeader';
import { PastPuzzles } from '@/components/game/PastPuzzles';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeParam(params);
  return pageMetadata({ pathname: '/past', locale, title: t(locale, 'pastTitle'), description: t(locale, 'pastNote') });
}

export default async function PastPage({ params }: Props) {
  const locale = await localeParam(params);
  return (
    <main className="flex flex-1 flex-col bg-paper">
      <GameHeader locale={locale} pathname="/past" title={t(locale, 'pastTitle')} note={t(locale, 'pastNote')} />
      <PastPuzzles locale={locale} />
    </main>
  );
}
