// Places, genres and instruments are stored once per artist, in whichever language the
// profile was first written ("Italia", "Poland", "Trommer", "Drums"). This table turns
// them into the page language. A term that is not listed is shown as it is stored, which
// is right for proper names (Texas, "Lucille") -- add a row when a real word leaks through.
import type { ArtistLocale } from "./locale";

type Row = readonly [no: string, en: string, sv: string, de: string, pl: string, ...aliases: string[]];

const COLUMN: Record<ArtistLocale, number> = { no: 0, en: 1, sv: 2, de: 3, pl: 4 };

const PLACES: Row[] = [
  ["USA", "USA", "USA", "USA", "USA", "United States"],
  ["Storbritannia", "United Kingdom", "Storbritannien", "Großbritannien", "Wielka Brytania", "UK"],
  ["Norge", "Norway", "Norge", "Norwegen", "Norwegia"],
  ["Sverige", "Sweden", "Sverige", "Schweden", "Szwecja"],
  ["Danmark", "Denmark", "Danmark", "Dänemark", "Dania"],
  ["Finland", "Finland", "Finland", "Finnland", "Finlandia"],
  ["Italia", "Italy", "Italien", "Italien", "Włochy"],
  ["Polen", "Poland", "Polen", "Polen", "Polska"],
  ["Frankrike", "France", "Frankrike", "Frankreich", "Francja"],
  ["Tyskland", "Germany", "Tyskland", "Deutschland", "Niemcy"],
  ["Nederland", "Netherlands", "Nederländerna", "Niederlande", "Holandia", "The Netherlands"],
  ["Belgia", "Belgium", "Belgien", "Belgien", "Belgia"],
  ["Østerrike", "Austria", "Österrike", "Österreich", "Austria"],
  ["Sveits", "Switzerland", "Schweiz", "Schweiz", "Szwajcaria"],
  ["Spania", "Spain", "Spanien", "Spanien", "Hiszpania"],
  ["Irland", "Ireland", "Irland", "Irland", "Irlandia"],
  ["Nord-Irland", "Northern Ireland", "Nordirland", "Nordirland", "Irlandia Północna"],
  ["England", "England", "England", "England", "Anglia"],
  ["Sør-England", "South of England", "Södra England", "Südengland", "Południowa Anglia"],
  ["Skottland", "Scotland", "Skottland", "Schottland", "Szkocja"],
  ["Wales", "Wales", "Wales", "Wales", "Walia"],
  ["Canada", "Canada", "Kanada", "Kanada", "Kanada"],
  ["Australia", "Australia", "Australien", "Australien", "Australia"],
  ["New Zealand", "New Zealand", "Nya Zeeland", "Neuseeland", "Nowa Zelandia"],
  ["Island", "Iceland", "Island", "Island", "Islandia"],
  ["Ukraina", "Ukraine", "Ukraina", "Ukraine", "Ukraina"],
  ["Libanon", "Lebanon", "Libanon", "Libanon", "Liban"],
  ["Sørlandet", "Southern Norway", "Sørlandet", "Südnorwegen", "Południowa Norwegia"],
  ["Skåne", "Scania", "Skåne", "Schonen", "Skania"],
  ["Niedersachsen", "Lower Saxony", "Niedersachsen", "Niedersachsen", "Dolna Saksonia"],
  ["Nordrhein-Westfalen", "North Rhine-Westphalia", "Nordrhein-Westfalen", "Nordrhein-Westfalen", "Nadrenia Północna-Westfalia"],
  ["Hessen", "Hesse", "Hessen", "Hessen", "Hesja"],
  ["Sørlige Schwarzwald", "Southern Black Forest", "Södra Schwarzwald", "Südschwarzwald", "Południowy Schwarzwald"],
  ["Nord-Georgia", "North Georgia", "Norra Georgia", "Nord-Georgia", "Północna Georgia"],
  ["Øst-Texas", "East Texas", "Östra Texas", "Osttexas", "Wschodni Teksas"],
  ["Sør-London", "South London", "Södra London", "Süd-London", "Południowy Londyn"],
  ["Gundsø kommune", "Gundsø Municipality", "Gundsø kommun", "Gemeinde Gundsø", "gmina Gundsø"],
  ["Roma", "Rome", "Rom", "Rom", "Rzym"],
  ["Milano", "Milan", "Milano", "Mailand", "Mediolan"],
  ["Torino", "Turin", "Turin", "Turin", "Turyn"],
  ["Zürich", "Zurich", "Zürich", "Zürich", "Zurych"],
  ["Warszawa", "Warsaw", "Warszawa", "Warschau", "Warszawa"],
];

