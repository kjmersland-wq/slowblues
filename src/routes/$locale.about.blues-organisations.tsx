import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { BluesOrganisationsPage } from "./about.blues-organisations";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";

// English lives unprefixed at /about/blues-organisations; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/about/blues-organisations")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/about/blues-organisations", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: BluesOrganisationsPage,
  head: ({ params }) => pageHead("/about/blues-organisations", isLocale(params.locale) ? params.locale : "en"),
});
