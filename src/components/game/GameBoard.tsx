'use client';

import { useEffect, useMemo } from 'react';
import { GAME_ROSTER } from '@/lib/game';
import { loadDossier } from '@/lib/dossiers';
import { compareArchitects } from '@/lib/axes';
import { looksLeft } from '@/lib/looks';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { Reveal } from '@/components/reveal/Reveal';
import { FactFile } from './FactFile';
import { GuessField } from './GuessField';
import { GuessTable } from './GuessTable';
import { NameList } from './NameList';
import { Viewer } from './Viewer';
import { TOTAL_GUESSES, outcomeOf, useRound, type RoundOptions } from './useRound';

/** One round: the photograph, the guess box and what the guesses say. */
export function GameBoard({
  mode, locale, puzzle: pastPuzzle, buildings, roster = GAME_ROSTER, theme: themed,
}: RoundOptions & { locale: Locale; theme?: { id: string; name: string } }) {
  const { round, stats, guess, look, replay } = useRound({ mode, puzzle: pastPuzzle, buildings });
  const target = round ? roster.find((a) => a.id === round.building.architectId) : undefined;
  const guesses = useMemo(
    () => (round && target
      ? round.guesses.map((architect) => ({ architect, comparison: compareArchitects(architect, target) }))
      : []),
    [round, target],
  );

  // Warm up the prose so the reveal opens complete.
  const started = guesses.length > 0;
  const buildingId = round?.building.id;
  useEffect(() => {
    if (started && buildingId) void loadDossier(locale, buildingId);
  }, [started, buildingId, locale]);

  if (!round || !target) {
    // Holds the board's place until the round is dealt, so nothing jumps.
    return <div aria-hidden="true" className="min-h-[70vh] flex-1" />;
  }

  const { building, puzzle } = round;
  const { solved, finished } = outcomeOf(round);

  if (finished) {
    return (
      <Reveal
        key={building.id}
        building={building}
        architect={target}
        solved={solved}
        guesses={guesses}
        looks={round.looks}
        locale={locale}
        puzzle={puzzle}
        stats={mode === 'daily' ? stats : null}
        theme={themed}
        onPlayAgain={mode === 'unlimited' || mode === 'theme' ? replay : undefined}
        next={mode === 'past' ? { path: '/past', label: 'pastAll' } : undefined}
      />
    );
  }

  const guessedIds = new Set(guesses.map((g) => g.architect.id));
  const left = looksLeft(guesses.length, round.looks, building.details.length);
  const lookProps = { building, looks: round.looks, canLook: left > 0, onLook: look, locale };

  return (
    <div
      data-testid="game-board"
      className="mx-auto grid w-full max-w-7xl flex-1 content-start gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10 lg:px-10"
    >
      <Viewer key={building.id} {...lookProps} />

      <div className="flex min-w-0 flex-col gap-4">
        <GuessField
          locale={locale}
          roster={roster}
          onGuess={guess}
          guessedIds={guessedIds}
          listed={themed !== undefined}
        />
        {themed && <NameList roster={roster} guessed={guessedIds} onGuess={guess} locale={locale} />}
        <p role="status" data-testid="round-status" className="text-sm" style={{ fontFamily: theme.type.ui }}>
          <span className="text-ink/70">{t(locale, 'guessCounter', { n: guesses.length + 1, total: TOTAL_GUESSES })}. </span>
          {left > 0
            ? <strong className="font-semibold text-accent">{t(locale, left === 1 ? 'lookOne' : 'lookMany', { n: left })}</strong>
            : t(locale, 'lookNone')}
        </p>
        <GuessTable guesses={guesses} locale={locale} />
        <FactFile architect={target} {...lookProps} />
      </div>
    </div>
  );
}
