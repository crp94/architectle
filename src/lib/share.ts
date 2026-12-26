import type { Look } from '@/lib/looks';
import { AXES, toneOf, type Comparison, type Tone } from '@/lib/axes';
import type { Locale } from '@/lib/i18n';
import { t } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { SITE_URL } from '@/lib/site';

const SHARE_HOST = new URL(SITE_URL).host;

const MAX_GUESSES = 6;

const BLOCK: Record<Tone, string> = { exact: '⬛', partial: '🟨', none: '⬜', unknown: '➖' };

/** One row of four blocks per guess. Never includes any identifying text. */
export function shareGrid(comparisons: Comparison[]): string {
  return comparisons.map((c) => AXES.map((axis) => BLOCK[toneOf(axis, c)]).join('')).join('\n');
}

/**
 * The text a player pastes elsewhere. It is given no architect or building,
 * so it cannot leak the answer.
 */
export function shareText(o: {
  /** The daily puzzle's number, or null for a round that is not a daily. */
  puzzle: number | null;
  guessesUsed: number | null;
  comparisons: Comparison[];
  /** What each look was spent on, in order. */
  looks: Look[];
  locale: Locale;
  /** The daily streak after this round; shown from 2 up. */
  streak?: number;
  theme?: { id: string; name: string };
  /** An earlier puzzle, linked by number. */
  past?: boolean;
}): string {
  const score = `${o.guessesUsed ?? 'X'}/${MAX_GUESSES}`;
  const header = o.puzzle !== null ? t(o.locale, 'shareDailyHeader', { n: o.puzzle, score })
    : o.theme ? t(o.locale, 'shareThemeHeader', { theme: o.theme.name, score })
      : t(o.locale, 'shareUnlimitedHeader', { score });
  const path = o.theme ? `/themes/${o.theme.id}` : o.past ? `/past#${o.puzzle}` : '/';
  const streak = o.streak !== undefined && o.streak >= 2 ? ` 🔥${o.streak}` : '';
  const looks = o.looks.map((l) => (l.startsWith('detail') ? '🔍' : l === 'wide' || l === 'whole' ? '🖼️' : '📄')).join('');
  const grid = [shareGrid(o.comparisons), looks].filter(Boolean).join('\n');
  return [header + streak, grid, SHARE_HOST + localeHref(path, o.locale).replace(/^\/$/, '')]
    .filter(Boolean).join('\n\n');
}
