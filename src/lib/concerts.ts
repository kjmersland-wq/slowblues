import { tr, type Lang } from "@/i18n";
import { VENUE_ADDRESSES } from "@/data/venueAddresses";
import { localizedPath } from "@/lib/locale";

/** Column values are optional because the listing columns came with migration 0013. */
export type ConcertRow = {
  slug: string;
  title: string;
  artist_name: string | null;
  artist_slug: string | null;
  event_type: string | null;
  venue: string | null;
  city: string | null;
  country: string | null;
  event_date: string | null;
  end_date: string | null;
  ticket_url: string | null;
  cover_image: string | null;
  organiser?: string | null;
  start_time?: string | null;
  ticket_status?: string | null;
  source_url?: string | null;
  /** Set for a festival that has its own page at /festivals/<slug>. */
  festival_page?: string | null;
};

export const DATE_LOCALE: Record<Lang, string> = {
  no: "nb-NO",
  en: "en-GB",
  sv: "sv-SE",
  de: "de-DE",
  pl: "pl-PL",
};

const TIME_ZONES: Record<string, string> = {
  Finland: "Europe/Helsinki",
  "United Kingdom": "Europe/London",
  Ireland: "Europe/Dublin",
  Iceland: "Atlantic/Reykjavik",
};

/** Date and time where the concert is, as "YYYY-MM-DD" and "HH:MM". */
export function localNow(
  country?: string | null,
  now = new Date(),
): { date: string; time: string } {
  const timeZone = TIME_ZONES[country ?? ""] ?? "Europe/Oslo";
  const stamp = new Intl.DateTimeFormat("sv-SE", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);
  const [date, time] = stamp.split(" ");
  return { date, time };
}

/** "2027-01-31" + 1 -> "2027-02-01" */
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** The page on this site about the concert or festival. */
export function concertPath(c: Pick<ConcertRow, "slug" | "festival_page">, lang: Lang): string {
  return c.festival_page
    ? localizedPath(`/festivals/${c.festival_page}`, lang)!
    : `/concerts/${c.slug}`;
}

export function isPast(c: Pick<ConcertRow, "event_date" | "end_date" | "country">): boolean {
  const last = (c.end_date ?? c.event_date)?.slice(0, 10);
  return !!last && last < localNow(c.country).date;
}

/** A concert's day, or "5–8 August 2027" for a festival. */
export function formatConcertDays(
  c: Pick<ConcertRow, "event_date" | "end_date">,
  lang: Lang,
): string | null {
  if (!c.event_date) return null;
  if (!c.end_date || c.end_date === c.event_date) {
    return formatConcertDate(c.event_date, lang, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  const sameMonth = c.end_date.slice(0, 7) === c.event_date.slice(0, 7);
  const from = formatConcertDate(
    c.event_date,
    lang,
    sameMonth ? { day: "numeric" } : { day: "numeric", month: "long" },
  );
  return `${from} – ${formatConcertDate(c.end_date, lang, { day: "numeric", month: "long", year: "numeric" })}`;
}

/** event_date is a calendar day, so it is formatted without any time zone shift. */
export function formatConcertDate(
  date: string,
  lang: Lang,
  options: Intl.DateTimeFormatOptions,
): string {
  return new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString(DATE_LOCALE[lang], {
    ...options,
    timeZone: "UTC",
  });
}

export function countryLabel(country: string, lang: Lang): string {
  switch (country) {
    case "Norway":
      return tr(lang, { no: "Norge", en: "Norway", sv: "Norge", de: "Norwegen", pl: "Norwegia" });
    case "Sweden":
      return tr(lang, {
        no: "Sverige",
        en: "Sweden",
        sv: "Sverige",
        de: "Schweden",
        pl: "Szwecja",
      });
    case "Denmark":
      return tr(lang, { no: "Danmark", en: "Denmark", sv: "Danmark", de: "Dänemark", pl: "Dania" });
    case "Finland":
      return tr(lang, {
        no: "Finland",
        en: "Finland",
        sv: "Finland",
        de: "Finnland",
        pl: "Finlandia",
      });
    case "Iceland":
      return tr(lang, { no: "Island", en: "Iceland", sv: "Island", de: "Island", pl: "Islandia" });
    case "Germany":
      return tr(lang, {
        no: "Tyskland",
        en: "Germany",
        sv: "Tyskland",
        de: "Deutschland",
        pl: "Niemcy",
      });
    case "Poland":
      return tr(lang, { no: "Polen", en: "Poland", sv: "Polen", de: "Polen", pl: "Polska" });
    case "United Kingdom":
      return tr(lang, {
        no: "Storbritannia",
        en: "United Kingdom",
        sv: "Storbritannien",
        de: "Großbritannien",
        pl: "Wielka Brytania",
      });
    case "Ireland":
      return tr(lang, { no: "Irland", en: "Ireland", sv: "Irland", de: "Irland", pl: "Irlandia" });
    case "Austria":
      return tr(lang, {
        no: "Østerrike",
        en: "Austria",
        sv: "Österrike",
        de: "Österreich",
        pl: "Austria",
      });
    case "Switzerland":
      return tr(lang, {
        no: "Sveits",
        en: "Switzerland",
        sv: "Schweiz",
        de: "Schweiz",
        pl: "Szwajcaria",
      });
    default:
      return country;
  }
}

/** "Oslo Bluesklubb, YNG Bar & Social, Oslo", without saying the same name twice. */
export function placeLine(
  c: Pick<ConcertRow, "organiser" | "venue" | "city" | "country">,
  lang: Lang,
  withCountry = false,
): string {
  const parts = [
    c.organiser,
    c.venue,
    c.city,
    withCountry && c.country ? countryLabel(c.country, lang) : null,
  ];
  return [...new Set(parts.filter(Boolean))].join(", ");
}

/** The venue's street address, when we have it. */
export function venueAddress(c: Pick<ConcertRow, "venue" | "city">): string | null {
  return VENUE_ADDRESSES[`${c.venue}, ${c.city}`] ?? null;
}

/** Google Maps search for the place, or null when all we know is the town. */
export function mapUrl(c: Pick<ConcertRow, "venue" | "city" | "country">): string | null {
  if (!c.venue) return null;
  const query = [c.venue, venueAddress(c) ?? c.city, c.country].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function jamLabel(lang: Lang): string {
  return tr(lang, {
    no: "Bluesjam",
    en: "Blues jam",
    sv: "Bluesjam",
    de: "Bluesjam",
    pl: "Jam bluesowy",
  });
}
