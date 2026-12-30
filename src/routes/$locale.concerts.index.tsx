import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { listUpcomingConcerts } from "@/lib/concerts.functions";
import { ConcertsList, concertsHead } from "./concerts.index";

// English lives unprefixed at /concerts; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/concerts/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/concerts", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: () => listUpcomingConcerts(),
  component: () => <ConcertsList concerts={Route.useLoaderData().concerts} />,
  head: ({ params, loaderData }) => concertsHead(isLocale(params.locale) ? params.locale : "en", loaderData?.concerts ?? []),
});
