import { Link } from "@tanstack/react-router";
import { BOOK_LABELS } from "@/components/books/bookLabels";
import { BOOKS } from "@/data/books";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

/** "Take the course with you in one book", as a text link to the newest book. */
export function BookLink({ locale }: { locale: ArtistLocale }) {
  const book = BOOKS[0];
  return (
    <Link
      to={localizedPath(`/books/${book.slug}`, locale) as any}
      className="text-gold hover:underline"
    >
      {BOOK_LABELS[locale].homeHeading}: {book.text[locale].title}
    </Link>
  );
}
