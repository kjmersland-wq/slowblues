import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";
import { InstrumentsPage } from "./instruments";

// English lives unprefixed at /instruments; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/instruments")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/instruments", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: InstrumentsPage,
  head: ({ params }) => pageHead("/instruments", isLocale(params.locale) ? params.locale : "en"),
});
