import type { Stats } from '@/lib/storage';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { statsSummary } from '@/lib/facts';

export function StatsPanel({ stats, locale }: { stats: Stats; locale: Locale }) {
  const summary = statsSummary(stats);
  const figures = [
    ['statsPlayed', summary.played], ['statsWinPct', summary.winPct], ['statsStreak', summary.streak], ['statsMaxStreak', summary.maxStreak],
  ] as const;
  return (
    <div data-testid="reveal-stats" className="flex flex-col gap-3" style={{ fontFamily: theme.type.ui }}>
      <dl className="flex gap-5">
        {figures.map(([key, value]) => (
          <div key={key} className="flex flex-col-reverse">
            <dt className="text-xs text-ink/70">{t(locale, key)}</dt>
            <dd className="text-2xl" style={{ fontFamily: theme.type.display }}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-1">
        <p className="text-xs text-ink/70">{t(locale, 'statsDistribution')}</p>
        {summary.distribution.map((bar) => (
          <div key={bar.guesses} data-testid={`reveal-stats-distribution-${bar.guesses}`} className="flex items-center gap-2 text-xs">
            <span className="w-3 shrink-0">{bar.guesses}</span>
            <span className="h-3 flex-1 bg-mat">
              <span className="block h-full bg-ink" style={{ width: `${bar.pct}%` }} />
            </span>
            <span className="w-6 shrink-0 text-right">{bar.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
