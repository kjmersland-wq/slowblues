import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ListenPage } from "./listen";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";

// English lives unprefixed at /listen; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/listen")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/listen", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: ListenPage,
  head: ({ params }) => pageHead("/listen", isLocale(params.locale) ? params.locale : "en"),
});
