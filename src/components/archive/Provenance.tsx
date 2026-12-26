import type { ImageRecord } from '@/types/common';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { licenseUrl } from '@/lib/facts';

type CreditedImage = Pick<ImageRecord, 'photographer' | 'license' | 'sourceUrl'>;

/**
 * A photo's credit as its licence asks for it: who took it, a link to the
 * original, a link to the licence, and that it was changed. Safe only after
 * a round is over, since the link names the building.
 */
export function PhotoCredit({ image, locale }: { image: CreditedImage; locale: Locale }) {
  const deed = licenseUrl(image.license);
  return (
    <p data-testid="archive-provenance" className="text-xs text-ink/70" style={{ fontFamily: theme.type.ui }}>
      {t(locale, 'provenancePhotographerLabel')}: {image.photographer},{' '}
      <a href={image.sourceUrl} className="underline">Wikimedia Commons</a>.{' '}
      {t(locale, 'provenanceLicenseLabel')}:{' '}
      {deed ? <a href={deed} rel="license" className="underline">{image.license}</a> : t(locale, 'licensePublicDomain')}.{' '}
      {t(locale, 'provenanceModified')}
    </p>
  );
}
