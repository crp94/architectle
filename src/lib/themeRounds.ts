// Server only: reads the whole pool to work out what each theme contains.
import game from '@/data/curated-game.json';
import guests from '@/data/curated-guests.json';
import { THEMES, type Theme } from '@/data/themes';
import { architectById, buildingBySlug } from '@/lib/pool';
import type { GameArchitect, GameBuilding, GameData } from '@/types/game';

const sets = [game, guests] as unknown as GameData[];
const BUILDINGS = sets.flatMap((s) => s.buildings);
const ARCHITECTS = new Map(sets.flatMap((s) => s.architects).map((a) => [a.id, a]));

export function themeById(id: string): Theme | undefined {
  return THEMES.find((th) => th.id === id);
}

/** A theme's buildings, and exactly the architects who could be the answer. */
export function themeContent(theme: Theme): { buildings: GameBuilding[]; roster: GameArchitect[] } {
  const buildings = BUILDINGS.filter((g) => {
    const b = buildingBySlug(g.id);
    return b !== undefined && theme.includes(b, architectById(b.architectId));
  });
  const roster = [...new Set(buildings.map((b) => b.architectId))]
    .map((id) => ARCHITECTS.get(id)!)
    .sort((a, b) => a.name.localeCompare(b.name));
  return { buildings, roster };
}
