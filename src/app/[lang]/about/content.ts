// Trilingual content for /about, owned exclusively by this route.
//
// Deliberately NOT routed through src/lib/i18n.ts: that file holds short,
// parametrized UI strings shared across the whole app; this is page-owned
// prose, structured the way the curated pool structures a dossier — one
// `LocalizedString`-shaped block per unit of content.
//
// What the game is and how to play it, nothing more: data and method are
// documented in README.md ("Data status") and AGENTS.md.

import type { LocalizedString } from '@/types/common';

export type AboutSection = {
  id: string;
  heading: LocalizedString;
  paragraphs: LocalizedString[];
};

export const ABOUT_SECTIONS: AboutSection[] = [
  {
    id: 'what-this-is',
    heading: { en: 'What this is', es: 'Qué es esto', it: "Cos'è questo" },
    paragraphs: [
      {
        en: 'Architectle is a free daily game about looking at buildings. Each day there is one building by a well-known architect. You start from a single detail of a photograph and have six guesses to name who designed it. Every photograph is openly licensed and comes from Wikimedia Commons, with the photographer credited beside it.',
        es: 'Architectle es un juego diario y gratuito sobre mirar edificios. Cada día hay un edificio de un arquitecto conocido. Empiezas con un solo detalle de una fotografía y tienes seis intentos para nombrar a quien lo diseñó. Todas las fotografías tienen licencia abierta y proceden de Wikimedia Commons, con el crédito de quien las hizo al lado.',
        it: 'Architectle è un gioco quotidiano e gratuito che parla di guardare gli edifici. Ogni giorno c’è un edificio di un architetto noto. Parti da un solo dettaglio di una fotografia e hai sei tentativi per dire chi lo ha progettato. Tutte le fotografie hanno licenza aperta e provengono da Wikimedia Commons, con il credito di chi le ha scattate accanto.',
      },
    ],
  },
  {
    id: 'how-to-play',
    heading: { en: 'How to play', es: 'Cómo jugar', it: 'Come si gioca' },
    paragraphs: [
      {
        en: 'Type a name and guess; a surname is enough. Each miss earns one look, and you choose how to spend it: open another detail, step back from the building, or open a fact about it. You can also save looks for later.',
        es: 'Escribe un nombre y prueba; basta el apellido. Cada fallo te da una mirada y tú eliges en qué gastarla: abrir otro detalle, alejarte del edificio o abrir un dato. También puedes guardar las miradas para más tarde.',
        it: 'Scrivi un nome e prova; basta il cognome. Ogni errore ti dà uno sguardo e scegli tu come usarlo: aprire un altro dettaglio, allontanarti dall’edificio o aprire un dato. Puoi anche conservare gli sguardi per dopo.',
      },
      {
        en: 'The table compares the answer with each guess: how many years earlier or later they worked, their movement, where their practice was based, and what they usually built and with which material. A dash means there is nothing on record to compare.',
        es: 'La tabla compara la respuesta con cada intento: cuántos años antes o después trabajó, su movimiento, dónde tenía el estudio, y qué solía construir y con qué material. Un guion significa que no hay datos que comparar.',
        it: 'La tabella confronta la risposta con ogni tentativo: quanti anni prima o dopo ha lavorato, il movimento, dove aveva lo studio, e che cosa costruiva di solito e con quale materiale. Un trattino significa che non ci sono dati da confrontare.',
      },
      {
        en: 'At the end you see the whole photograph, what each detail tells you, and the building’s story with its sources. Share your result without spoilers, and come back tomorrow for a new building.',
        es: 'Al final ves la fotografía entera, lo que cuenta cada detalle y la historia del edificio con sus fuentes. Comparte tu resultado sin revelar nada y vuelve mañana a por un edificio nuevo.',
        it: 'Alla fine vedi la fotografia intera, che cosa racconta ogni dettaglio e la storia dell’edificio con le sue fonti. Condividi il risultato senza svelare nulla e torna domani per un nuovo edificio.',
      },
    ],
  },
];
