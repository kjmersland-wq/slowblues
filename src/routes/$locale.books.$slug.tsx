import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { BookPage } from "@/components/books/BookPage";
import { findBook } from "@/data/books";
import { bookHead } from "@/lib/bookSeo";
import { isLocale } from "@/lib/locale";

// English lives unprefixed at /books/<slug>; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/books/$slug")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale) || !findBook(params.slug)) throw notFound();
    if (params.locale === "en")
      throw redirect({ to: "/books/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
  component: () => <BookPage book={findBook(Route.useParams().slug)!} />,
  head: ({ params }) => {
    const book = findBook(params.slug);
    return book ? bookHead(book, isLocale(params.locale) ? params.locale : "en") : {};
  },
});
