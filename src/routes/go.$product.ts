import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { gearIdFor, shopUrl } from "@/data/gearLinks";
import type { ArtistLocale } from "@/lib/locale";

const LOCALES: ArtistLocale[] = ["en", "no", "sv", "de", "pl"];

// Shop links on the pages point here, so a shop or a partner id changes in one file.
export const Route = createFileRoute("/go/$product")({
  server: {
    handlers: {
      GET: ({ request, params }) => {
        const headers = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };
        const id = gearIdFor(params.product);
        if (!id) return new Response("Not found", { status: 404, headers });
        const query = new URL(request.url).searchParams;
        const locale = LOCALES.find((l) => l === query.get("l")) ?? "en";
        const country = request.headers.get("x-vercel-ip-country");
        return new Response(null, { status: 302, headers: { ...headers, Location: shopUrl(id, query.get("from"), locale, country) } });
      },
    },
  },
});
