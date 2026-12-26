import type { Metadata } from 'next';
import { featuredRoster, roster } from '@/lib/pool';
import { t } from '@/lib/i18n';
import { localeParam, pageMetadata } from '@/lib/page';
import { theme } from '@/lib/theme';
import { architectMovementLabel, architectSpan } from '@/lib/facts';
import { ArchiveNav } from '@/components/archive/ArchiveNav';
import { LinkList } from '@/components/archive/LinkList';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const locale = await localeParam(params);
  return pageMetadata({
    pathname: '/architects', locale, title: t(locale, 'navArchitectsLink'), description: t(locale, 'metaArchitectsIndexDescription', { count: roster().length }),
  });
}

/** The archive's architects, with the names the daily game accepts first. */
export default async function ArchitectsIndexPage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = await localeParam(params);
  const all = [...roster()].sort((a, b) => a.name.localeCompare(b.name));
  const playable = new Set(featuredRoster().map((a) => a.id));
  const groups = [
    { id: 'game', label: 'architectsInGame', architects: all.filter((a) => playable.has(a.id)) },
    { id: 'archive', label: 'architectsInArchive', architects: all.filter((a) => !playable.has(a.id)) },
  ];

  return (
    <main className="flex flex-1 flex-col bg-paper">
      <ArchiveNav locale={locale} pathname="/architects" />
      <div className="flex flex-col gap-8 p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl" style={{ fontFamily: theme.type.display }}>
          {t(locale, 'navArchitectsLink')}
        </h1>
        {groups.map((g) => (
          <section key={g.id} className="flex flex-col gap-3">
            <h2 className="text-xl" style={{ fontFamily: theme.type.display }}>
              {t(locale, g.label, { count: g.architects.length })}
            </h2>
            <LinkList
              testId={`architects-${g.id}`}
              locale={locale}
              items={g.architects.map((a) => ({
                href: `/architect/${a.id}`,
                label: a.name,
                sub: `${architectSpan(a, locale)} · ${architectMovementLabel(a, locale)}`,
              }))}
            />
          </section>
        ))}
      </div>
    </main>
  );
}
