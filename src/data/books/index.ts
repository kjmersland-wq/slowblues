import type { ArtistLocale } from "@/lib/locale";
import { FROM_FIRST_NOTE } from "./fromFirstNote";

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
  /** The Payhip checkout link of this edition. Null shows "on sale soon" instead of the buy button. */
  checkout: string | null;
};

export type Book = {
  slug: string;
  author: string;
  year: number;
  /** The day the page last changed, for the sitemap (YYYY-MM-DD). */
  updated: string;
  /** Price in euro. The shop takes one currency, so every language shows the same price. */
  price: number;
  text: Record<ArtistLocale, BookText>;
  contents: Record<ArtistLocale, BookPart[]>;
};

/** The shelf at /books, newest first. A new book needs an entry here and its cover-<lang>.webp and share-<lang>.jpg in public/images/books/<slug>/. */
export const BOOKS: Book[] = [FROM_FIRST_NOTE];

export const findBook = (slug: string) => BOOKS.find((b) => b.slug === slug);

export const bookCover = (book: Book, locale: ArtistLocale) =>
  `/images/books/${book.slug}/cover-${locale}.webp`;
export const bookShareImage = (book: Book, locale: ArtistLocale) =>
  `/images/books/${book.slug}/share-${locale}.jpg`;

export function bookPrice(book: Book, locale: ArtistLocale): string {
  const amount = book.price.toFixed(2);
  if (locale === "en") return `€${amount}`;
  return `${amount.replace(".", ",")} ${locale === "no" ? "euro" : "€"}`;
}
