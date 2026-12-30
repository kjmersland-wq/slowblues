import { createFileRoute, notFound } from "@tanstack/react-router";
import { BookPage } from "@/components/books/BookPage";
import { findBook } from "@/data/books";
import { bookHead } from "@/lib/bookSeo";

export const Route = createFileRoute("/books/$slug")({
  beforeLoad: ({ params }) => {
    if (!findBook(params.slug)) throw notFound();
  },
  component: () => <BookPage book={findBook(Route.useParams().slug)!} />,
  head: ({ params }) => {
    const book = findBook(params.slug);
    return book ? bookHead(book, "en") : {};
  },
});