const REGIONS: Row[] = [
  ["Europa", "Europe", "Europa", "Europa", "Europa"],
  ["Norden", "Nordic countries", "Norden", "Nordeuropa", "Kraje nordyckie", "Nordic"],
  ["Nord-Amerika", "North America", "Nordamerika", "Nordamerika", "Ameryka Północna"],
  ["Oseania", "Oceania", "Oceanien", "Ozeanien", "Oceania"],
  ["Sør-Europa", "Southern Europe", "Sydeuropa", "Südeuropa", "Europa Południowa"],
  ["Vest-Europa", "Western Europe", "Västeuropa", "Westeuropa", "Europa Zachodnia"],
];

const ERAS: Row[] = [
  ["Pionerene", "Pioneers", "Pionjärerna", "Pioniere", "Pionierzy"],
  ["Den klassiske tida", "Classic Era", "Den klassiska eran", "Klassische Ära", "Epoka klasyczna"],
  ["Den britiske bluesbølgen", "British Blues Boom", "Den brittiska bluesvågen", "British Blues Boom", "Brytyjski boom bluesowy"],
  ["Bluesrockens gjenkomst", "Blues Rock Revival", "Bluesrockens återkomst", "Bluesrock-Revival", "Odrodzenie blues rocka"],
  ["Vår tid", "Modern Era", "Vår tid", "Moderne", "Współczesność", "Modern"],
];

