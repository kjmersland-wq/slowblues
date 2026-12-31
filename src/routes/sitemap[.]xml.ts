import { withListings } from "@/lib/concertListings.server";
import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getDB } from "@/integrations/d1/client";
import { SUPPORTED_LOCALES, advertisePath, artistDetailPath, artistsListPath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { resolveArtistImage } from "@/lib/artistImageMap";
import { PAGE_SEO } from "@/lib/pageSeo";
import { REVIEW_LANGUAGE_COLUMNS, reviewLocales } from "@/lib/reviewLocales";
import { withReviewTranslations } from "@/lib/reviewTranslations.server";
import { getCycleNumber, listPublishedCycles } from "@/lib/quiz.server";

import { SUPPORT_PAGE_ENABLED } from "@/lib/donations";
import { SHOP_ENABLED } from "@/lib/shop";
import { ARTIST_COUNTRIES, countryPath } from "@/data/artistCountries";
import { BOOKS, bookCover } from "@/data/books";
import { GUIDES } from "@/data/guides";
import { LEARN_GUIDES } from "@/data/learnGuides";
import { FESTIVAL_PAGES } from "@/data/festivalPages";
import { MONTH_SLUGS } from "@/lib/birthdays";
import { FOUNDERS } from "@/data/gearFounders";

const BASE_URL = "https://www.slow-blues.com";

type Alt = { hreflang: string; path: string };

const xmlEscape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function imageUrl(src: string | null | undefined): string | null {
  const image = resolveArtistImage(src);
  return image?.startsWith("/") ? `${BASE_URL}${image}` : image;
}

const day = (updated: string | null | undefined) => (updated ? new Date(updated).toISOString().slice(0, 10) : undefined);

/** The day the newest of the rows was changed. */
const newest = (rows: { updated_at?: string | null }[]) => rows.map((r) => day(r.updated_at)).filter((d) => d !== undefined).sort().pop();

function buildUrl(opts: {
  path: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
  alternates?: Alt[];
  /** Picture on the page, for Google Images. */
  image?: string | null;
}): string {
  const lines: string[] = [`  <url>`, `    <loc>${BASE_URL}${opts.path}</loc>`];
  if (opts.lastmod) lines.push(`    <lastmod>${opts.lastmod}</lastmod>`);
  if (opts.changefreq) lines.push(`    <changefreq>${opts.changefreq}</changefreq>`);
  if (opts.priority) lines.push(`    <priority>${opts.priority}</priority>`);
  if (opts.alternates && opts.alternates.length) {
    for (const a of opts.alternates) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${BASE_URL}${a.path}" />`);
    }
  }
  if (opts.image) lines.push(`    <image:image><image:loc>${xmlEscape(opts.image)}</image:loc></image:image>`);
  lines.push(`  </url>`);
  return lines.join("\n");
}

