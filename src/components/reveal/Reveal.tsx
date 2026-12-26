'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import type { GameArchitect, GameBuilding, GameDossier } from '@/types/game';
import type { Stats } from '@/lib/storage';
import { t, type Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';
import { photoSrc } from '@/lib/game';
import { loadDossier } from '@/lib/dossiers';
import type { Look } from '@/lib/looks';
import { shareText } from '@/lib/share';
import { architectMovementLabel, architectSpan, buildFacts } from '@/lib/facts';
import { SpecimenLabel } from '@/components/ui/SpecimenLabel';
import { SectionRule } from '@/components/ui/SectionRule';
import { ImageGallery } from '@/components/archive/ImageGallery';
import { Sources } from '@/components/archive/Sources';
import { GuessTable, type GuessEntry } from '@/components/game/GuessTable';
import { AnnotatedPhoto } from './AnnotatedPhoto';
import { ShareActions } from './ShareActions';
import { StatsPanel } from './StatsPanel';

const MAX_GUESSES = 6;

export type RevealProps = {
  building: GameBuilding;
  architect: GameArchitect;
  solved: boolean;
  guesses: GuessEntry[];
  looks: Look[];
  locale: Locale;
  /** The daily puzzle's number; null for rounds that are not a daily. */
  puzzle: number | null;
  /** Null for rounds that do not count towards the daily statistics. */
  stats: Stats | null;
  onPlayAgain?: () => void;
  /** The themed set this round was dealt from. */
  theme?: { id: string; name: string };
  /** Where to go next, when not to unlimited. */
  next?: { path: string; label: string };
};

const BUTTON = 'inline-block bg-ink px-5 py-3 text-sm font-medium text-paper';

/** The end of a round: who designed it, the whole photograph and its story. */
export function Reveal({
  building, architect, solved, guesses, looks, locale, puzzle, stats, onPlayAgain, theme: themed, next = { path: '/unlimited', label: 'playAgain' },
}: RevealProps) {
  const [story, setStory] = useState<GameDossier | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let live = true;
    void loadDossier(locale, building.id).then((d) => { if (live) setStory(d); });
    return () => { live = false; };
  }, [locale, building.id]);

  // The guess box has just gone; move focus to the answer instead of losing it.
  useEffect(() => { headingRef.current?.focus({ preventScroll: true }); window.scrollTo?.({ top: 0 }); }, []);

  const buildingName = building.name[locale];
  const architectLink = (id: string, name: ReactNode) => (
    <Link href={localeHref(`/architect/${id}`, locale)} className="underline decoration-1 underline-offset-4">{name}</Link>
  );

  return (
    <section data-testid="reveal" className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 md:p-8">
      <div className="flex flex-col gap-2">
        <p data-testid="reveal-message" className="text-sm text-accent" style={{ fontFamily: theme.type.ui }}>
          {solved
            ? t(locale, 'winMessage', { n: guesses.length, total: MAX_GUESSES })
            : t(locale, 'lossMessage', { name: architect.name })}
        </p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-3xl leading-tight outline-none md:text-4xl"
          style={{ fontFamily: theme.type.display }}
        >
          {architectLink(architect.id, architect.name)}
          {building.coArchitects.length > 0 && (
            <span className="text-xl md:text-2xl">
              {' '}{t(locale, 'withCoArchitects')}{' '}
              {building.coArchitects.map((a, i) => (
                <span key={a.id}>{i > 0 && ', '}{architectLink(a.id, a.name)}</span>
              ))}
            </span>
          )}
        </h2>
        <p className="text-sm text-ink/70" style={{ fontFamily: theme.type.ui }}>
          {architectSpan(architect, locale)} · {architectMovementLabel(architect, locale)}
        </p>
        <p className="text-lg" style={{ fontFamily: theme.type.display }}>
          <Link href={localeHref(`/building/${building.id}`, locale)} data-testid="reveal-building-link" className="underline decoration-1 underline-offset-4">
            {buildingName}
          </Link>
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start md:gap-10">
        <AnnotatedPhoto building={building} notes={story?.notes ?? []} locale={locale} />

        <div className="flex flex-col gap-5">
          <ShareActions
            building={building}
            text={shareText({
              puzzle, guessesUsed: solved ? guesses.length : null, comparisons: guesses.map((g) => g.comparison), looks, locale, streak: stats?.streak, theme: themed, past: puzzle !== null && stats === null,
            })}
            locale={locale}
          />

          {onPlayAgain ? (
            <button type="button" onClick={onPlayAgain} className={`${BUTTON} self-start`} style={{ fontFamily: theme.type.ui }}>
              {t(locale, 'nextRound')}
            </button>
          ) : (
            <Link href={localeHref(next.path, locale)} className={`${BUTTON} self-start`} style={{ fontFamily: theme.type.ui }}>
              {t(locale, next.label)}
            </Link>
          )}

          {stats && <StatsPanel stats={stats} locale={locale} />}
        </div>
      </div>

      <div className="flex flex-col gap-8 md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-10">
        <div className="flex min-w-0 flex-col gap-6">
          <SectionRule label={t(locale, 'revealDossier')} />
          <div data-testid="reveal-dossier" className="max-w-[68ch] text-base leading-relaxed" style={{ fontFamily: theme.type.body }}>
            <p>{story?.dossier}</p>
          </div>
          {story?.context && (
            <div data-testid="reveal-context" className="flex flex-col gap-4">
              <SectionRule label={t(locale, 'revealContext')} />
              <p className="max-w-[68ch] text-base leading-relaxed" style={{ fontFamily: theme.type.body }}>{story.context.body}</p>
            </div>
          )}
          {story && (
            <Sources
              locale={locale}
              sources={[...story.sources, ...(story.context?.sources ?? [])]
                .filter((s, i, all) => all.findIndex((o) => o.url === s.url) === i)}
            />
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="grid grid-cols-2 gap-3">
            {buildFacts(building, locale).map((fact) => (
              <div key={fact.key} data-testid={`reveal-fact-${fact.key}`}>
                <SpecimenLabel label={fact.label} value={fact.value} />
              </div>
            ))}
          </div>
          <GuessTable guesses={guesses} locale={locale} />
          {building.extraImages.length > 0 && (
            <div data-testid="reveal-extra-images" className="flex flex-col gap-3">
              <SectionRule label={t(locale, 'archiveMoreViews')} />
              <ImageGallery
                buildingName={buildingName}
                images={building.extraImages.map((image, i) => ({ image, src: photoSrc(building, i + 2) }))}
                locale={locale}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
