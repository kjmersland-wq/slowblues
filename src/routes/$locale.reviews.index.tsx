import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { ReviewsPage, loadReviews, reviewsHead } from "./reviews.index";

// English lives unprefixed at /reviews; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/reviews/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/reviews", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: loadReviews,
  component: () => <ReviewsPage reviews={Route.useLoaderData().reviews} />,
  head: ({ params, loaderData }) => reviewsHead(isLocale(params.locale) ? params.locale : "en", loaderData?.reviews ?? []),
});
