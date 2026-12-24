import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";
import { HistoryPage } from "./history";

// English lives unprefixed at /history; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/history")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/history", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: HistoryPage,
  head: ({ params }) => pageHead("/history", isLocale(params.locale) ? params.locale : "en"),
});