const GENRES: Row[] = [
  ["Blues", "Blues", "Blues", "Blues", "Blues"],
  ["Bluesrock", "Blues rock", "Bluesrock", "Bluesrock", "Blues rock"],
  ["Elektrisk blues", "Electric blues", "Elektrisk blues", "Electric Blues", "Blues elektryczny"],
  ["Akustisk blues", "Acoustic blues", "Akustisk blues", "Akustischer Blues", "Blues akustyczny"],
  ["Moderne blues", "Contemporary blues", "Modern blues", "Zeitgenössischer Blues", "Współczesny blues", "Modern Blues"],
  ["Tradisjonell blues", "Traditional blues", "Traditionell blues", "Traditioneller Blues", "Blues tradycyjny"],
  ["Klassisk blues", "Classic blues", "Klassisk blues", "Klassischer Blues", "Klasyczny blues"],
  ["Tidlig blues", "Early blues", "Tidig blues", "Früher Blues", "Wczesny blues"],
  ["Alternativ blues", "Alternative blues", "Alternativ blues", "Alternativer Blues", "Blues alternatywny"],
  ["Nordisk blues", "Nordic blues", "Nordisk blues", "Nordischer Blues", "Blues nordycki"],
  ["Schlesisk blues", "Silesian blues", "Schlesisk blues", "Schlesischer Blues", "Blues śląski"],
  ["Chicago-blues", "Chicago blues", "Chicagoblues", "Chicago Blues", "Blues chicagowski"],
  ["Delta-blues", "Delta blues", "Deltablues", "Delta Blues", "Delta blues"],
  ["Texas-blues", "Texas blues", "Texasblues", "Texas Blues", "Blues teksański"],
  ["Memphis-blues", "Memphis blues", "Memphisblues", "Memphis Blues", "Memphis blues"],
  ["Kansas City-blues", "Kansas City blues", "Kansas City-blues", "Kansas City Blues", "Kansas City blues"],
  ["New Orleans-blues", "New Orleans blues", "New Orleans-blues", "New Orleans Blues", "Blues nowoorleański"],
  ["New Orleans-R&B", "New Orleans R&B", "New Orleans-R&B", "New Orleans R&B", "Nowoorleański R&B"],
  ["Vestkyst-blues", "West Coast blues", "Västkustblues", "West Coast Blues", "West Coast blues", "Westcoast Blues"],
  ["Piedmont-blues", "Piedmont blues", "Piedmontblues", "Piedmont Blues", "Piedmont blues"],
  ["Hill Country-blues", "Hill country blues", "Hill country-blues", "Hill Country Blues", "Hill country blues"],
  ["Sørstatsblues", "Southern blues", "Sydstatsblues", "Southern Blues", "Blues Południa"],
  ["Swamp-blues", "Swamp blues", "Swampblues", "Swamp Blues", "Swamp blues"],
  ["Ørkenblues", "Desert blues", "Ökenblues", "Desert Blues", "Blues pustyni"],
  ["Countryblues", "Country blues", "Countryblues", "Country Blues", "Country blues"],
  ["Folkeblues", "Folk blues", "Folkblues", "Folk Blues", "Folk blues"],
  ["Gospelblues", "Gospel blues", "Gospelblues", "Gospel Blues", "Gospel blues"],
  ["Soulblues", "Soul blues", "Soulblues", "Soul Blues", "Soul blues"],
  ["Rootsblues", "Roots blues", "Rootsblues", "Roots Blues", "Roots blues"],
  ["Jump blues", "Jump blues", "Jump blues", "Jump Blues", "Jump blues"],
  ["Jazzblues", "Jazz blues", "Jazzblues", "Jazz Blues", "Jazz blues"],
  ["Funkblues", "Funk blues", "Funkblues", "Funk Blues", "Funk blues"],
  ["Reggaeblues", "Reggae blues", "Reggaeblues", "Reggae Blues", "Reggae blues"],
  ["Ragtimeblues", "Ragtime blues", "Ragtimeblues", "Ragtime Blues", "Ragtime blues"],
  ["Boogieblues", "Boogie blues", "Boogieblues", "Boogie Blues", "Boogie blues"],
  ["Voodooblues", "Voodoo blues", "Voodooblues", "Voodoo Blues", "Voodoo blues"],
  ["Vaudevilleblues", "Vaudeville blues", "Vaudevilleblues", "Vaudeville Blues", "Blues wodewilowy"],
  ["Munnspillblues", "Harmonica blues", "Munspelsblues", "Mundharmonika-Blues", "Blues harmonijkowy"],
  ["Pianoblues", "Piano blues", "Pianoblues", "Piano Blues", "Blues fortepianowy"],
  ["Slideblues", "Slide blues", "Slideblues", "Slide Blues", "Slide blues", "Slide Guitar Blues"],
  ["Elektrisk slideblues", "Electric slide blues", "Elektrisk slideblues", "Electric Slide Blues", "Elektryczny slide blues"],
  ["Slidegitar", "Slide guitar", "Slidegitarr", "Slide-Gitarre", "Gitara slide"],
  ["Enmannsband-blues", "One-man-band blues", "Enmansbandsblues", "One-Man-Band-Blues", "Blues one-man-band"],
  ["Power trio-blues", "Power trio blues", "Powertrioblues", "Powertrio-Blues", "Blues w power trio"],
  ["Britisk bluesbølge", "British blues boom", "Brittiska bluesvågen", "British Blues Boom", "Brytyjski boom bluesowy"],
  ["Rhythm and blues", "Rhythm and blues", "Rhythm and blues", "Rhythm and Blues", "Rhythm and blues", "Rhythm & Blues", "R&B"],
  ["Rock and roll", "Rock and roll", "Rock and roll", "Rock and Roll", "Rock and roll"],
  ["Hardrock", "Hard rock", "Hårdrock", "Hard Rock", "Hard rock"],
  ["Klassisk rock", "Classic rock", "Klassisk rock", "Classic Rock", "Klasyczny rock"],
  ["Alternativ rock", "Alternative rock", "Alternativ rock", "Alternative Rock", "Rock alternatywny"],
  ["Akustisk rock", "Acoustic rock", "Akustisk rock", "Akustischer Rock", "Rock akustyczny"],
  ["Psykedelisk rock", "Psychedelic rock", "Psykedelisk rock", "Psychedelic Rock", "Rock psychodeliczny"],
  ["Sørstatsrock", "Southern rock", "Sydstatsrock", "Southern Rock", "Southern rock"],
  ["Southern Black Forest-bluesrock", "Southern Black Forest blues rock", "Southern Black Forest-bluesrock", "Südschwarzwälder Bluesrock", "Blues rock z południowego Schwarzwaldu"],
  ["70-tallsrock", "70s rock", "70-talsrock", "70er-Rock", "Rock lat 70."],
  ["Garasjerock", "Garage rock", "Garagerock", "Garage Rock", "Garage rock"],
  ["Poprock", "Pop rock", "Poprock", "Pop-Rock", "Pop-rock"],
  ["Rootsrock", "Roots rock", "Rootsrock", "Roots Rock", "Roots rock"],
  ["Boogierock", "Boogie rock", "Boogierock", "Boogie Rock", "Boogie rock"],
  ["Boogie-woogie", "Boogie-woogie", "Boogie-woogie", "Boogie-Woogie", "Boogie-woogie"],
  ["Americana / blues", "Americana / blues", "Americana / blues", "Americana / Blues", "Americana / blues"],
  ["Vise / låtskriver", "Singer-songwriter", "Visa / singer-songwriter", "Singer-Songwriter", "Piosenka autorska", "Visa/Songwriter"],
  ["Verdensmusikk", "World", "Världsmusik", "Weltmusik", "World music"],
  ["Memphis-soul", "Memphis soul", "Memphissoul", "Memphis Soul", "Memphis soul"],
];

