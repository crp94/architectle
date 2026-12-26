'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { GAME_BUILDINGS, buildingForPuzzle, gameArchitect, gameBuilding, isCorrect } from '@/lib/game';
import { puzzleNumber } from '@/lib/daily';
import { loadHistory, loadState, loadStats, recordResult, saveState, saveToHistory, type GameState, type Stats } from '@/lib/storage';
import { isLook, looksLeft, type Look } from '@/lib/looks';
import type { GameArchitect, GameBuilding } from '@/types/game';

export const TOTAL_GUESSES = 6;
export type Mode = 'daily' | 'past' | 'unlimited' | 'theme';

export type RoundOptions = {
  mode: Mode;
  /** Which earlier puzzle to play; only for `past`. */
  puzzle?: number;
  /** What unlimited and themed rounds are dealt from. */
  buildings?: GameBuilding[];
  /** Every architect who can be named in this round. */
  roster?: GameArchitect[];
};

export type Round = {
  /** The puzzle this round belongs to, fixed when it was dealt: finishing
   * after midnight still counts for the day it was started. */
  puzzle: number | null;
  building: GameBuilding;
  guesses: GameArchitect[];
  looks: Look[];
};

/** `?e2eBuilding=` pins the answer for browser tests; never set in production. */
function pinnedBuilding(): GameBuilding | undefined {
  if (process.env.NEXT_PUBLIC_E2E_TEST_MODE !== '1') return undefined;
  return gameBuilding(new URLSearchParams(window.location.search).get('e2eBuilding') ?? '');
}

/** A numbered puzzle, with whatever `saved` holds of it. */
function numberedRound(puzzle: number, building: GameBuilding, saved: GameState | null): Round {
  const guesses = saved?.buildingId === building.id ? saved.guesses.map(gameArchitect) : [];
  // An id that no longer resolves means the save predates a roster change.
  const usable = guesses.length > 0 && guesses.every((g) => g !== undefined);
  return {
    puzzle,
    building,
    guesses: usable ? guesses as GameArchitect[] : [],
    looks: usable ? (saved?.looks ?? []).filter(isLook) : [],
  };
}

function dailyRound(puzzle: number): Round {
  return numberedRound(puzzle, pinnedBuilding() ?? buildingForPuzzle(puzzle), loadState(puzzle));
}

/** Deals a building not seen since the set was last used up. */
function randomRound(buildings: GameBuilding[], seen: Set<string>): Round {
  let left = buildings.filter((b) => !seen.has(b.id));
  if (left.length === 0) {
    const last = [...seen].at(-1);
    seen.clear();
    left = buildings.length > 1 ? buildings.filter((b) => b.id !== last) : buildings;
  }
  const building = pinnedBuilding() ?? left[Math.floor(Math.random() * left.length)];
  seen.add(building.id);
  return { puzzle: null, building, guesses: [], looks: [] };
}

export function outcomeOf(round: Round): { solved: boolean; finished: boolean } {
  const solved = round.guesses.some((g) => isCorrect(round.building, g.id));
  return { solved, finished: solved || round.guesses.length >= TOTAL_GUESSES };
}

function persist(round: Round, mode: Mode): void {
  if (round.puzzle === null) return;
  const state = {
    puzzleNumber: round.puzzle,
    buildingId: round.building.id,
    guesses: round.guesses.map((g) => g.id),
    looks: round.looks,
    ...outcomeOf(round),
  };
  if (mode === 'daily') saveState(state);
  if (mode === 'past' || state.finished) saveToHistory(state);
}

/**
 * One round of the game. The round is dealt after mount because "today" is
 * the player's own calendar date, which the server cannot know.
 */
export function useRound({ mode, puzzle, buildings = GAME_BUILDINGS }: RoundOptions) {
  const seen = useRef(new Set<string>());
  /** The day a daily round was finished in this tab, as its puzzle number. */
  const finishedOn = useRef<number | null>(null);
  const [round, setRound] = useState<Round | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- see above */
    if (mode === 'past') {
      const n = puzzle ?? 1;
      setRound(numberedRound(n, buildingForPuzzle(n), loadHistory()[n] ?? null));
      return undefined;
    }
    if (mode !== 'daily') {
      setRound(randomRound(buildings, seen.current));
      return undefined;
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    // Also catches up with another tab, and with midnight passing while an
    // untouched round was left open.
    const sync = () => {
      const today = puzzleNumber(new Date());
      setRound((current) => {
        // A round under way is never taken away, and a result stays up for
        // the day it was reached; after that the tab moves on to today.
        const keep = current?.puzzle && current.guesses.length > 0
          && (!outcomeOf(current).finished || finishedOn.current === today);
        const number = keep && current.puzzle ? current.puzzle : today;
        const fresh = dailyRound(number);
        return current?.puzzle === number && current.guesses.length + current.looks.length >= fresh.guesses.length + fresh.looks.length ? current : fresh;
      });
      setStats(loadStats());
    };
    const onVisible = () => { if (document.visibilityState === 'visible') sync(); };
    sync();
    window.addEventListener('storage', sync);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('storage', sync);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [mode, puzzle, buildings]);

  const guess = useCallback((architect: GameArchitect) => {
    if (!round || outcomeOf(round).finished) return;
    const next = { ...round, guesses: [...round.guesses, architect] };
    setRound(next);
    persist(next, mode);
    const outcome = outcomeOf(next);
    if (mode === 'daily' && next.puzzle !== null && outcome.finished) {
      finishedOn.current = puzzleNumber(new Date());
      setStats(recordResult(next.puzzle, outcome.solved, next.guesses.length));
    }
  }, [round, mode]);

  const look = useCallback((choice: Look) => {
    if (!round || round.looks.includes(choice)) return;
    if (looksLeft(round.guesses.length, round.looks, round.building.details.length) < 1) return;
    const next = { ...round, looks: [...round.looks, choice] };
    setRound(next);
    persist(next, mode);
  }, [round, mode]);

  const replay = useCallback(() => setRound(randomRound(buildings, seen.current)), [buildings]);

  return { round, stats, guess, look, replay };
}
