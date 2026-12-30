import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";

// Pages with one URL for all five languages. /no/concerts and the like used to
// be a 404; they now go to the page itself, in the language of the address.
const SINGLE_URL_PAGES = /^(?:about|about\/blues-organisations|accessibility|compare|concerts(?:\/[^/]+)?|contact|cookies|copyright|disclaimer|gallery|gdpr|guestbook|learn\/play(?:\/(?:guitar|harmonica))?|listen|privacy|quiz|quiz\/archive|radio|search|terms|updates|watch|worldmap)$/;

export const Route = createFileRoute("/$locale/$")({
  beforeLoad: ({ params }) => {
    const path = (params._splat ?? "").replace(/\/+$/, "");
    if (!isLocale(params.locale) || !SINGLE_URL_PAGES.test(path)) throw notFound();
    // Temporary: these pages may get their own URL per language later.
    throw redirect({ href: `/${path}?lang=${params.locale}`, statusCode: 302 });
  },
});
