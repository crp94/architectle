import { AXES, toneOf, type Axis, type Comparison, type Tone } from '@/lib/axes';
import type { GameArchitect } from '@/types/game';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';

export type GuessEntry = { architect: GameArchitect; comparison: Comparison };

const HEADING: Record<Axis, string> = {
  era: 'axisEra', movement: 'axisMovement', base: 'axisBase', typology: 'axisTypology',
};

// Shape as well as colour carries the result, so it reads without either.
const GLYPH: Record<Tone, string> = { exact: '●', partial: '◐', none: '○', unknown: '–' };
const TONE: Record<Tone, string> = {
  exact: 'bg-ink text-paper',
  partial: 'text-accent',
  none: 'text-ink/70',
  unknown: 'text-ink/70',
};

/** What a cell says: always about the answer, relative to this guess. */
export function axisText(axis: Axis, c: Comparison, locale: Locale): string {
  switch (axis) {
    case 'era': {
      const years = Math.round(Math.abs(c.era.deltaYears));
      if (years === 0) return t(locale, 'eraSame');
      const earlier = c.era.direction === 'earlier';
      if (years === 1) return t(locale, earlier ? 'eraYearEarlier' : 'eraYearLater');
      return t(locale, earlier ? 'eraEarlier' : 'eraLater', { years });
    }
    case 'movement':
      return t(locale, {
        EXACT: 'movementExact', SHARED: 'movementShared', FAMILY: 'movementFamily', NONE: 'movementNone', UNKNOWN: 'movementUnknown',
      }[c.movement]);
    case 'base':
      return t(locale, {
        COUNTRY: 'baseCountry', REGION: 'baseRegion', CONTINENT: 'baseContinent', NONE: 'baseNone', UNKNOWN: 'baseUnknown',
      }[c.base]);
    case 'typology':
      if (c.typology.match === 'EXACT') return t(locale, 'typologyExact');
      if (c.typology.typologyMatch) return t(locale, 'typologyUse');
      return t(locale, c.typology.materialMatch ? 'typologyMaterial' : 'typologyNone');
  }
}

/** Every guess so far, one row each, newest first. */
export function GuessTable({ guesses, locale }: { guesses: GuessEntry[]; locale: Locale }) {
  if (guesses.length === 0) return null;
  return (
    <table className="w-full table-fixed border-collapse text-left" style={{ fontFamily: theme.type.ui }}>
      <caption className="pb-2 text-left text-xs text-ink/70">{t(locale, 'guessTableCaption')}</caption>
      <thead>
        <tr>
          {AXES.map((axis) => (
            <th key={axis} scope="col" className="px-1.5 pb-1 align-bottom text-[11px] font-normal text-ink/70">
              {t(locale, HEADING[axis])}
            </th>
          ))}
        </tr>
      </thead>
      {[...guesses].reverse().map(({ architect, comparison }) => (
        <tbody key={architect.id} data-testid="guess-row" className="border-t border-frame-line">
          <tr>
            <th scope="rowgroup" colSpan={4} className="px-1.5 pt-2 pb-1 text-sm font-semibold">
              {architect.name}
            </th>
          </tr>
          <tr>
            {AXES.map((axis) => {
              const tone = toneOf(axis, comparison);
              return (
                <td
                  key={axis}
                  data-testid={`axis-${axis}`}
                  data-tone={tone}
                  className={`px-1.5 pt-1 pb-1.5 align-top text-xs leading-tight ${TONE[tone]}`}
                >
                  <span aria-hidden="true" className="mr-1">{GLYPH[tone]}</span>
                  {axisText(axis, comparison, locale)}
                </td>
              );
            })}
          </tr>
        </tbody>
      ))}
    </table>
  );
}
