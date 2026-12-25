import listings from "@/data/concertListings.json";
import { isPast, type ConcertRow } from "@/lib/concerts";

// Concerts published from content/concerts/listings.tsv (see scripts/concerts_json.py).
// A listing with the same slug as a concert in the database replaces its details.
type Listing = Omit<ConcertRow, "cover_image" | "festival_page">;

const LISTINGS = new Map((listings as Listing[]).map((l) => [l.slug, l]));

const isCancelled = (c: Listing) => c.ticket_status === "cancelled";

/** One concert by slug, from the database row (if any) and the listing (if any). */
export function withListing<T extends ConcertRow>(
  slug: string,
  row: T | null,
): T | ConcertRow | null {
  const listing = LISTINGS.get(slug);
  if (!listing) return row;
  return isCancelled(listing) ? null : { cover_image: null, ...row, ...listing };
}

/** The database's concerts together with the upcoming ones from the listings. */
export function withListings<T extends { slug: string }>(
  rows: T[],
): (T | (T & Listing) | ConcertRow)[] {
  const known = new Set(rows.map((r) => r.slug));
  return [
    ...rows
      .filter((r) => !LISTINGS.has(r.slug) || !isCancelled(LISTINGS.get(r.slug)!))
      .map((r) => ({ ...r, ...LISTINGS.get(r.slug) })),
    ...[...LISTINGS.values()]
      .filter((l) => !known.has(l.slug) && !isCancelled(l) && !isPast(l))
      .map((l): ConcertRow => ({ cover_image: null, ...l })),
  ];
}
