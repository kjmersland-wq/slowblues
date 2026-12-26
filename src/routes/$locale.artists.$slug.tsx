import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ArtistDetailView } from "@/components/artists/ArtistDetailView";
import { similarGear } from "@/data/similarGear";
import { isLocale, type ArtistLocale } from "@/lib/locale";
import { redirectOldArtistUrl } from "@/lib/artistSeo";
import { ArtistNotFound, buildHead, loadArtistOr404 } from "./artists.$slug";

export const Route = createFileRoute("/$locale/artists/$slug")({
  beforeLoad: ({ params }) => {
    if (params.locale === "no") throw redirect({ to: "/artists/$slug", params: { slug: params.slug }, statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
    redirectOldArtistUrl(params.slug, params.locale);
  },
  loader: ({ params }) => loadArtistOr404(params.slug),
  notFoundComponent: LocalizedNotFound,
  component: Page,
  head: ({ params, loaderData }) => {
    const locale = (isLocale(params.locale) ? params.locale : "en") as ArtistLocale;
    return buildHead(params.slug, loaderData?.artist ?? null, locale);
  },
});

function LocalizedNotFound() {
  const { locale } = Route.useParams();
  return <ArtistNotFound locale={isLocale(locale) ? locale : "en"} />;
}

function Page() {
  const { slug, locale } = Route.useParams();
  const { artist, ...links } = Route.useLoaderData();
  const loc = (isLocale(locale) ? locale : "en") as ArtistLocale;
  return <PageShell shopLinks={similarGear(slug).length > 0}><ArtistDetailView slug={slug} locale={loc} initial={artist} {...links} /></PageShell>;
}
