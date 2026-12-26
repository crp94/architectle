import { readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import sharp from 'sharp';
import { detailKey } from '@/scripts/gameFiles';
import { CURATED_DETAILS } from '@/scripts/curated/details';
import { CURATED_BUILDINGS } from '@/scripts/curated';
import { hasPhoto } from '@/types/building';
import { targetPath } from '@/scripts/fetchImages';

describe('recorded photo sizes', () => {
  it('match the committed files', async () => {
    const photos = CURATED_BUILDINGS.filter(hasPhoto).flatMap((b) => [b.image, ...(b.extraImages ?? [])]
      .map((image, i) => ({ file: targetPath(b.id, i + 1), image })));
    const wrong: string[] = [];
    await Promise.all(photos.map(async ({ file, image }) => {
      const { width, height } = await sharp(file).metadata();
      if (width !== image.width || height !== image.height) wrong.push(`${file} is ${width}x${height}`);
    }));
    expect(wrong).toEqual([]);
  });

  // A photo taken down for its rights must not stay reachable by its address.
  it('covers every photo and detail that is published', () => {
    const photos = CURATED_BUILDINGS.filter(hasPhoto);
    const files = photos.flatMap((b) => [b.image, ...(b.extraImages ?? [])].map((_, i) => path.basename(targetPath(b.id, i + 1))));
    expect(readdirSync('public/buildings').filter((f) => !files.includes(f))).toEqual([]);
    const cuts = photos.flatMap((b) => (CURATED_DETAILS[b.id] ?? []).map((d) => `${detailKey(b, d)}.avif`));
    expect(readdirSync('public/d').filter((f) => !cuts.includes(f))).toEqual([]);
  });
});
