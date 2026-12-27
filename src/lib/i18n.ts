// Every player-facing string lives here (design spec §9). A hardcoded
// English string in a component is a review failure — components must pull
// their copy through `t(locale, key, params?)`.

export type Locale = 'en' | 'es' | 'it';

export const LOCALES: Locale[] = ['en', 'es', 'it'];

const en = {
  eraYearEarlier: '1 year earlier',
  eraYearLater: '1 year later',
  practiceIn: 'Based in {places}',
  shareCardPrompt: 'Who designed it?',
  // Header / chrome
  appTitle: 'Architectle',
  appTagline: 'Name the architect from a detail of the building.',
  navArchive: 'Archive',
  navAbout: 'About',
  moreGames: 'More daily games',
  navArchitectsLink: 'Architects',
  languageLabel: 'Language',
  languageEnglish: 'English',
  languageSpanish: 'Spanish',
  languageItalian: 'Italian',
  dailyGame: 'Today',

  // Round / guess field
  guessCounter: 'Guess {n} of {total}',
  guessFieldLabel: 'Name the architect',
  guessFieldPlaceholder: 'Type an architect’s name…',
  guessSubmit: 'Guess',
  rosterRejection: '“{name}” is not one of the architects in this game.',
  rosterRejectionLink: 'See the full list',

  // Axis labels
  axisEra: 'Era',
  axisMovement: 'Movement',
  axisTypology: 'Usual work',

  // Era chip legend

  // Movement chip legend
  movementExact: 'Same',
  movementShared: 'Partly shared',
  movementFamily: 'Related',
  movementNone: 'Different',

  // Region chip legend

  // Compass bearings

  // Typology chip legend
  typologyExact: 'Same use and material',
  typologyNone: 'Different',

  // Win / loss
  winMessage: 'You named the architect in {n} of {total} guesses.',
  lossMessage: 'The architect was {name}.',
  shareButton: 'Share',
  shareCopyButton: 'Copy',
  shareCopied: 'Copied to clipboard',
  // Shown instead of shareCopied when a clipboard write itself rejects
  // (codereview finding #4: denied permission, an insecure context, or the
  // API simply being unavailable) — a visible failure state rather than a
  // silently swallowed, unhandled rejection.
  shareCopyFailed: "Couldn't copy",
  playAgain: 'Play unlimited',
  unlimitedNote: 'Unlimited rounds do not affect daily statistics or streaks.',
  shareDailyHeader: 'Architectle #{n} {score}',
  shareUnlimitedHeader: 'Architectle Unlimited {score}',

  // Stats
  statsPlayed: 'Played',
  statsWinPct: 'Win %',
  statsStreak: 'Streak',
  statsMaxStreak: 'Max streak',
  statsDistribution: 'Guess distribution',

  // Reveal
  revealDossier: 'Dossier',
  revealSources: 'Sources',
  revealContext: 'Context',
  // Caption/heading for a building's extraImages (design spec §6) — shown
  // both in the post-game reveal and on the building's archive page.
  revealAnotherAngle: 'Another angle',
  archiveMoreViews: 'More views',

  // Reveal fact-strip labels
  factCompleted: 'Completed',
  factLocation: 'Location',
  factTypology: 'Typology',
  factMaterial: 'Material',

  // Provenance line labels
  provenancePhotographerLabel: 'Photo',
  provenanceLicenseLabel: 'Licence',

  // Architect movement, when unaffiliated (reveal subtitle)
  architectUnaffiliated: 'Unaffiliated',

  // Typology display labels (fact strip / archive)
  typologyHousing: 'Housing',
  typologyCivic: 'Civic',
  typologySacral: 'Sacral',
  typologyCultural: 'Cultural',
  typologyCommercial: 'Commercial',
  typologyIndustrial: 'Industrial',
  typologyEducational: 'Educational',
  typologyInfrastructure: 'Infrastructure',
  typologyTower: 'Tower',
  typologyDomestic: 'Domestic',

  // Material display labels (fact strip / archive)
  materialConcrete: 'Concrete',
  materialBrick: 'Brick',
  materialSteelGlass: 'Steel and glass',
  materialTimber: 'Timber',
  materialStone: 'Stone',
  materialEarth: 'Earth',
  materialMixed: 'Mixed',

  // Archive nav / index headings
  navBuildingsLink: 'Buildings',
  navMovementsLink: 'Movements',

  // Archive cross-link section headings
  archiveWorksHeading: 'Works in the archive',
  archiveContemporariesHeading: 'Contemporaries',
  archiveApproxSpan: 'Approx. span',
  archiveOngoing: 'ongoing',
  archiveFamily: 'Family',
  archiveWithCoArchitects: 'with',
  archiveViewOnMap: 'View on map',
  archiveNoBuildings: 'No buildings documented yet.',
  archiveNoContemporaries: 'No documented contemporaries yet.',
  archiveBuildingsCount: '{count} buildings',
  archiveArchitectsCount: '{count} architects',
  archiveMovementsCount: '{count} movements',

  // Archive <title>/<meta description>
  // Building pages name both the building AND its architect in the title
  // (the "Fallingwater — Frank Lloyd Wright | Architectle" pattern) —
  // distinct from `metaArchiveTitle` because a building is the one archive
  // entity with a natural second name to surface up front.
  metaBuildingTitle: '{building} by {architect}',
  metaBuildingsIndexDescription: '{count} buildings with their stories and sources, most of them with photographs.',
  metaArchitectsIndexDescription: '{count} architects, with their buildings, movements and sources.',
  metaMovementsIndexDescription: '{count} movements in architecture, with their architects and buildings.',
  // Home page <meta description> — a daily freshness signal (puzzle
  // number + date) with zero hint of the day's actual building or
  // architect (design spec §7, Task w4c).
  metaHomeDescription: 'Name the architect from a single detail of a building. A new puzzle every day, free, with six guesses and the story behind every answer.',
  metaAboutDescription: 'What Architectle is, where its data comes from, and the honest limitations of a hand-curated pool of buildings and architects.',
  // Root opengraph-image.tsx's `alt` export and second tagline line
  // (codereview finding #7) — previously hardcoded English, now routed
  // through `t('en', ...)` like every other player-facing string, so it
  // can't silently drift from the rest of the app's copy.
  // The small "ARCHITECTLE ARCHIVE" eyebrow row shared by the architect and
  // movement OG specimen-card routes (src/lib/ogSpecimenCard.tsx).

  // Movement family labels (Movement.family, src/types/movement.ts)
  familyClassical: 'Classical',
  familyMedieval: 'Medieval',
  familyIslamic: 'Islamic',
  familyRenaissanceBaroque: 'Renaissance & Baroque',
  familyRevivalist: 'Revivalist',
  familyModernism: 'Modernism',
  familyPostmodernism: 'Postmodernism',
  familyContemporary: 'Contemporary',
  familyVernacular: 'Vernacular',

  // Clue ladder ("case file" strip, design spec §4 — src/lib/clues.ts's
  // CLUE_I18N_KEYS names one key per Clue['kind']; clueStripHeading and
  // clueAlsoDesigned are additive UI labels the clue engine doesn't itself
  // require). Additive-only — appended here, not interleaved above, to
  // keep this an easy merge alongside any other agent's own additions.
  // Shown instead of `clueYear` when the building's `completed` is null
  // (still under construction / no recorded completion) and the year clue
  // falls back to `inception` — never label an unfinished building
  // "Completed" (review B3/B4 Critical #2, e.g. Sagrada Família).
  clueYearBegun: 'Begun',

  // Alt text for the crop-stage photo and the clue strip's second photo
  // while a round is unresolved (codereview finding #2: the real building
  // name must never reach a screen reader before the round is solved/lost —
  // Reveal.tsx's own photo keeps the real name, correctly, post-resolution).
  mysteryBuildingAlt: 'Mystery building: {part}',
  navGame: 'Game modes',
  unlimitedTitle: 'Unlimited',
  nextRound: 'Next building',
  alreadyGuessed: 'You have already guessed {name}.',
  severalMatch: '{n} architects match “{name}”. Pick one from the list.',
  guessTableCaption: 'The answer, compared with each guess',
  axisBase: 'Based in',
  eraSame: 'Same years',
  eraEarlier: '{years} years earlier',
  eraLater: '{years} years later',
  movementUnknown: 'No label to compare',
  baseCountry: 'Same country',
  baseRegion: 'Same region',
  baseContinent: 'Same continent',
  baseNone: 'Another continent',
  baseUnknown: 'Not recorded',
  typologyUse: 'Same use, other material',
  typologyMaterial: 'Same material, other use',
  spanBorn: 'born {year}',
  spanDied: 'died {year}',
  spanActive: 'active {start}–{end}',
  withCoArchitects: 'with',
  provenanceModified: 'Resized or cropped',
  licensePublicDomain: 'Public domain',
  architectsInGame: 'In the daily game ({count})',
  architectsInArchive: 'Also in the archive ({count})',
  howToHeading: 'How to play',
  howToGoal: 'Every day, one building by a well-known architect. You start from a single detail of a photograph and have six guesses to name who designed it.',
  howToMiss: 'Each miss earns one look, and you choose how to spend it: open another detail, step back from the building, or open a fact about it. At the end you see the whole photograph and what each detail tells you.',
  howToCompare: 'The table compares the answer with your guess: when they worked, their movement, where their practice was based, and what they usually built and with which material.',
  howToRosterLink: 'Architects in the game',
  notFoundText: 'This page does not exist.',
  notFoundLink: 'Play today’s puzzle',
  metaHomeTitle: 'Architectle, the daily architecture guessing game',
  metaArchitectTitle: '{name}: buildings and architecture',
  metaMovementTitle: '{name} in architecture',
  lookWide: 'Step back',
  lookWhole: 'Whole photo',
  lookClosed: '{name}, closed',
  viewsLabel: 'Views of the building',
  factsLabel: 'Facts',
  factWhen: 'When',
  factWhere: 'Where',
  factWhat: 'Use and material',
  factCompletedIn: 'Completed in {year}',
  factBegunIn: 'Begun in {year}',
  lookNone: 'Each miss earns you one look.',
  lookOne: 'One look to spend: open a detail, step back or open a fact.',
  lookMany: '{n} looks to spend: open details, step back or open facts.',
  provenanceCropped: 'cropped',
  gaveItAway: 'What gave it away',
  navPast: 'Past',
  navThemes: 'Themes',
  pastTitle: 'Past puzzles',
  pastNote: 'Play any earlier day. These rounds do not change your streak or statistics.',
  pastAll: 'All past puzzles',
  pastStarted: 'Open',
  themesTitle: 'Themed rounds',
  themesNote: 'Each theme brings in architects the daily game does not have, with the list of possible names on screen.',
  themeCount: '{buildings} buildings, {architects} architects',
  nameList: 'Who could it be? {n} names',
  shareThemeHeader: 'Architectle, {theme} {score}',
  shareImageButton: 'Save image',
  shareImageFailed: 'The image could not be made.',
  noPhoto: 'No photo',
  noPhotoNote: 'We have no photo of this building that we can publish freely.',
};

