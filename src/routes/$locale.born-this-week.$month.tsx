import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { fetchBornInMonth } from "@/lib/birthdays.functions";
import { isLocale } from "@/lib/locale";
import { BornInMonthPage, bornInMonthHead, monthNumber } from "./born-this-week.$month";

// English lives unprefixed at /born-this-week/<month>; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/born-this-week/$month")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale) || !monthNumber(params.month)) throw notFound();
    if (params.locale === "en") throw redirect({ to: "/born-this-week/$month", params: { month: params.month }, statusCode: 301 });
  },
  loader: ({ params }) => fetchBornInMonth({ data: { month: monthNumber(params.month) } }),
  component: () => <BornInMonthPage month={monthNumber(Route.useParams().month)} birthdays={Route.useLoaderData()} />,
  head: ({ params, loaderData }) => bornInMonthHead(params.month, isLocale(params.locale) ? params.locale : "en", loaderData),
});
