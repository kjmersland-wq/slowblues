import { createFileRoute } from "@tanstack/react-router";
import { BookShelfPage } from "@/components/books/BookShelfPage";
import { bookShelfHead } from "@/lib/bookSeo";

export const Route = createFileRoute("/books/")({
  component: BookShelfPage,
  head: () => bookShelfHead("en"),
});
