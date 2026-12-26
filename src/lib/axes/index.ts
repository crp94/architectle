import type { GameArchitect } from '@/types/game';
import { compareEra, type EraResult } from './era';
import { compareMovement, type MovementResult } from './movement';
import { compareBase, type BaseResult } from './base';
import { compareTypology, type TypologyResult } from './typology';

export type { EraResult } from './era';
export type { MovementResult } from './movement';
export type { BaseResult } from './base';
export type { TypologyResult } from './typology';

export type Comparison = {
  era: EraResult;
  movement: MovementResult;
  base: BaseResult;
  typology: TypologyResult;
};

export function compareArchitects(guess: GameArchitect, target: GameArchitect): Comparison {
  return {
    era: compareEra(guess, target),
    movement: compareMovement(guess, target),
    base: compareBase(guess, target),
    typology: compareTypology(guess, target),
  };
}

/** The three strengths every axis reduces to; `unknown` claims nothing. */
export type Tone = 'exact' | 'partial' | 'none' | 'unknown';
export type Axis = keyof Comparison;
export const AXES: Axis[] = ['era', 'movement', 'base', 'typology'];

export function toneOf(axis: Axis, c: Comparison): Tone {
  switch (axis) {
    case 'era':
      return c.era.bucket === 'CONTEMPORARY' ? 'exact' : c.era.bucket === 'NEAR' ? 'partial' : 'none';
    case 'movement':
      return c.movement === 'EXACT' ? 'exact' : c.movement === 'NONE' ? 'none' : c.movement === 'UNKNOWN' ? 'unknown' : 'partial';
    case 'base':
      return c.base === 'COUNTRY' ? 'exact' : c.base === 'NONE' ? 'none' : c.base === 'UNKNOWN' ? 'unknown' : 'partial';
    case 'typology':
      return c.typology.match === 'EXACT' ? 'exact' : c.typology.match === 'PARTIAL' ? 'partial' : 'none';
  }
}
