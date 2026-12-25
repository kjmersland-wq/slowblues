import { MONTH_SLUGS, monthName, type Birthday } from "@/lib/birthdays";
import { artistDetailPath, localizedPath, type ArtistLocale } from "@/lib/locale";

export const BORN_LABEL: Record<ArtistLocale, string> = {
  en: "Birthdays This Week",
  no: "Bursdager denne uka",
  sv: "Veckans födelsedagar",
  de: "Geburtstage der Woche",
  pl: "Urodziny w tym tygodniu",
};

export const monthPath = (month: number, locale: ArtistLocale) => localizedPath(`/born-this-week/${MONTH_SLUGS[month - 1]}`, locale)!;

// Polish needs the locative after "w", which Intl cannot give.
const POLISH_IN_MONTH = ["styczniu", "lutym", "marcu", "kwietniu", "maju", "czerwcu", "lipcu", "sierpniu", "wrześniu", "październiku", "listopadzie", "grudniu"];

export function bornInMonth(month: number, locale: ArtistLocale): string {
  const name = monthName(month, locale);
  switch (locale) {
    case "no": return `Bluesartister født i ${name.toLowerCase()}`;
    case "sv": return `Bluesartister födda i ${name.toLowerCase()}`;
    case "de": return `Bluesmusiker, geboren im ${name}`;
    case "pl": return `Artyści bluesowi urodzeni w ${POLISH_IN_MONTH[month - 1]}`;
    default: return `Blues Artists Born in ${name}`;
  }
}

export function birthdayListLd(birthdays: Birthday[], locale: ArtistLocale, path: string) {
  const site = "https://www.slow-blues.com";
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site}${path}#list`,
    numberOfItems: birthdays.length,
    itemListElement: birthdays.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, url: `${site}${artistDetailPath(locale, b.slug)}` })),
  };
}
