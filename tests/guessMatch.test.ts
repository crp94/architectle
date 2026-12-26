import { describe, it, expect } from 'vitest';
import { resolveGuess, searchArchitects } from '@/lib/guessMatch';
import { GAME_ROSTER } from '@/lib/game';

const roster = [
  { id: 'nf', name: 'Norman Foster', alternativeNames: [] },
  { id: 'jn', name: 'Jørn Utzon', alternativeNames: [] },
  { id: 'rr', name: 'Richard Rogers', alternativeNames: ['Lord Rogers'] },
  { id: 'er', name: 'Ernesto Rogers', alternativeNames: [] },
];

describe('resolveGuess', () => {
  it('ignores case, accents and stray spaces', () => {
    expect(resolveGuess(roster, '  jorn UTZON ')).toMatchObject({ kind: 'match', architect: { id: 'jn' } });
  });
  it('takes a surname that fits one person', () => {
    expect(resolveGuess(roster, 'foster')).toMatchObject({ kind: 'match', architect: { id: 'nf' } });
  });
  it('asks when a surname fits several', () => {
    expect(resolveGuess(roster, 'rogers')).toEqual({ kind: 'ambiguous', count: 2 });
  });
  it('knows other names and refuses strangers', () => {
    expect(resolveGuess(roster, 'lord rogers')).toMatchObject({ kind: 'match', architect: { id: 'rr' } });
    expect(resolveGuess(roster, 'zzz')).toEqual({ kind: 'none' });
    expect(resolveGuess(roster, ' . ')).toEqual({ kind: 'none' });
  });
  it('accepts the full name of everyone in the game', () => {
    for (const a of GAME_ROSTER) expect(resolveGuess(GAME_ROSTER, a.name)).toEqual({ kind: 'match', architect: a });
  });
  it('lists word starts before other matches', () => {
    expect(searchArchitects(roster, 'er')[0].id).toBe('er');
  });
});
