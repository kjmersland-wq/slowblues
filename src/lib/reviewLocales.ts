import { localizedPath, type ArtistLocale } from "@/lib/locale";

// A review has its own URL only in the languages its text is written in.
// English is always there; Polish has no columns in blues_reviews and comes
// from src/data/reviewTranslations.json alone.
type ReviewLanguages = {
  slug: string;
  body_no?: string | null;
  body_sv?: string | null;
  body_de?: string | null;
  body_pl?: string | null;
  has_no?: number;
  has_sv?: number;
  has_de?: number;
  has_pl?: number;
};

/** Selected instead of the full texts when listing reviews. */
export const REVIEW_LANGUAGE_COLUMNS = (["no", "sv", "de"] as const)
  .map((l) => `COALESCE(body_${l}, '') <> '' AS has_${l}`)
  .join(",");

export function reviewLocales(r: ReviewLanguages): ArtistLocale[] {
  return ["en", ...(["no", "sv", "de", "pl"] as const).filter((l) => !!r[`body_${l}`] || !!r[`has_${l}`])];
}

/** The review in `locale`, or the English one when it is not translated yet. */
export function reviewPath(r: ReviewLanguages, locale: ArtistLocale): string {
  return localizedPath(`/reviews/${r.slug}`, reviewLocales(r).includes(locale) ? locale : "en")!;
}
