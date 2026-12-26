import type { Practice } from '@/types/game';

/**
 * Where each architect in the game worked from (their own practice, or the
 * post they designed from), most important place first, as stated by the
 * source given. Never inferred from where their
 * buildings stand. No entry in `bases` means no source was found that says.
 */
export const PRACTICE: Record<string, Practice> = {
  'filippo-brunelleschi': {
    bases: [{ city: 'Florence', countryCode: 'IT' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Filippo_Brunelleschi', title: 'Filippo Brunelleschi', license: 'CC BY-SA 4.0' }],
  },
  'andrea-palladio': {
    bases: [{ city: 'Vicenza', countryCode: 'IT' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Andrea_Palladio', title: 'Andrea Palladio', license: 'CC BY-SA 4.0' }],
  },
  'antoni-gaudi': {
    bases: [{ city: 'Barcelona', countryCode: 'ES' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Antoni_Gaud%C3%AD', title: 'Antoni Gaudí', license: 'CC BY-SA 4.0' }],
  },
  'alvaro-siza': {
    bases: [{ city: 'Porto', countryCode: 'PT' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/%C3%81lvaro_Siza_Vieira', title: 'Álvaro Siza Vieira', license: 'CC BY-SA 4.0' }],
  },
  'renzo-piano': {
    bases: [{ city: 'Genoa', countryCode: 'IT' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Renzo_Piano', title: 'Renzo Piano', license: 'CC BY-SA 4.0' }],
  },
  'michelangelo': {
    bases: [{ city: 'Rome', countryCode: 'IT' }, { city: 'Florence', countryCode: 'IT' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Michelangelo', title: 'Michelangelo', license: 'CC BY-SA 4.0' }],
  },
  'santiago-calatrava': {
    bases: [{ city: 'Zurich', countryCode: 'CH' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Santiago_Calatrava', title: 'Santiago Calatrava', license: 'CC BY-SA 4.0' }],
  },
  'victor-horta': {
    bases: [{ city: 'Brussels', countryCode: 'BE' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Victor_Horta', title: 'Victor Horta', license: 'CC BY-SA 4.0' }],
  },
  'gustave-eiffel': {
    bases: [{ city: 'Paris', countryCode: 'FR' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Gustave_Eiffel', title: 'Gustave Eiffel', license: 'CC BY-SA 4.0' }],
  },
  'jean-nouvel': {
    bases: [{ city: 'Paris', countryCode: 'FR' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Jean_Nouvel', title: 'Jean Nouvel', license: 'CC BY-SA 4.0' }],
  },
  'rem-koolhaas': {
    bases: [{ city: 'Rotterdam', countryCode: 'NL' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Office_for_Metropolitan_Architecture', title: 'Office for Metropolitan Architecture', license: 'CC BY-SA 4.0' }, { kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Zaha_Hadid', title: 'Zaha Hadid', license: 'CC BY-SA 4.0' }],
  },
  'christopher-wren': {
    bases: [{ city: 'London', countryCode: 'GB' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Christopher_Wren', title: 'Christopher Wren', license: 'CC BY-SA 4.0' }],
  },
  'charles-rennie-mackintosh': {
    bases: [{ city: 'Glasgow', countryCode: 'GB' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Charles_Rennie_Mackintosh', title: 'Charles Rennie Mackintosh', license: 'CC BY-SA 4.0' }],
  },
  'norman-foster': {
    bases: [{ city: 'London', countryCode: 'GB' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Foster_%2B_Partners', title: 'Foster + Partners', license: 'CC BY-SA 4.0' }],
  },
  'richard-rogers': {
    bases: [{ city: 'London', countryCode: 'GB' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Richard_Rogers', title: 'Richard Rogers', license: 'CC BY-SA 4.0' }],
  },
  'zaha-hadid': {
    bases: [{ city: 'London', countryCode: 'GB' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Zaha_Hadid', title: 'Zaha Hadid', license: 'CC BY-SA 4.0' }],
  },
  'walter-gropius': {
    bases: [{ city: 'Berlin', countryCode: 'DE' }, { city: 'Cambridge', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Walter_Gropius', title: 'Walter Gropius', license: 'CC BY-SA 4.0' }],
  },
  'mies-van-der-rohe': {
    bases: [{ city: 'Chicago', countryCode: 'US' }, { city: 'Berlin', countryCode: 'DE' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Ludwig_Mies_van_der_Rohe', title: 'Ludwig Mies van der Rohe', license: 'CC BY-SA 4.0' }],
  },
  'peter-zumthor': {
    bases: [{ city: 'Haldenstein', countryCode: 'CH' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Peter_Zumthor', title: 'Peter Zumthor', license: 'CC BY-SA 4.0' }],
  },
  'alvar-aalto': {
    bases: [{ city: 'Helsinki', countryCode: 'FI' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Alvar_Aalto', title: 'Alvar Aalto', license: 'CC BY-SA 4.0' }],
  },
  'jorn-utzon': {
    bases: [{ city: 'Copenhagen', countryCode: 'DK' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/J%C3%B8rn_Utzon', title: 'Jørn Utzon', license: 'CC BY-SA 4.0' }],
  },
  'kenzo-tange': {
    bases: [{ city: 'Tokyo', countryCode: 'JP' }],
    sources: [{ kind: 'institution', url: 'https://www.pritzkerprize.com/laureates/1987', title: 'Kenzo Tange, 1987 Laureate (The Pritzker Architecture Prize)', license: null }],
  },
  'kazuyo-sejima': {
    bases: [{ city: 'Tokyo', countryCode: 'JP' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Kazuyo_Sejima', title: 'Kazuyo Sejima', license: 'CC BY-SA 4.0' }],
  },
  'wang-shu': {
    bases: [{ city: 'Hangzhou', countryCode: 'CN' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Wang_Shu', title: 'Wang Shu', license: 'CC BY-SA 4.0' }],
  },
  'tadao-ando': {
    bases: [{ city: 'Osaka', countryCode: 'JP' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Tadao_Ando', title: 'Tadao Ando', license: 'CC BY-SA 4.0' }],
  },
  'toyo-ito': {
    bases: [{ city: 'Tokyo', countryCode: 'JP' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Toyo_Ito', title: 'Toyo Ito', license: 'CC BY-SA 4.0' }],
  },
  'balkrishna-doshi': {
    bases: [{ city: 'Ahmedabad', countryCode: 'IN' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Balkrishna_Doshi', title: 'B. V. Doshi', license: 'CC BY-SA 4.0' }],
  },
  'le-corbusier': {
    bases: [{ city: 'Paris', countryCode: 'FR' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Le_Corbusier', title: 'Le Corbusier', license: 'CC BY-SA 4.0' }],
  },
  'louis-sullivan': {
    bases: [{ city: 'Chicago', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Louis_Sullivan', title: 'Louis Sullivan', license: 'CC BY-SA 4.0' }],
  },
  'frank-lloyd-wright': {
    bases: [{ city: 'Chicago', countryCode: 'US' }, { city: 'Spring Green', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Frank_Lloyd_Wright', title: 'Frank Lloyd Wright', license: 'CC BY-SA 4.0' }],
  },
  'louis-kahn': {
    bases: [{ city: 'Philadelphia', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Louis_Kahn', title: 'Louis Kahn', license: 'CC BY-SA 4.0' }],
  },
  'moshe-safdie': {
    bases: [{ city: 'Somerville', countryCode: 'US' }, { city: 'Montreal', countryCode: 'CA' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Moshe_Safdie', title: 'Moshe Safdie', license: 'CC BY-SA 4.0' }],
  },
  'eero-saarinen': {
    bases: [{ city: 'Bloomfield Hills', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Eero_Saarinen', title: 'Eero Saarinen', license: 'CC BY-SA 4.0' }],
  },
  'philip-johnson': {
    bases: [{ city: 'New York', countryCode: 'US' }],
    sources: [{ kind: 'institution', url: 'https://pcad.lib.washington.edu/person/428', title: 'Philip Cortelyou Johnson (Pacific Coast Architecture Database)', license: null }],
  },
  'i-m-pei': {
    bases: [{ city: 'New York', countryCode: 'US' }],
    sources: [{ kind: 'institution', url: 'https://pcad.lib.washington.edu/firm/57', title: 'Pei Cobb Freed and Partners (Pacific Coast Architecture Database)', license: null }],
  },
  'frank-gehry': {
    bases: [{ city: 'Los Angeles', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Frank_Gehry', title: 'Frank Gehry', license: 'CC BY-SA 4.0' }],
  },
  'marcel-breuer': {
    bases: [{ city: 'New York', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Marcel_Breuer', title: 'Marcel Breuer', license: 'CC BY-SA 4.0' }],
  },
  'buckminster-fuller': {
    bases: [{ city: 'Carbondale', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Buckminster_Fuller', title: 'Buckminster Fuller', license: 'CC BY-SA 4.0' }],
  },
  'robert-venturi': {
    bases: [{ city: 'Philadelphia', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Robert_Venturi', title: 'Robert Venturi', license: 'CC BY-SA 4.0' }],
  },
  'denise-scott-brown': {
    bases: [{ city: 'Philadelphia', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Denise_Scott_Brown', title: 'Denise Scott Brown', license: 'CC BY-SA 4.0' }],
  },
  'lina-bo-bardi': {
    bases: [{ city: 'São Paulo', countryCode: 'BR' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Lina_Bo_Bardi', title: 'Lina Bo Bardi', license: 'CC BY-SA 4.0' }],
  },
  'oscar-niemeyer': {
    bases: [{ city: 'Rio de Janeiro', countryCode: 'BR' }, { city: 'Paris', countryCode: 'FR' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Oscar_Niemeyer', title: 'Oscar Niemeyer', license: 'CC BY-SA 4.0' }],
  },
  'luis-barragan': {
    bases: [{ city: 'Mexico City', countryCode: 'MX' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Luis_Barrag%C3%A1n', title: 'Luis Barragán', license: 'CC BY-SA 4.0' }],
  },
  'felix-candela': {
    bases: [{ city: 'Mexico City', countryCode: 'MX' }],
    sources: [{ kind: 'publication', url: 'https://ebsco.com/research-starters/history/felix-candela', title: 'Felix Candela (EBSCO Research Starters)', license: null }],
  },
  'mimar-sinan': { bases: [], sources: [] },
  'julia-morgan': {
    bases: [{ city: 'San Francisco', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Julia_Morgan', title: 'Julia Morgan', license: 'CC BY-SA 4.0' }],
  },
  'mary-colter': {
    bases: [{ city: 'Kansas City', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Mary_Colter', title: 'Mary Colter', license: 'CC BY-SA 4.0' }],
  },
  'margarete-schuette-lihotzky': { bases: [], sources: [] },
  'elisabeth-scott': {
    bases: [{ city: 'London', countryCode: 'GB' }, { city: 'Bournemouth', countryCode: 'GB' }],
    sources: [{ kind: 'publication', url: 'https://architecture.arthistoryresearch.net/firms/scott-chesterton-shepherd', title: 'Scott, Chesterton & Shepherd 1929 - 1934', license: null }, { kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Elisabeth_Scott', title: 'Elisabeth Scott', license: 'CC BY-SA 4.0' }],
  },
  'alison-smithson': {
    bases: [{ city: 'London', countryCode: 'GB' }],
    sources: [{ kind: 'publication', url: 'https://www.encyclopedia.com/education/dictionaries-thesauruses-pictures-and-press-releases/smithson-alison', title: 'Smithson, Alison (Encyclopedia.com)', license: null }],
  },
  'vera-machoninova': {
    bases: [{ city: 'Prague', countryCode: 'CZ' }],
    sources: [{ kind: 'publication', url: 'https://www.archiweb.cz/en/n/home/pocta-cka-2014-vera-machoninova', title: 'Post of ČKA 2014: Věra Machoninová (archiweb.cz)', license: null }],
  },
  'eva-jiricna': {
    bases: [{ city: 'London', countryCode: 'GB' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Eva_Ji%C5%99i%C4%8Dn%C3%A1', title: 'Eva Jiřičná', license: 'CC BY-SA 4.0' }],
  },
  'itsuko-hasegawa': {
    bases: [{ city: 'Tokyo', countryCode: 'JP' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Itsuko_Hasegawa', title: 'Itsuko Hasegawa', license: 'CC BY-SA 4.0' }],
  },
  'carme-pinos': {
    bases: [{ city: 'Barcelona', countryCode: 'ES' }],
    sources: [{ kind: 'institution', url: 'https://www.cpinos.com/', title: 'Estudio Carme Pinós', license: null }],
  },
  'jeanne-gang': {
    bases: [{ city: 'Chicago', countryCode: 'US' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Jeanne_Gang', title: 'Jeanne Gang', license: 'CC BY-SA 4.0' }],
  },
  'amanda-levete': {
    bases: [{ city: 'London', countryCode: 'GB' }],
    sources: [{ kind: 'publication', url: 'https://old.designcurial.com/news/profile-amanda-levete-7257125/', title: 'Profile: Amanda Levete (DesignCurial)', license: null }],
  },
  'francine-houben': {
    bases: [{ city: 'Delft', countryCode: 'NL' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Francine_Houben', title: 'Francine Houben', license: 'CC BY-SA 4.0' }],
  },
  'fuensanta-nieto': {
    bases: [{ city: 'Madrid', countryCode: 'ES' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Nieto_Sobejano_Arquitectos', title: 'Nieto Sobejano Arquitectos', license: 'CC BY-SA 4.0' }],
  },
  'frida-escobedo': {
    bases: [{ city: 'Mexico City', countryCode: 'MX' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Frida_Escobedo', title: 'Frida Escobedo', license: 'CC BY-SA 4.0' }],
  },
  'melike-altinisik': {
    bases: [{ city: 'Istanbul', countryCode: 'TR' }],
    sources: [{ kind: 'publication', url: 'https://madamearchitect.org/interviews/2024/5/30/melike-altnk', title: 'The Power of Knowledge: MAA’s Melike Altınışık (Madame Architect)', license: null }],
  },
  'sandra-barclay': {
    bases: [{ city: 'Lima', countryCode: 'PE' }, { city: 'Paris', countryCode: 'FR' }],
    sources: [{ kind: 'wikipedia', url: 'https://es.wikipedia.org/wiki/Sandra_Barclay', title: 'Sandra Barclay', license: 'CC BY-SA 4.0' }],
  },
  'halina-skibniewska': {
    bases: [{ city: 'Warsaw', countryCode: 'PL' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Halina_Skibniewska', title: 'Halina Skibniewska', license: 'CC BY-SA 4.0' }],
  },
  'lucio-costa': { bases: [], sources: [] },
  'juan-ogorman': {
    bases: [{ city: 'Mexico City', countryCode: 'MX' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Juan_O%27Gorman', title: 'Juan O\'Gorman', license: 'CC BY-SA 4.0' }],
  },
  'pedro-ramirez-vazquez': { bases: [], sources: [] },
  'teodoro-gonzalez-de-leon': {
    bases: [{ city: 'Mexico City', countryCode: 'MX' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Teodoro_Gonz%C3%A1lez_de_Le%C3%B3n', title: 'Teodoro González de León', license: 'CC BY-SA 4.0' }],
  },
  'carlos-raul-villanueva': { bases: [], sources: [] },
  'eladio-dieste': {
    bases: [{ city: 'Montevideo', countryCode: 'UY' }],
    sources: [{ kind: 'institution', url: 'https://www.b-tu.de/great-engineers-lexikon/ingenieure/dieste-eladio-1917-2000/biografie', title: 'Eladio Dieste, Biografie (BTU Great Engineers Lexikon)', license: null }],
  },
  'rogelio-salmona': {
    bases: [{ city: 'Bogotá', countryCode: 'CO' }],
    sources: [{ kind: 'institution', url: 'https://www.fundacionrogeliosalmona.org/biografia', title: 'Fundación Rogelio Salmona: Biografía', license: null }],
  },
  'ricardo-porro': {
    bases: [{ city: 'Paris', countryCode: 'FR' }],
    sources: [{ kind: 'publication', url: 'https://www.architecturalrecord.com/articles/3298-obituary-ricardo-porro-1925-2014', title: 'Obituary: Ricardo Porro (Architectural Record)', license: null }, { kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Ricardo_Porro', title: 'Ricardo Porro', license: 'CC BY-SA 4.0' }],
  },
  'smiljan-radic': {
    bases: [{ city: 'Santiago', countryCode: 'CL' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Smiljan_Radi%C4%87_Clarke', title: 'Smiljan Radić Clarke', license: 'CC BY-SA 4.0' }],
  },
  'kisho-kurokawa': {
    bases: [{ city: 'Tokyo', countryCode: 'JP' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Kisho_Kurokawa', title: 'Kisho Kurokawa', license: 'CC BY-SA 4.0' }],
  },
  'charles-correa': {
    bases: [{ city: 'Mumbai', countryCode: 'IN' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Charles_Correa', title: 'Charles Correa', license: 'CC BY-SA 4.0' }],
  },
  'anupama-kundoo': {
    bases: [{ city: 'Auroville', countryCode: 'IN' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Anupama_Kundoo', title: 'Anupama Kundoo', license: 'CC BY-SA 4.0' }],
  },
  'ken-yeang': {
    bases: [{ city: 'Kuala Lumpur', countryCode: 'MY' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Ken_Yeang', title: 'Ken Yeang', license: 'CC BY-SA 4.0' }],
  },
  'wong-mun-summ': {
    bases: [{ city: 'Singapore', countryCode: 'SG' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/WOHA', title: 'WOHA', license: 'CC BY-SA 4.0' }],
  },
  'yahya-merchant': {
    bases: [{ city: 'Mumbai', countryCode: 'IN' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Mazar-e-Quaid', title: 'Mazar-e-Quaid', license: 'CC BY-SA 4.0' }],
  },
  'david-mutiso': { bases: [], sources: [] },
  'mick-pearce': {
    bases: [{ city: 'Harare', countryCode: 'ZW' }],
    sources: [{ kind: 'institution', url: 'https://mickpearce.com/llms.txt', title: 'Mick Pearce (official website)', license: null }, { kind: 'institution', url: 'https://princeclausfund.nl/awardees/mick-pearce', title: 'Mick Pearce (Prince Claus Fund)', license: null }],
  },
  'fernand-pouillon': {
    bases: [{ city: 'Paris', countryCode: 'FR' }, { city: 'Algiers', countryCode: 'DZ' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Fernand_Pouillon', title: 'Fernand Pouillon', license: 'CC BY-SA 4.0' }],
  },
  'georgette-cottin-euziol': {
    bases: [{ city: 'Algiers', countryCode: 'DZ' }],
    sources: [{ kind: 'publication', url: 'https://journals.openedition.org/abe/6979', title: 'Le fonds d’archives Georgette Cottin-Euziol (ABE Journal)', license: null }],
  },
  'herbert-baker': {
    bases: [{ city: 'London', countryCode: 'GB' }, { city: 'Johannesburg', countryCode: 'ZA' }],
    sources: [{ kind: 'publication', url: 'https://encyclopedia.com/education/dictionaries-thesauruses-pictures-and-press-releases/baker-sir-herbert', title: 'Baker, Sir Herbert (Encyclopedia.com)', license: null }, { kind: 'publication', url: 'https://www.artefacts.co.za/main/Buildings/archframes.php?archid=60', title: 'Baker, Sir Herbert (Artefacts)', license: null }],
  },
  'louis-michel-thibault': {
    bases: [{ city: 'Cape Town', countryCode: 'ZA' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Louis_Michel_Thibault', title: 'Louis Michel Thibault', license: 'CC BY-SA 4.0' }],
  },
  'antonio-lasciac': {
    bases: [{ city: 'Cairo', countryCode: 'EG' }],
    sources: [{ kind: 'wikipedia', url: 'https://it.wikipedia.org/wiki/Antonio_Lasciac', title: 'Antonio Lasciac', license: 'CC BY-SA 4.0' }],
  },
  'babban-gwani': { bases: [], sources: [] },
  'giovanni-battista-cairati': { bases: [], sources: [] },
  'dorothy-hughes': {
    bases: [{ city: 'Nairobi', countryCode: 'KE' }],
    sources: [{ kind: 'publication', url: 'https://www.shebuildspodcast.com/episodes/dorothyhughes', title: 'Dorothy Hughes (She Builds Podcast)', license: null }],
  },
  'sophy-gray': {
    bases: [{ city: 'Cape Town', countryCode: 'ZA' }],
    sources: [{ kind: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Sophy_Gray', title: 'Sophy Gray', license: 'CC BY-SA 4.0' }],
  },
  'ernesto-verrucci': {
    bases: [{ city: 'Cairo', countryCode: 'EG' }],
    sources: [{ kind: 'wikipedia', url: 'https://it.wikipedia.org/wiki/Ernesto_Verrucci', title: 'Ernesto Verrucci', license: 'CC BY-SA 4.0' }],
  },
};
