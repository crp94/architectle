import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { PastPuzzles } from '@/components/game/PastPuzzles';
import { buildingForPuzzle, gameArchitect } from '@/lib/game';

const open = (hash: string) => act(() => {
  window.location.hash = hash;
  window.dispatchEvent(new HashChangeEvent('hashchange'));
});

describe('PastPuzzles', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 8, 11, 12)); // puzzle 11
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); window.location.hash = ''; });

  it('lists every earlier puzzle, newest first, and never today’s', () => {
    render(<PastPuzzles locale="en" />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(10);
    expect(items[0].textContent).toContain('#10');
    expect(items[0].textContent).toContain('Sep 10');
    open('#11');
    expect(screen.getByTestId('past-list')).toBeTruthy();
  });

  it('plays the puzzle of that day, keeps the result and leaves the statistics alone', () => {
    render(<PastPuzzles locale="en" />);
    open('#4');
    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: gameArchitect(buildingForPuzzle(4).architectId)!.name } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.getByTestId('reveal-share-preview').textContent).toContain('#4 1/6');
    expect(screen.getByTestId('reveal-share-preview').textContent).toContain('/past#4');
    expect(screen.queryByTestId('reveal-stats')).toBeNull();
    expect(localStorage.getItem('architectle:v1:stats')).toBeNull();
    expect(localStorage.getItem('architectle:v1')).toBeNull();

    open('');
    expect(screen.getAllByRole('listitem').find((li) => li.textContent!.includes('#4'))!.textContent).toContain('1/6');
    open('#4');
    expect(screen.getByTestId('reveal')).toBeTruthy();
  });
});
