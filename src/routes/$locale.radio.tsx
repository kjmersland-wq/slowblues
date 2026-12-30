import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";
import { RadioPage } from "./radio";

// English lives unprefixed at /radio; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/radio")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/radio", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: RadioPage,
  head: ({ params }) => pageHead("/radio", isLocale(params.locale) ? params.locale : "en"),
});
