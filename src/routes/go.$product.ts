import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { isGearId, shopUrl } from "@/data/gearLinks";

// Shop links on the pages point here, so a shop or a partner id changes in one file.
export const Route = createFileRoute("/go/$product")({
  server: {
    handlers: {
      GET: ({ request, params }) => {
        const headers = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };
        if (!isGearId(params.product)) return new Response("Not found", { status: 404, headers });
        const from = new URL(request.url).searchParams.get("from");
        const country = request.headers.get("x-vercel-ip-country");
        return new Response(null, { status: 302, headers: { ...headers, Location: shopUrl(params.product, from, country) } });
      },
    },
  },
});
