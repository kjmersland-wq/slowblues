import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { guidesHead } from "@/lib/guideSeo";
import { isLocale } from "@/lib/locale";
import { GuidesPage } from "./guides.index";

// English lives unprefixed at /guides; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/guides/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/guides", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: GuidesPage,
  head: ({ params }) => guidesHead(isLocale(params.locale) ? params.locale : "en"),
});
