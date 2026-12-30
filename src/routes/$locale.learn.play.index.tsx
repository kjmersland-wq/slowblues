import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { LearnPlayIndex } from "./learn.play.index";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";

// English lives unprefixed at /learn/play; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/learn/play/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/learn/play", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: LearnPlayIndex,
  head: ({ params }) => pageHead("/learn/play", isLocale(params.locale) ? params.locale : "en"),
});
