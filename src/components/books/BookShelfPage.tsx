import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { BOOK_LABELS } from "@/components/books/bookLabels";
import { BOOKS, bookCover, bookPrice, euroPrice, type Book } from "@/data/books";
import { IMG } from "@/data/images";
import { useI18n } from "@/i18n";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

/** /books: every book gets the same large card, in the order of BOOKS. */
export function BookShelfPage() {
  const { lang } = useI18n();
  const t = BOOK_LABELS[lang];
  return (
    <PageShell>
      <PageHero eyebrow="SlowBlues" title={t.shelfTitle} lead={t.shelfLead} img={IMG.guitar} />
      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid gap-8 sm:gap-10">
          {BOOKS.map((b, i) => (
            <FeaturedBook key={b.slug} book={b} locale={lang} lazy={i > 0} />
          ))}
        </div>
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
  lazy = false,
}: {
  book: Book;
  locale: ArtistLocale;
  headingLevel?: "h2" | "h3";
  /** For cards below the first screen. */
  lazy?: boolean;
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
        loading={lazy ? "lazy" : undefined}
        className="mx-auto w-full max-w-[300px] md:max-w-none h-auto rounded-md border border-gold/30 shadow-2xl group-hover:scale-[1.02] transition duration-700"
      />
      <div className="min-w-0">
        <div className="text-[10px] tracking-[0.25em] text-gold uppercase mb-3">
          {book.edition === "en" ? t.englishOnly : t.languageName} ·{" "}
          {text.print ? t.editionsShort : "PDF"} · A4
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
          <span className="font-display text-2xl text-gold">
            {text.print && "PDF "}
            {bookPrice(book, locale)}
          </span>
        </div>
        {text.print && (
          <p className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-gold/40 bg-gold/10 px-4 py-3">
            <BookOpen className="size-5 shrink-0 text-gold" aria-hidden="true" />
            <strong>{t.alsoInPrint}</strong>
            <span className="font-display text-2xl text-gold">
              {euroPrice(text.print.price, locale)}
            </span>
            <span className="text-sm text-foreground/90">{t.plusShipping}</span>
          </p>
        )}
      </div>
    </Link>
  );
}
