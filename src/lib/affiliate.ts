import { JPC_ALBUMS } from "@/data/jpcAlbums";
import type { ArtistLocale } from "@/lib/locale";

// Album links to jpc.de. Everything about them is set here: once jpc has approved the site, fill in
// JPC_PARTNER_QUERY with the tracking part of the partner link they give, such as "name=value".

export const JPC_PARTNER_QUERY: string = "";

const key = (artist: string, album: string) =>
  `${artist}|${album}`.toLowerCase().replace(/[’`]/g, "'").trim();
const RELEASES = new Map(
  Object.entries(JPC_ALBUMS).flatMap(([artist, albums]) =>
    Object.entries(albums).map(([album, path]) => [key(artist, album), path] as const),
  ),
);

/** The page of the album at jpc. Null when jpc is not known to have it, and then there is no link. */
export function getJpcAlbumUrl(artist: string, album: string): string | null {
  const path = RELEASES.get(key(artist, album));
  if (!path) return null;
  return `https://www.jpc.de/jpcng/${path}${JPC_PARTNER_QUERY && `?${JPC_PARTNER_QUERY}`}`;
}

const SONG = /^"|\((?:78\b|[^)]*\bsingles?\b)/i;
const NOTE =
  /\s*\((?:with|as|feat|EP|CD|DVD|live|compilation|box set|debut|untitled|self-titled|vols?\.|recorded|\d|"|[^)]*\bmit\b)[^)]*\)/gi;
const ROLE = /, (?:(?:co-)?producer|featured musician)(?=\))/gi;

const plainQuotes = (title: string) => title.replace(/[«»„“”]/g, '"');
const withoutBrackets = (title = "") =>
  plainQuotes(title)
    .replace(/\s*\([^)]*\)/g, "")
    .trim();

/** The title to look up, without notes such as "(EP)" or "(1961)". Null for single songs and 78s. */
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