type Strings = typeof en;

const es: Strings = {
  eraYearEarlier: '1 año antes',
  eraYearLater: '1 año después',
  practiceIn: 'Con sede en {places}',
  shareCardPrompt: '¿Quién lo diseñó?',
  appTitle: 'Architectle',
  appTagline: 'Adivina el arquitecto a partir de un detalle del edificio.',
  navArchive: 'Archivo',
  navAbout: 'Acerca de',
  moreGames: 'Más juegos diarios',
  navArchitectsLink: 'Arquitectos',
  languageLabel: 'Idioma',
  languageEnglish: 'Inglés',
  languageSpanish: 'Español',
  languageItalian: 'Italiano',
  dailyGame: 'Hoy',

  guessCounter: 'Intento {n} de {total}',
  guessFieldLabel: 'Nombra al arquitecto',
  guessFieldPlaceholder: 'Escribe el nombre de un arquitecto…',
  guessSubmit: 'Adivinar',
  rosterRejection: '«{name}» no está entre los arquitectos de este juego.',
  rosterRejectionLink: 'Ver la lista completa',

  axisEra: 'Época',
  axisMovement: 'Movimiento',
  axisTypology: 'Obra habitual',


  movementExact: 'El mismo',
  movementShared: 'Comparten uno',
  movementFamily: 'Afín',
  movementNone: 'Distinto',



  typologyExact: 'Mismo uso y material',
  typologyNone: 'Distinta',

  winMessage: 'Has acertado al arquitecto en {n} de {total} intentos.',
  lossMessage: 'El arquitecto era {name}.',
  shareButton: 'Compartir',
  shareCopyButton: 'Copiar',
  shareCopied: 'Copiado al portapapeles',
  shareCopyFailed: 'No se pudo copiar',
  playAgain: 'Jugar sin límite',
  unlimitedNote: 'Las partidas sin límite no afectan a las estadísticas ni a la racha diarias.',
  shareDailyHeader: 'Architectle #{n} {score}',
  shareUnlimitedHeader: 'Architectle sin límite {score}',

  statsPlayed: 'Jugadas',
  statsWinPct: '% de victorias',
  statsStreak: 'Racha',
  statsMaxStreak: 'Racha máxima',
  statsDistribution: 'Distribución de intentos',

  revealDossier: 'Ficha',
  revealSources: 'Fuentes',
  revealContext: 'Contexto',
  revealAnotherAngle: 'Otro ángulo',
  archiveMoreViews: 'Más vistas',

  factCompleted: 'Finalización',
  factLocation: 'Ubicación',
  factTypology: 'Tipología',
  factMaterial: 'Material',

  provenancePhotographerLabel: 'Foto',
  provenanceLicenseLabel: 'Licencia',

  architectUnaffiliated: 'Sin afiliación',

  typologyHousing: 'Vivienda',
  typologyCivic: 'Cívico',
  typologySacral: 'Sacro',
  typologyCultural: 'Cultural',
  typologyCommercial: 'Comercial',
  typologyIndustrial: 'Industrial',
  typologyEducational: 'Educativo',
  typologyInfrastructure: 'Infraestructura',
  typologyTower: 'Torre',
  typologyDomestic: 'Doméstico',

  materialConcrete: 'Hormigón',
  materialBrick: 'Ladrillo',
  materialSteelGlass: 'Acero y vidrio',
  materialTimber: 'Madera',
  materialStone: 'Piedra',
  materialEarth: 'Tierra',
  materialMixed: 'Mixto',

  navBuildingsLink: 'Edificios',
  navMovementsLink: 'Movimientos',

  archiveWorksHeading: 'Obras en el archivo',
  archiveContemporariesHeading: 'Contemporáneos',
  archiveApproxSpan: 'Período aproximado',
  archiveOngoing: 'en curso',
  archiveFamily: 'Familia',
  archiveWithCoArchitects: 'con',
  archiveViewOnMap: 'Ver en el mapa',
  archiveNoBuildings: 'Aún no hay edificios documentados.',
  archiveNoContemporaries: 'Aún no hay contemporáneos documentados.',
  archiveBuildingsCount: '{count} edificios',
  archiveArchitectsCount: '{count} arquitectos',
  archiveMovementsCount: '{count} movimientos',

  metaBuildingTitle: '{building}, de {architect}',
  metaBuildingsIndexDescription: '{count} edificios con su historia y sus fuentes, la mayoría con fotografías.',
  metaArchitectsIndexDescription: '{count} arquitectos, con sus edificios, movimientos y fuentes.',
  metaMovementsIndexDescription: '{count} movimientos de la arquitectura, con sus arquitectos y edificios.',
  metaHomeDescription: 'Adivina el arquitecto a partir de un solo detalle de un edificio. Un reto nuevo cada día, gratis, con seis intentos y la historia de cada respuesta.',
  metaAboutDescription: 'Qué es Architectle, de dónde vienen sus datos y las limitaciones honestas de un listado de edificios y arquitectos curado a mano.',

  familyClassical: 'Clásica',
  familyMedieval: 'Medieval',
  familyIslamic: 'Islámica',
  familyRenaissanceBaroque: 'Renacimiento y Barroco',
  familyRevivalist: 'Revivalista',
  familyModernism: 'Modernismo',
  familyPostmodernism: 'Posmodernismo',
  familyContemporary: 'Contemporánea',
  familyVernacular: 'Vernácula',

  clueYearBegun: 'Comenzado',

  mysteryBuildingAlt: 'Edificio misterioso: {part}',
  navGame: 'Modos de juego',
  unlimitedTitle: 'Sin límite',
  nextRound: 'Siguiente edificio',
  alreadyGuessed: 'Ya has probado con {name}.',
  severalMatch: '{n} arquitectos coinciden con «{name}». Elige uno de la lista.',
  guessTableCaption: 'La respuesta, comparada con cada intento',
  axisBase: 'Sede',
  eraSame: 'Mismos años',
  eraEarlier: '{years} años antes',
  eraLater: '{years} años después',
  movementUnknown: 'Sin etiqueta que comparar',
  baseCountry: 'Mismo país',
  baseRegion: 'Misma región',
  baseContinent: 'Mismo continente',
  baseNone: 'Otro continente',
  baseUnknown: 'Sin datos',
  typologyUse: 'Mismo uso, otro material',
  typologyMaterial: 'Mismo material, otro uso',
  spanBorn: 'nacido/a en {year}',
  spanDied: 'fallecido/a en {year}',
  spanActive: 'en activo {start}–{end}',
  withCoArchitects: 'con',
  provenanceModified: 'Redimensionada o recortada',
  licensePublicDomain: 'Dominio público',
  architectsInGame: 'En el juego diario ({count})',
  architectsInArchive: 'También en el archivo ({count})',
  howToHeading: 'Cómo jugar',
  howToGoal: 'Cada día, un edificio de un arquitecto conocido. Empiezas con un solo detalle de una fotografía y tienes seis intentos para nombrar a quien lo diseñó.',
  howToMiss: 'Cada fallo te da una mirada y tú eliges en qué gastarla: abrir otro detalle, alejarte del edificio o abrir un dato. Al final ves la fotografía entera y lo que cuenta cada detalle.',
  howToCompare: 'La tabla compara la respuesta con tu intento: cuándo trabajó, su movimiento, dónde tenía el estudio, y qué solía construir y con qué material.',
  howToRosterLink: 'Arquitectos del juego',
  notFoundText: 'Esta página no existe.',
  notFoundLink: 'Jugar el reto de hoy',
  metaHomeTitle: 'Architectle, el juego diario de arquitectura',
  metaArchitectTitle: '{name}: edificios y arquitectura',
  metaMovementTitle: '{name} en la arquitectura',
  lookWide: 'Más lejos',
  lookWhole: 'Foto entera',
  lookClosed: '{name}, sin abrir',
  viewsLabel: 'Vistas del edificio',
  factsLabel: 'Datos',
  factWhen: 'Cuándo',
  factWhere: 'Dónde',
  factWhat: 'Uso y material',
  factCompletedIn: 'Terminado en {year}',
  factBegunIn: 'Iniciado en {year}',
  lookNone: 'Cada fallo te da una mirada.',
  lookOne: 'Tienes una mirada: abre un detalle, aléjate o abre un dato.',
  lookMany: 'Tienes {n} miradas: abre detalles, aléjate o abre datos.',
  provenanceCropped: 'recortada',
  gaveItAway: 'Lo que lo delataba',
  navPast: 'Anteriores',
  navThemes: 'Temas',
  pastTitle: 'Retos anteriores',
  pastNote: 'Juega cualquier día anterior. Estas partidas no cambian tu racha ni tus estadísticas.',
  pastAll: 'Todos los retos anteriores',
  pastStarted: 'A medias',
  themesTitle: 'Partidas temáticas',
  themesNote: 'Cada tema trae arquitectos que no están en el juego diario, con la lista de nombres posibles a la vista.',
  themeCount: '{buildings} edificios, {architects} arquitectos',
  nameList: '¿Quién puede ser? {n} nombres',
  shareThemeHeader: 'Architectle, {theme} {score}',
  shareImageButton: 'Guardar imagen',
  shareImageFailed: 'No se pudo crear la imagen.',
  noPhoto: 'Sin foto',
  noPhotoNote: 'No tenemos ninguna foto de este edificio que podamos publicar libremente.',
};

