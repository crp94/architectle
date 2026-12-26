'use client';

import { useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { GameArchitect } from '@/types/game';
import { t, type Locale } from '@/lib/i18n';
import { localeHref } from '@/lib/locale';
import { theme } from '@/lib/theme';
import { architectDescriptor, architectSpan } from '@/lib/facts';
import { resolveGuess, searchArchitects } from '@/lib/guessMatch';

export type GuessFieldProps = {
  locale: Locale;
  roster: GameArchitect[];
  onGuess: (architect: GameArchitect) => void;
  guessedIds?: ReadonlySet<string>;
  /** The names are already on screen, so a wrong one needs no link to them. */
  listed?: boolean;
};

const MAX_SUGGESTIONS = 6;

type Notice = { key: 'rosterRejection' | 'alreadyGuessed' | 'severalMatch'; name: string; n?: number };

/** The guess box: a combobox over every architect the game accepts. */
export function GuessField({ locale, roster, onGuess, guessedIds = new Set(), listed = false }: GuessFieldProps) {
  const [value, setValue] = useState('');
  const [active, setActive] = useState(-1);
  const [notice, setNotice] = useState<Notice | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const suggestions = useMemo(
    () => searchArchitects(roster, value).filter((a) => !guessedIds.has(a.id)).slice(0, MAX_SUGGESTIONS),
    [roster, guessedIds, value],
  );
  const optionId = (i: number) => `${listId}-${i}`;

  function choose(architect: GameArchitect) {
    if (guessedIds.has(architect.id)) {
      setNotice({ key: 'alreadyGuessed', name: architect.name });
      return;
    }
    setValue('');
    setActive(-1);
    setNotice(null);
    inputRef.current?.focus();
    onGuess(architect);
  }

  function submit() {
    const typed = value.trim();
    if (!typed) return;
    if (suggestions[active]) {
      choose(suggestions[active]);
      return;
    }
    // Judge what was typed against the names still in play, as the list does.
    const open = resolveGuess(roster.filter((a) => !guessedIds.has(a.id)), typed);
    const result = open.kind === 'none' ? resolveGuess(roster, typed) : open;
    if (result.kind === 'match') choose(result.architect);
    else if (result.kind === 'ambiguous') setNotice({ key: 'severalMatch', name: typed, n: result.count });
    else setNotice({ key: 'rosterRejection', name: typed });
  }

  function handleKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      setValue('');
      setActive(-1);
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && suggestions.length > 0) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      // -1 is the text itself, one stop before the first suggestion.
      const stops = suggestions.length + 1;
      setActive(((active + 1 + step + stops) % stops) - 1);
    }
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex flex-col gap-2">
      <label htmlFor="architect-guess" className="sr-only">{t(locale, 'guessFieldLabel')}</label>
      <div className="relative flex gap-2">
        <input
          id="architect-guess"
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={suggestions.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? optionId(active) : undefined}
          value={value}
          onChange={(e) => { setValue(e.target.value); setActive(-1); setNotice(null); }}
          onKeyDown={handleKey}
          placeholder={t(locale, 'guessFieldPlaceholder')}
          autoComplete="off"
          autoCapitalize="words"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          // 16px keeps iOS from zooming the page when the field takes focus.
          className="min-w-0 flex-1 border border-ink/60 bg-paper px-3 py-3 text-base text-ink"
          style={{ fontFamily: theme.type.ui }}
        />
        <button type="submit" className="bg-ink px-5 py-3 text-sm font-medium text-paper" style={{ fontFamily: theme.type.ui }}>
          {t(locale, 'guessSubmit')}
        </button>
        <ul
          id={listId}
          role="listbox"
          aria-label={t(locale, 'guessFieldLabel')}
          hidden={suggestions.length === 0}
          className="absolute top-full right-0 left-0 z-20 mt-1 border border-ink/60 bg-paper"
          style={{ boxShadow: theme.shadow.hard }}
        >
          {suggestions.map((a, i) => (
            <li
              key={a.id}
              id={optionId(i)}
              role="option"
              aria-selected={i === active}
              // Keeps focus, and the phone keyboard, in the field.
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(a)}
              className={`cursor-pointer border-b border-frame-line px-3 py-2.5 last:border-b-0 hover:bg-paper-alt ${i === active ? 'bg-paper-alt' : ''}`}
            >
              <span className="block text-base" style={{ fontFamily: theme.type.display }}>{a.name}</span>
              <span className="block text-xs text-ink/70" style={{ fontFamily: theme.type.ui }}>
                {architectSpan(a, locale)} · {architectDescriptor(a, locale)}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p role="status" data-testid="guess-notice" className="text-sm empty:hidden" style={{ fontFamily: theme.type.ui }}>
        {notice && t(locale, notice.key, { name: notice.name, n: notice.n ?? 0 })}
        {notice?.key === 'rosterRejection' && !listed && (
          <>
            {' '}
            <Link href={localeHref('/architects', locale)} target="_blank" className="underline">
              {t(locale, 'rosterRejectionLink')}
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
