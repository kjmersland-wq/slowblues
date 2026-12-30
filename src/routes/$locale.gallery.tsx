import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { GalleryPage } from "./gallery";
import { isLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";

// English lives unprefixed at /gallery; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/gallery")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/gallery", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: GalleryPage,
  head: ({ params }) => pageHead("/gallery", isLocale(params.locale) ? params.locale : "en"),
});
