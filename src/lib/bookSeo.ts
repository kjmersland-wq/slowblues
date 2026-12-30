import { BOOK_LABELS } from "@/components/books/bookLabels";
import { bookShareImage, type Book } from "@/data/books";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";

/** Title, share picture, hreflang, breadcrumbs and Book data for /books/<slug>. */
export function bookHead(book: Book, locale: ArtistLocale) {
  const text = book.text[locale];
  const path = `/books/${book.slug}`;
  const url = `${SITE}${localizedPath(path, locale)}`;
  const image = `${SITE}${bookShareImage(book, locale)}`;
  const data = {
    "@context": "https://schema.org",
    "@type": ["Book", "Product"],
    "@id": `${url}#book`,
    name: text.title,
    description: text.short,
    image,
    url,
    inLanguage: locale === "no" ? "nb" : locale,
    bookFormat: "https://schema.org/EBook",
    numberOfPages: text.pages,
    datePublished: String(book.year),
    author: { "@type": "Person", name: book.author },
    ...(text.checkout
      ? {
          offers: {
            "@type": "Offer",
            price: locale === "no" ? book.price.NOK : book.price.EUR,
            priceCurrency: locale === "no" ? "NOK" : "EUR",
            availability: "https://schema.org/InStock",
            url,
          },
        }
      : {}),
  };
  const crumbs = breadcrumbs(
    locale,
    { name: BOOK_LABELS[locale].menu, path: localizedPath("/books", locale)! },
    { name: text.title, path: localizedPath(path, locale)! },
  );
  const head = localizedHead({
    path,
    locale,
    title: `${text.title} — SlowBlues`,
    description: text.short,
    image,
  });
  return {
    ...head,
    meta: [
      ...head.meta,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    scripts: [crumbs, data].map((d) => ({
      type: "application/ld+json",
      children: JSON.stringify(d),
    })),
  };
}