const it: Strings = {
  eraYearEarlier: '1 anno prima',
  eraYearLater: '1 anno dopo',
  practiceIn: 'Con sede a {places}',
  shareCardPrompt: 'Chi l’ha progettato?',
  appTitle: 'Architectle',
  appTagline: 'Riconosci l’architetto da un dettaglio dell’edificio.',
  navArchive: 'Archivio',
  navAbout: 'Informazioni',
  moreGames: 'Altri giochi quotidiani',
  navArchitectsLink: 'Architetti',
  languageLabel: 'Lingua',
  languageEnglish: 'Inglese',
  languageSpanish: 'Spagnolo',
  languageItalian: 'Italiano',
  dailyGame: 'Oggi',

  guessCounter: 'Tentativo {n} di {total}',
  guessFieldLabel: "Nomina l'architetto",
  guessFieldPlaceholder: 'Scrivi il nome di un architetto…',
  guessSubmit: 'Indovina',
  rosterRejection: '«{name}» non è tra gli architetti di questo gioco.',
  rosterRejectionLink: 'Vedi l’elenco completo',

  axisEra: 'Epoca',
  axisMovement: 'Movimento',
  axisTypology: 'Opere tipiche',


  movementExact: 'Lo stesso',
  movementShared: 'Uno in comune',
  movementFamily: 'Affine',
  movementNone: 'Diverso',



  typologyExact: 'Stesso uso e materiale',
  typologyNone: 'Diverse',

  winMessage: "Hai indovinato l'architetto in {n} tentativi su {total}.",
  lossMessage: "L'architetto era {name}.",
  shareButton: 'Condividi',
  shareCopyButton: 'Copia',
  shareCopied: 'Copiato negli appunti',
  shareCopyFailed: 'Copia non riuscita',
  playAgain: 'Gioca senza limiti',
  unlimitedNote: 'Le partite senza limiti non influenzano statistiche o serie giornaliere.',
  shareDailyHeader: 'Architectle #{n} {score}',
  shareUnlimitedHeader: 'Architectle senza limiti {score}',

  statsPlayed: 'Partite',
  statsWinPct: '% vittorie',
  statsStreak: 'Serie',
  statsMaxStreak: 'Serie massima',
  statsDistribution: 'Distribuzione dei tentativi',

  revealDossier: 'Scheda',
  revealSources: 'Fonti',
  revealContext: 'Contesto',
  revealAnotherAngle: 'Un altro punto di vista',
  archiveMoreViews: 'Altre vedute',

  factCompleted: 'Completamento',
  factLocation: 'Posizione',
  factTypology: 'Tipologia',
  factMaterial: 'Materiale',

  provenancePhotographerLabel: 'Foto',
  provenanceLicenseLabel: 'Licenza',

  architectUnaffiliated: 'Non affiliato',

  typologyHousing: 'Residenziale',
  typologyCivic: 'Civile',
  typologySacral: 'Sacro',
  typologyCultural: 'Culturale',
  typologyCommercial: 'Commerciale',
  typologyIndustrial: 'Industriale',
  typologyEducational: 'Educativo',
  typologyInfrastructure: 'Infrastruttura',
  typologyTower: 'Torre',
  typologyDomestic: 'Domestico',

  materialConcrete: 'Cemento',
  materialBrick: 'Mattone',
  materialSteelGlass: 'Acciaio e vetro',
  materialTimber: 'Legno',
  materialStone: 'Pietra',
  materialEarth: 'Terra',
  materialMixed: 'Misto',

  navBuildingsLink: 'Edifici',
  navMovementsLink: 'Movimenti',

  archiveWorksHeading: 'Opere nell’archivio',
  archiveContemporariesHeading: 'Contemporanei',
  archiveApproxSpan: 'Periodo approssimativo',
  archiveOngoing: 'in corso',
  archiveFamily: 'Famiglia',
  archiveWithCoArchitects: 'con',
  archiveViewOnMap: 'Vedi sulla mappa',
  archiveNoBuildings: 'Nessun edificio ancora documentato.',
  archiveNoContemporaries: 'Nessun contemporaneo ancora documentato.',
  archiveBuildingsCount: '{count} edifici',
  archiveArchitectsCount: '{count} architetti',
  archiveMovementsCount: '{count} movimenti',

  metaBuildingTitle: '{building}, di {architect}',
  metaBuildingsIndexDescription: '{count} edifici con la loro storia e le fonti, quasi tutti con fotografie.',
  metaArchitectsIndexDescription: '{count} architetti, con edifici, movimenti e fonti.',
  metaMovementsIndexDescription: '{count} movimenti dell’architettura, con i loro architetti ed edifici.',
  metaHomeDescription: 'Riconosci l’architetto da un solo dettaglio di un edificio. Una nuova sfida ogni giorno, gratis, con sei tentativi e la storia di ogni risposta.',
  metaAboutDescription: "Cos'è Architectle, da dove vengono i suoi dati e i limiti onesti di un catalogo di edifici e architetti curato a mano.",

  familyClassical: 'Classica',
  familyMedieval: 'Medievale',
  familyIslamic: 'Islamica',
  familyRenaissanceBaroque: 'Rinascimento e Barocco',
  familyRevivalist: 'Revivalista',
  familyModernism: 'Modernismo',
  familyPostmodernism: 'Postmodernismo',
  familyContemporary: 'Contemporanea',
  familyVernacular: 'Vernacolare',

  clueYearBegun: 'Iniziato',

  mysteryBuildingAlt: 'Edificio misterioso: {part}',
  navGame: 'Modalità di gioco',
  unlimitedTitle: 'Senza limiti',
  nextRound: 'Prossimo edificio',
  alreadyGuessed: 'Hai già provato con {name}.',
  severalMatch: '{n} architetti corrispondono a «{name}». Scegline uno dall’elenco.',
  guessTableCaption: 'La risposta, confrontata con ogni tentativo',
  axisBase: 'Sede',
  eraSame: 'Stessi anni',
  eraEarlier: '{years} anni prima',
  eraLater: '{years} anni dopo',
  movementUnknown: 'Nessuna etichetta da confrontare',
  baseCountry: 'Stesso paese',
  baseRegion: 'Stessa regione',
  baseContinent: 'Stesso continente',
  baseNone: 'Altro continente',
  baseUnknown: 'Non registrata',
  typologyUse: 'Stesso uso, altro materiale',
  typologyMaterial: 'Stesso materiale, altro uso',
  spanBorn: 'nato/a nel {year}',
  spanDied: 'morto/a nel {year}',
  spanActive: 'in attività {start}–{end}',
  withCoArchitects: 'con',
  provenanceModified: 'Ridimensionata o ritagliata',
  licensePublicDomain: 'Pubblico dominio',
  architectsInGame: 'Nel gioco quotidiano ({count})',
  architectsInArchive: 'Anche nell’archivio ({count})',
  howToHeading: 'Come si gioca',
  howToGoal: 'Ogni giorno, un edificio di un architetto noto. Parti da un solo dettaglio di una fotografia e hai sei tentativi per dire chi lo ha progettato.',
  howToMiss: 'Ogni errore ti dà uno sguardo e scegli tu come usarlo: aprire un altro dettaglio, allontanarti dall’edificio o aprire un dato. Alla fine vedi la fotografia intera e che cosa racconta ogni dettaglio.',
  howToCompare: 'La tabella confronta la risposta con il tuo tentativo: quando ha lavorato, il movimento, dove aveva lo studio, e che cosa costruiva di solito e con quale materiale.',
  howToRosterLink: 'Architetti del gioco',
  notFoundText: 'Questa pagina non esiste.',
  notFoundLink: 'Gioca la sfida di oggi',
  metaHomeTitle: 'Architectle, il gioco quotidiano di architettura',
  metaArchitectTitle: '{name}: edifici e architettura',
  metaMovementTitle: '{name} in architettura',
  lookWide: 'Più lontano',
  lookWhole: 'Foto intera',
  lookClosed: '{name}, da aprire',
  viewsLabel: 'Viste dell’edificio',
  factsLabel: 'Dati',
  factWhen: 'Quando',
  factWhere: 'Dove',
  factWhat: 'Uso e materiale',
  factCompletedIn: 'Completato nel {year}',
  factBegunIn: 'Iniziato nel {year}',
  lookNone: 'Ogni errore ti dà uno sguardo.',
  lookOne: 'Hai uno sguardo: apri un dettaglio, allontanati o apri un dato.',
  lookMany: 'Hai {n} sguardi: apri dettagli, allontanati o apri dati.',
  provenanceCropped: 'ritagliata',
  gaveItAway: 'Che cosa lo rivelava',
  navPast: 'Precedenti',
  navThemes: 'Temi',
  pastTitle: 'Sfide precedenti',
  pastNote: 'Gioca un giorno qualsiasi del passato. Queste partite non cambiano la tua serie né le statistiche.',
  pastAll: 'Tutte le sfide precedenti',
  pastStarted: 'A metà',
  themesTitle: 'Partite a tema',
  themesNote: 'Ogni tema porta architetti che non sono nel gioco quotidiano, con l’elenco dei nomi possibili a schermo.',
  themeCount: '{buildings} edifici, {architects} architetti',
  nameList: 'Chi può essere? {n} nomi',
  shareThemeHeader: 'Architectle, {theme} {score}',
  shareImageButton: 'Salva immagine',
  shareImageFailed: 'Non è stato possibile creare l’immagine.',
  noPhoto: 'Nessuna foto',
  noPhotoNote: 'Non abbiamo una foto di questo edificio che possiamo pubblicare liberamente.',
};

export const STRINGS: Record<Locale, Strings> = { en, es, it };

/**
 * Looks up `key` in `locale` and interpolates any `{param}` placeholders.
 * Never throws: a key missing from `STRINGS[locale]` (impossible for a
 * `keyof Strings`, but `t` is also called with values coming from data or
 * tests) falls back to the raw key string.
 */
export function t(
  locale: Locale,
  key: keyof Strings | string,
  params?: Record<string, string | number>,
): string {
  const table = STRINGS[locale] as Record<string, string>;
  const template = table[key];
  if (template === undefined) return key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
  ));
}
