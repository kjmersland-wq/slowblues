import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { WorldMapPage, worldmapHead } from "./worldmap";
import { isLocale } from "@/lib/locale";


// English lives unprefixed at /worldmap; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/worldmap")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/worldmap", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: WorldMapPage,
  head: ({ params }) => worldmapHead(isLocale(params.locale) ? params.locale : "en"),
});
