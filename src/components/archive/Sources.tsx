import type { Source } from '@/types/common';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { SectionRule } from '@/components/ui/SectionRule';

/** Where the prose on a page comes from. */
export function Sources({ sources, locale }: { sources: Source[]; locale: Locale }) {
  if (sources.length === 0) return null;
  return (
    <section data-testid="sources" className="flex flex-col gap-3">
      <SectionRule label={t(locale, 'revealSources')} />
      <ul className="flex flex-col gap-1 text-sm" style={{ fontFamily: theme.type.ui }}>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} className="text-accent underline">{s.title}</a>
            {s.license && <span className="text-ink/70"> ({s.license})</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
