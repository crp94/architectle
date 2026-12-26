// Renders the images that are derived from committed photos and so are not
// committed themselves: archive thumbnails (public/t) and 1200x630 share
// cards (public/og). Runs before `next dev` and `next build`; files already
// made are kept, so only the first run takes any time.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { hasPhoto, type PhotographedBuilding } from '@/types/building';
import { ARCHITECTS, BUILDINGS } from '@/lib/pool';
import { LOCALES, t } from '@/lib/i18n';
import { theme } from '@/lib/theme';

const W = 1200;
const H = 630;
const BAND = 150;
const WORKERS = 4;

// An open-licence font that ships inside Next, so the cards look the same on
// any machine.
const FONT = path.join(
  path.dirname(createRequire(import.meta.url).resolve('next/package.json')),
  'dist/compiled/@vercel/og/Geist-Regular.ttf',
);

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Text set in `size` px, shrunk to fit `maxWidth`. */
async function text(value: string, size: number, maxWidth: number, colour: string): Promise<{ input: Buffer; width: number; height: number }> {
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${colour}">${escape(value)}</span>`, font: `Geist ${size}`, fontfile: FONT, rgba: true, dpi: 72,
    },
  }).png().toBuffer({ resolveWithObject: true });
  if (info.width <= maxWidth) return { input: data, width: info.width, height: info.height };
  const fitted = await sharp(data).resize({ width: maxWidth }).png().toBuffer({ resolveWithObject: true });
  return { input: fitted.data, width: fitted.info.width, height: fitted.info.height };
}

/** The font has Latin letters only; another script would print as boxes. */
const latin = (s: string) => !/[^\u0000-\u024f\u1e00-\u1eff\u2010-\u2027]/.test(s);

/** Who took the photo, or where Commons says so when we cannot write it. */
function credited(image: PhotographedBuilding['image']): string {
  return latin(image.photographer) ? image.photographer : decodeURI(image.sourceUrl).replace(/^https:\/\//, '').replace(/_/g, ' ');
}

const names = new Map(ARCHITECTS.map((a) => [a.id, a.name]));

async function buildingImages(b: PhotographedBuilding, brand: Awaited<ReturnType<typeof text>>): Promise<void> {
  const thumb = `public/t/${b.id}.avif`;
  const card = `public/og/${b.id}.jpg`;
  if (existsSync(thumb) && existsSync(card)) return;
  // Decoding is the slow part, so both pictures share one.
  const { data, info } = await sharp(`public/buildings/${b.id}.avif`).raw().toBuffer({ resolveWithObject: true });
  const photo = () => sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
  if (!existsSync(thumb)) await photo().resize(480, 360, { fit: 'cover' }).avif({ quality: 50, effort: 2 }).toFile(thumb);
  if (existsSync(card)) return;
  const { ink, paper } = theme.color;
  const [title, architect, credit] = await Promise.all([
    text(b.name.en, 46, W - 80, paper),
    text(names.get(b.architectId) ?? '', 28, W - 420, paper),
    text(`${credited(b.image)}, ${b.image.license}, ${t('en', 'provenanceModified').toLowerCase()}`, 16, 420, paper),
  ]);
  await sharp({ create: { width: W, height: H, channels: 3, background: ink } })
    .composite([
      { input: await photo().resize(W, H - BAND, { fit: 'cover' }).png({ compressionLevel: 0 }).toBuffer(), left: 0, top: 0 },
      { input: title.input, left: 40, top: H - BAND + 24 },
      { input: architect.input, left: 40, top: H - 34 - architect.height },
      { input: brand.input, left: W - 40 - brand.width, top: H - 58 - brand.height },
      { input: credit.input, left: W - 40 - credit.width, top: H - 24 - credit.height },
    ])
    .jpeg({ quality: 80 })
    .toFile(card);
}

async function siteCard(locale: (typeof LOCALES)[number]): Promise<void> {
  const file = `public/og/site-${locale}.jpg`;
  if (existsSync(file)) return;
  // The PNG, not the SVG: the SVG's lettering needs fonts a server may lack.
  const logo = await sharp('public/brand/architectle-logo.png').trim().resize({ width: 640 }).png().toBuffer({ resolveWithObject: true });
  const tagline = await text(t(locale, 'appTagline'), 38, W - 160, theme.color.ink);
  await sharp({ create: { width: W, height: H, channels: 3, background: theme.color.paper } })
    .composite([
      { input: logo.data, left: Math.round((W - logo.info.width) / 2), top: 200 },
      { input: tagline.input, left: Math.round((W - tagline.width) / 2), top: 390 },
    ])
    .jpeg({ quality: 85 })
    .toFile(file);
}

async function main(): Promise<void> {
  for (const dir of ['public/t', 'public/og']) mkdirSync(dir, { recursive: true });
  // Without a working font every letter is the same empty box. Stop the build
  // rather than publish cards nobody can read.
  const [narrow, wide] = await Promise.all(['iiii', 'WWWW'].map((v) => text(v, 40, W, theme.color.ink)));
  if (wide.width <= narrow.width * 1.5) throw new Error('share cards: the font did not load');
  const brand = await text('Architectle', 28, 300, theme.color.paper);
  const jobs = [...LOCALES.map((l) => () => siteCard(l)), ...BUILDINGS.filter(hasPhoto).map((b) => () => buildingImages(b, brand))];
  const worker = async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job();
  };
  await Promise.all(Array.from({ length: WORKERS }, worker));
}

main().catch((err) => { console.error(err); process.exit(1); });
