import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";
import { SubmitConcertPage } from "./concerts.submit";

// English lives unprefixed at /concerts/submit; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/concerts/submit")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/concerts/submit", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: SubmitConcertPage,
  head: ({ params }) => pageHead("/concerts/submit", isLocale(params.locale) ? params.locale : "en"),
});
