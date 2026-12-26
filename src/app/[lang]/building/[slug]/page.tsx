import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { BUILDINGS, architectById, buildingBySlug } from '@/lib/pool';
import { breadcrumbJsonLd, buildingJsonLd } from '@/lib/jsonld';
import { t } from '@/lib/i18n';
import { localeHref, localeUrl } from '@/lib/locale';
import { localeParam, metaDescription, pageMetadata } from '@/lib/page';
import { theme } from '@/lib/theme';
import { ArchiveNav } from '@/components/archive/ArchiveNav';
import { FactStrip } from '@/components/archive/FactStrip';
import { Dossier } from '@/components/archive/Dossier';
import { ContextBlockView } from '@/components/archive/ContextBlockView';
import { PhotoCredit } from '@/components/archive/Provenance';
import { Sources } from '@/components/archive/Sources';
import { extraImageSrc } from '@/lib/facts';
import { ImageGallery } from '@/components/archive/ImageGallery';
import { GalleryFrame } from '@/components/ui/GalleryFrame';
import { SectionRule } from '@/components/ui/SectionRule';

type Params = { lang: string; slug: string };

// Every building in the pool gets a static page (design spec §8) —
// including the day's still-unsolved daily target. Nothing in the live
// game links to it before the round resolves (see Reveal.tsx), but the
// route itself is generated like any other; that's the documented,
// intentional shape of "not linked", not "not built".
export function generateStaticParams() {
  return BUILDINGS.map((b) => ({ slug: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const locale = await localeParam(params);
  const { slug } = await params;
  const building = buildingBySlug(slug);
  if (!building) return {};
  const names = { building: building.name[locale], architect: architectById(building.architectId).name };
  return pageMetadata({
    pathname: `/building/${slug}`,
    locale,
    title: t(locale, 'metaBuildingTitle', names),
    description: metaDescription(building.dossier[locale]),
    image: building.image ? { url: `/og/${slug}.jpg`, alt: t(locale, 'metaBuildingTitle', names) } : undefined,
    type: 'article',
  });
}

export default async function BuildingPage({ params }: { params: Promise<Params> }) {
  const locale = await localeParam(params);
  const { slug } = await params;
  const building = buildingBySlug(slug);
  if (!building) notFound();

  const architect = architectById(building.architectId);
  const coArchitects = (building.coArchitects ?? []).map((id) => architectById(id));
  const buildingName = building.name[locale] ?? building.name.en;
  const mapHref = `https://www.openstreetmap.org/?mlat=${building.location.lat}&mlon=${building.location.lon}#map=15/${building.location.lat}/${building.location.lon}`;

  return (
    <main className="flex flex-1 flex-col bg-paper">
      <ArchiveNav locale={locale} pathname={`/building/${slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildingJsonLd(building, architect, locale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([
            { name: t(locale, 'appTitle'), url: localeUrl('/', locale) },
            { name: t(locale, 'navBuildingsLink'), url: localeUrl(`/buildings`, locale) },
            { name: buildingName, url: localeUrl(`/building/${building.id}`, locale) },
          ])),
        }}
      />
      <article className="flex flex-col gap-8 p-4 md:p-8">
        <div className="flex flex-col gap-1">
          <p className="text-xs uppercase tracking-[0.2em] text-accent" style={{ fontFamily: theme.type.ui }}>
            {t(locale, 'navBuildingsLink')}
          </p>
          <h1
            data-testid="archive-headline"
            className="text-3xl leading-none md:text-5xl"
            style={{ fontFamily: theme.type.display }}
          >
            {buildingName}
          </h1>
          <p className="text-sm" style={{ fontFamily: theme.type.body }}>
            <Link href={localeHref(`/architect/${architect.id}`, locale)} className="underline" data-testid="archive-architect-link">
              {architect.name}
            </Link>
            {coArchitects.length > 0 && (
              <>
                {' '}
                {t(locale, 'archiveWithCoArchitects')}{' '}
                {coArchitects.map((a, i) => (
                  <span key={a.id}>
                    {i > 0 ? ', ' : ''}
                    <Link href={localeHref(`/architect/${a.id}`, locale)} className="underline">
                      {a.name}
                    </Link>
                  </span>
                ))}
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          <div className="flex flex-col gap-3 md:w-1/2">
            {building.image ? (
              <>
                <GalleryFrame
                  width={building.image.width}
                  height={building.image.height}
                >
                  <Image
                    data-testid="archive-photo"
                    src={`/buildings/${building.id}.avif`}
                    alt={buildingName}
                    width={building.image.width}
                    height={building.image.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    style={{ width: '100%', height: 'auto' }}
                    // This is the building page's own hero — the largest
                    // above-the-fold image on first paint, and its likely LCP
                    // element — so it skips next/image's default lazy loading
                    // (design spec §7's performance pass).
                    priority
                  />
                </GalleryFrame>
                <PhotoCredit image={building.image} locale={locale} />
              </>
            ) : (
              <p data-testid="no-photo" className="bg-mat p-4 text-sm" style={{ fontFamily: theme.type.ui }}>
                {t(locale, 'noPhotoNote')}
              </p>
            )}
            <a
              href={mapHref}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-xs underline"
              style={{ fontFamily: theme.type.mono }}
            >
              {t(locale, 'archiveViewOnMap')}
            </a>
          </div>

          <div className="flex flex-col gap-4 md:w-1/2">
            <FactStrip building={building} locale={locale} />
            <Dossier text={building.dossier} locale={locale} />
            {building.context && <ContextBlockView context={building.context} locale={locale} />}
          </div>
        </div>

        {building.extraImages && building.extraImages.length > 0 && (
          <div data-testid="archive-extra-images" className="flex flex-col gap-3">
            <SectionRule label={t(locale, 'archiveMoreViews')} />
            <ImageGallery
              buildingName={buildingName}
              images={building.extraImages.map((image, i) => ({ image, src: extraImageSrc(building.id, i) }))}
              locale={locale}
            />
          </div>
        )}

        <Sources sources={building.sources} locale={locale} />
      </article>
    </main>
  );
}
