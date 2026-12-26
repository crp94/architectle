import type { Metadata } from 'next';
import { BUILDINGS } from '@/lib/pool';
import { t } from '@/lib/i18n';
import { localeParam, pageMetadata } from '@/lib/page';
import { theme } from '@/lib/theme';
import { ArchiveNav } from '@/components/archive/ArchiveNav';
import { BuildingCard } from '@/components/archive/BuildingCard';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const locale = await localeParam(params);
  return pageMetadata({
    pathname: '/buildings', locale, title: t(locale, 'navBuildingsLink'), description: t(locale, 'metaBuildingsIndexDescription', { count: BUILDINGS.length }),
  });
}

// The full catalogue (design spec §8) — every building in the pool,
// canon and deep tier alike; the daily game only ever draws its target
// from `canonBuildings()`, but the archive is comprehensive by design.
export default async function BuildingsIndexPage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = await localeParam(params);
  const buildings = [...BUILDINGS].sort((a, b) => a.name.en.localeCompare(b.name.en));

  return (
    <main className="flex flex-1 flex-col bg-paper">
      <ArchiveNav locale={locale} pathname="/buildings" />
      <div className="flex flex-col gap-1 p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl" style={{ fontFamily: theme.type.display }}>
          {t(locale, 'navBuildingsLink')}
        </h1>
        <p className="text-xs uppercase tracking-wide opacity-70" style={{ fontFamily: theme.type.ui }}>
          {t(locale, 'archiveBuildingsCount', { count: buildings.length })}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 md:grid-cols-4 md:p-8">
        {buildings.map((b) => (
          <BuildingCard key={b.id} building={b} locale={locale} />
        ))}
      </ul>
    </main>
  );
}
