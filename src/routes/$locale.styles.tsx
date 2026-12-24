import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";
import { StylesPage } from "./styles";

// English lives unprefixed at /styles; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/styles")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/styles", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: StylesPage,
  head: ({ params }) => pageHead("/styles", isLocale(params.locale) ? params.locale : "en"),
});
