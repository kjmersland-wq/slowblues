import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { homeHead } from "@/lib/homeSeo";
import { fetchArtistStats, fetchSearchedArtists, fetchVoiceArtists } from "@/lib/artists";
import { hasPublishedQuizCycle } from "@/lib/quiz.server";
import { Home } from "./index";

// English lives unprefixed at "/" (see routes/index.tsx), so /en redirects there
// instead of creating a second, duplicate English document.
export const Route = createFileRoute("/$locale/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: () => {
    const stats = Route.useLoaderData();
    return <Home stats={stats} />;
  },
  loader: async () => ({ ...(await fetchArtistStats()), voices: await fetchVoiceArtists(), searched: await fetchSearchedArtists(), hasQuiz: await hasPublishedQuizCycle() }),
  head: ({ params, loaderData }) => homeHead(isLocale(params.locale) ? params.locale : "en", loaderData?.artistCount),
});
