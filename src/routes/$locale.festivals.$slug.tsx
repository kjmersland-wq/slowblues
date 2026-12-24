import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { FestivalPage, festivalHead, findFestival } from "./festivals.$slug";

// English lives unprefixed at /festivals/<slug>; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/festivals/$slug")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale) || !findFestival(params.slug)) throw notFound();
    if (params.locale === "en") throw redirect({ to: "/festivals/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
  component: () => <FestivalPage slug={Route.useParams().slug} />,
  head: ({ params }) => festivalHead(params.slug, isLocale(params.locale) ? params.locale : "en"),
});
