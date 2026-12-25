import { withListings } from "@/lib/concertListings.server";
import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getDB } from "@/integrations/d1/client";
import { LEARN_GUIDE_LOCALES, SUPPORTED_LOCALES, advertisePath, artistDetailPath, artistsListPath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { PAGE_SEO } from "@/lib/pageSeo";
import { REVIEW_LANGUAGE_COLUMNS, reviewLocales } from "@/lib/reviewLocales";
import { getCycleNumber, listPublishedCycles } from "@/lib/quiz.server";

import { SUPPORT_PAGE_ENABLED } from "@/lib/donations";
import { SHOP_ENABLED } from "@/lib/shop";
import { GUIDES } from "@/data/guides";
import { LEARN_GUIDES } from "@/data/learnGuides";
import { FESTIVAL_PAGES } from "@/data/festivalPages";
import { MONTH_SLUGS } from "@/lib/birthdays";
import { FOUNDERS } from "@/data/gearFounders";

const BASE_URL = "https://www.slow-blues.com";

type Alt = { hreflang: string; path: string };

function buildUrl(opts: {
  path: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
  alternates?: Alt[];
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
          db.prepare("SELECT slug, updated_at FROM artists ORDER BY name ASC").all<SlugRow>(),
          db.prepare(`SELECT slug, updated_at, ${REVIEW_LANGUAGE_COLUMNS} FROM blues_reviews WHERE status = 'published' ORDER BY created_at DESC`).all<SlugRow & { has_no: number; has_sv: number; has_de: number }>(),
          db.prepare("SELECT slug, updated_at FROM concerts WHERE status = 'published' AND (event_date IS NULL OR COALESCE(end_date, event_date) >= date('now')) ORDER BY event_date ASC").all<SlugRow>(),
        ]);

        const urls: string[] = [];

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
        urls.push(buildUrl({ path: "/", changefreq: "weekly", priority: "1.0", alternates: HOME_ALTS }));
        for (const p of ["/no", "/sv", "/de", "/pl"]) {
          urls.push(buildUrl({ path: p, changefreq: "weekly", priority: "1.0", alternates: HOME_ALTS }));
        }

        // Learn to Play: guitar + harmonica beginner course. Each is a
        // single URL that renders all 5 languages client-side (same model
        // as the old homepage) -- no per-locale hreflang alternates exist
        // to point at, so these get one honest entry each, same as any
        // other single-URL static page below.
        for (const p of ["/learn/play", "/learn/play/guitar", "/learn/play/harmonica"]) {
          urls.push(buildUrl({ path: p, changefreq: "monthly", priority: "0.6" }));
        }

        // Guides under /learn/instruments and /learn/play, in English and Norwegian
        for (const { path } of Object.values(LEARN_GUIDES)) {
          for (const loc of LEARN_GUIDE_LOCALES) {
            urls.push(buildUrl({ path: localizedPath(path, loc)!, changefreq: "monthly", priority: "0.8", alternates: alternatesFor(path, LEARN_GUIDE_LOCALES) }));
          }
        }

        const quizCycles = await listPublishedCycles({ data: { limit: 24 } });

        // Static, single-locale pages
        // Note: /artists is intentionally NOT listed here -- it's emitted
        // once below, with full hreflang alternates, by the artist-list loop.
        const staticPaths: Array<{ p: string; cf?: string; pr?: string }> = [
          { p: "/worldmap", cf: "monthly", pr: "0.6" },
          { p: "/radio", cf: "weekly", pr: "0.6" },
          { p: "/gallery", cf: "monthly", pr: "0.6" },
          { p: "/instruments", cf: "monthly", pr: "0.6" },
          { p: "/watch", cf: "weekly", pr: "0.6" },
          { p: "/listen", cf: "weekly", pr: "0.6" },
          { p: "/compare", cf: "monthly", pr: "0.5" },
          { p: "/learn/gear", cf: "monthly", pr: "0.7" },
          { p: "/concerts", cf: "weekly", pr: "0.7" },
          { p: "/about", cf: "monthly", pr: "0.6" },
          { p: "/about/blues-organisations", cf: "monthly", pr: "0.5" },
          ...(SHOP_ENABLED ? [{ p: "/about/merch", cf: "monthly", pr: "0.5" }] : []),
          { p: "/guestbook", cf: "weekly", pr: "0.5" },
          { p: "/contact", cf: "yearly", pr: "0.4" },
          // /quiz is noindex while the current cycle is unpublished
          ...(quizCycles.some((c) => c.cycleNumber === getCycleNumber()) ? [{ p: "/quiz", cf: "weekly", pr: "0.5" }] : []),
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

        // Pages with the same content in all five languages
        for (const p of [...Object.keys(PAGE_SEO), ...GUIDES.map((g) => `/guides/${g.slug}`), ...FESTIVAL_PAGES.map((f) => `/festivals/${f.slug}`), ...MONTH_SLUGS.map((m) => `/born-this-week/${m}`)]) {
          for (const loc of SUPPORTED_LOCALES) {
            urls.push(buildUrl({ path: localizedPath(p, loc)!, changefreq: "weekly", priority: "0.7", alternates: alternatesFor(p, SUPPORTED_LOCALES) }));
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
              changefreq: "weekly",
              priority: "0.9",
              alternates: [
                ...SUPPORTED_LOCALES.map((l) => ({ hreflang: l, path: artistsListPath(l) })),
                { hreflang: "x-default", path: artistsListPath("en") },
              ],
            }),
          );
        }

        // Artist detail per locale with hreflang + lastmod
        for (const a of artists ?? []) {
          const lastmod = a.updated_at ? new Date(a.updated_at).toISOString().slice(0, 10) : undefined;
          for (const loc of SUPPORTED_LOCALES) {
            urls.push(
              buildUrl({
                path: artistDetailPath(loc, a.slug),
                lastmod,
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


        // Gear founder profiles
        for (const id of Object.keys(FOUNDERS)) {
          urls.push(
            buildUrl({
              path: `/learn/gear/${id}`,
              changefreq: "monthly",
              priority: "0.5",
            }),
          );
        }

        // Reviews
        for (const r of reviews ?? []) {
          if (!r.slug) continue;
          const lastmod = r.updated_at ? new Date(r.updated_at).toISOString().slice(0, 10) : undefined;
          const locales = reviewLocales(r);
          for (const loc of locales) {
            urls.push(
              buildUrl({
                path: localizedPath(`/reviews/${r.slug}`, loc)!,
                lastmod,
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
          const lastmod = "updated_at" in c && c.updated_at ? new Date(c.updated_at).toISOString().slice(0, 10) : undefined;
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
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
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
