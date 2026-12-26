import type { GameArchitect, GameBuilding } from '@/types/game';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { FACTS, type Fact, type Look } from '@/lib/looks';
import { MATERIAL_KEY, TYPOLOGY_KEY, architectMovementLabel, countryName } from '@/lib/facts';

const LABEL: Record<Fact, string> = { when: 'factWhen', where: 'factWhere', what: 'factWhat', movement: 'axisMovement' };

function factText(fact: Fact, building: GameBuilding, architect: GameArchitect, locale: Locale): string {
  switch (fact) {
    case 'when':
      return building.completed !== null
        ? t(locale, 'factCompletedIn', { year: building.completed })
        : t(locale, 'factBegunIn', { year: building.inception });
    case 'where':
      return countryName(building.location.countryCode, locale);
    case 'what':
      return [t(locale, TYPOLOGY_KEY[building.typology]), ...building.materials.map((m) => t(locale, MATERIAL_KEY[m]).toLowerCase())].join(', ');
    case 'movement':
      return architectMovementLabel(architect, locale);
  }
}

/** Four facts about the building, closed until a look is spent on them. */
export function FactFile({
  building, architect, looks, canLook, onLook, locale,
}: { building: GameBuilding; architect: GameArchitect; looks: Look[]; canLook: boolean; onLook: (look: Look) => void; locale: Locale }) {
  return (
    <ul aria-label={t(locale, 'factsLabel')} className="grid grid-cols-2 gap-1.5 text-sm sm:grid-cols-4 lg:grid-cols-2" style={{ fontFamily: theme.type.ui }}>
      {FACTS.map((fact) => {
        const name = t(locale, LABEL[fact]);
        return (
          <li key={fact} data-testid={`fact-${fact}`}>
            {looks.includes(fact) ? (
              <p className="flex h-full min-h-11 flex-col justify-center bg-mat px-2.5 py-1.5 leading-tight">
                <span className="text-[11px] text-ink/80">{name}</span>
                <span>{factText(fact, building, architect, locale)}</span>
              </p>
            ) : (
              <button
                type="button"
                disabled={!canLook}
                onClick={() => onLook(fact)}
                className={`min-h-11 w-full border px-2.5 py-1.5 text-left ${canLook ? 'border-ink text-ink' : 'border-frame-line text-ink/70'}`}
              >
                {canLook && <span aria-hidden="true">+ </span>}{name}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
