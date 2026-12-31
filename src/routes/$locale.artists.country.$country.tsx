import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ArtistCountryPage, artistCountryHead, loadArtistCountry } from "@/components/artists/ArtistCountryPage";
import { countryPath } from "@/data/artistCountries";
import { isLocale, type ArtistLocale } from "@/lib/locale";

export const Route = createFileRoute("/$locale/artists/country/$country")({
  beforeLoad: ({ params }) => {
    if (params.locale === "no") throw redirect({ href: countryPath(params.country), statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: ({ params }) => loadArtistCountry(params.country),
  head: ({ params, loaderData }) => (loaderData ? artistCountryHead(loaderData, params.locale as ArtistLocale) : {}),
  component: Page,
});

function Page() {
  return <ArtistCountryPage data={Route.useLoaderData()} locale={Route.useParams().locale as ArtistLocale} />;
}
