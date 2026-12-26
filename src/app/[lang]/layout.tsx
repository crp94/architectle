import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";
import { theme } from "@/lib/theme";
import { fraunces, inter } from "@/lib/fonts";
import { LOCALES } from "@/lib/i18n";
import { localeParam } from '@/lib/page';
import { SiteFooter } from "@/components/ui/SiteFooter";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // The home page uses the bare brand name; every other route sets its own
  // title and gets the suffix here.
  title: { default: "Architectle", template: "%s | Architectle" },
  appleWebApp: { title: "Architectle" },
};

export const viewport: Viewport = { themeColor: theme.color.paper };

export default async function RootLayout({
  children, params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const locale = await localeParam(params);
  return (
    <html lang={locale} className={`h-full ${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {children}
        <SiteFooter locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}
