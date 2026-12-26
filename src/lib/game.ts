// What the running game knows. Client components import this, never
// src/lib/pool.ts: that module holds the whole archive.
import data from '@/data/curated-game.json';
import schedule from '@/data/schedule.json';
import type { GameArchitect, GameBuilding, GameData, GameDetail } from '@/types/game';

const { buildings, architects } = data as unknown as GameData;
const buildingById = new Map(buildings.map((b) => [b.id, b]));
const architectByIdMap = new Map(architects.map((a) => [a.id, a]));

export const GAME_BUILDINGS: GameBuilding[] = buildings;

/** Every name the game accepts, in the order suggestions list them. */
export const GAME_ROSTER: GameArchitect[] = architects;

export function gameBuilding(id: string): GameBuilding | undefined {
  return buildingById.get(id);
}

export function gameArchitect(id: string): GameArchitect | undefined {
  return architectByIdMap.get(id);
}

/**
 * The building for a puzzle number. The schedule is a frozen list
 * (src/data/schedule.json), so curating the pool never changes a past or
 * planned puzzle. Numbers outside it wrap round.
 */
export function buildingForPuzzle(puzzle: number): GameBuilding {
  const at = (((puzzle - 1) % schedule.length) + schedule.length) % schedule.length;
  const found = buildingById.get(schedule[at]);
  if (!found) throw new Error(`Puzzle ${puzzle} is scheduled as "${schedule[at]}", which is not in the game`);
  return found;
}

/** Naming any credited architect of the building is a correct answer. */
export function isCorrect(building: GameBuilding, architectId: string): boolean {
  return building.architectId === architectId || building.coArchitects.some((a) => a.id === architectId);
}

export function detailSrc(detail: GameDetail): string {
  return `/d/${detail.file}.avif`;
}

/** Photo n of a building, 1 being the main one. */
export function photoSrc(building: Pick<GameBuilding, 'key'>, n = 1): string {
  return `/p/${building.key}${n > 1 ? `-${n}` : ''}.avif`;
}
