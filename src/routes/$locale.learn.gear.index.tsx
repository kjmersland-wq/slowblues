import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { GearPage, gearHead } from "./learn.gear";

// English lives unprefixed at /learn/gear; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/learn/gear/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/learn/gear", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: GearPage,
  head: ({ params }) => gearHead(isLocale(params.locale) ? params.locale : "en"),
});
