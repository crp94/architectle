import type { Metadata } from "next";
import { t } from "@/lib/i18n";
import { localeParam, pageMetadata } from "@/lib/page";
import { websiteJsonLd } from "@/lib/jsonld";
import { GameHeader } from "@/components/game/GameHeader";
import { GameBoard } from "@/components/game/GameBoard";
import { HowToPlay } from "@/components/game/HowToPlay";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeParam(params);
  return {
    ...pageMetadata({ pathname: "/", locale, description: t(locale, "metaHomeDescription") }),
    title: { absolute: t(locale, "metaHomeTitle") },
  };
}

export default async function Home({ params }: Props) {
  const locale = await localeParam(params);
  return (
    <main className="flex flex-1 flex-col bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd(locale)) }} />
      <GameHeader locale={locale} pathname="/" />
      <GameBoard mode="daily" locale={locale} />
      <HowToPlay locale={locale} />
    </main>
  );
}
