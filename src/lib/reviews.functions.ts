import { createServerFn } from "@tanstack/react-start";
import { getDB } from "@/integrations/d1/client";
import { parseJsonColumn } from "@/integrations/d1/client";
import { REVIEW_LANGUAGE_COLUMNS } from "@/lib/reviewLocales";
import { withReviewTranslations } from "@/lib/reviewTranslations.server";

const LIST_COLUMNS =
  "id,slug,artist_slug,artist_name,album_title,release_year,label,blues_style,cover_image,title_en,title_no,title_sv,title_de,verdict_en,verdict_no,verdict_sv,verdict_de,score_songwriting,score_instrumentation,score_production,total_score,published_at";

export const fetchPublishedReviews = createServerFn({ method: "GET" }).handler(async () => {
  const db = getDB();
  const { results } = await db
    .prepare(`SELECT ${LIST_COLUMNS},${REVIEW_LANGUAGE_COLUMNS} FROM blues_reviews WHERE status = 'published' ORDER BY published_at DESC LIMIT 100`)
    .all<Record<string, any>>();
  return (results ?? []).map(withReviewTranslations);
});

export const fetchPublishedReviewBySlug = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => d)
  .handler(async ({ data }) => {
    const db = getDB();
    const row = await db
      .prepare("SELECT * FROM blues_reviews WHERE slug = ? AND status = 'published'")
      .bind(data.slug)
      .first<Record<string, any>>();
    if (!row) return null;
    return { ...withReviewTranslations(row), tracks: parseJsonColumn(row.tracks, []) };
  });

/** The next reviews in the list after `slug`, starting over at the end, so that every review is linked from as many others. */
export const fetchMoreReviews = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => d)
  .handler(async ({ data }): Promise<HomeReview[]> => {
    try {
      const { results } = await getDB()
        .prepare(
          `SELECT slug,artist_name,album_title,title_en,title_no,title_sv,title_de,total_score,${REVIEW_LANGUAGE_COLUMNS} FROM blues_reviews WHERE status = 'published' ORDER BY published_at DESC, slug`,
        )
        .all<HomeReview>();
      const at = results.findIndex((r) => r.slug === data.slug);
      return [...results.slice(at + 1), ...results.slice(0, Math.max(at, 0))].slice(0, 5).map(withReviewTranslations);
    } catch (e) {
      console.error("fetchMoreReviews failed", e);
      return [];
    }
  });

export type HomeReview = {
  slug: string;
  artist_name: string;
  album_title: string;
  title_en: string | null;
  title_no: string | null;
  title_sv: string | null;
  title_de: string | null;
  title_pl?: string | null;
  total_score: number | null;
  has_no: number;
  has_sv: number;
  has_de: number;
  has_pl?: number;
};

/** The three newest reviews for the front page. An error leaves them out, it does not stop the page. */
export const fetchLatestReviews = createServerFn({ method: "GET" }).handler(async (): Promise<HomeReview[]> => {
  try {
    const { results } = await getDB()
      .prepare(
        `SELECT slug,artist_name,album_title,title_en,title_no,title_sv,title_de,total_score,${REVIEW_LANGUAGE_COLUMNS} FROM blues_reviews WHERE status = 'published' ORDER BY published_at DESC LIMIT 3`,
      )
      .all<HomeReview>();
    return results.map(withReviewTranslations);
  } catch (e) {
    console.error("fetchLatestReviews failed", e);
    return [];
  }
});
