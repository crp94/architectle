import { describe, it, expect } from 'vitest';
import { mulberry32, puzzleDate, puzzleNumber, shuffledCycle } from '@/lib/daily';

describe('mulberry32', () => {
  it('is deterministic for a seed', () => {
    const a = mulberry32(42), b = mulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it('stays in [0,1)', () => {
    const r = mulberry32(7);
    for (let i = 0; i < 1000; i++) { const v = r(); expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThan(1); }
  });
});

describe('shuffledCycle', () => {
  it('is a permutation of 0..n-1', () => {
    const c = shuffledCycle(40, 0);
    expect([...c].sort((x, y) => x - y)).toEqual(Array.from({ length: 40 }, (_, i) => i));
  });
  it('differs between cycles', () => {
    expect(shuffledCycle(40, 0)).not.toEqual(shuffledCycle(40, 1));
  });
  it('is stable across calls', () => {
    expect(shuffledCycle(40, 3)).toEqual(shuffledCycle(40, 3));
  });
});

describe('puzzleNumber', () => {
  it('starts at 1 on the epoch day', () => {
    expect(puzzleNumber(new Date(2026, 8, 1, 12))).toBe(1);
  });
  it('increments by one per local day', () => {
    expect(puzzleNumber(new Date(2026, 8, 11, 12))).toBe(11);
  });
  it('changes at local midnight and at no other time, DST or not', () => {
    expect(puzzleNumber(new Date(2026, 8, 6, 0, 1)) - puzzleNumber(new Date(2026, 8, 5, 23, 59))).toBe(1);
    // Europe/Madrid falls back on 2026-10-25.
    expect(puzzleNumber(new Date(2026, 9, 25, 1))).toBe(puzzleNumber(new Date(2026, 9, 25, 23)));
  });
  it('gives a clock set before launch the first puzzle', () => {
    expect(puzzleNumber(new Date(2026, 7, 1))).toBe(1);
  });
});

describe('puzzleDate', () => {
  it('is the inverse of puzzleNumber', () => {
    expect(puzzleDate(11).toISOString().slice(0, 10)).toBe('2026-09-11');
  });
});
