import { Link } from "@tanstack/react-router";
import { BOOK_LABELS } from "@/components/books/bookLabels";
import { BOOKS, type Book } from "@/data/books";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

// What the book is about, as in search results, without the formats at the end.
const linkText = (book: Book, locale: ArtistLocale) => {
  if (book === BOOKS[0]) return `${BOOK_LABELS[locale].homeHeading}: ${book.text[locale].title}`;
  return book.text[locale].seoTitle.replace(/\s*\(PDF\)$|, PDF .*$/, "");
};

/** Text links to the books, for a list. `current` leaves out the book of that page. */
export function BookLinks({ locale, current }: { locale: ArtistLocale; current?: string }) {
  return BOOKS.filter((b) => b.slug !== current).map((b) => (
    <li key={b.slug}>
      <Link to={localizedPath(`/books/${b.slug}`, locale) as any} className="text-gold hover:underline">
        {linkText(b, locale)}
      </Link>
    </li>
  ));
}
