import type { ArtistLocale } from "@/lib/locale";
import { BEYOND_ENCORE } from "./beyondEncore";
import { FROM_FIRST_NOTE } from "./fromFirstNote";
import { WRITE_BLUES } from "./writeBlues";

export type BookPart = { title: string; chapters: string[] };

export type BookText = {
  title: string;
  /** One line under the title. */
  subtitle: string;
  /** Two or three sentences for the shelf and the search engines. */
  short: string;
  /** Title and description in search results, with the words people search for. */
  seoTitle: string;
  seoDescription: string;
  /** What the book does for the reader, one paragraph per entry. */
  about: string[];
  /** Short points: "what you get". */
  highlights: string[];
  pages: number;
  /** How the book was made, shown under the author. */
  madeWith: string;
  /** The line above the table of contents, when the common one does not fit the book. */
  contentsLead?: string;
  /** The Payhip checkout link of this edition. Null shows "on sale soon" instead of the buy button. */
  checkout: string | null;
  /** The printed edition at Lulu, once it is open for sale there. Without it the page only offers the PDF. */
  print?: { url: string; price: number; pages: number };
};

export type Book = {
  slug: string;
  author: string;
  year: number;
  /** The day the page last changed, for the sitemap (YYYY-MM-DD). */
  updated: string;
  /** Price in euro. The shop takes one currency, so every language shows the same price. */
  price: number;
  /** Set when the book exists in one language only. Cover, share picture and language line follow it. */
  edition?: ArtistLocale;
  text: Record<ArtistLocale, BookText>;
  contents: Record<ArtistLocale, BookPart[]>;
};

/** The shelf at /books. All get the same large card. The first one is also on the front page, so the beginner book stays first. A new book needs an entry here and its cover-<lang>.webp and share-<lang>.jpg in public/images/books/<slug>/. */
export const BOOKS: Book[] = [FROM_FIRST_NOTE, BEYOND_ENCORE, WRITE_BLUES];

export const findBook = (slug: string) => BOOKS.find((b) => b.slug === slug);

export const bookCover = (book: Book, locale: ArtistLocale) =>
  `/images/books/${book.slug}/cover-${book.edition ?? locale}.webp`;
export const bookShareImage = (book: Book, locale: ArtistLocale) =>
  `/images/books/${book.slug}/share-${book.edition ?? locale}.jpg`;

export const bookPrice = (book: Book, locale: ArtistLocale) => euroPrice(book.price, locale);

export function euroPrice(price: number, locale: ArtistLocale): string {
  const amount = price.toFixed(2);
  if (locale === "en") return `€${amount}`;
  return `${amount.replace(".", ",")} ${locale === "no" ? "euro" : "€"}`;
}
