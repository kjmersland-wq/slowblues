import type { Festival } from "@/data/blues";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

export const festivalPath = (slug: string, locale: ArtistLocale) => localizedPath(`/festivals/${slug}`, locale)!;

const COUNTRIES: Record<string, Record<ArtistLocale, string>> = {
  Norway: { no: "Norge", en: "Norway", sv: "Norge", de: "Norwegen", pl: "Norwegia" },
  USA: { no: "USA", en: "USA", sv: "USA", de: "USA", pl: "USA" },
  France: { no: "Frankrike", en: "France", sv: "Frankrike", de: "Frankreich", pl: "Francja" },
  Netherlands: { no: "Nederland", en: "Netherlands", sv: "Nederländerna", de: "Niederlande", pl: "Holandia" },
  Portugal: { no: "Portugal", en: "Portugal", sv: "Portugal", de: "Portugal", pl: "Portugalia" },
  Poland: { no: "Polen", en: "Poland", sv: "Polen", de: "Polen", pl: "Polska" },
};

/** "🇳🇴 Norway" with the country name in the reader's language. */
export function countryIn(country: string, lang: ArtistLocale): string {
  const [flag, name] = country.split(" ");
  return `${flag} ${COUNTRIES[name]?.[lang] ?? name}`;
}

const DATE_LOCALE: Record<ArtistLocale, string> = { no: "nb-NO", en: "en-GB", sv: "sv-SE", de: "de-DE", pl: "pl-PL" };

export function monthIn(month: string, lang: ArtistLocale): string {
  const name = new Intl.DateTimeFormat(DATE_LOCALE[lang], { month: "long", timeZone: "UTC" }).format(new Date(`${month} 15, 2026 12:00 UTC`));
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** False once the announced edition is over, so an old date never shows as the next one. */
export function hasUpcomingDates(f: Festival): f is Festival & { start: string; end: string } {
  return !!f.start && !!f.end && f.end >= new Date().toISOString().slice(0, 10);
}

/** "5–8 August 2027" when the dates are announced, otherwise the usual month. */
export function festivalWhen(f: Festival, lang: ArtistLocale): string {
  if (!hasUpcomingDates(f)) return monthIn(f.month, lang);
  const format = new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  // ICU versions disagree on the spaces around the dash, which would break hydration.
  const [from, to] = format.formatRange(new Date(f.start), new Date(f.end)).split(/\s*–\s*/);
  if (!to) return from;
  return /^\d+\.?$/.test(from) ? `${from}–${to}` : `${from} – ${to}`;
}
