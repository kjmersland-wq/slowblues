import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { loadHome } from "@/lib/homeLoader";
import { homeHead } from "@/lib/homeSeo";
import { Home } from "./index";

// English lives unprefixed at "/" (see routes/index.tsx), so /en redirects there
// instead of creating a second, duplicate English document.
export const Route = createFileRoute("/$locale/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: () => {
    const stats = Route.useLoaderData();
    return <Home stats={stats} />;
  },
  loader: () => loadHome(),
  head: ({ params, loaderData }) => homeHead(isLocale(params.locale) ? params.locale : "en", loaderData?.artistCount),
});
