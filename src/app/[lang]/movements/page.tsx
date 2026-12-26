import type { Metadata } from 'next';
import { architectsByMovement, referencedMovementIds } from '@/lib/archive';
import { MOVEMENTS } from '@/data/movements';
import { t } from '@/lib/i18n';
import { localeParam, pageMetadata } from '@/lib/page';
import { theme } from '@/lib/theme';
import { ArchiveNav } from '@/components/archive/ArchiveNav';
import { LinkList } from '@/components/archive/LinkList';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const locale = await localeParam(params);
  return pageMetadata({
    pathname: '/movements', locale, title: t(locale, 'navMovementsLink'), description: t(locale, 'metaMovementsIndexDescription', { count: referencedMovementIds().length }),
  });
}

export default async function MovementsIndexPage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = await localeParam(params);
  const movements = referencedMovementIds()
    .map((id) => MOVEMENTS[id])
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="flex flex-1 flex-col bg-paper">
      <ArchiveNav locale={locale} pathname="/movements" />
      <div className="flex flex-col gap-1 p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl" style={{ fontFamily: theme.type.display }}>
          {t(locale, 'navMovementsLink')}
        </h1>
        <p className="text-xs uppercase tracking-wide opacity-70" style={{ fontFamily: theme.type.ui }}>
          {t(locale, 'archiveMovementsCount', { count: movements.length })}
        </p>
      </div>
      <div className="p-4 md:p-8">
        <LinkList
          testId="archive-movements-list"
          locale={locale}
          items={movements.map((m) => ({
            href: `/movement/${m.id}`,
            label: m.name,
            sub: t(locale, 'archiveArchitectsCount', { count: architectsByMovement(m.id).length }),
          }))}
        />
      </div>
    </main>
  );
}
