import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { FestivalsPage, festivalsHead } from "./festivals.index";

// English lives unprefixed at /festivals; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/festivals/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/festivals", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: FestivalsPage,
  head: ({ params }) => festivalsHead(isLocale(params.locale) ? params.locale : "en"),
});
