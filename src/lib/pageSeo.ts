import { IMG } from "@/data/images";
import { OG_LOCALE, SUPPORTED_LOCALES, homePath, localizedPath, type ArtistLocale } from "@/lib/locale";

const SITE = "https://www.slow-blues.com";

type PageText = { title: string; description: string };

// Pages with the same content in all five languages: English at the unprefixed
// URL, the others at /no, /sv, /de and /pl.
export const PAGE_SEO = {
  "/history": {
    image: IMG.cottonField,
    text: {
      en: { title: "The Story of the Blues — SlowBlues", description: "From Mississippi cotton fields to Chicago's electric clubs — the real story of the blues, one chapter at a time." },
      no: { title: "Bluesens historie, fra 1865 til i dag — SlowBlues", description: "Fra bomullsmarkene i Mississippi til de elektriske klubbene i Chicago: historien om bluesen, kapittel for kapittel, med tidslinje år for år." },
      sv: { title: "Bluesens historia, från 1865 till i dag — SlowBlues", description: "Från bomullsfälten i Mississippi till de elektriska klubbarna i Chicago: berättelsen om bluesen, kapitel för kapitel, med tidslinje år för år." },
      de: { title: "Die Geschichte des Blues, von 1865 bis heute — SlowBlues", description: "Von den Baumwollfeldern in Mississippi bis zu den elektrischen Clubs in Chicago: die Geschichte des Blues, Kapitel für Kapitel, mit Zeitleiste Jahr für Jahr." },
      pl: { title: "Historia bluesa od 1865 roku do dziś — SlowBlues", description: "Od pól bawełny w Missisipi po elektryczne kluby Chicago: historia bluesa, rozdział po rozdziale, z osią czasu rok po roku." },
    },
  },
  "/styles": {
    image: IMG.guitar,
    text: {
      en: { title: "Blues Styles Explained: Delta, Chicago, Texas & More — SlowBlues", description: "Delta, Chicago, Texas, British, Piedmont, Jump, Soul, Modern — the dialects of the blues, and what makes each one sing." },
      no: { title: "Bluesstiler forklart: Delta, Chicago, Texas og flere — SlowBlues", description: "Delta, Chicago, Texas, britisk, Piedmont, jump, soul og moderne: bluesens dialekter, hvordan de låter, og hvem du bør høre på." },
      sv: { title: "Bluesstilar förklarade: Delta, Chicago, Texas och fler — SlowBlues", description: "Delta, Chicago, Texas, brittisk, Piedmont, jump, soul och modern: bluesens dialekter, hur de låter och vem du bör lyssna på." },
      de: { title: "Blues-Stile erklärt: Delta, Chicago, Texas und mehr — SlowBlues", description: "Delta, Chicago, Texas, British, Piedmont, Jump, Soul und Modern: die Dialekte des Blues, wie sie klingen und wen man hören sollte." },
      pl: { title: "Style bluesa: Delta, Chicago, Teksas i inne — SlowBlues", description: "Delta, Chicago, Teksas, brytyjski, Piedmont, jump, soul i współczesny: dialekty bluesa, jak brzmią i kogo warto posłuchać." },
    },
  },
  "/festivals": {
    image: IMG.crowd,
    text: {
      en: { title: "Blues Festivals in Europe and the USA — SlowBlues", description: "The blues festivals worth packing a bag for — from Notodden, Mandal and Skånevik to Chicago, Memphis and Helena, Arkansas." },
      no: { title: "Bluesfestivaler i Norge, Europa og USA — SlowBlues", description: "Bluesfestivalene det er verdt å pakke kofferten for, fra Notodden, Mandal og Skånevik til Chicago, Memphis og Helena i Arkansas." },
      sv: { title: "Bluesfestivaler i Europa och USA — SlowBlues", description: "Bluesfestivalerna som är värda att packa väskan för, från Notodden, Mandal och Skånevik till Chicago, Memphis och Helena i Arkansas." },
      de: { title: "Bluesfestivals in Europa und den USA — SlowBlues", description: "Bluesfestivals, für die sich das Kofferpacken lohnt: von Notodden, Mandal und Skånevik bis Chicago, Memphis und Helena in Arkansas." },
      pl: { title: "Festiwale bluesowe w Europie i USA — SlowBlues", description: "Festiwale bluesowe, dla których warto spakować walizkę: od Notodden, Mandal i Skånevik po Chicago, Memphis i Helenę w Arkansas." },
    },
  },
  "/reviews": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Album Reviews — SlowBlues", description: "In-depth blues album reviews, written and rated by editor Kjell Mersland." },
      no: { title: "Anmeldelser av bluesplater — SlowBlues", description: "Grundige anmeldelser av bluesalbum, skrevet og vurdert av redaktør Kjell Mersland." },
      sv: { title: "Recensioner av bluesskivor — SlowBlues", description: "Grundliga recensioner av bluesalbum, skrivna och betygsatta av redaktör Kjell Mersland." },
      de: { title: "Rezensionen von Bluesalben — SlowBlues", description: "Ausführliche Rezensionen von Bluesalben, geschrieben und bewertet von Redakteur Kjell Mersland." },
      pl: { title: "Recenzje płyt bluesowych — SlowBlues", description: "Szczegółowe recenzje płyt bluesowych, napisane i ocenione przez redaktora Kjella Merslanda." },
    },
  },
  "/guides": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Guides: Styles, Songs and the 12-Bar Form — SlowBlues", description: "What is the blues, where do you start, and how does Delta blues differ from Chicago blues? Short guides with recordings to listen to." },
      no: { title: "Bluesguider: stiler, låter og 12-bar — SlowBlues", description: "Hva er blues, hvor begynner du, og hva skiller delta blues fra Chicago blues? Korte guider med opptak du kan høre på." },
      sv: { title: "Bluesguider: stilar, låtar och 12-bar — SlowBlues", description: "Vad är blues, var börjar du, och vad skiljer delta blues från Chicago blues? Korta guider med inspelningar att lyssna på." },
      de: { title: "Blues-Ratgeber: Stile, Songs und 12-bar — SlowBlues", description: "Was ist Blues, wo fängt man an, und was unterscheidet Delta Blues von Chicago Blues? Kurze Ratgeber mit Aufnahmen zum Hören." },
      pl: { title: "Przewodniki bluesowe: style, utwory i 12-bar — SlowBlues", description: "Czym jest blues, od czego zacząć i czym różni się delta blues od Chicago bluesa? Krótkie przewodniki z nagraniami do posłuchania." },
    },
  },
  "/born-this-week": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Birthdays This Week — SlowBlues", description: "Which blues artists have a birthday this week? A new list every Monday, plus every month of the year." },
      no: { title: "Bursdager i bluesen denne uka — SlowBlues", description: "Hvilke bluesartister har bursdag denne uka? Ny liste hver mandag, og alle månedene i året." },
      sv: { title: "Födelsedagar i bluesen den här veckan — SlowBlues", description: "Vilka bluesartister fyller år den här veckan? Ny lista varje måndag, och årets alla månader." },
      de: { title: "Geburtstage im Blues diese Woche — SlowBlues", description: "Welche Bluesmusiker haben diese Woche Geburtstag? Jeden Montag eine neue Liste, dazu alle Monate des Jahres." },
      pl: { title: "Bluesowe urodziny w tym tygodniu — SlowBlues", description: "Którzy artyści bluesowi mają urodziny w tym tygodniu? Nowa lista w każdy poniedziałek i wszystkie miesiące roku." },
    },
  },
  "/instruments": {
    image: IMG.guitar,
    text: {
      en: { title: "Blues Instruments: The Gear That Built the Sound — SlowBlues", description: "The guitars, harmonicas and amps that gave the blues its voice, from the National resonator to the Fender Bassman, and who played them." },
      no: { title: "Bluesinstrumenter: utstyret som skapte lyden — SlowBlues", description: "Gitarene, munnspillene og forsterkerne som ga bluesen stemme, fra National-resonatoren til Fender Bassman, og hvem som spilte på dem." },
      sv: { title: "Bluesinstrument: utrustningen som skapade ljudet — SlowBlues", description: "Gitarrerna, munspelen och förstärkarna som gav bluesen sin röst, från National-resonatorn till Fender Bassman, och vilka som spelade på dem." },
      de: { title: "Bluesinstrumente: das Equipment hinter dem Sound — SlowBlues", description: "Die Gitarren, Harps und Verstärker, die dem Blues seine Stimme gaben, von der National-Resonator bis zum Fender Bassman, und wer sie spielte." },
      pl: { title: "Instrumenty bluesowe: sprzęt, który stworzył brzmienie — SlowBlues", description: "Gitary, harmonijki i wzmacniacze, które dały bluesowi głos: od rezofonicznego Nationala po Fendera Bassmana. I kto na nich grał." },
    },
  },
  "/learn/gear": {
    image: IMG.guitar,
    text: {
      en: { title: "Blues Gear and Brands: Fender, Gibson, Hohner & More — SlowBlues", description: "The guitars, amps, harmonicas, drums and mics behind the blues sound. The people who built them, and what to look for if you want one yourself." },
      no: { title: "Bluesutstyr og merker: Fender, Gibson, Hohner og flere — SlowBlues", description: "Gitarene, forsterkerne, munnspillene, trommene og mikrofonene bak bluesen. Folkene som bygde dem, og hva du ser etter hvis du vil ha en selv." },
      sv: { title: "Bluesutrustning och märken: Fender, Gibson, Hohner — SlowBlues", description: "Gitarrerna, förstärkarna, munspelen, trummorna och mikrofonerna bakom bluesen. Människorna som byggde dem, och vad du ska titta efter om du vill ha en." },
      de: { title: "Blues-Equipment und Marken: Fender, Gibson, Hohner — SlowBlues", description: "Gitarren, Verstärker, Harps, Drums und Mikrofone hinter dem Blues. Die Menschen, die sie bauten, und worauf du achtest, wenn du selbst eins willst." },
      pl: { title: "Sprzęt bluesowy i marki: Fender, Gibson, Hohner — SlowBlues", description: "Gitary, wzmacniacze, harmonijki, bębny i mikrofony, które stoją za bluesem. Ludzie, którzy je zbudowali, i na co patrzeć, gdy chcesz mieć własne." },
    },
  },
  "/concerts": {
    image: IMG.crowd,
    text: {
      en: { title: "Concerts & Festivals — Live Blues | SlowBlues", description: "Upcoming blues concerts, tours and festivals from clubs, theatres and festival fields around the world — curated by SlowBlues." },
      no: { title: "Blueskonserter i Norge og Europa — SlowBlues", description: "Kommende blueskonserter, bluesjammer og festivaler på klubber, puber og konserthus, med dato, sted og kart. Finn neste konsert nær deg." },
      sv: { title: "Blueskonserter i Sverige och Europa — SlowBlues", description: "Kommande blueskonserter, bluesjam och festivaler på klubbar, pubar och konserthus, med datum, plats och karta. Hitta nästa konsert nära dig." },
      de: { title: "Blueskonzerte in Deutschland und Europa — SlowBlues", description: "Kommende Blueskonzerte, Bluesjams und Festivals in Clubs, Kneipen und Konzerthäusern, mit Datum, Ort und Karte. Finde das nächste Konzert in deiner Nähe." },
      pl: { title: "Koncerty bluesowe w Polsce i Europie — SlowBlues", description: "Nadchodzące koncerty bluesowe, jam session i festiwale w klubach, pubach i salach koncertowych, z datą, miejscem i mapą. Znajdź koncert blisko siebie." },
    },
  },
  "/concerts/submit": {
    image: IMG.crowd,
    text: {
      en: { title: "Submit a Blues Concert or Festival — SlowBlues", description: "Bands, clubs and festivals can list their blues concerts on SlowBlues for free. Fill in the date and place, confirm by email, and it goes on the site." },
      no: { title: "Send inn blueskonsert eller festival — SlowBlues", description: "Band, klubber og festivaler kan legge ut blueskonsertene sine gratis på SlowBlues. Fyll inn dato og sted, bekreft på e-post, så er den på siden." },
      sv: { title: "Skicka in blueskonsert eller festival — SlowBlues", description: "Band, klubbar och festivaler kan lägga ut sina blueskonserter gratis på SlowBlues. Fyll i datum och plats, bekräfta via e-post, så är den på sidan." },
      de: { title: "Blueskonzert oder Festival eintragen — SlowBlues", description: "Bands, Clubs und Festivals können ihre Blueskonzerte kostenlos bei SlowBlues eintragen. Datum und Ort ausfüllen, per E-Mail bestätigen, fertig." },
      pl: { title: "Zgłoś koncert lub festiwal bluesowy — SlowBlues", description: "Zespoły, kluby i festiwale mogą bezpłatnie dodać swoje koncerty bluesowe na SlowBlues. Podaj datę i miejsce, potwierdź e-mailem i gotowe." },
    },
  },
  "/radio": {
    image: IMG.microphone,
    text: {
      en: { title: "Blues Radio — Stations & Shows | SlowBlues", description: "Blues radio and shows from Norway, the Nordics and the rest of the world — live streams, weekly programmes and playlists." },
      no: { title: "Bluesradio: stasjoner og programmer — SlowBlues", description: "Bluesradio fra Norge, Norden og resten av verden: direktestrømmer, ukentlige programmer og spillelister, med lenke rett til lytting." },
      sv: { title: "Bluesradio: stationer och program — SlowBlues", description: "Bluesradio från Norge, Norden och resten av världen: direktströmmar, veckoprogram och spellistor, med länk direkt till lyssning." },
      de: { title: "Blues-Radio: Sender und Sendungen — SlowBlues", description: "Blues-Radio aus Norwegen, Nordeuropa und aller Welt: Livestreams, wöchentliche Sendungen und Playlists, mit direktem Link zum Hören." },
      pl: { title: "Radio bluesowe: stacje i audycje — SlowBlues", description: "Radio bluesowe z Norwegii, krajów nordyckich i całego świata: transmisje na żywo, cotygodniowe audycje i playlisty z linkiem do słuchania." },
    },
  },
  "/quiz": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Quiz: How Well Do You Know the Blues? — SlowBlues", description: "A new blues quiz every 10 days, with multiple-choice and audio rounds, straight from the SlowBlues archive." },
      no: { title: "Bluesquiz: hvor godt kan du bluesen? — SlowBlues", description: "Ny bluesquiz hver tiende dag, med flervalg og lydspørsmål rett fra SlowBlues-arkivet. Test deg selv." },
      sv: { title: "Bluesquiz: hur bra kan du bluesen? — SlowBlues", description: "Nytt bluesquiz var tionde dag, med flervalsfrågor och ljudfrågor direkt från SlowBlues-arkivet. Testa dig själv." },
      de: { title: "Blues-Quiz: Wie gut kennst du den Blues? — SlowBlues", description: "Alle zehn Tage ein neues Blues-Quiz, mit Multiple-Choice- und Hörfragen direkt aus dem SlowBlues-Archiv. Teste dich selbst." },
      pl: { title: "Quiz bluesowy: jak dobrze znasz bluesa? — SlowBlues", description: "Co dziesięć dni nowy quiz bluesowy: pytania wielokrotnego wyboru i zagadki dźwiękowe prosto z archiwum SlowBlues. Sprawdź się." },
    },
  },
  "/about": {
    image: IMG.vinyl,
    text: {
      en: { title: "About SlowBlues — An Independent Blues Archive", description: "Slow-Blues.com is an editorial archive of the blues: artist profiles, reviews and history. Published and edited by Kjell Mersland." },
      no: { title: "Om SlowBlues — et uavhengig bluesarkiv", description: "Slow-Blues.com er et redaksjonelt bluesarkiv med artistprofiler, anmeldelser og historie. Utgitt og redigert av Kjell Mersland." },
      sv: { title: "Om SlowBlues — ett oberoende bluesarkiv", description: "Slow-Blues.com är ett redaktionellt bluesarkiv med artistprofiler, recensioner och historia. Utgivet och redigerat av Kjell Mersland." },
      de: { title: "Über SlowBlues — ein unabhängiges Bluesarchiv", description: "Slow-Blues.com ist ein redaktionelles Bluesarchiv mit Künstlerporträts, Rezensionen und Geschichte. Herausgegeben und redigiert von Kjell Mersland." },
      pl: { title: "O SlowBlues — niezależne archiwum bluesa", description: "Slow-Blues.com to redakcyjne archiwum bluesa: sylwetki artystów, recenzje i historia. Wydawca i redaktor: Kjell Mersland." },
    },
  },
} satisfies Record<string, { image: string; text: Record<ArtistLocale, PageText> }>;

export function pageHead(path: keyof typeof PAGE_SEO, locale: ArtistLocale) {
  const { image, text } = PAGE_SEO[path];
  return localizedHead({ path, locale, image, ...text[locale] });
}

/** Title, description, canonical and hreflang. */
export function localizedHead({ path, locale, title, description, image, type = "website" }: PageText & {
  path: string;
  locale: ArtistLocale;
  image: string;
  type?: "website" | "article";
}) {
  const url = `${SITE}${localizedPath(path, locale)}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:locale", content: OG_LOCALE[locale] },
    ],
    links: [
      { rel: "canonical", href: url },
      ...SUPPORTED_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${localizedPath(path, l)}` })),
      { rel: "alternate", hreflang: "x-default", href: `${SITE}${localizedPath(path, "en")}` },
    ],
  };
}

/** BreadcrumbList from the home page down to the last item. */
export function breadcrumbs(locale: ArtistLocale, ...items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "SlowBlues", path: homePath(locale) }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
  };
}
