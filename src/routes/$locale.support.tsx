import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { supportHead } from "@/lib/supportSeo";
import { SupportPage } from "./support";

// English lives unprefixed at /support (see routes/support.tsx); this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/support")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/support", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: SupportPage,
  head: ({ params }) => supportHead(isLocale(params.locale) ? params.locale : "en"),
});
