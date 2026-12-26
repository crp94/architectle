import type { Architect } from '@/types/architect';

export type EraResult = {
  bucket: 'CONTEMPORARY' | 'NEAR' | 'FAR';
  deltaYears: number;
  direction: 'earlier' | 'later' | 'same';
};

// Floruit midpoint stands in for "when this architect was actually building",
// which is what the player is triangulating — not birth year.
type Era = Pick<Architect, 'floruit'>;

function midpoint(a: Era): number {
  return (a.floruit.start + a.floruit.end) / 2;
}

export function compareEra(guess: Era, target: Era): EraResult {
  // Positive deltaYears means the target built later than the guess.
  // Deliberately left unrounded: correct for bucketing as-is — don't fold
  // presentation-layer rounding (Tasks 11-12) into this arithmetic.
  const deltaYears = midpoint(target) - midpoint(guess);
  const abs = Math.abs(deltaYears);
  const bucket = abs <= 15 ? 'CONTEMPORARY' : abs <= 40 ? 'NEAR' : 'FAR';
  const direction = deltaYears === 0 ? 'same' : deltaYears > 0 ? 'later' : 'earlier';
  return { bucket, deltaYears, direction };
}
