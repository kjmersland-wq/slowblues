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
} satisfies Record<string, { image: string; text: Record<ArtistLocale, PageText> }>;

export function pageHead(path: keyof typeof PAGE_SEO, locale: ArtistLocale) {
  const { image, text } = PAGE_SEO[path];
  return localizedHead({ path, locale, image, ...text[locale] });
}

/** Title, description, canonical and hreflang. `locales`: the languages the page is written in, all five unless given. */
export function localizedHead({ path, locale, title, description, image, type = "website", locales = SUPPORTED_LOCALES }: PageText & {
  path: string;
  locale: ArtistLocale;
  image: string;
  type?: "website" | "article";
  locales?: readonly ArtistLocale[];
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
      ...locales.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${localizedPath(path, l)}` })),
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
