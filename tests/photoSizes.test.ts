import { describe, it, expect } from 'vitest';
import sharp from 'sharp';
import { CURATED_BUILDINGS } from '@/scripts/curated';
import { targetPath } from '@/scripts/fetchImages';

describe('recorded photo sizes', () => {
  it('match the committed files', async () => {
    const photos = CURATED_BUILDINGS.flatMap((b) => [b.image, ...(b.extraImages ?? [])]
      .map((image, i) => ({ file: targetPath(b.id, i + 1), image })));
    const wrong: string[] = [];
    await Promise.all(photos.map(async ({ file, image }) => {
      const { width, height } = await sharp(file).metadata();
      if (width !== image.width || height !== image.height) wrong.push(`${file} is ${width}x${height}`);
    }));
    expect(wrong).toEqual([]);
  });
});
