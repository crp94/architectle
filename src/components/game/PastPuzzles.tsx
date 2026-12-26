'use client';

import { useEffect, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { puzzleDate, puzzleNumber } from '@/lib/daily';
import { loadHistory, type GameState } from '@/lib/storage';
import { GameBoard } from './GameBoard';

/** `/past` lists every earlier puzzle; `/past#45` plays one. */
export function PastPuzzles({ locale }: { locale: Locale }) {
  const [view, setView] = useState<{ today: number; open: number | null; history: Record<string, GameState> } | null>(null);

  useEffect(() => {
    const read = () => {
      const today = puzzleNumber(new Date());
      const asked = Number(window.location.hash.slice(1));
      const open = Number.isInteger(asked) && asked >= 1 && asked < today ? asked : null;
      setView({ today, open, history: loadHistory() });
      window.scrollTo?.({ top: 0 });
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  if (!view) return <div aria-hidden="true" className="min-h-[70vh] flex-1" />;
  const date = (n: number, options: Intl.DateTimeFormatOptions) => (
    puzzleDate(n).toLocaleDateString(locale, { ...options, timeZone: 'UTC' })
  );

  if (view.open !== null) {
    return (
      <>
        <p className="flex flex-wrap items-baseline gap-x-5 px-4 pt-4 text-sm sm:px-6 lg:px-10" style={{ fontFamily: theme.type.ui }}>
          <span className="font-semibold">#{view.open}, {date(view.open, { dateStyle: 'long' })}</span>
          <a href="#" className="py-1 underline">{t(locale, 'pastAll')}</a>
        </p>
        <GameBoard key={view.open} mode="past" puzzle={view.open} locale={locale} />
      </>
    );
  }

  const numbers = Array.from({ length: view.today - 1 }, (_, i) => view.today - 1 - i);
  if (numbers.length === 0) return null;
  return (
    <ol
      data-testid="past-list"
      className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-1.5 p-4 sm:p-6 lg:px-10"
      style={{ fontFamily: theme.type.ui }}
    >
      {numbers.map((n) => {
        const played = view.history[n];
        const result = !played ? null
          : !played.finished ? t(locale, 'pastStarted')
            : `${played.solved ? played.guesses.length : 'X'}/6`;
        return (
          <li key={n}>
            <a href={`#${n}`} className={`flex min-h-16 flex-col justify-between px-2.5 py-2 text-sm ${played?.finished ? 'bg-mat' : 'border border-ink'}`}>
              <span className="flex justify-between gap-2"><span>#{n}</span>{result && <span className="font-semibold">{result}</span>}</span>
              <span className="text-xs text-ink/80">{date(n, { day: 'numeric', month: 'short' })}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