function alternatesFor(path: string, locales: readonly ArtistLocale[]): Alt[] {
  return [
    ...locales.map((l) => ({ hreflang: l as string, path: localizedPath(path, l)! })),
    { hreflang: "x-default", path: localizedPath(path, "en")! },
  ];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const db = getDB();
        type SlugRow = { slug: string; updated_at: string | null };
        const [{ results: artists }, { results: reviews }, { results: concerts }] = await Promise.all([
          db.prepare("SELECT slug, updated_at, img, country FROM artists ORDER BY name ASC").all<SlugRow & { img: string | null; country: string | null }>(),
          db.prepare(`SELECT slug, updated_at, cover_image, ${REVIEW_LANGUAGE_COLUMNS} FROM blues_reviews WHERE status = 'published' ORDER BY created_at DESC`).all<SlugRow & { cover_image: string | null; has_no: number; has_sv: number; has_de: number }>(),
          db.prepare("SELECT slug, updated_at FROM concerts WHERE status = 'published' AND (event_date IS NULL OR COALESCE(end_date, event_date) >= date('now')) ORDER BY event_date ASC").all<SlugRow>(),
        ]);

        const urls: string[] = [];
        // Lists change when one of their entries does. Pages without a known date get no lastmod.
        const artistsChanged = newest(artists ?? []);
        const reviewsChanged = newest(reviews ?? []);
        const LIST_CHANGED: Record<string, string | undefined> = {
          "/books": BOOKS.map((b) => b.updated).sort().pop(),
          "/reviews": reviewsChanged,
          "/concerts": newest(concerts ?? []),
          "/born-this-week": artistsChanged,
        };

        // Home: English lives unprefixed at "/"; the other four locales now
        // have real documents at /no, /sv, /de, /pl (see $locale.index.tsx,
        // which reuses the same Home component). Each gets its own <url>
        // entry below, all five cross-referencing each other via hreflang.
        const HOME_ALTS = [
          { hreflang: "en", path: "/" },
          { hreflang: "no", path: "/no" },
          { hreflang: "sv", path: "/sv" },
          { hreflang: "de", path: "/de" },
          { hreflang: "pl", path: "/pl" },
          { hreflang: "x-default", path: "/" },
        ];
        urls.push(buildUrl({ path: "/", lastmod: newest([...(artists ?? []), ...(reviews ?? [])]), changefreq: "weekly", priority: "1.0", alternates: HOME_ALTS }));
        for (const p of ["/no", "/sv", "/de", "/pl"]) {
          urls.push(buildUrl({ path: p, lastmod: newest([...(artists ?? []), ...(reviews ?? [])]), changefreq: "weekly", priority: "1.0", alternates: HOME_ALTS }));
        }

        // Guides under /learn/instruments and /learn/play
        for (const { path } of Object.values(LEARN_GUIDES)) {
          for (const loc of SUPPORTED_LOCALES) {
            urls.push(buildUrl({ path: localizedPath(path, loc)!, changefreq: "monthly", priority: "0.8", alternates: alternatesFor(path, SUPPORTED_LOCALES) }));
          }
        }

        const quizCycles = await listPublishedCycles({ data: { limit: 24 } });

        // Static, single-locale pages
        // Note: /artists is intentionally NOT listed here -- it's emitted
        // once below, with full hreflang alternates, by the artist-list loop.
        const staticPaths: Array<{ p: string; cf?: string; pr?: string }> = [
          ...(SHOP_ENABLED ? [{ p: "/about/merch", cf: "monthly", pr: "0.5" }] : []),
          { p: "/guestbook", cf: "weekly", pr: "0.5" },
          { p: "/contact", cf: "yearly", pr: "0.4" },
          { p: "/quiz/archive", cf: "monthly", pr: "0.4" },
          { p: "/updates", cf: "weekly", pr: "0.4" },
          { p: "/accessibility", cf: "yearly", pr: "0.3" },
          { p: "/privacy", cf: "yearly", pr: "0.3" },
          { p: "/cookies", cf: "yearly", pr: "0.3" },
          { p: "/terms", cf: "yearly", pr: "0.3" },
          { p: "/gdpr", cf: "yearly", pr: "0.3" },
          { p: "/copyright", cf: "yearly", pr: "0.3" },
          { p: "/disclaimer", cf: "yearly", pr: "0.3" },
        ];
        for (const s of staticPaths) {
          urls.push(buildUrl({ path: s.p, changefreq: s.cf, priority: s.pr }));
        }

        for (const c of quizCycles) {
          urls.push(buildUrl({ path: `/quiz/cycle/${c.cycleKey}`, changefreq: "yearly", priority: "0.3" }));
        }

        // /support: English at /support, the other four at /no|sv|de|pl/support, all cross-referencing via hreflang
        const SUPPORT_ALTS = [
          { hreflang: "en", path: "/support" },
          { hreflang: "no", path: "/no/support" },
          { hreflang: "sv", path: "/sv/support" },
          { hreflang: "de", path: "/de/support" },
          { hreflang: "pl", path: "/pl/support" },
          { hreflang: "x-default", path: "/support" },
        ];
        for (const p of SUPPORT_PAGE_ENABLED ? ["/support", "/no/support", "/sv/support", "/de/support", "/pl/support"] : []) {
          urls.push(buildUrl({ path: p, changefreq: "monthly", priority: "0.5", alternates: SUPPORT_ALTS }));
        }

        for (const b of BOOKS) {
          const path = `/books/${b.slug}`;
          for (const loc of SUPPORTED_LOCALES) {
            urls.push(buildUrl({ path: localizedPath(path, loc)!, lastmod: b.updated, changefreq: "monthly", priority: "0.8", alternates: alternatesFor(path, SUPPORTED_LOCALES), image: `${BASE_URL}${bookCover(b, loc)}` }));
          }
        }

        // Pages with the same content in all five languages.
        // /quiz is noindex while the current cycle is unpublished.
        const quizPublished = quizCycles.some((c) => c.cycleNumber === getCycleNumber());
        for (const p of [...Object.keys(PAGE_SEO).filter((p) => p !== "/quiz" || quizPublished), ...GUIDES.map((g) => `/guides/${g.slug}`), ...FESTIVAL_PAGES.map((f) => `/festivals/${f.slug}`), ...MONTH_SLUGS.map((m) => `/born-this-week/${m}`), ...Object.keys(FOUNDERS).map((id) => `/learn/gear/${id}`)]) {
          for (const loc of SUPPORTED_LOCALES) {
            urls.push(buildUrl({ path: localizedPath(p, loc)!, lastmod: LIST_CHANGED[p], changefreq: "weekly", priority: "0.7", alternates: alternatesFor(p, SUPPORTED_LOCALES) }));
          }
        }

        // /about/advertise has $locale variants → declare hreflang alternates
        for (const loc of SUPPORTED_LOCALES) {
          urls.push(
            buildUrl({
              path: advertisePath(loc),
              changefreq: "monthly",
              priority: "0.5",
              alternates: [
                ...SUPPORTED_LOCALES.map((l) => ({
                  hreflang: l,
                  path: advertisePath(l),
                })),
                { hreflang: "x-default", path: "/about/advertise" },
              ],
            }),
          );
        }

        // Artist list per locale with hreflang
        for (const loc of SUPPORTED_LOCALES) {
          urls.push(
            buildUrl({
              path: artistsListPath(loc),
              lastmod: artistsChanged,
              changefreq: "weekly",
              priority: "0.9",
              alternates: [
                ...SUPPORTED_LOCALES.map((l) => ({ hreflang: l, path: artistsListPath(l) })),
                { hreflang: "x-default", path: artistsListPath("en") },
              ],
            }),
          );
        }

        // The artists of one country
        for (const c of ARTIST_COUNTRIES) {
          const path = countryPath(c.slug);
          const lastmod = newest((artists ?? []).filter((a) => a.country === c.country));
          for (const loc of SUPPORTED_LOCALES) {
            urls.push(buildUrl({ path: localizedPath(path, loc)!, lastmod, changefreq: "weekly", priority: "0.8", alternates: alternatesFor(path, SUPPORTED_LOCALES) }));
          }
        }

        // Artist detail per locale with hreflang + lastmod
        for (const a of artists ?? []) {
          const lastmod = day(a.updated_at);
          const image = imageUrl(a.img);
          for (const loc of SUPPORTED_LOCALES) {
            urls.push(
              buildUrl({
                path: artistDetailPath(loc, a.slug),
                lastmod,
                image,
                changefreq: "monthly",
                priority: "0.7",
                alternates: [
                  ...SUPPORTED_LOCALES.map((l) => ({ hreflang: l, path: artistDetailPath(l, a.slug) })),
                  { hreflang: "x-default", path: artistDetailPath("en", a.slug) },
                ],
              }),
            );
          }
        }

        // Reviews
        for (const r of reviews ?? []) {
          if (!r.slug) continue;
          const lastmod = day(r.updated_at);
          const locales = reviewLocales(withReviewTranslations(r));
          for (const loc of locales) {
            urls.push(
              buildUrl({
                path: localizedPath(`/reviews/${r.slug}`, loc)!,
                lastmod,
                image: imageUrl(r.cover_image),
                changefreq: "monthly",
                priority: "0.6",
                alternates: locales.length > 1 ? alternatesFor(`/reviews/${r.slug}`, locales) : undefined,
              }),
            );
          }
        }

        // Concerts
        for (const c of withListings<SlugRow>(concerts ?? [])) {
          if (!c.slug) continue;
          const lastmod = "updated_at" in c ? day(c.updated_at) : undefined;
          urls.push(
            buildUrl({
              path: `/concerts/${c.slug}`,
              lastmod,
              changefreq: "weekly",
              priority: "0.6",
            }),
          );
        }

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
