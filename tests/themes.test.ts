import { describe, it, expect } from 'vitest';
import { THEMES } from '@/data/themes';
import { themeContent } from '@/lib/themeRounds';
import { GAME_ROSTER } from '@/lib/game';
import { LOCALES } from '@/lib/i18n';

describe('themed rounds', () => {
  for (const theme of THEMES) {
    it(`${theme.id} is worth playing and complete`, () => {
      const { buildings, roster } = themeContent(theme);
      expect(buildings.length).toBeGreaterThanOrEqual(8);
      // Six guesses must not be enough to try everyone.
      expect(roster.length).toBeGreaterThan(7);
      for (const b of buildings) {
        expect(b.details.length, b.id).toBeGreaterThanOrEqual(3);
        expect(roster.some((a) => a.id === b.architectId), b.id).toBe(true);
      }
      for (const l of LOCALES) expect(theme.name[l] && theme.blurb[l]).toBeTruthy();
    });
  }

  it('brings in architects the daily game does not accept', () => {
    const daily = new Set(GAME_ROSTER.map((a) => a.id));
    const guests = new Set(THEMES.flatMap((th) => themeContent(th).roster).filter((a) => !daily.has(a.id)).map((a) => a.id));
    expect(guests.size).toBeGreaterThan(30);
  });
});
