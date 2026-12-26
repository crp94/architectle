'use client';

import { useState } from 'react';
import type { GameBuilding } from '@/types/game';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { imageCredit } from '@/lib/facts';
import { detailSrc, photoSrc } from '@/lib/game';
import { wideView, type Look } from '@/lib/looks';

export type ViewerProps = {
  building: GameBuilding;
  looks: Look[];
  /** Whether a look can be spent now. */
  canLook: boolean;
  onLook: (look: Look) => void;
  locale: Locale;
};

/** The photograph as far as it has been uncovered: one view at a time on the
 * stage, every view of this round in the strip below it. */
export function Viewer({ building, looks, canLook, onLook, locale }: ViewerProps) {
  const [current, setCurrent] = useState<Look>('detail-0');
  const isOpen = (look: Look) => look === 'detail-0' || looks.includes(look);
  const shown = isOpen(current) ? current : 'detail-0';
  const aspect = building.image.width / building.image.height;

  const views: { look: Look; label: string }[] = [
    ...building.details.map((d, i) => ({ look: `detail-${i}` as Look, label: d.label[locale] })),
    { look: 'wide', label: t(locale, 'lookWide') },
    { look: 'whole', label: t(locale, 'lookWhole') },
  ];

  function pick(look: Look) {
    if (!isOpen(look)) onLook(look);
    setCurrent(look);
  }

  function picture(look: Look, alt: string) {
    if (look === 'whole') {
      // eslint-disable-next-line @next/next/no-img-element -- pre-sized
      return <img src={photoSrc(building)} alt={alt} className="absolute inset-0 h-full w-full object-contain" />;
    }
    if (look === 'wide') {
      const r = wideView(building.details[0], aspect);
      return (
        // eslint-disable-next-line @next/next/no-img-element -- cut by percentages
        <img
          src={photoSrc(building)}
          alt={alt}
          className="absolute max-w-none"
          style={{
            width: `${100 / r.w}%`, height: `${100 / r.h}%`, left: `${(-100 * r.x) / r.w}%`, top: `${(-100 * r.y) / r.h}%`,
          }}
        />
      );
    }
    const detail = building.details[Number(look.slice(7))];
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized
    return <img src={detailSrc(detail)} alt={alt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />;
  }

  const label = views.find((v) => v.look === shown)?.label ?? '';
  return (
    <figure className="flex flex-col gap-2">
      <div
        data-testid="stage"
        data-view={shown}
        className="relative aspect-4/3 max-h-[52vh] w-full overflow-hidden bg-ink lg:max-h-none"
      >
        {/* The label names the part, never the building. */}
        {picture(shown, t(locale, 'mysteryBuildingAlt', { part: label }))}
      </div>
      <div role="group" aria-label={t(locale, 'viewsLabel')} className="grid grid-cols-6 gap-1.5" style={{ fontFamily: theme.type.ui }}>
        {views.map(({ look, label: name }) => {
          const open = isOpen(look);
          const offered = open || (canLook && (look !== 'whole' || looks.includes('wide')));
          return (
            <button
              key={look}
              type="button"
              data-testid={`view-${look}`}
              aria-pressed={look === shown}
              aria-label={open ? name : t(locale, 'lookClosed', { name })}
              disabled={!offered}
              onClick={() => pick(look)}
              className={`flex min-w-0 flex-col gap-1 text-left text-[11px] leading-tight ${offered ? '' : 'text-ink/70'}`}
            >
              <span
                className={`relative flex aspect-4/3 w-full items-center justify-center overflow-hidden border-2 ${
                  look === shown ? 'border-accent' : offered ? 'border-ink' : 'border-frame-line'
                } ${open ? 'bg-ink' : 'bg-mat'}`}
              >
                {open ? picture(look, '') : <span aria-hidden="true" className="text-lg">{offered ? '+' : ''}</span>}
              </span>
              <span className="hyphens-auto [overflow-wrap:anywhere]">{name}</span>
            </button>
          );
        })}
      </div>
      <figcaption data-testid="photo-credit" className="text-xs text-ink/70" style={{ fontFamily: theme.type.ui }}>
        {imageCredit(building.image, locale)}, {t(locale, 'provenanceCropped')}
      </figcaption>
    </figure>
  );
}
