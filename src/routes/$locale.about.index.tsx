import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { fetchArtistStats } from "@/lib/artists";
import { pageHead } from "@/lib/pageSeo";
import { AboutPage } from "./about.index";

// English lives unprefixed at /about; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/about/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/about", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: () => fetchArtistStats(),
  component: () => <AboutPage artistCount={Route.useLoaderData().artistCount} />,
  head: ({ params }) => pageHead("/about", isLocale(params.locale) ? params.locale : "en"),
});