const INSTRUMENTS: Row[] = [
  ["vokal", "vocals", "sång", "Gesang", "wokal", "voice", "vocal", "stemme"],
  ["koring", "backing vocals", "körsång", "Backgroundgesang", "chórki"],
  ["gitar", "guitar", "gitarr", "Gitarre", "gitara"],
  ["elektrisk gitar", "electric guitar", "elgitarr", "E-Gitarre", "gitara elektryczna"],
  ["akustisk gitar", "acoustic guitar", "akustisk gitarr", "Akustikgitarre", "gitara akustyczna"],
  ["akustisk og elektrisk gitar", "acoustic and electric guitar", "akustisk och elektrisk gitarr", "akustische und elektrische Gitarre", "gitara akustyczna i elektryczna", "Acoustic & electric guitar"],
  ["slidegitar", "slide guitar", "slidegitarr", "Slide-Gitarre", "gitara slide", "Bottleneck Guitar"],
  ["elektrisk slidegitar", "electric slide guitar", "elektrisk slidegitarr", "elektrische Slide-Gitarre", "elektryczna gitara slide", "Electric guitar (slide)"],
  ["National-stålgitar (slide)", "National steel guitar (slide)", "National-stålgitarr (slide)", "National-Steel-Gitarre (Slide)", "gitara National (slide)"],
  ["resonatorgitar", "resonator guitar", "resonatorgitarr", "Resonatorgitarre", "gitara rezofoniczna"],
  ["12-strengs gitar", "12-string guitar", "12-strängad gitarr", "zwölfsaitige Gitarre", "gitara dwunastostrunowa"],
  ["12-strengs Stella-gitar", "12-string Stella guitar", "12-strängad Stella-gitarr", "zwölfsaitige Stella-Gitarre", "dwunastostrunowa gitara Stella"],
  ["åttestrengs gitar", "eight-string guitar", "åttasträngad gitarr", "achtsaitige Gitarre", "gitara ośmiostrunowa"],
  ["halvakustisk gitar", "hollow-body electric guitar", "halvakustisk gitarr", "Halbakustik-Gitarre", "gitara hollow-body"],
  ["sigarkassegitar", "cigar box guitar", "cigarrlådegitarr", "Cigar-Box-Gitarre", "gitara cigar box", "Cigar-box guitar"],
  ["elektrisk gitar (inkl. sigarkassegitar)", "electric guitar (incl. cigar box)", "elgitarr (inkl. cigarrlådegitarr)", "E-Gitarre (inkl. Cigar-Box)", "gitara elektryczna (także cigar box)", "Electric guitar (incl. cigar-box)"],
  ["lap steel", "lap steel", "lap steel", "Lap Steel", "lap steel", "Lapsteel"],
  ["lap steel (Megan)", "lap steel (Megan)", "lap steel (Megan)", "Lap Steel (Megan)", "lap steel (Megan)", "Lap-steel guitar (Megan)"],
  ["elektrisk gitar og vokal (Rebecca)", "electric guitar and vocals (Rebecca)", "elgitarr och sång (Rebecca)", "E-Gitarre und Gesang (Rebecca)", "gitara elektryczna i wokal (Rebecca)", "Electric guitar & voice (Rebecca)"],
  ["pedal steel", "pedal steel", "pedal steel", "Pedal Steel", "pedal steel"],
  ["ResoLectric-baryton", "ResoLectric baritone", "ResoLectric-baryton", "ResoLectric-Bariton", "ResoLectric baryton"],
  ["Stratocaster med polkaprikker", "polka-dot Stratocaster", "prickig Stratocaster", "Stratocaster mit Punkten", "Stratocaster w grochy"],
  ["bass", "bass", "bas", "Bass", "bas"],
  ["bassgitar", "bass guitar", "elbas", "Bassgitarre", "gitara basowa"],
  ["båndløs bass", "fretless bass", "bandlös bas", "Fretless-Bass", "bas bezprogowy"],
  ["kontrabass", "double bass", "kontrabas", "Kontrabass", "kontrabas", "Upright bass"],
  ["trommer", "drums", "trummor", "Schlagzeug", "perkusja"],
  ["perkusjon", "percussion", "slagverk", "Perkussion", "instrumenty perkusyjne"],
  ["munnspill", "harmonica", "munspel", "Mundharmonika", "harmonijka ustna"],
  ["piano", "piano", "piano", "Klavier", "fortepian"],
  ["orgel", "organ", "orgel", "Orgel", "organy"],
  ["hammondorgel", "Hammond organ", "hammondorgel", "Hammondorgel", "organy Hammonda"],
  ["tangenter", "keyboards", "keyboards", "Keyboards", "instrumenty klawiszowe", "Keyboard", "Keys"],
  ["trekkspill", "accordion", "dragspel", "Akkordeon", "akordeon"],
  ["saksofon", "saxophone", "saxofon", "Saxofon", "saksofon"],
  ["altsaksofon", "alto saxophone", "altsaxofon", "Altsaxofon", "saksofon altowy"],
  ["trompet", "trumpet", "trumpet", "Trompete", "trąbka"],
  ["trombone", "trombone", "trombon", "Posaune", "puzon"],
  ["kornett", "cornet", "kornett", "Kornett", "kornet"],
  ["flygelhorn", "flugelhorn", "flygelhorn", "Flügelhorn", "skrzydłówka"],
  ["blåsere", "horns", "blås", "Bläser", "instrumenty dęte", "Messing", "Brass"],
  ["fløyte", "flute", "flöjt", "Flöte", "flet"],
  ["fiolin", "violin", "fiol", "Geige", "skrzypce"],
  ["mandolin", "mandolin", "mandolin", "Mandoline", "mandolina"],
  ["banjo", "banjo", "banjo", "Banjo", "banjo"],
  ["dobro", "dobro", "dobro", "Dobro", "dobro"],
  ["vibrafon", "vibraphone", "vibrafon", "Vibrafon", "wibrafon"],
  ["vaskebrett", "washboard", "tvättbräda", "Waschbrett", "tara"],
  ["kazoo", "kazoo", "kazoo", "Kazoo", "kazoo"],
  ["fottramp", "foot-stomp", "fotstamp", "Fußstampfen", "wybijanie rytmu stopą"],
  ["stompboks", "stomp box", "stompbox", "Stompbox", "stomp box"],
  ["beatboksing", "beatbox", "beatbox", "Beatbox", "beatbox"],
];

