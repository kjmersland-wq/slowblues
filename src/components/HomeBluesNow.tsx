import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import { AlbumLink } from "@/components/AlbumLink";
import { useI18n, tr } from "@/i18n";
import { concertPath, formatConcertDate, placeLine } from "@/lib/concerts";
import type { HomeConcert } from "@/lib/concerts.functions";
import { localizedPath } from "@/lib/locale";
import { reviewPath } from "@/lib/reviewLocales";
import type { HomeReview } from "@/lib/reviews.functions";

const ROW = "group flex items-start gap-4 bg-card/60 border border-border rounded-lg p-5 hover:border-gold/60 transition";
const ALL = "mt-6 inline-flex items-center gap-2 text-gold hover:gap-3 transition-all";

/** Front page: the newest reviews and the next concerts near the reader. No covers, since most load from YouTube. */
export function HomeBluesNow({ reviews, concerts }: { reviews: HomeReview[]; concerts: HomeConcert[] }) {
  const { lang } = useI18n();
  if (reviews.length === 0 && concerts.length === 0) return null;

  const reviewTitle = (r: HomeReview) => r[`title_${lang}`] || r.title_en || r.album_title;
  const day = (c: HomeConcert) => formatConcertDate(c.event_date!, lang, { day: "numeric" });
  const month = (c: HomeConcert) => formatConcertDate(c.event_date!, lang, { month: "short" }).replace(".", "");

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <div className="text-xs tracking-[0.3em] text-gold uppercase mb-3">
          {tr(lang, { no: "Plater og scener", en: "Records and stages", sv: "Skivor och scener", de: "Platten und Bühnen", pl: "Płyty i sceny" })}
        </div>
        <h2 className="font-display text-5xl">
          {tr(lang, { no: "Bluesen i dag", en: "The blues today", sv: "Bluesen i dag", de: "Der Blues heute", pl: "Blues dzisiaj" })}
        </h2>
      </div>
      <div className={`grid gap-10 ${reviews.length > 0 && concerts.length > 0 ? "lg:grid-cols-2" : "max-w-3xl mx-auto"}`}>
        {reviews.length > 0 && (
          <div>
            <h3 className="font-display text-2xl mb-5">
              {tr(lang, { no: "Siste anmeldelser", en: "Latest reviews", sv: "Senaste recensionerna", de: "Neueste Rezensionen", pl: "Najnowsze recenzje" })}
            </h3>
            <div className="space-y-3">
              {reviews.map((r) => (
                <div key={r.slug}>
                  <Link to={reviewPath(r, lang) as any} className={ROW}>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-gold mb-1">{r.artist_name} · {r.album_title}</div>
                      <div className="font-display text-lg leading-snug">{reviewTitle(r)}</div>
                    </div>
                    {typeof r.total_score === "number" && (
                      <span className="shrink-0 inline-flex items-center gap-1 text-sm text-gold">
                        <Star className="size-3.5 fill-gold" aria-hidden="true" /> {r.total_score.toFixed(1)}
                      </span>
                    )}
                  </Link>
                  <AlbumLink artist={r.artist_name} album={r.album_title} className="mt-1.5 block px-5" />
                </div>
              ))}
            </div>
            <Link to={localizedPath("/reviews", lang) as any} className={ALL}>
              {tr(lang, { no: "Alle anmeldelser", en: "All reviews", sv: "Alla recensioner", de: "Alle Rezensionen", pl: "Wszystkie recenzje" })} <ArrowRight className="size-4" />
            </Link>
          </div>
        )}
        {concerts.length > 0 && (
          <div>
            <h3 className="font-display text-2xl mb-5">
              {tr(lang, { no: "Neste konserter", en: "Next concerts", sv: "Nästa konserter", de: "Nächste Konzerte", pl: "Najbliższe koncerty" })}
            </h3>
            <div className="space-y-3">
              {concerts.map((c) => (
                <Link key={c.slug} to={concertPath(c, lang) as any} className={ROW}>
                  <div className="w-12 shrink-0 text-center">
                    <div className="font-display text-2xl leading-none text-gold">{day(c)}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{month(c)}</div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-lg leading-snug">{c.artist_name ?? c.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {[placeLine(c, lang), c.start_time].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <Link to={localizedPath("/concerts", lang) as any} className={ALL}>
              {tr(lang, { no: "Alle konserter", en: "All concerts", sv: "Alla konserter", de: "Alle Konzerte", pl: "Wszystkie koncerty" })} <ArrowRight className="size-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
