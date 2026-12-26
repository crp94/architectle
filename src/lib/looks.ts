// "Read the building": every miss earns one look, and the player chooses
// what to spend it on.
import type { Rect } from '@/types/common';

export const FACTS = ['when', 'where', 'what', 'movement'] as const;
export type Fact = (typeof FACTS)[number];

/** `detail-0` is open from the start and never costs anything. */
export type Look = `detail-${number}` | 'wide' | 'whole' | Fact;

export function isLook(value: unknown): value is Look {
  return typeof value === 'string'
    && (/^detail-\d$/.test(value) || value === 'wide' || value === 'whole' || (FACTS as readonly string[]).includes(value));
}

/** Everything this round still has to offer, in no particular order. */
export function closedLooks(detailCount: number, looks: Look[]): Look[] {
  const details = Array.from({ length: detailCount - 1 }, (_, i): Look => `detail-${i + 1}`);
  const step: Look[] = looks.includes('whole') ? [] : [looks.includes('wide') ? 'whole' : 'wide'];
  return [...details, ...step, ...FACTS].filter((l) => !looks.includes(l));
}

/** Looks earned but not yet spent. */
export function looksLeft(misses: number, looks: Look[], detailCount: number): number {
  return Math.min(misses - looks.length, closedLooks(detailCount, looks).length);
}

const STAGE_ASPECT = 4 / 3;
const WIDE_AREA = 0.3;

/**
 * The stepped-back view: about 30% of the photograph around `detail`, in the
 * stage's shape and always inside the photo.
 */
export function wideView(detail: Rect, imageAspect: number): Rect {
  // Height of a stage-shaped cut of width 1, as fractions of the photo.
  const k = imageAspect / STAGE_ASPECT;
  const w = Math.min(1, 1 / k, Math.sqrt(WIDE_AREA / k));
  const h = w * k;
  const place = (centre: number, size: number) => Math.min(1 - size, Math.max(0, centre - size / 2));
  return { x: place(detail.x + detail.w / 2, w), y: place(detail.y + detail.h / 2, h), w, h };
}
