import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ArtistDetailView } from "@/components/artists/ArtistDetailView";
import { similarGear } from "@/data/similarGear";
import { artistPhotoTerms } from "@/lib/artistPhotoTerms";
import { artistShareCard } from "@/lib/artistShareCards";
import { resolveArtistImage } from "@/lib/artistImageMap";
import { buildArtistJsonLd, buildBreadcrumb } from "@/lib/artistJsonLd";
import { pickLang, pickLangJsonb, type Lang, type ArtistRecord } from "@/lib/artists";
import { SUPPORTED_LOCALES, artistDetailPath, DEFAULT_LOCALE, type ArtistLocale } from "@/lib/locale";
import { loadArtistForHead } from "@/lib/artistHead.functions";
import { artistDescription, fallbackArtistTitle, redirectOldArtistUrl } from "@/lib/artistSeo";
import { fitTitle } from "@/lib/seoText";

export const LOCALE: Lang = DEFAULT_LOCALE;
const SITE = "https://www.slow-blues.com";

// Generic, tone-matched fallback used only when an artist has no custom
// seo_title_<locale> / seo_description_<locale> set in the DB yet.
const BLUES_ARTIST_LABEL: Record<Lang, string> = {
  no: "blues-artist",
  en: "blues artist",
  sv: "blues-artist",
  de: "Blues-Künstler",
  pl: "artysta blues",
};
const FALLBACK_DESC: Record<Lang, (name: string) => string> = {
  no: (name) => `${name} på SlowBlues — historien, platene og lyden som holder tradisjonen levende.`,
  en: (name) => `${name} on SlowBlues — the story, the records and the sound that keep the tradition alive.`,
  sv: (name) => `${name} på SlowBlues — historien, skivorna och ljudet som håller traditionen vid liv.`,
  de: (name) => `${name} auf SlowBlues — die Geschichte, die Platten und der Sound, der die Tradition am Leben hält.`,
  pl: (name) => `${name} na SlowBlues — historia, płyty i brzmienie, które podtrzymuje tę tradycję przy życiu.`,
};

export const Route = createFileRoute("/artists/$slug")({
  beforeLoad: ({ params }) => redirectOldArtistUrl(params.slug, LOCALE),
  component: Page,
  loader: ({ params }) => loadArtistOr404(params.slug),
  notFoundComponent: () => <ArtistNotFound locale={LOCALE} />,
  head: ({ params, loaderData }) => buildHead(params.slug, loaderData?.artist ?? null, LOCALE),
});

// An unknown slug must answer 404, not 200 with a "not found" text (a soft 404).
export async function loadArtistOr404(slug: string) {
  const data = await loadArtistForHead({ data: { slug } });
  if (!data.artist) throw notFound();
  return data;
}

export function ArtistNotFound({ locale }: { locale: ArtistLocale }) {
  return <PageShell><ArtistDetailView slug="" locale={locale} initial={null} /></PageShell>;
}

function Page() {
  const { slug } = Route.useParams();
  const { artist, ...links } = Route.useLoaderData();
  return <PageShell shopLinks={similarGear(slug).length > 0}><ArtistDetailView slug={slug} locale={LOCALE} initial={artist} {...links} /></PageShell>;
}

export function buildHead(slug: string, a: ArtistRecord | null, locale: Lang) {
  const canonical = `${SITE}${artistDetailPath(locale, slug)}`;
  if (!a) {
    const fallbackTitle = `${slug} — ${BLUES_ARTIST_LABEL[locale]} | SlowBlues`;
    const fallbackDesc = FALLBACK_DESC[locale](slug);
    return {
      meta: [
        { title: fallbackTitle },
        { name: "description", content: fallbackDesc },
        { property: "og:title", content: fallbackTitle },
        { property: "og:description", content: fallbackDesc },
        { property: "og:url", content: canonical },
        { property: "og:type", content: "profile" },
      ],
      links: [
        { rel: "canonical", href: canonical },
        ...SUPPORTED_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${artistDetailPath(l, slug)}` })),
        { rel: "alternate", hreflang: "x-default", href: `${SITE}${artistDetailPath("en", slug)}` },
      ],
    };
  }

  const ownTitle = pickLang(a as any, locale, "seo_title");
  const title = ownTitle
    ? fitTitle(ownTitle)
    : fallbackArtistTitle(a.name, locale, { albums: pickLangJsonb(a, locale, "discography").length > 0, videos: a.youtube_video_ids.length + a.videos.length > 0 });
  const rawDesc =
    pickLang(a as any, locale, "seo_description") ??
    pickLang(a as any, locale, "short") ??
    a.short ??
    FALLBACK_DESC[locale](a.name);
  const description = artistDescription(rawDesc, a.name, locale);
  // resolveArtistImage() returns a root-relative path for bundled assets
  // (e.g. "/assets/xxx.jpg") -- og:image and JSON-LD `image` must be a fully
  // qualified URL for Meta/Facebook's scraper to actually fetch it, so
  // absolutize anything that isn't already http(s).
  const rawHeroImg = a.og_image ?? resolveArtistImage(a.img) ?? null;
  const heroImg = rawHeroImg && !/^https?:\/\//.test(rawHeroImg) ? `${SITE}${rawHeroImg}` : rawHeroImg;
  const jsonLd = buildArtistJsonLd(a as any, canonical, heroImg, locale);
  const breadcrumb = buildBreadcrumb(a as any, locale);
  const shareCard = artistShareCard(slug);
  const wholePhoto = heroImg ? artistPhotoTerms(slug)?.shareImage : null;
  const shareImg = wholePhoto ? `${SITE}${wholePhoto}` : (heroImg ?? (shareCard ? `${SITE}${shareCard}` : null));

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:type", content: "profile" },
      ...(shareImg ? [{ property: "og:image", content: shareImg }, { name: "twitter:image", content: shareImg }] : []),
      { name: "twitter:card", content: shareImg ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: canonical },
      ...SUPPORTED_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${artistDetailPath(l, slug)}` })),
      { rel: "alternate", hreflang: "x-default", href: `${SITE}${artistDetailPath("en", slug)}` },
    ],
    scripts: [
      ...jsonLd.map((node) => ({ type: "application/ld+json", children: JSON.stringify(node) })),
      { type: "application/ld+json", children: JSON.stringify(breadcrumb) },
    ],
  };
}
