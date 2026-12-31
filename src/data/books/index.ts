import type { ArtistLocale } from "@/lib/locale";
import { FROM_FIRST_NOTE } from "./fromFirstNote";

export type BookPart = { title: string; chapters: string[] };

export type BookText = {
  title: string;
  /** One line under the title. */
  subtitle: string;
  /** Two or three sentences for the shelf and the search engines. */
  short: string;
  /** What the book does for the reader, one paragraph per entry. */
  about: string[];
  /** Short points: "what you get". */
  highlights: string[];
  pages: number;
  /** How the book was made, shown under the author. */
  madeWith: string;
  /** The Polar checkout link of this edition, used once `onSale` is true. */
  checkout: string;
};

export type Book = {
  slug: string;
  author: string;
  /** False shows "on sale soon" instead of the buy button. */
  onSale: boolean;
  year: number;
  /** Price as shown: kroner to Norwegian readers, euro to the rest. */
  price: { NOK: number; EUR: number };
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
  if (locale === "no") return `${book.price.NOK} kr`;
  const amount = book.price.EUR.toFixed(2);
  return locale === "en" ? `€${amount}` : `${amount.replace(".", ",")} €`;
}
