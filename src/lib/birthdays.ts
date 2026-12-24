import type { ArtistLocale } from "@/lib/locale";

export const MONTH_SLUGS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"] as const;
export type MonthSlug = (typeof MONTH_SLUGS)[number];

export type Birthday = {
  slug: string;
  /** The person, who may front a band: "Stan Webb (Chicken Shack)". */
  name: string;
  month: number;
  day: number;
  /** "1913–1983", or "c. 1894–1937" when the birth date is disputed. */
  years: string;
  short: Record<ArtistLocale, string>;
};

// Birth dates are free text in English or Norwegian: "April 26, 1886, Columbus, Georgia",
// "15 March 1974, Katherine", "24. februar 1955, Kraków" or "1945-12-08".
const MONTHS: Record<string, number> = { januar: 1, februar: 2, mars: 3, mai: 5, juni: 6, juli: 7, oktober: 10, desember: 12 };
MONTH_SLUGS.forEach((m, i) => { MONTHS[m] = i + 1; });

/** Null unless the text opens with a full date, so claimed or approximate dates are left out. */
export function parseBirthDate(raw: string | null): { year: number; month: number; day: number } | null {
  const text = raw?.trim() ?? "";
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
  if (iso) return { year: +iso[1], month: +iso[2], day: +iso[3] };
  const monthFirst = /^(\p{L}+) (\d{1,2}),? (\d{4})/u.exec(text);
  const dayFirst = /^(\d{1,2})\.? (\p{L}+) (\d{4})/u.exec(text);
  const [name, day, year] = monthFirst ? [monthFirst[1], monthFirst[2], monthFirst[3]] : dayFirst ? [dayFirst[2], dayFirst[1], dayFirst[3]] : [];
  const month = name && MONTHS[name.toLowerCase()];
  return month ? { year: +year!, month, day: +day! } : null;
}

export type BirthdayRow = {
  slug: string; name: string; born: string | null; died: string | null; short: string | null;
  short_en: string | null; short_no: string | null; short_sv: string | null; short_de: string | null; short_pl: string | null;
};

export function toBirthday(row: BirthdayRow): Birthday | null {
  const born = parseBirthDate(row.born);
  if (!born) return null;
  // Bands carry the front person's dates, with the name last: "February 3, 1946, London (Stan Webb)".
  const person = /\((\p{Lu}[\p{L}'-]+(?: \p{Lu}[\p{L}'-]+)+)\)$/u.exec(row.born!.trim())?.[1];
  const died = /\b(?:1[89]|20)\d\d\b/.exec(row.died ?? "")?.[0] ?? "";
  return {
    slug: row.slug,
    name: person ? `${person} (${row.name})` : row.name,
    month: born.month,
    day: born.day,
    years: `${/disputed|variously/i.test(row.born!) ? "c. " : ""}${born.year}–${died}`,
    // Left empty rather than shown in English when a language is missing.
    short: { en: row.short_en ?? row.short ?? "", no: row.short_no ?? "", sv: row.short_sv ?? "", de: row.short_de ?? "", pl: row.short_pl ?? "" },
  };
}

export type Day = { month: number; day: number };

/** Monday to Sunday of the current week in Oslo, the site's home time zone. */
export function weekDays(now: Date): Day[] {
  const [year, month, day] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Oslo", year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number);
  const today = new Date(Date.UTC(year, month - 1, day));
  const sinceMonday = (today.getUTCDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.UTC(year, month - 1, day - sinceMonday + i));
    return { month: d.getUTCMonth() + 1, day: d.getUTCDate() };
  });
}

/** Birthdays this week, or the first ones after it when the week has none. */
export function bornThisWeek(all: Birthday[], days: Day[]): { birthdays: Birthday[]; upcoming: boolean } {
  const birthdays = days.flatMap((d) => all.filter((b) => b.month === d.month && b.day === d.day));
  if (birthdays.length || !all.length) return { birthdays, upcoming: false };
  const order = (d: Day) => d.month * 100 + d.day;
  const sorted = [...all].sort((a, b) => order(a) - order(b));
  const next = sorted.find((b) => order(b) > order(days[6])) ?? sorted[0];
  return { birthdays: sorted.filter((b) => order(b) === order(next)), upcoming: true };
}

const DATE_LOCALE: Record<ArtistLocale, string> = { no: "nb-NO", en: "en-GB", sv: "sv-SE", de: "de-DE", pl: "pl-PL" };

export function dayIn({ month, day }: Day, lang: ArtistLocale): string {
  // 2024 is a leap year, so 29 February works too.
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2024, month - 1, day)));
}

export function monthName(month: number, lang: ArtistLocale): string {
  const name = new Intl.DateTimeFormat(DATE_LOCALE[lang], { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2024, month - 1, 1)));
  return name.charAt(0).toUpperCase() + name.slice(1);
}
