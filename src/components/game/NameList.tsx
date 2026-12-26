import type { GameArchitect } from '@/types/game';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';

/** Everyone who could be the answer in a themed round: a fair way to meet
 * names that few players could type from memory. */
export function NameList({
  roster, guessed, onGuess, locale,
}: { roster: GameArchitect[]; guessed: ReadonlySet<string>; onGuess: (a: GameArchitect) => void; locale: Locale }) {
  return (
    <details data-testid="name-list" className="text-sm" style={{ fontFamily: theme.type.ui }}>
      <summary className="cursor-pointer py-1 underline">{t(locale, 'nameList', { n: roster.length })}</summary>
      <ul className="flex flex-wrap gap-1.5 pt-2">
        {roster.map((a) => (
          <li key={a.id}>
            <button
              type="button"
              disabled={guessed.has(a.id)}
              onClick={() => onGuess(a)}
              className="border border-ink/60 px-2.5 py-1.5 text-left disabled:border-frame-line disabled:text-ink/70 disabled:line-through"
            >
              {a.name}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
