import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ComparePage } from "./compare";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";

// English lives unprefixed at /compare; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/compare")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/compare", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: ComparePage,
  head: ({ params }) => pageHead("/compare", isLocale(params.locale) ? params.locale : "en"),
});
