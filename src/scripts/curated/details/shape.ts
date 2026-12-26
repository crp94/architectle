import type { LocalizedString, Rect } from '@/types/common';

/** The game's viewing window: every detail is cut to this pixel aspect. */
export const DETAIL_ASPECT = 4 / 3;

/**
 * One hand-picked detail of a building's primary photograph. `x`, `y` and
 * `w` are fractions of the photo; the height follows from DETAIL_ASPECT, so
 * a detail can never be letterboxed.
 */
export type CuratedDetail = {
  x: number;
  y: number;
  w: number;
  /** Shown DURING play: must never identify the building or its architect. */
  label: LocalizedString;
  /** Shown after the round: what this detail tells you. */
  note: LocalizedString;
};

export type DetailFile = Record<string, CuratedDetail[]>;

export function detailRect(d: { x: number; y: number; w: number }, imageAspect: number): Rect {
  return { x: d.x, y: d.y, w: d.w, h: (d.w * imageAspect) / DETAIL_ASPECT };
}

/** Photographs come from here once per detail; the name changes when the cut
 * does, so a re-framed detail can never show a stale picture. */
export const DETAIL_DIR = 'public/d';
