import type { Metadata } from "next";
import { theme } from "@/lib/theme";
import { fraunces, inter } from "@/lib/fonts";
import { LOCALES, t } from "@/lib/i18n";
import { localeHref } from "@/lib/locale";
import "./globals.css";

export const metadata: Metadata = { title: "404 | Architectle", robots: { index: false } };

// Served without a route, so the language is unknown: offer all three.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`h-full ${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-full flex-col items-start justify-center gap-6 bg-paper p-8 text-ink">
        {LOCALES.map((l) => (
          <p key={l} lang={l} style={{ fontFamily: theme.type.body }}>
            {t(l, "notFoundText")}{" "}
            <a href={localeHref("/", l)} className="underline">{t(l, "notFoundLink")}</a>
          </p>
        ))}
      </body>
    </html>
  );
}
