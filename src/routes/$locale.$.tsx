import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";

// Pages with one URL for all five languages. /no/contact and the like used to
// be a 404; they now go to the page itself, in the language of the address.
const SINGLE_URL_PAGES = /^(?:accessibility|concerts\/[^/]+|contact|cookies|copyright|disclaimer|gdpr|guestbook|privacy|quiz\/archive|search|terms|updates)$/;

export const Route = createFileRoute("/$locale/$")({
  beforeLoad: ({ params }) => {
    const path = (params._splat ?? "").replace(/\/+$/, "");
    if (!isLocale(params.locale) || !SINGLE_URL_PAGES.test(path)) throw notFound();
    // Temporary: these pages may get their own URL per language later.
    throw redirect({ href: `/${path}?lang=${params.locale}`, statusCode: 302 });
  },
});
