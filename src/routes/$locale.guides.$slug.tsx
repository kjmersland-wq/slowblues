import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { findGuide, guideHead } from "@/lib/guideSeo";
import { isLocale } from "@/lib/locale";
import { GuidePage } from "./guides.$slug";

// English lives unprefixed at /guides/<slug>; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/guides/$slug")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale) || !findGuide(params.slug)) throw notFound();
    if (params.locale === "en") throw redirect({ to: "/guides/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
  component: () => <GuidePage guide={findGuide(Route.useParams().slug)!} />,
  head: ({ params }) => guideHead(params.slug, isLocale(params.locale) ? params.locale : "en"),
});
