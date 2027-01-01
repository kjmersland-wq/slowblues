import { createFileRoute, Link } from "@tanstack/react-router";
import { AlbumLink } from "@/components/AlbumLink";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { dict } from "@/i18n/dict";
import { homePath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { PAGE_SEO, pageHead } from "@/lib/pageSeo";
import { reviewPath } from "@/lib/reviewLocales";
import { IMG } from "@/data/images";
import { fetchPublishedReviews } from "@/lib/reviews.functions";
import { CoverFallback } from "@/components/reviews/CoverFallback";
import { Star } from "lucide-react";

export type Review = {
  id: string;
  slug: string;
  artist_slug: string | null;
  artist_name: string;
  album_title: string;
  release_year: number | null;
  label: string | null;
  blues_style: string | null;
  cover_image: string | null;
  title_en: string | null;
  title_no: string | null;
  title_sv: string | null;
  title_de: string | null;
  title_pl?: string | null;
  verdict_en: string | null;
  verdict_no: string | null;
  verdict_sv: string | null;
  verdict_de: string | null;
  verdict_pl?: string | null;
  score_songwriting: number | null;
  score_instrumentation: number | null;
  score_production: number | null;
  total_score: number | null;
  published_at: string | null;
  has_no: number;
  has_sv: number;
  has_de: number;
  has_pl?: number;
};

export async function loadReviews() {
  return { reviews: (await fetchPublishedReviews()) as Review[] };
}

const SITE = "https://www.slow-blues.com";

export function reviewsHead(locale: ArtistLocale, reviews: Review[]) {
  const url = `${SITE}${localizedPath("/reviews", locale)}`;
  return {
    ...pageHead("/reviews", locale),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "SlowBlues", item: `${SITE}${homePath(locale)}` },
            { "@type": "ListItem", position: 2, name: dict[locale].nav.reviews, item: url },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: PAGE_SEO["/reviews"].text[locale].title,
          numberOfItems: reviews.length,
          itemListElement: reviews.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE}${reviewPath(r, locale)}`,
            name: `${r.artist_name} — ${r.album_title}`,
          })),
        }),
      },
    ],
  };
}

export const Route = createFileRoute("/reviews/")({
  component: () => <ReviewsPage reviews={Route.useLoaderData().reviews} />,
  // Server-rendered so crawlers see every review and its link in the first HTML.
  loader: loadReviews,
  head: ({ loaderData }) => reviewsHead("en", loaderData?.reviews ?? []),
});

export function ReviewsPage({ reviews }: { reviews: Review[] }) {
  const { t, lang } = useI18n();

  const pickTitle = (r: Review) =>
    r[`title_${lang}`] || r.title_en || r.album_title;
  const pickVerdict = (r: Review) =>
    r[`verdict_${lang}`] || r.verdict_en || "";

  return (
    <PageShell>
      <PageHero
        eyebrow={t.nav.reviews}
        title={t.nav.reviews}
        lead={tr(lang, {
          no: "Albumanmeldelser skrevet og vurdert av redaktør Kjell Mersland — på en skala til 10.",
          en: "Album reviews written and scored by editor Kjell Mersland — out of 10.",
          sv: "Albumrecensioner skrivna och betygsatta av redaktör Kjell Mersland — av 10.",
          de: "Album-Rezensionen, geschrieben und bewertet von Redakteur Kjell Mersland — von 10.",
          pl: "Recenzje albumów napisane i ocenione przez redaktora Kjella Merslanda — w skali do 10.",
        })}
        img={IMG.vinyl}
      />
      <section className="max-w-6xl mx-auto px-6 py-12">
        {reviews.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p>{tr(lang, { no: "Ingen anmeldelser publisert ennå.", en: "No reviews published yet.", sv: "Inga recensioner publicerade än.", de: "Noch keine Rezensionen veröffentlicht.", pl: "Nie opublikowano jeszcze żadnych recenzji." })}</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => {
              const title = pickTitle(r);
              const verdict = pickVerdict(r);
              return (
                <div key={r.id} className="flex flex-col">
                  <Link
                    to={reviewPath(r, lang) as any}
                    className="group flex flex-1 flex-col bg-card/60 border border-border rounded-lg overflow-hidden hover:border-gold/50 transition"
                  >
                    <div className="relative aspect-square overflow-hidden">
                      {r.cover_image ? (
                        <img
                          src={r.cover_image}
                          alt={`${r.artist_name} — ${r.album_title}`}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition group-hover:scale-105"
                        />
                      ) : (
                        <CoverFallback artist={r.artist_name} title={r.album_title} className="absolute inset-0 h-full w-full" />
                      )}
                      {typeof r.total_score === "number" && (
                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/80 border border-gold/50 rounded-md px-2 py-1 backdrop-blur">
                          <Star className="size-3.5 fill-gold text-gold" />
                          <span className="font-display text-sm gold-gradient-text">{r.total_score.toFixed(1)}</span>
                        </div>
                      )}
                      {r.blues_style && (
                        <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.2em] bg-black/70 border border-border rounded px-2 py-1 text-muted-foreground">
                          {r.blues_style}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 p-5 flex flex-col gap-2">
                      <div className="text-[10px] tracking-[0.25em] uppercase text-gold truncate">
                        {r.artist_name}
                      </div>
                      <h2 className="font-display text-xl text-foreground line-clamp-2">{title}</h2>
                      <div className="text-xs text-muted-foreground">
                        {r.release_year ?? ""}{r.release_year && r.label ? " · " : ""}{r.label ?? ""}
                      </div>
                      {verdict && <p className="text-sm text-foreground/80 line-clamp-2 mt-1">{verdict}</p>}

                      <div className="mt-auto pt-3 space-y-1.5">
                        <ScoreBar label={tr(lang, { no: "Låtskriving", en: "Songwriting", sv: "Låtskrivande", de: "Songwriting", pl: "Kompozycja" })} v={r.score_songwriting} />
                        <ScoreBar label={tr(lang, { no: "Fremføring", en: "Performance", sv: "Framförande", de: "Darbietung", pl: "Wykonanie" })} v={r.score_instrumentation} />
                        <ScoreBar label={tr(lang, { no: "Produksjon", en: "Production", sv: "Produktion", de: "Produktion", pl: "Produkcja" })} v={r.score_production} />
                      </div>
                    </div>
                  </Link>
                  <AlbumLink artist={r.artist_name} album={r.album_title} className="mt-2 px-5" />
                </div>
              );
            })}
        </div>
      </section>
    </PageShell>
  );
}

function ScoreBar({ label, v }: { label: string; v: number | null }) {
  if (typeof v !== "number") return null;
  return (
    <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider">
      <span className="w-20 text-muted-foreground">{label}</span>
      <div className="flex-1 h-1 bg-muted/40 rounded overflow-hidden">
        <div className="h-full bg-gradient-to-r from-gold/60 to-gold" style={{ width: `${(v / 10) * 100}%` }} />
      </div>
      <span className="w-8 text-right text-foreground/80">{v.toFixed(1)}</span>
    </div>
  );
}
