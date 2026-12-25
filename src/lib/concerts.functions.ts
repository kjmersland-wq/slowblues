import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { FESTIVALS, type Festival } from "@/data/blues";
import { getDB } from "@/integrations/d1/client";
import { withListings } from "@/lib/concertListings.server";
import { addDays, isPast, localNow, type ConcertRow } from "@/lib/concerts";
import { SUPPORTED_LOCALES, type ArtistLocale } from "@/lib/locale";

export type ConcertListItem = ConcertRow & { artist_img?: string | null };

// The festivals the site already has pages for are listed from there, so they
// are not entered a second time in the concerts table. Only the countries the
// concert list covers.
const COVERED = [
  "Norway",
  "Sweden",
  "Denmark",
  "Finland",
  "Iceland",
  "Germany",
  "Poland",
  "United Kingdom",
  "Ireland",
  "Austria",
  "Switzerland",
];

function fromFestival(f: Festival): ConcertRow | null {
  const country = f.country.replace(/^\S+ /, "");
  if (!f.start || !COVERED.includes(country)) return null;
  return {
    slug: f.slug ?? f.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    festival_page: f.slug ?? null,
    title: f.name,
    artist_name: null,
    artist_slug: null,
    event_type: "festival",
    venue: null,
    city: f.city,
    country,
    event_date: f.start,
    end_date: f.end ?? null,
    ticket_url: null,
    cover_image: null,
    source_url: f.url ?? null,
  };
}

const festivalRows = () =>
  FESTIVALS.map(fromFestival).filter((f): f is ConcertRow => f !== null && !isPast(f));

export const listUpcomingConcerts = createServerFn({ method: "GET" }).handler(async () => {
  const { results } = await getDB()
    .prepare(
      `SELECT c.*, a.img AS artist_img
       FROM concerts c LEFT JOIN artists a ON a.slug = c.artist_slug
       WHERE c.status = 'published'
         AND (c.event_date IS NULL OR COALESCE(c.end_date, c.event_date) >= ?)
       ORDER BY c.event_date IS NULL, c.event_date ASC, c.title ASC LIMIT 1500`,
    )
    // One day of slack for the time zones; isPast() decides per country.
    .bind(addDays(localNow().date, -1))
    .all<ConcertListItem>();
  const listed: ConcertListItem[] = withListings(results ?? []).filter((c) => !isPast(c));
  const noPhoto = listed.filter((c) => c.artist_slug && c.artist_img === undefined);
  if (noPhoto.length > 0) {
    const slugs = [...new Set(noPhoto.map((c) => c.artist_slug!))];
    const { results: artists } = await getDB()
      .prepare(`SELECT slug, img FROM artists WHERE slug IN (${slugs.map(() => "?").join(", ")})`)
      .bind(...slugs)
      .all<{ slug: string; img: string | null }>();
    const photos = new Map((artists ?? []).map((a) => [a.slug, a.img]));
    for (const c of noPhoto) c.artist_img = photos.get(c.artist_slug!) ?? null;
  }
  const concerts: ConcertListItem[] = [...listed, ...festivalRows()];
  // Undated concerts go last.
  return {
    concerts: concerts.sort(
      (a, b) =>
        (a.event_date ?? "9999").localeCompare(b.event_date ?? "9999") ||
        (a.start_time ?? "99").localeCompare(b.start_time ?? "99"),
    ),
  };
});

// The front-page reminder shows concerts from the countries where the reader's
// language is spoken, the first one before the others.
const REMINDER_COUNTRIES: Record<ArtistLocale, string[]> = {
  no: ["Norway"],
  en: ["United Kingdom", "Ireland"],
  sv: ["Sweden"],
  de: ["Germany", "Austria", "Switzerland"],
  pl: ["Poland"],
};

const REMIND_UNTIL_AFTER_START_MINUTES = 60;

function minutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export type ReminderItem = ConcertRow & { day: "today" | "tomorrow" };

export const concertsToRemember = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ lang: z.enum(SUPPORTED_LOCALES) }).parse(d))
  .handler(async ({ data }): Promise<{ concerts: ReminderItem[] }> => {
    const countries = REMINDER_COUNTRIES[data.lang];
    // The countries that share a sign also share the time.
    const now = localNow(countries[0]);
    const tomorrow = addDays(now.date, 1);
    const { results } = await getDB()
      .prepare(
        `SELECT * FROM concerts
         WHERE status = 'published' AND country IN (${countries.map(() => "?").join(", ")}) AND event_date <= ? AND COALESCE(end_date, event_date) >= ?`,
      )
      .bind(...countries, tomorrow, now.date)
      .all<ConcertRow>();
    const festivals = festivalRows().filter(
      (f) => countries.includes(f.country ?? "") && f.event_date! <= tomorrow,
    );

    const listed = withListings(results ?? []).filter(
      (c) =>
        countries.includes(c.country ?? "") &&
        !!c.event_date &&
        c.event_date <= tomorrow &&
        !isPast(c),
    );

    const concerts = [...listed, ...festivals]
      .map((c): ReminderItem => ({ ...c, day: c.event_date! <= now.date ? "today" : "tomorrow" }))
      .filter(
        (c) =>
          c.day === "tomorrow" ||
          c.event_type === "festival" ||
          !c.start_time ||
          minutes(now.time) <= minutes(c.start_time) + REMIND_UNTIL_AFTER_START_MINUTES,
      )
      // Only the first few fit on the poster: artists with a profile here go first.
      .sort(
        (a, b) =>
          a.day.localeCompare(b.day) ||
          Number(!a.artist_slug) - Number(!b.artist_slug) ||
          countries.indexOf(a.country!) - countries.indexOf(b.country!) ||
          (a.start_time ?? "99").localeCompare(b.start_time ?? "99"),
      );
    return { concerts };
  });
