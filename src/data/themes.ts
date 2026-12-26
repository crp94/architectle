import type { Architect } from '@/types/architect';
import type { Building } from '@/types/building';
import type { LocalizedString } from '@/types/common';
import { m49For } from '@/lib/m49';

export type Theme = {
  id: string;
  name: LocalizedString;
  blurb: LocalizedString;
  includes: (building: Building, architect: Architect) => boolean;
};

const inRegion = (b: Building, name: string) => {
  const area = m49For(b.location.countryCode);
  return area?.region === name || area?.subregion === name;
};

export const THEMES: Theme[] = [
  {
    id: 'women',
    name: { en: 'Women architects', es: 'Arquitectas', it: 'Architette' },
    blurb: {
      en: 'Churches, housing, museums and towers by women.',
      es: 'Iglesias, viviendas, museos y torres de arquitectas.',
      it: 'Chiese, case, musei e torri progettati da donne.',
    },
    includes: (_, a) => a.gender === 'woman',
  },
  {
    id: 'africa',
    name: { en: 'Africa', es: 'África', it: 'Africa' },
    blurb: {
      en: 'From Algeria to South Africa.',
      es: 'De Argelia a Sudáfrica.',
      it: 'Dall’Algeria al Sudafrica.',
    },
    includes: (b) => inRegion(b, 'Africa'),
  },
  {
    id: 'latin-america',
    name: { en: 'Latin America', es: 'América Latina', it: 'America Latina' },
    blurb: {
      en: 'Mexico, the Caribbean and South America.',
      es: 'México, el Caribe y Sudamérica.',
      it: 'Messico, Caraibi e Sudamerica.',
    },
    includes: (b) => inRegion(b, 'Latin America and the Caribbean'),
  },
  {
    id: 'asia',
    name: { en: 'Asia', es: 'Asia', it: 'Asia' },
    blurb: {
      en: 'From Istanbul to Tokyo.',
      es: 'De Estambul a Tokio.',
      it: 'Da Istanbul a Tokyo.',
    },
    includes: (b) => inRegion(b, 'Asia'),
  },
  {
    id: 'before-1900',
    name: { en: 'Before 1900', es: 'Antes de 1900', it: 'Prima del 1900' },
    blurb: {
      en: 'Domes, villas, churches and the first tall offices.',
      es: 'Cúpulas, villas, iglesias y las primeras oficinas en altura.',
      it: 'Cupole, ville, chiese e i primi palazzi per uffici.',
    },
    includes: (b) => (b.completed ?? b.inception) < 1900,
  },
];
