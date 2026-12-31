import { BOOK_LABELS } from "@/components/books/bookLabels";
import { BOOKS, bookShareImage, type Book } from "@/data/books";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead, pageHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";

/** Head of /books, with the books as a list. */
export function bookShelfHead(locale: ArtistLocale) {
  const head = pageHead("/books", locale);
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: BOOK_LABELS[locale].menu,
    numberOfItems: BOOKS.length,
    itemListElement: BOOKS.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}${localizedPath(`/books/${b.slug}`, locale)}`,
      name: b.text[locale].title,
    })),
  };
  return { ...head, scripts: [...head.scripts, { type: "application/ld+json", children: JSON.stringify(list) }] };
}

/** Title, share picture, hreflang, breadcrumbs and Book data for /books/<slug>. */
export function bookHead(book: Book, locale: ArtistLocale) {
  const text = book.text[locale];
  const path = `/books/${book.slug}`;
  const url = `${SITE}${localizedPath(path, locale)}`;
  const image = `${SITE}${bookShareImage(book, locale)}`;
  const inLanguage = (book.edition ?? locale) === "no" ? "nb" : (book.edition ?? locale);
  const offer = (price: number, buyAt: string, name: string) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    url: buyAt,
  });
  const { print } = text;
  const offers = [
    ...(text.checkout ? [offer(book.price, url, "PDF")] : []),
    ...(print ? [offer(print.price, print.url, BOOK_LABELS[locale].printOption)] : []),
  ];
  const data = {
    "@context": "https://schema.org",
    "@type": ["Book", "Product"],
    "@id": `${url}#book`,
    name: text.title,
    description: text.short,
    image,
    url,
    inLanguage,
    bookFormat: "https://schema.org/EBook",
    numberOfPages: text.pages,
    datePublished: String(book.year),
    author: { "@type": "Person", name: book.author },
    brand: { "@type": "Brand", name: "SlowBlues" },
    ...(offers.length ? { offers } : {}),
    ...(print
      ? {
          workExample: [
            { "@type": "Book", "@id": `${url}#pdf`, name: text.title, inLanguage, bookFormat: "https://schema.org/EBook", numberOfPages: text.pages },
            { "@type": "Book", "@id": `${url}#print`, name: text.title, inLanguage, bookFormat: "https://schema.org/Paperback", numberOfPages: print.pages, url: print.url },
          ],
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
    title: `${text.seoTitle} — SlowBlues`,
    description: text.seoDescription,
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
