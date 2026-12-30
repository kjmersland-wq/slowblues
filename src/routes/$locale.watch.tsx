import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { WatchPage } from "./watch";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";

// English lives unprefixed at /watch; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/watch")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/watch", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: WatchPage,
  head: ({ params }) => pageHead("/watch", isLocale(params.locale) ? params.locale : "en"),
});