const key = (s: string) => s.trim().toLowerCase();
const index = (rows: Row[]) => {
  const m = new Map<string, Row>();
  for (const row of rows) for (const term of row) if (!m.has(key(term))) m.set(key(term), row);
  return m;
};

const placeIndex = index(PLACES);
const regionIndex = index(REGIONS);
const eraIndex = index(ERAS);
const genreIndex = index(GENRES);
const instrumentIndex = index(INSTRUMENTS);

const lookup = (m: Map<string, Row>, term: string, locale: ArtistLocale) => m.get(key(term))?.[COLUMN[locale]] ?? null;
const unique = (xs: string[]) => xs.filter((x, i) => x && xs.findIndex((y) => key(y) === key(x)) === i);
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const NEAR: Record<ArtistLocale, string> = { no: "nær", en: "near", sv: "nära", de: "bei", pl: "w pobliżu" };
const LIKELY: Record<ArtistLocale, string> = { no: "trolig", en: "most likely", sv: "troligen", de: "wahrscheinlich", pl: "prawdopodobnie" };
const OR: Record<ArtistLocale, string> = { no: "eller", en: "or", sv: "eller", de: "oder", pl: "lub" };

/** "near Clarksdale, Mississippi, USA" in the page language. Unknown names pass through. */
export function localizePlace(place: string, locale: ArtistLocale): string {
  return place
    .split(/(\s*(?:,|→|\/)\s*)/)
    .map((part, i) => {
      if (i % 2) return part;
      const known = lookup(placeIndex, part, locale);
      if (known) return known;
      return part
        .replace(/\bmost likely\b/i, LIKELY[locale])
        .replace(/\bor near\b/i, `${OR[locale]} ${NEAR[locale]}`)
        .replace(/\bnear\b/i, NEAR[locale]);
    })
    .join("");
}

