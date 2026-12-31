import { createFileRoute } from "@tanstack/react-router";
import { ArtistCountryPage, artistCountryHead, loadArtistCountry } from "@/components/artists/ArtistCountryPage";
import { DEFAULT_LOCALE } from "@/lib/locale";

export const Route = createFileRoute("/artists/country/$country")({
  loader: ({ params }) => loadArtistCountry(params.country),
  head: ({ loaderData }) => (loaderData ? artistCountryHead(loaderData, DEFAULT_LOCALE) : {}),
  component: () => <ArtistCountryPage data={Route.useLoaderData()} locale={DEFAULT_LOCALE} />,
});
