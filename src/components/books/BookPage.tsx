import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, BookOpen, Check, Download, FileText } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { BookLinks } from "@/components/books/BookLink";
import { BOOK_LABELS, type BookLabels } from "@/components/books/bookLabels";
import { bookCover, bookPrice, euroPrice, type Book, type BookText } from "@/data/books";
import { tr, useI18n } from "@/i18n";
import { useReadersTitle } from "@/i18n/useReadersTitle";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

/** One book, laid out like an artist profile: cover on the left, fact box on the right. */
export function BookPage({ book }: { book: Book }) {
  const { lang } = useI18n();
  const t = BOOK_LABELS[lang];
  const text = book.text[lang];
  const print = text.print;
  const path = localizedPath(`/books/${book.slug}`, lang)!;
  useReadersTitle(text.title);

  const facts = [
    {
      label: t.format,
      value: print ? t.formatBoth(text.pages, print.pages) : t.formatValue(text.pages),
    },
    { label: t.language, value: book.edition === "en" ? t.englishOnly : t.languageName },
    { label: t.delivery, value: print ? t.deliveryBoth : t.deliveryValue },
    { label: t.published, value: String(book.year) },
  ];

  return (
    <PageShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link
          to={localizedPath("/books", lang) as any}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold mb-6"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> {t.back}
        </Link>

        <div className="grid gap-6 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-10 items-start">
          <img
            src={bookCover(book, lang)}
            alt={t.coverAlt(text.title)}
            width={900}
            height={1273}
            fetchPriority="high"
            className="mx-auto w-full max-w-[350px] md:max-w-none h-auto rounded-xl border border-border shadow-2xl"
          />

          <div className="min-w-0 rounded-xl border border-border border-t-4 border-t-gold bg-card/70 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <h1 className="min-w-0 break-words font-display uppercase leading-[1.08] text-2xl sm:text-3xl lg:text-4xl">
                {text.title}
              </h1>
              <ShareButton path={path} title={text.title} t={t} />
            </div>
            <p className="mt-2 text-gold">{text.subtitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.by} {book.author}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{text.madeWith}</p>

            {print && <Editions book={book} locale={lang} print={print} t={t} />}

            <dl className="mt-5 divide-y divide-border">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 py-2.5 text-[15px] sm:grid-cols-[7.5rem_minmax(0,1fr)]"
                >
                  <dt className="text-muted-foreground">{f.label}:</dt>
                  <dd className="text-foreground">{f.value}</dd>
                </div>
              ))}
            </dl>

            {print ? (
              <div className="mt-5 space-y-4 border-t border-border pt-5 text-sm leading-relaxed text-foreground/90">
                <div className="flex gap-3">
                  <FileText className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <p>
                    <strong className="block text-foreground">{t.pdfNoteTitleWithPrint}</strong>
                    {t.pdfNoteWithPrint} {text.checkout && t.vat}
                  </p>
                </div>
                <div className="flex gap-3">
                  <BookOpen className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <p>
                    <strong className="block text-foreground">{t.printTitle}</strong>
                    {t.printSpec(print.pages)} {t.printShipping}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-lg border border-gold/40 bg-gold/10 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground">{t.price}</div>
                    <div className="font-display text-3xl text-gold">{bookPrice(book, lang)}</div>
                  </div>
                  {text.checkout ? (
                    <a
                      href={text.checkout}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gold text-primary-foreground font-semibold hover:opacity-90 transition"
                    >
                      <Download className="size-4" aria-hidden="true" /> {t.buy}
                    </a>
                  ) : (
                    <span className="inline-flex items-center px-6 py-3 rounded-md border border-gold/40 text-gold font-semibold">
                      {t.soon}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex gap-3 border-t border-gold/25 pt-4">
                  <FileText className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-foreground/90">
                    <strong className="block text-foreground">{t.pdfNoteTitle}</strong>
                    {t.pdfNote}
                  </p>
                </div>
                {text.checkout && <p className="mt-3 text-xs text-muted-foreground">{t.vat}</p>}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
            {text.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <section
            aria-labelledby="book-highlights"
            className="rounded-xl border border-border bg-card/50 p-5 sm:p-6"
          >
            <h2 id="book-highlights" className="font-display text-2xl mb-4">
              {t.whatYouGet}
            </h2>
            <ul className="space-y-3 text-[15px] leading-relaxed">
              {text.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" /> {h}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="book-contents" className="mt-14">
          <h2 id="book-contents" className="font-display text-3xl sm:text-4xl">
            {t.contents}
          </h2>
          <p className="mt-2 mb-7 text-muted-foreground">{text.contentsLead ?? t.contentsLead}</p>
          <div className="gap-5 md:columns-2">
            {book.contents[lang].map((part) => (
              <div
                key={part.title}
                className="mb-5 break-inside-avoid rounded-xl border border-border bg-card/50 p-5"
              >
                <h3 className="font-display text-xl text-gold mb-3">{part.title}</h3>
                <ul className="divide-y divide-border text-[15px]">
                  {part.chapters.map((c) => (
                    <li key={c} className="py-2">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <nav aria-labelledby="more-books" className="mt-12">
          <h2 id="more-books" className="font-display text-2xl mb-3">
            {tr(lang, { no: "Flere bluesbøker", en: "More blues books", sv: "Fler bluesböcker", de: "Weitere Bluesbücher", pl: "Więcej książek o bluesie" })}
          </h2>
          <ul className="space-y-1.5">
            <BookLinks locale={lang} current={book.slug} />
          </ul>
        </nav>
      </div>
    </PageShell>
  );
}

/** The PDF and the printed book side by side, right under the title. */
function Editions({
  book,
  locale,
  print,
  t,
}: {
  book: Book;
  locale: ArtistLocale;
  print: NonNullable<BookText["print"]>;
  t: BookLabels;
}) {
  const { checkout } = book.text[locale];
  const button =
    "mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-md bg-gold text-primary-foreground font-semibold hover:opacity-90 transition";
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-between rounded-lg border border-gold/40 bg-gold/10 p-4">
        <div>
          <div className="text-sm font-semibold text-foreground">{t.pdfOption}</div>
          <div className="font-display text-3xl text-gold">{bookPrice(book, locale)}</div>
        </div>
        {checkout ? (
          <a href={checkout} className={button}>
            <Download className="size-4" aria-hidden="true" /> {t.buyPdf}
          </a>
        ) : (
          <span className="mt-4 text-gold font-semibold">{t.soon}</span>
        )}
      </div>
      <div className="flex flex-col justify-between rounded-lg border border-gold/40 bg-gold/10 p-4">
        <div>
          <div className="text-sm font-semibold text-foreground">{t.printOption}</div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-3xl text-gold">
              {euroPrice(print.price, locale)}
            </span>
            <span className="text-sm text-foreground/90">{t.plusShipping}</span>
          </div>
        </div>
        <a href={print.url} target="_blank" rel="noopener" className={button}>
          <BookOpen className="size-4" aria-hidden="true" /> {t.printBuy}
        </a>
      </div>
    </div>
  );
}

function ShareButton({ path, title, t }: { path: string; title: string; t: BookLabels }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = `${window.location.origin}${path}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md border border-gold/30 bg-gold/5 text-gold hover:bg-gold/15 transition shrink-0"
    >
      {copied ? t.copied : t.share}
      {copied ? (
        <Check className="size-3.5" aria-hidden="true" />
      ) : (
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
