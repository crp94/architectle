export const EPOCH = Date.UTC(2026, 8, 1); // 2026-09-01, launch day
const DAY_MS = 86_400_000;

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The shuffle that dealt the launch cycle; see src/scripts/makeSchedule.ts. */
export function shuffledCycle(n: number, cycleIndex: number): number[] {
  const rng = mulberry32(0x9e3779b9 ^ (cycleIndex * 2654435761));
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Today's puzzle number, 1 on launch day. Uses the LOCAL calendar date,
 * normalised through Date.UTC, so the puzzle turns over at the player's
 * midnight and is immune to DST shifts. A clock set before launch gets 1.
 */
export function puzzleNumber(now: Date): number {
  const localDate = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(1, Math.floor((localDate - EPOCH) / DAY_MS) + 1);
}

/** The calendar date of a puzzle, as a UTC midnight. Format it in UTC. */
export function puzzleDate(puzzle: number): Date {
  return new Date(EPOCH + (puzzle - 1) * DAY_MS);
}
