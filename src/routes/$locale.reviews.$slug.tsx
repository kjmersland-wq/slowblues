import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { reviewLocales } from "@/lib/reviewLocales";
import { ReviewDetailPage, ReviewNotFound, loadReviewOr404, reviewHead } from "./reviews.$slug";

// English lives unprefixed at /reviews/<slug>; this serves the languages the
// review is written in, and sends the rest to the English text.
export const Route = createFileRoute("/$locale/reviews/$slug")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/reviews/$slug", params: { slug: params.slug }, statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: async ({ params }) => {
    const data = await loadReviewOr404(params.slug);
    if (!isLocale(params.locale) || !reviewLocales(data.review).includes(params.locale)) {
      throw redirect({ to: "/reviews/$slug", params: { slug: params.slug }, statusCode: 302 });
    }
    return data;
  },
  component: () => <ReviewDetailPage review={Route.useLoaderData().review} />,
  head: ({ params, loaderData }) => reviewHead(isLocale(params.locale) ? params.locale : "en", params.slug, loaderData?.review),
  notFoundComponent: ReviewNotFound,
});
