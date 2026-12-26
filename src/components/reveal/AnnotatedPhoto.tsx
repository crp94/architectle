'use client';

import { useState } from 'react';
import type { GameBuilding } from '@/types/game';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { photoSrc } from '@/lib/game';
import { PhotoCredit } from '@/components/archive/Provenance';

/** The whole photograph with each detail marked, and what it shows. */
export function AnnotatedPhoto({ building, notes, locale }: { building: GameBuilding; notes: string[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const { image } = building;
  return (
    <figure className="flex flex-col gap-4">
      <div className="relative mx-auto" style={{ width: `min(100%, ${(80 * image.width) / image.height}vh)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized */}
        <img
          data-testid="reveal-photo"
          src={photoSrc(building)}
          alt={building.name[locale]}
          width={image.width}
          height={image.height}
          className="block h-auto w-full"
        />
        {building.details.map((d, i) => (
          <span
            key={d.file}
            aria-hidden="true"
            className={`pointer-events-none absolute border-2 ${i === active ? 'border-paper outline-2 outline-ink' : 'border-paper/60'}`}
            style={{ left: `${d.x * 100}%`, top: `${d.y * 100}%`, width: `${d.w * 100}%`, height: `${d.h * 100}%` }}
          >
            <span className={`absolute top-0 left-0 px-1.5 text-xs ${i === active ? 'bg-ink text-paper' : 'bg-paper text-ink'}`} style={{ fontFamily: theme.type.ui }}>
              {i + 1}
            </span>
          </span>
        ))}
      </div>
      <PhotoCredit image={image} locale={locale} />
      <figcaption className="flex flex-col gap-2" style={{ fontFamily: theme.type.ui }}>
        <h3 className="text-xl" style={{ fontFamily: theme.type.display }}>{t(locale, 'gaveItAway')}</h3>
        <ol data-testid="reveal-notes" className="grid gap-x-6 sm:grid-cols-2">
          {building.details.map((d, i) => (
            <li key={d.file} className="border-t border-frame-line">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="flex w-full gap-3 py-2.5 text-left text-sm leading-snug"
              >
                <span className={`h-fit shrink-0 px-1.5 text-xs leading-5 ${i === active ? 'bg-ink text-paper' : 'bg-mat text-ink'}`}>{i + 1}</span>
                <span>
                  <span className="font-semibold">{d.label[locale]}.</span> {notes[i]}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