/** "Nordic" or "United Kingdom" in the page language. */
export const localizeRegion = (region: string, locale: ArtistLocale) =>
  lookup(regionIndex, region, locale) ?? localizePlace(region, locale);

export const localizeEra = (era: string, locale: ArtistLocale) => lookup(eraIndex, era, locale) ?? era;

export const isCountry = (place: string) => {
  const row = placeIndex.get(key(place));
  // Rows up to and including Lebanon are countries; the rest are regions and cities.
  return !!row && PLACES.indexOf(row) <= PLACES.findIndex((r) => r[1] === "Lebanon");
};

export const localizeGenres = (genres: string[], locale: ArtistLocale) =>
  unique(genres.map((g) => lookup(genreIndex, g, locale) ?? g));

export const localizeInstruments = (names: string[], locale: ArtistLocale) =>
  unique(names.map((n) => lookup(instrumentIndex, n, locale) ?? n)).map((n, i) => (i === 0 ? capitalize(n) : n));

/**
 * A free-text category such as "Gitar / Vokal" or "Vocals and harmonica" in the page
 * language. Empty when no part of it is an instrument ("Forsterker", "Annet").
 */
export function localizeInstrumentCategory(category: string, locale: ArtistLocale): string[] {
  return unique(
    category
      .split(/\s*\/\s*|\s+(?:og|and|och|und|i)\s+/i)
      .map((part) => lookup(instrumentIndex, part, locale) ?? ""),
  );
}

// Photo credits are stored in English or Norwegian. Names and licences are left alone; only
// the stock phrases around them are translated.
const CREDIT_PHRASES: Array<[RegExp, Record<ArtistLocale, string>]> = [
  [/^(?:photo(?:graph)?|foto)(?::| by)/i, { no: "Foto:", en: "Photo:", sv: "Foto:", de: "Foto:", pl: "Fot." }],
  [/(?:source|kilde)(?=:)/gi, { no: "kilde", en: "source", sv: "källa", de: "Quelle", pl: "źródło" }],
  [/photographer unrecorded(?:\/unknown)?/gi, { no: "ukjent fotograf", en: "photographer unknown", sv: "okänd fotograf", de: "Fotograf unbekannt", pl: "autor nieznany" }],
  [/public domain/gi, { no: "falt i det fri", en: "public domain", sv: "fri från upphovsrätt", de: "gemeinfrei", pl: "domena publiczna" }],
  [/(?:performance\/publicity|publicity\/performance|publicity|press) (?:photograph|photo)\b/gi, { no: "pressebilde", en: "publicity photo", sv: "pressbild", de: "Pressefoto", pl: "zdjęcie prasowe" }],
  [/performance photograph\b/gi, { no: "konsertbilde", en: "concert photo", sv: "konsertbild", de: "Konzertfoto", pl: "zdjęcie z koncertu" }],
  [/studio portrait\b/gi, { no: "studioportrett", en: "studio portrait", sv: "studioporträtt", de: "Studioporträt", pl: "portret studyjny" }],
];

export function localizeCredit(credit: string, locale: ArtistLocale): string {
  return capitalize(CREDIT_PHRASES.reduce((s, [phrase, words]) => s.replace(phrase, words[locale]), credit));
}

/** The English name of a genre, whichever language it was stored in. */
export const canonicalGenre = (genre: string) => key(lookup(genreIndex, genre, "en") ?? genre);

const NORWEGIAN = /\b(?:og|fra|på|av|med|som|det|ingen|ikke|til|hos|via hans|kontakt)\b/gi;
const ENGLISH = /\b(?:the|from|of|with|by|his|her|their|and|on|at|for|no longer|is|only)\b/gi;

/** Some notes exist in one language only. True when this one can be read on a page in `locale`. */
export function noteFitsLocale(note: string, locale: ArtistLocale): boolean {
  const no = note.match(NORWEGIAN)?.length ?? 0;
  const en = note.match(ENGLISH)?.length ?? 0;
  return locale === "en" ? en >= no : locale === "no" ? no > en : false;
}
