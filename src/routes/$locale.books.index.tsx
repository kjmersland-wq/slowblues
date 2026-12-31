import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { BookShelfPage } from "@/components/books/BookShelfPage";
import { isLocale } from "@/lib/locale";
import { bookShelfHead } from "@/lib/bookSeo";

// English lives unprefixed at /books; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/books/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/books", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: BookShelfPage,
  head: ({ params }) => bookShelfHead(isLocale(params.locale) ? params.locale : "en"),
});
