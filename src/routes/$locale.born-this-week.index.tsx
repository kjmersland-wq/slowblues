import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { fetchBornThisWeek } from "@/lib/birthdays.functions";
import { isLocale } from "@/lib/locale";
import { BornThisWeekPage, bornThisWeekHead } from "./born-this-week.index";

// English lives unprefixed at /born-this-week; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/born-this-week/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/born-this-week", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: () => fetchBornThisWeek(),
  component: () => <BornThisWeekPage data={Route.useLoaderData()} />,
  head: ({ params, loaderData }) => bornThisWeekHead(isLocale(params.locale) ? params.locale : "en", loaderData),
});
