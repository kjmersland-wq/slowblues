import { createFileRoute } from "@tanstack/react-router";
import { BookShelfPage } from "@/components/books/BookShelfPage";
import { pageHead } from "@/lib/pageSeo";

export const Route = createFileRoute("/books/")({
  component: BookShelfPage,
  head: () => pageHead("/books", "en"),
});
