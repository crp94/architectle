import { describe, it, expect } from 'vitest';
import { validateGame, type GameContent } from '@/scripts/validators/game';
import { detailKey, gameContent } from '@/scripts/gameFiles';
import { FEATURED_ARCHITECT_IDS } from '@/scripts/curated/featured';
import { validPool } from '../fixtures/pool';

const ls = (s: string) => ({ en: s, es: s, it: s });
const detail = (label: string, patch = {}) => ({ x: 0.1, y: 0.1, w: 0.2, label: ls(label), note: ls('What it shows.'), ...patch });
const good = [detail('Roof'), detail('Door'), detail('Wall')];
const base = { bases: [{ city: 'Paris', countryCode: 'FR' }], sources: [{ kind: 'institution' as const, url: 'https://x.org', title: 'X', license: null }] };

function rules(patch: Partial<GameContent>): string[] {
  const content = { buildingIds: ['b1'], architectIds: ['a4'], details: { b1: good }, practice: { a4: base }, ...patch };
  return validateGame(validPool(), content, '/nowhere').map((v) => v.rule).filter((r) => r !== 'detail-cut-exists');
}

describe('validateGame', () => {
  it('passes complete content, but notices missing pictures', () => {
    expect(rules({})).toEqual([]);
    const all = validateGame(validPool(), { buildingIds: ['b1'], architectIds: [], details: { b1: good }, practice: {} }, '/nowhere');
    expect(all.map((v) => v.rule)).toEqual(Array(3).fill('detail-cut-exists'));
  });
  it('asks for new cuts when the photo is replaced', () => {
    const image = { commonsFile: 'Old.jpg' };
    const before = detailKey({ id: 'b1', image }, good[0]);
    expect(detailKey({ id: 'b1', image: { commonsFile: 'New.jpg' } }, good[0])).not.toBe(before);
  });
  it('refuses a building without a photo', () => {
    const pool = validPool();
    pool.buildings[0].image = null;
    const content = { buildingIds: [pool.buildings[0].id], architectIds: [], details: {}, practice: {} };
    expect(validateGame(pool, content, '/nowhere').map((v) => v.rule)).toEqual(['game-building-photo']);
  });
  it('still checks a daily building that lost its photo', () => {
    const pool = validPool();
    pool.buildings[0] = { ...pool.buildings[0], architectId: FEATURED_ARCHITECT_IDS[0], image: null };
    expect(gameContent(pool).buildingIds).toContain(pool.buildings[0].id);
  });
  it('requires three or four details with labels that differ', () => {
    expect(rules({ details: {} })).toContain('details-count');
    expect(rules({ details: { b1: [good[0], good[0], good[1]] } })).toContain('detail-labels-differ');
  });
  it('rejects details off the photo, unlabelled or too long to fit', () => {
    expect(rules({ details: { b1: [detail('Off', { x: 0.9 }), good[1], good[2]] } })).toContain('detail-in-bounds');
    expect(rules({ details: { b1: [detail(''), good[1], good[2]] } })).toContain('localized-complete');
    expect(rules({ details: { b1: [detail('Fifteen letters'), good[1], good[2]] } })).toContain('detail-label-length');
  });
  it('requires a source for a place of practice, and accepts none recorded', () => {
    expect(rules({ practice: { a4: { ...base, sources: [] } } })).toEqual(['practice-requires-source']);
    expect(rules({ practice: { a4: { bases: [], sources: [] } } })).toEqual([]);
    expect(rules({ practice: {} })).toEqual(['practice-recorded']);
  });
});
