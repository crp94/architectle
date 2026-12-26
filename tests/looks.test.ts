import { describe, it, expect } from 'vitest';
import { closedLooks, isLook, looksLeft, wideView } from '@/lib/looks';

describe('looks', () => {
  it('offers the whole photo only after stepping back', () => {
    expect(closedLooks(4, [])).toContain('wide');
    expect(closedLooks(4, [])).not.toContain('whole');
    expect(closedLooks(4, ['wide'])).toContain('whole');
    expect(closedLooks(4, ['wide', 'whole'])).not.toContain('wide');
  });

  it('always has enough for the five misses of a round, even with three details', () => {
    expect(closedLooks(3, []).length).toBeGreaterThanOrEqual(5);
    expect(looksLeft(2, ['when'], 4)).toBe(1);
    expect(looksLeft(0, [], 4)).toBe(0);
  });

  it('drops anything unknown from a save', () => {
    expect(['detail-1', 'wide', 'detail-12', 'x', 3].filter(isLook)).toEqual(['detail-1', 'wide']);
  });

  it('steps back to a stage-shaped view that stays inside the photo', () => {
    for (const aspect of [0.5, 0.75, 4 / 3, 2, 3]) {
      for (const x of [0, 0.4, 0.8]) {
        const r = wideView({ x, y: 0.9 - x, w: 0.2, h: 0.1 }, aspect);
        expect(Math.min(r.x, r.y)).toBeGreaterThanOrEqual(0);
        expect(r.x + r.w).toBeLessThanOrEqual(1.000001);
        expect(r.y + r.h).toBeLessThanOrEqual(1.000001);
        expect((r.w * aspect) / r.h).toBeCloseTo(4 / 3);
      }
    }
  });
});
