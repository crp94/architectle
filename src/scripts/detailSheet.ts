// Curator tool for "Read the building" details (src/scripts/curated/details).
//   npx tsx src/scripts/detailSheet.ts grid <buildingId>...   -> photo with a 10% grid
//   npx tsx src/scripts/detailSheet.ts check <file.json> [buildingId]... -> the crops a player sees
// Output goes to .curation-scratch/ (gitignored).
import { mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';
import { buildingBySlug } from '@/lib/pool';
import { detailRect, type DetailFile } from '@/scripts/curated/details/shape';

const OUT = '.curation-scratch';
const VIEW = { width: 480, height: 360 };

async function grid(id: string): Promise<void> {
  const base = sharp(`public/buildings/${id}.avif`).resize(1000, 1000, { fit: 'inside' });
  const { data, info } = await base.png().toBuffer({ resolveWithObject: true });
  const lines: string[] = [];
  for (let i = 1; i < 10; i += 1) {
    const x = (info.width * i) / 10;
    const y = (info.height * i) / 10;
    lines.push(
      `<path d="M${x} 0V${info.height}M0 ${y}H${info.width}" stroke="yellow" stroke-width="1" opacity=".7"/>`,
      `<text x="${x + 2}" y="14">.${i}</text><text x="2" y="${y - 2}">.${i}</text>`,
    );
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}"><g font-family="Arial" font-size="15" font-weight="bold" fill="yellow" stroke="black" stroke-width=".6">${lines.join('')}</g></svg>`;
  await sharp(data).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 80 }).toFile(`${OUT}/${id}.grid.jpg`);
  const b = buildingBySlug(id);
  if (!b) throw new Error(`unknown building ${id}`);
  console.log(JSON.stringify({
    id, sheet: `${OUT}/${id}.grid.jpg`, name: b.name.en, dossier: b.dossier.en, structure: b.structure.en, materials: b.materials, sources: b.sources.map((s) => s.url),
  }));
}

async function check(file: string, only: string[]): Promise<void> {
  const all = JSON.parse(readFileSync(file, 'utf8')) as DetailFile;
  for (const [id, details] of Object.entries(all)) {
    if (only.length > 0 && !only.includes(id)) continue;
    const path = `public/buildings/${id}.avif`;
    const { width = 0, height = 0 } = await sharp(path).metadata();
    const cells = await Promise.all(details.map(async (d, i) => {
      const r = detailRect(d, width / height);
      const input = await sharp(path).extract({
        left: Math.round(r.x * width), top: Math.round(r.y * height), width: Math.floor(r.w * width), height: Math.floor(r.h * height),
      }).resize(VIEW).toBuffer();
      return { input, left: (i % 2) * (VIEW.width + 8), top: Math.floor(i / 2) * (VIEW.height + 8) };
    }));
    await sharp({ create: { width: VIEW.width * 2 + 8, height: (VIEW.height + 8) * Math.ceil(details.length / 2), channels: 3, background: 'white' } })
      .composite(cells).jpeg({ quality: 80 }).toFile(`${OUT}/${id}.check.jpg`);
    console.log(`${OUT}/${id}.check.jpg`);
  }
}

const [mode, ...rest] = process.argv.slice(2);
mkdirSync(OUT, { recursive: true });
const run = mode === 'grid' ? Promise.all(rest.map(grid)) : check(rest[0], rest.slice(1));
run.catch((err) => { console.error(err); process.exit(1); });
