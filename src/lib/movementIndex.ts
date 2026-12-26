// Movement names and families only: what the game needs of
// src/data/movements.ts, without its prose. Written by `data:curate`.
import index from '@/data/curated-movement-index.json';
import type { FamilyId, MovementId } from '@/types/movement';

const MOVEMENT_INDEX = index as Record<MovementId, { name: string; family: string }>;

export function movementName(id: MovementId): string {
  return Object.hasOwn(MOVEMENT_INDEX, id) ? MOVEMENT_INDEX[id].name : id;
}

export function familyOf(id: MovementId): FamilyId | undefined {
  return Object.hasOwn(MOVEMENT_INDEX, id) ? MOVEMENT_INDEX[id].family as FamilyId : undefined;
}
