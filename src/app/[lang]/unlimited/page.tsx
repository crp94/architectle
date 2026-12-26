import type { Metadata } from "next";
import { t } from "@/lib/i18n";
import { localeParam, pageMetadata } from "@/lib/page";
import { GameHeader } from "@/components/game/GameHeader";
import { GameBoard } from "@/components/game/GameBoard";
import { HowToPlay } from "@/components/game/HowToPlay";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeParam(params);
  return pageMetadata({
    pathname: "/unlimited", locale, title: t(locale, "unlimitedTitle"), description: t(locale, "unlimitedNote"),
  });
}

export default async function UnlimitedPage({ params }: Props) {
  const locale = await localeParam(params);
  return (
    <main className="flex flex-1 flex-col bg-paper">
      <GameHeader locale={locale} pathname="/unlimited" title={t(locale, "unlimitedTitle")} note={t(locale, "unlimitedNote")} />
      <GameBoard mode="unlimited" locale={locale} />
      <HowToPlay locale={locale} />
    </main>
  );
}
