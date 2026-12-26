import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { architectsByMovement, buildingsByMovement, movementById, referencedMovementIds } from '@/lib/archive';
import { breadcrumbJsonLd, movementJsonLd } from '@/lib/jsonld';
import { hasPhoto } from '@/types/building';
import { t } from '@/lib/i18n';
import { localeUrl } from '@/lib/locale';
import { localeParam, metaDescription, pageMetadata } from '@/lib/page';
import { theme } from '@/lib/theme';
import { familyLabel } from '@/lib/facts';
import { ArchiveNav } from '@/components/archive/ArchiveNav';
import { BuildingCard } from '@/components/archive/BuildingCard';
import { Sources } from '@/components/archive/Sources';
import { LinkList } from '@/components/archive/LinkList';
import { SectionRule } from '@/components/ui/SectionRule';

type Params = { lang: string; slug: string };

// Only movements actually referenced by an architect in the pool get a
// page (src/lib/archive.ts's `referencedMovementIds`) — src/data/movements.ts
// defines more ids than the current pool uses, and an empty movement page
// (no architects, no buildings) has nothing to show a reader.
export function generateStaticParams() {
  return referencedMovementIds().map((id) => ({ slug: id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const locale = await localeParam(params);
  const { slug } = await params;
  const movement = movementById(slug);
  if (!movement) return {};
  const work = buildingsByMovement(slug).find(hasPhoto);
  return pageMetadata({
    pathname: `/movement/${slug}`,
    locale,
    title: t(locale, 'metaMovementTitle', { name: movement.name }),
    description: metaDescription(movement.blurb[locale]),
    image: work && { url: `/og/${work.id}.jpg`, alt: work.name[locale] },
  });
}

export default async function MovementPage({ params }: { params: Promise<Params> }) {
  const locale = await localeParam(params);
  const { slug } = await params;
  const movement = movementById(slug);
  if (!movement) notFound();

  const architects = architectsByMovement(movement.id);
  const buildings = buildingsByMovement(movement.id);
  const span = `${movement.approxSpan.start}–${movement.approxSpan.end ?? t(locale, 'archiveOngoing')}`;

  return (
    <main className="flex flex-1 flex-col bg-paper">
      <ArchiveNav locale={locale} pathname={`/movement/${slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(movementJsonLd(movement, locale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([
            { name: t(locale, 'appTitle'), url: localeUrl('/', locale) },
            { name: t(locale, 'navMovementsLink'), url: localeUrl(`/movements`, locale) },
            { name: movement.name, url: localeUrl(`/movement/${movement.id}`, locale) },
          ])),
        }}
      />
      <article className="flex flex-col gap-8 p-4 md:p-8">
        <div className="flex flex-col gap-1">
          <p className="text-xs uppercase tracking-[0.2em] text-accent" style={{ fontFamily: theme.type.ui }}>
            {t(locale, 'navMovementsLink')}
          </p>
          <h1
            data-testid="archive-headline"
            className="text-3xl leading-none md:text-5xl"
            style={{ fontFamily: theme.type.display }}
          >
            {movement.name}
          </h1>
          <p className="text-xs uppercase tracking-wide opacity-70" style={{ fontFamily: theme.type.ui }}>
            {t(locale, 'archiveFamily')}: {familyLabel(movement.family, locale)} · {t(locale, 'archiveApproxSpan')}: {span}
          </p>
        </div>

        <p className="max-w-[70ch] text-sm leading-relaxed" style={{ fontFamily: theme.type.body }}>
          {movement.blurb[locale] ?? movement.blurb.en}
        </p>

        <section className="flex flex-col gap-3">
          <SectionRule label={t(locale, 'navArchitectsLink')} />
          {architects.length > 0 ? (
            <LinkList
              testId="archive-movement-architects"
              locale={locale}
              items={architects.map((a) => ({ href: `/architect/${a.id}`, label: a.name }))}
            />
          ) : (
            <p className="text-sm">{t(locale, 'archiveNoContemporaries')}</p>
          )}
        </section>

        <section className="flex flex-col gap-3">
          <SectionRule label={t(locale, 'navBuildingsLink')} />
          {buildings.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {buildings.map((b) => (
                <BuildingCard key={b.id} building={b} locale={locale} />
              ))}
            </ul>
          ) : (
            <p className="text-sm">{t(locale, 'archiveNoBuildings')}</p>
          )}
        </section>
        <Sources sources={movement.sources} locale={locale} />
      </article>
    </main>
  );
}
