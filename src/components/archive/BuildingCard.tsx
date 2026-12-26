import Link from 'next/link';
import type { Building } from '@/types/building';
import type { Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';
import { t } from '@/lib/i18n';
import { imageCredit } from '@/lib/facts';

/**
 * One building tile. Shows a small copy of the photograph (public/t, made by
 * src/scripts/buildAssets.ts) with a short credit; the page it links to
 * carries the full one. A building without a photo gets a plain tile.
 */
export function BuildingCard({ building, locale }: { building: Building; locale: Locale }) {
  const name = building.name[locale];
  return (
    <li className="flex min-w-0 flex-col gap-2">
      <Link href={localeHref(`/building/${building.id}`, locale)} prefetch={false} className="group flex flex-col gap-2">
        {building.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- pre-sized
          <img
            src={`/t/${building.id}.avif`}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            className="aspect-4/3 w-full bg-mat object-cover"
          />
        ) : (
          <span className="flex aspect-4/3 w-full items-center justify-center bg-mat text-xs text-ink/70" style={{ fontFamily: theme.type.ui }}>
            {t(locale, 'noPhoto')}
          </span>
        )}
        <span className="text-base leading-snug group-hover:underline" style={{ fontFamily: theme.type.display }}>{name}</span>
      </Link>
      {building.image && (
        <span data-testid="archive-provenance" className="text-xs break-words text-ink/70" style={{ fontFamily: theme.type.ui }}>
          {imageCredit(building.image, locale)}
        </span>
      )}
    </li>
  );
}
