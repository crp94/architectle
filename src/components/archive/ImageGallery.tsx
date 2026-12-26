import type { ImageRecord } from '@/types/common';
import { t, type Locale } from '@/lib/i18n';
import { GalleryFrame } from '@/components/ui/GalleryFrame';
import { PhotoCredit } from './Provenance';

type GalleryImage = Pick<ImageRecord, 'photographer' | 'license' | 'sourceUrl' | 'width' | 'height'>;

export type ImageGalleryProps = {
  buildingName: string;
  images: { image: GalleryImage; src: string }[];
  locale: Locale;
};

/** A building's further photographs, each with its own full credit. */
export function ImageGallery({ buildingName, images, locale }: ImageGalleryProps) {
  if (images.length === 0) return null;
  return (
    <div data-testid="image-gallery" className="grid grid-cols-2 items-start gap-4">
      {images.map(({ image, src }, i) => (
        <div key={src} className="flex flex-col gap-2">
          <GalleryFrame width={image.width} height={image.height} className="p-2 sm:p-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- already
                sized and encoded; see next.config.ts */}
            <img
              data-testid={`image-gallery-photo-${i}`}
              src={src}
              alt={`${buildingName}, ${t(locale, 'revealAnotherAngle')} ${i + 1}`}
              width={image.width}
              height={image.height}
              loading="lazy"
              className="h-auto w-full"
            />
          </GalleryFrame>
          <PhotoCredit image={image} locale={locale} />
        </div>
      ))}
    </div>
  );
}
