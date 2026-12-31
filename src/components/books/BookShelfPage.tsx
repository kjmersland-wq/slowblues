import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { BOOK_LABELS } from "@/components/books/bookLabels";
import { BOOKS, bookCover, bookPrice, type Book } from "@/data/books";
import { IMG } from "@/data/images";
import { useI18n } from "@/i18n";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

/** /books: the newest book large, the rest as cards like the artist list. */
export function BookShelfPage() {
  const { lang } = useI18n();
  const t = BOOK_LABELS[lang];
  const [first, ...rest] = BOOKS;
  return (
    <PageShell>
      <PageHero eyebrow="SlowBlues" title={t.shelfTitle} lead={t.shelfLead} img={IMG.guitar} />
      <section className="max-w-6xl mx-auto px-6 py-14">
        <FeaturedBook book={first} locale={lang} />
        {rest.length > 0 && (
          <>
            <h2 className="font-display text-3xl mt-16 mb-6">{t.more}</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {rest.map((b) => (
                <BookCard key={b.slug} book={b} locale={lang} />
              ))}
            </div>
          </>
        )}
      </section>
    </PageShell>
  );
}

const bookPath = (book: Book, locale: ArtistLocale) =>
  localizedPath(`/books/${book.slug}`, locale)!;

export function FeaturedBook({
  book,
  locale,
  headingLevel: Heading = "h2",
}: {
  book: Book;
  locale: ArtistLocale;
  headingLevel?: "h2" | "h3";
}) {
  const t = BOOK_LABELS[locale];
  const text = book.text[locale];
  return (
    <Link
      to={bookPath(book, locale) as any}
      className="group grid gap-8 md:grid-cols-[320px_minmax(0,1fr)] lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12 items-center rounded-xl border border-border border-t-4 border-t-gold bg-card/70 p-6 sm:p-8 hover:border-gold/60 transition"
    >
      <img
        src={bookCover(book, locale)}
        alt={t.coverAlt(text.title)}
        width={900}
        height={1273}
        className="mx-auto w-full max-w-[300px] md:max-w-none h-auto rounded-md border border-gold/30 shadow-2xl group-hover:scale-[1.02] transition duration-700"
      />
      <div className="min-w-0">
        <div className="text-[10px] tracking-[0.25em] text-gold uppercase mb-3">
          {t.languageName} · PDF · A4
        </div>
        <Heading className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.1] break-words">
          {text.title}
        </Heading>
        <p className="mt-3 text-gold">{text.subtitle}</p>
        <p className="mt-5 text-lg text-foreground/85 leading-relaxed">{text.short}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gold text-primary-foreground font-semibold">
            {t.look} <ArrowRight className="size-4" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl text-gold">{bookPrice(book, locale)}</span>
        </div>
      </div>
    </Link>
  );
}

function BookCard({ book, locale }: { book: Book; locale: ArtistLocale }) {
  const t = BOOK_LABELS[locale];
  const text = book.text[locale];
  return (
    <Link
      to={bookPath(book, locale) as any}
      className="group bg-card/50 border border-border rounded-lg overflow-hidden hover:border-gold/60 transition"
    >
      <img
        src={bookCover(book, locale)}
        alt={t.coverAlt(text.title)}
        width={900}
        height={1273}
        loading="lazy"
        className="w-full h-auto group-hover:scale-[1.03] transition duration-700"
      />
      <div className="relative bg-card p-4">
        <div className="text-[10px] tracking-[0.25em] text-gold uppercase mb-1">
          PDF · {bookPrice(book, locale)}
        </div>
        <h3 className="font-display text-xl mb-1">{text.title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{text.short}</p>
      </div>
    </Link>
  );
}
