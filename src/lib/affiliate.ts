import { THALIA_ALBUMS } from "@/data/thaliaAlbums";
import type { ArtistLocale } from "@/lib/locale";

// Album links to Thalia.de. Everything about them is set here: fill in AWIN_AFFILIATE_ID once
// Awin has approved the site, and every album link becomes a tracking link.

export const THALIA_MERCHANT_ID = "14158";
export const AWIN_AFFILIATE_ID: string = "";

/** The music section of the shop. Without it the search also finds books and toys. */
const MUSIC = "&filterPATHROOT=3738";

/** Thalia's music search for the album, through Awin when AWIN_AFFILIATE_ID is filled in. */
export function getThaliaAlbumUrl(artist: string, album: string): string {
  const thaliaSearchUrl = `https://www.thalia.de/suche?sq=${encodeURIComponent(`${artist} ${album}`.trim())}${MUSIC}`;
  if (!AWIN_AFFILIATE_ID) return thaliaSearchUrl;
  return `https://www.awin1.com/cread.php?awinmid=${THALIA_MERCHANT_ID}&awinaffid=${AWIN_AFFILIATE_ID}&ued=${encodeURIComponent(thaliaSearchUrl)}`;
}

const key = (text: string) => text.toLowerCase().replace(/[’`]/g, "'").trim();
const CONFIRMED = new Set(
  Object.entries(THALIA_ALBUMS).flatMap(([artist, albums]) =>
    albums.map((album) => key(`${artist}|${album}`)),
  ),
);

/** Whether the shop is known to have the album. Albums it does not have get no link. */
export const hasThaliaAlbum = (artist: string, album: string): boolean =>
  CONFIRMED.has(key(`${artist}|${album}`));

const SONG = /^"|\((?:78\b|[^)]*\bsingles?\b)/i;
const NOTE =
  /\s*\((?:with|as|feat|EP|CD|DVD|live|compilation|box set|debut|untitled|self-titled|vols?\.|recorded|\d|"|[^)]*\bmit\b)[^)]*\)/gi;
const ROLE = /, (?:(?:co-)?producer|featured musician)(?=\))/gi;

const plainQuotes = (title: string) => title.replace(/[«»„“”]/g, '"');
const withoutBrackets = (title = "") =>
  plainQuotes(title)
    .replace(/\s*\([^)]*\)/g, "")
    .trim();

/** The title to search for, without notes such as "(EP)" or "(1961)". Null for single songs and 78s. */
export function albumTitle(title: string): string | null {
  const plain = plainQuotes(title).trim();
  if (SONG.test(plain)) return null;
  return (
    plain
      .replace(ROLE, "")
      .replace(NOTE, "")
      .replace(/\s*—\s*".*$/, "")
      .replace(/[()]/g, "")
      .trim() || null
  );
}

/**
 * The album title for each row of a discography, or null where the row is not an album.
 * Some rows describe a period or a session ("Crown Records era"). Those are translated, and album
 * titles are not, so a row that reads differently in another language has no title to search for.
 */
export function albumTitles(
  discographies: Partial<Record<ArtistLocale, { title: string }[]>>,
  locale: ArtistLocale,
): (string | null)[] {
  const rows = discographies[locale] ?? [];
  const sameRows = Object.values(discographies).filter((other) => other.length === rows.length);
  const english = discographies.en?.length === rows.length ? discographies.en : rows;
  return rows.map((row, i) =>
    sameRows.every((other) => withoutBrackets(other[i].title) === withoutBrackets(row.title))
      ? albumTitle(english[i].title ?? "")
      : null,
  );
}
