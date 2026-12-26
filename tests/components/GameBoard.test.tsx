import {
  describe, it, expect, beforeEach, afterEach, vi,
} from 'vitest';
import {
  act, cleanup, fireEvent, render, screen, within,
} from '@testing-library/react';
import { GameBoard } from '@/components/game/GameBoard';
import { buildingForPuzzle, gameArchitect } from '@/lib/game';
import { puzzleNumber } from '@/lib/daily';

const BUILDING = 'therme-vals';
const ANSWER = 'Peter Zumthor';
const WRONG = ['Luis Barragán', 'Lina Bo Bardi', 'Frank Lloyd Wright', 'Ludwig Mies van der Rohe', 'Philip Johnson', 'Louis Sullivan'];

function guess(name: string) {
  const input = screen.getByRole('combobox');
  fireEvent.change(input, { target: { value: name } });
  fireEvent.submit(input.closest('form')!);
}
const saved = () => JSON.parse(localStorage.getItem('architectle:v1')!);
const stats = () => JSON.parse(localStorage.getItem('architectle:v1:stats')!);
const status = () => screen.getByTestId('round-status').textContent;

describe('GameBoard', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubEnv('NEXT_PUBLIC_E2E_TEST_MODE', '1');
    window.history.replaceState(null, '', `/?e2eBuilding=${BUILDING}`);
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllEnvs();
    window.history.replaceState(null, '', '/');
  });

  it('opens on one detail, with the credit and nothing that names the building', () => {
    render(<GameBoard mode="daily" locale="en" />);
    expect(screen.getByTestId('stage').dataset.view).toBe('detail-0');
    expect(screen.getByTestId('photo-credit').textContent).toMatch(/CC|Public/);
    expect((screen.getByTestId('view-detail-1') as HTMLButtonElement).disabled).toBe(true);
    const html = document.body.innerHTML.toLowerCase();
    expect(html).not.toContain('zumthor');
    expect(html).not.toContain('therme');
    expect(html).not.toContain('vals');
  });

  it('gives one look per miss, spent on what the player picks', () => {
    render(<GameBoard mode="daily" locale="en" />);
    guess(WRONG[0]);
    expect(status()).toContain('Guess 2 of 6');
    expect(status()).toContain('One look');

    fireEvent.click(within(screen.getByTestId('fact-where')).getByRole('button'));
    expect(screen.getByTestId('fact-where').textContent).toContain('Switzerland');
    expect((screen.getByTestId('view-wide') as HTMLButtonElement).disabled).toBe(true);
    expect(saved().looks).toEqual(['where']);

    guess(WRONG[1]);
    fireEvent.click(screen.getByTestId('view-detail-2'));
    expect(screen.getByTestId('stage').dataset.view).toBe('detail-2');
    // An open view can be looked at again for free.
    fireEvent.click(screen.getByTestId('view-detail-0'));
    expect(screen.getByTestId('stage').dataset.view).toBe('detail-0');
    expect(saved().looks).toEqual(['where', 'detail-2']);
  });

  it('lets looks be saved up, and the whole photo only after stepping back', () => {
    render(<GameBoard mode="daily" locale="en" />);
    guess(WRONG[0]);
    guess(WRONG[1]);
    expect(status()).toContain('2 looks');
    expect((screen.getByTestId('view-whole') as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByTestId('view-wide'));
    fireEvent.click(screen.getByTestId('view-whole'));
    expect(screen.getByTestId('stage').dataset.view).toBe('whole');
  });

  it('adds one row of four comparisons per guess', () => {
    render(<GameBoard mode="daily" locale="en" />);
    guess(WRONG[0]);
    const row = screen.getByTestId('guess-row');
    expect(row.textContent).toContain(WRONG[0]);
    for (const axis of ['era', 'movement', 'base', 'typology']) expect(within(row).getByTestId(`axis-${axis}`)).toBeTruthy();
  });

  it('ends in a win, recorded once', () => {
    render(<GameBoard mode="daily" locale="en" />);
    guess(ANSWER);
    expect(screen.getByTestId('reveal-message').textContent).toContain('1 of 6');
    expect(stats()).toMatchObject({ played: 1, wins: 1, streak: 1, maxStreak: 1 });
  });

  it('names the architect after six misses', () => {
    render(<GameBoard mode="daily" locale="en" />);
    WRONG.forEach(guess);
    expect(screen.getByTestId('reveal-message').textContent).toContain(ANSWER);
    expect(stats()).toMatchObject({ played: 1, wins: 0, streak: 0 });
  });

  it('counts a credited co-architect as correct', () => {
    // Mies's Seagram Building, with Philip Johnson.
    window.history.replaceState(null, '', '/?e2eBuilding=seagram-building');
    render(<GameBoard mode="unlimited" locale="en" />);
    guess('Philip Johnson');
    expect(screen.getByTestId('reveal')).toBeTruthy();
  });

  it('restores the round, looks included, after a reload', () => {
    const { unmount } = render(<GameBoard mode="daily" locale="en" />);
    guess(WRONG[0]);
    fireEvent.click(screen.getByTestId('view-wide'));
    unmount();
    render(<GameBoard mode="daily" locale="en" />);
    expect(screen.getAllByTestId('guess-row')).toHaveLength(1);
    expect((screen.getByTestId('view-wide') as HTMLButtonElement).disabled).toBe(false);
    expect(status()).toContain('Each miss earns');
  });

  it('opens a save from before looks existed', () => {
    const puzzleNo = puzzleNumber(new Date());
    localStorage.setItem('architectle:v1', JSON.stringify({
      puzzleNumber: puzzleNo, buildingId: BUILDING, guesses: ['luis-barragan', 'lina-bo-bardi'], solved: false, finished: false,
    }));
    render(<GameBoard mode="daily" locale="en" />);
    expect(screen.getAllByTestId('guess-row')).toHaveLength(2);
    expect(status()).toContain('2 looks');
  });

  it('starts afresh when a save names an architect who has gone', () => {
    localStorage.setItem('architectle:v1', JSON.stringify({
      puzzleNumber: puzzleNumber(new Date()), buildingId: BUILDING, guesses: ['ghost'], solved: false, finished: false,
    }));
    render(<GameBoard mode="daily" locale="en" />);
    expect(screen.queryByTestId('guess-row')).toBeNull();
  });

  it('continues a streak from yesterday', () => {
    localStorage.setItem('architectle:v1:stats', JSON.stringify({
      played: 2, wins: 2, streak: 2, maxStreak: 2, distribution: [0, 1, 1, 0, 0, 0], lastWinPuzzle: puzzleNumber(new Date()) - 1,
    }));
    render(<GameBoard mode="daily" locale="en" />);
    guess(ANSWER);
    expect(stats()).toMatchObject({ played: 3, streak: 3, maxStreak: 3 });
  });

  it('keeps the same puzzle when finished after midnight, and deals the new one next', () => {
    window.history.replaceState(null, '', '/');
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 8, 10, 23, 58));
    const tonight = puzzleNumber(new Date());
    const building = buildingForPuzzle(tonight);
    render(<GameBoard mode="daily" locale="en" />);
    guess(WRONG.find((w) => gameArchitect(building.architectId)!.name !== w)!);

    vi.setSystemTime(new Date(2026, 8, 11, 0, 3));
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    guess(gameArchitect(building.architectId)!.name);
    expect(screen.getByTestId('reveal-share-preview').textContent).toContain(`#${tonight} `);
    expect(saved().puzzleNumber).toBe(tonight);

    // Coming back the same day, the result is still there to share.
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(screen.getByTestId('reveal')).toBeTruthy();
    // The day after, a tab left open deals that day's puzzle.
    vi.setSystemTime(new Date(2026, 8, 12, 9, 0));
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(screen.queryByTestId('reveal')).toBeNull();
    expect(screen.getByTestId('game-board')).toBeTruthy();
    cleanup();

    render(<GameBoard mode="daily" locale="en" />);
    expect(screen.getByTestId('game-board')).toBeTruthy();
    expect(screen.queryByTestId('guess-row')).toBeNull();
  });

  it('picks up progress made in another tab', () => {
    render(<GameBoard mode="daily" locale="en" />);
    localStorage.setItem('architectle:v1', JSON.stringify({
      puzzleNumber: puzzleNumber(new Date()), buildingId: BUILDING, guesses: ['luis-barragan'], looks: [], solved: false, finished: false,
    }));
    act(() => { window.dispatchEvent(new StorageEvent('storage')); });
    expect(screen.getAllByTestId('guess-row')).toHaveLength(1);
  });

  it('never records an unlimited round', () => {
    render(<GameBoard mode="unlimited" locale="en" />);
    guess(ANSWER);
    expect(localStorage.length).toBe(0);
    fireEvent.click(screen.getByRole('button', { name: 'Next building' }));
    expect(screen.getByTestId('game-board')).toBeTruthy();
  });
});
