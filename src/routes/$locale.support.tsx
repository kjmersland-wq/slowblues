import { createFileRoute, redirect } from "@tanstack/react-router";
import { requireSupportPage } from "@/lib/donations";
import { isLocale } from "@/lib/locale";
import { supportHead } from "@/lib/supportSeo";
import { SupportPage } from "./support";

// English lives unprefixed at /support (see routes/support.tsx); this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/support")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/support", statusCode: 301 });
    requireSupportPage(params.locale);
  },
  component: SupportPage,
  head: ({ params }) => supportHead(isLocale(params.locale) ? params.locale : "en"),
});
