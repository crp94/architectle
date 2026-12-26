import type { GameBuilding } from '@/types/game';
import { t, type Locale } from '@/lib/i18n';
import { imageCredit } from '@/lib/facts';
import { detailSrc } from '@/lib/game';
import { theme } from '@/lib/theme';

const SIZE = 1080;
const PHOTO = SIZE * 0.75;
const MARGIN = 48;

/** A CSS variable font family, resolved to the name canvas needs. */
function family(value: string): string {
  const probe = document.createElement('span');
  probe.style.fontFamily = value;
  document.body.append(probe);
  const resolved = getComputedStyle(probe).fontFamily;
  probe.remove();
  return resolved;
}

/**
 * A square picture of the result: the detail every player starts from, the
 * score lines and the photo credit. Like the text, it names no answer.
 */
export async function shareCard(building: GameBuilding, text: string, locale: Locale): Promise<Blob> {
  const photo = new Image();
  photo.src = detailSrc(building.details[0]);
  await photo.decode();

  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no canvas');
  const { ink, paper } = theme.color;
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, SIZE, SIZE);
  // The details are 4:3, so this fills the width exactly.
  ctx.drawImage(photo, 0, 0, SIZE, PHOTO);

  const ui = family(theme.type.ui);
  const [header, grid = ''] = text.split('\n\n');
  ctx.fillStyle = ink;
  ctx.textBaseline = 'top';
  ctx.font = `44px ${family(theme.type.display)}`;
  ctx.fillText(header, MARGIN, PHOTO + 34, SIZE - 2 * MARGIN);
  ctx.font = `24px ${ui}`;
  ctx.fillText(t(locale, 'shareCardPrompt'), MARGIN, PHOTO + 98, SIZE * 0.62);
  ctx.font = `20px ${ui}`;
  ctx.fillText(new URL(window.location.href).host, MARGIN, SIZE - 74);
  ctx.fillText(`${imageCredit(building.image, locale)}, ${t(locale, 'provenanceCropped')}`, MARGIN, SIZE - 44, SIZE * 0.66);

  // Score lines, right-aligned beside the text.
  const lines = grid.split('\n');
  const step = Math.min(30, (SIZE - PHOTO - 2 * 30) / lines.length);
  ctx.font = `${step * 0.86}px ${ui}`;
  ctx.textAlign = 'right';
  lines.forEach((line, i) => ctx.fillText(line, SIZE - MARGIN, PHOTO + 34 + i * step));

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('no image'))), 'image/png');
  });
}
