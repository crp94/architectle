import Link from 'next/link';
import { t, type Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';

/** The rules in the page itself, below the board: help for a first visit,
 * and something to read for anyone the script has not reached. */
export function HowToPlay({ locale }: { locale: Locale }) {
  return (
    <section className="border-t border-frame-line px-4 py-8 sm:px-6 lg:px-10">
      <div className="flex max-w-[68ch] flex-col gap-3 text-base leading-relaxed" style={{ fontFamily: theme.type.body }}>
        <h2 className="text-2xl" style={{ fontFamily: theme.type.display }}>{t(locale, 'howToHeading')}</h2>
        <p>{t(locale, 'howToGoal')}</p>
        <p>{t(locale, 'howToMiss')}</p>
        <p>{t(locale, 'howToCompare')}</p>
        <p>
          <Link href={localeHref('/architects', locale)} className="underline">{t(locale, 'howToRosterLink')}</Link>
        </p>
      </div>
    </section>
  );
}
