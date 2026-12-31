import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BOOK_LABELS } from "@/components/books/bookLabels";
import { FeaturedBook } from "@/components/books/BookShelfPage";
import { BOOKS } from "@/data/books";
import { useI18n } from "@/i18n";
import { localizedPath } from "@/lib/locale";

/** Front page: the newest book, with the way to the bookshelf. */
export function HomeBook() {
  const { lang } = useI18n();
  const t = BOOK_LABELS[lang];
  return (
    <section className="pb-24 px-6 max-w-6xl mx-auto" aria-labelledby="home-book-heading">
      <div className="text-center mb-10">
        <div className="text-xs tracking-[0.3em] text-gold uppercase mb-3">{t.shelfTitle}</div>
        <h2 id="home-book-heading" className="font-display text-4xl sm:text-5xl">
          {t.homeHeading}
        </h2>
      </div>
      <FeaturedBook book={BOOKS[0]} locale={lang} headingLevel="h3" />
      {BOOKS.length > 1 && (
        <div className="mt-8 text-center text-sm">
          <Link
            to={localizedPath("/books", lang) as any}
            className="inline-flex items-center gap-1 text-gold hover:gap-2 transition-all"
          >
            {t.back} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
