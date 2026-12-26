import { describe, it, expect, afterEach, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Reveal, type RevealProps } from '@/components/reveal/Reveal';
import { compareArchitects } from '@/lib/axes';
import { gameArchitect, gameBuilding } from '@/lib/game';

const architect = gameArchitect('peter-zumthor')!;
const other = gameArchitect('luis-barragan')!;
const entry = (a: typeof architect) => ({ architect: a, comparison: compareArchitects(architect, a) });

function show(props: Partial<RevealProps> = {}) {
  render(
    <Reveal
      building={gameBuilding('therme-vals')!}
      architect={architect}
      solved
      guesses={[entry(other), entry(architect)]}
      looks={['wide']}
      locale="en"
      puzzle={12}
      stats={{ played: 5, wins: 4, streak: 3, maxStreak: 3, distribution: [1, 2, 1, 0, 0, 0], lastWinPuzzle: 12 }}
      {...props}
    />,
  );
}
const preview = () => screen.getByTestId('reveal-share-preview').textContent!;
const stubNavigator = (props: object) => vi.stubGlobal('navigator', Object.assign(Object.create(navigator), props));

describe('Reveal', () => {
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  it('names the architect, links to both archive pages and moves focus to the answer', () => {
    show();
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading.textContent).toContain('Peter Zumthor');
    expect(document.activeElement).toBe(heading);
    expect(heading.querySelector('a')!.getAttribute('href')).toBe('/architect/peter-zumthor');
    expect(screen.getByTestId('reveal-building-link').getAttribute('href')).toBe('/building/therme-vals');
  });

  it('marks every detail on the whole photo and explains it', async () => {
    show();
    const { details } = gameBuilding('therme-vals')!;
    const notes = screen.getByTestId('reveal-notes');
    expect(notes.querySelectorAll('li')).toHaveLength(details.length);
    await waitFor(() => expect(notes.textContent!.length).toBeGreaterThan(details.length * 40));
  });

  it('loads the story and its sources in the chosen language', async () => {
    show({ locale: 'es' });
    await waitFor(() => expect(screen.getByTestId('reveal-dossier').textContent!.length).toBeGreaterThan(80));
    expect(screen.getByRole('heading', { level: 2 }).querySelector('a')!.getAttribute('href')).toBe('/es/architect/peter-zumthor');
    expect(document.querySelectorAll('a[href^="https://"]').length).toBeGreaterThan(1);
  });

  it('credits the photograph with a link to its licence', () => {
    show();
    const credit = screen.getAllByTestId('archive-provenance')[0];
    expect(credit.querySelector('a[href*="creativecommons.org"], a[href*="commons.wikimedia.org"]')).toBeTruthy();
  });

  it('credits co-architects beside the lead', () => {
    show({ building: gameBuilding('seagram-building')!, architect: gameArchitect('mies-van-der-rohe')! });
    expect(screen.getByRole('heading', { level: 2 }).textContent).toContain('with Philip Johnson');
  });

  it('never leaks the answer in the share text', () => {
    show();
    expect(preview()).toContain('#12 2/6');
    expect(preview()).not.toMatch(/Zumthor|Therme|Barrag/);
  });

  it('leaves statistics out of rounds that do not count', () => {
    show({ stats: null, puzzle: null });
    expect(screen.queryByTestId('reveal-stats')).toBeNull();
    expect(preview()).not.toContain('#');
  });

  it('shares through the device when it can', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    stubNavigator({ share });
    show();
    fireEvent.click(screen.getByTestId('reveal-share'));
    expect(share).toHaveBeenCalledWith({ text: preview() });
  });

  it('copies when sharing fails, but not when the player closes the sheet', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const share = vi.fn().mockRejectedValueOnce(new DOMException('', 'AbortError')).mockRejectedValueOnce(new Error('no'));
    stubNavigator({ share, clipboard: { writeText } });
    show();
    fireEvent.click(screen.getByTestId('reveal-share'));
    await waitFor(() => expect(share).toHaveBeenCalledTimes(1));
    expect(writeText).not.toHaveBeenCalled();
    fireEvent.click(screen.getByTestId('reveal-share'));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(preview()));
  });

  it('says so when copying fails', async () => {
    stubNavigator({ clipboard: undefined });
    show();
    fireEvent.click(screen.getByTestId('reveal-copy'));
    await waitFor(() => expect(screen.getByTestId('reveal-share-status').textContent).not.toBe(''));
  });
});
