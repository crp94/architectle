import { createHash } from 'node:crypto';
import { describe, it, expect } from 'vitest';
import schedule from '@/data/schedule.json';
import { buildingForPuzzle, gameBuilding } from '@/lib/game';

const DAY_APART = 10;

describe('the frozen schedule', () => {
  it('still deals the puzzles players have already had', () => {
    // Puzzles 1-131 as the site served them before the schedule was frozen.
    // If this fails, past and current puzzles have changed: undo that.
    const digest = createHash('sha256').update(schedule.slice(0, 131).join('\n')).digest('hex');
    expect(digest).toBe('996e1ff4518d87e81362a707ef4bff50d2ea732ad4ed59f2f9e0c8ac1bc19253');
    expect(schedule[116]).toBe('torre-glories');
  });

  it('names only buildings the game has', () => {
    expect(schedule.filter((id) => !gameBuilding(id))).toEqual([]);
  });

  it('keeps the same architect at least ten days apart from here on', () => {
    const last = new Map<string, number>();
    schedule.forEach((id, day) => {
      const { architectId } = gameBuilding(id)!;
      if (day >= 131 && last.has(architectId)) expect(day - last.get(architectId)!, id).toBeGreaterThanOrEqual(DAY_APART);
      last.set(architectId, day);
    });
  });

  it('starts over when it runs out', () => {
    expect(buildingForPuzzle(schedule.length + 1).id).toBe(schedule[0]);
  });
});
