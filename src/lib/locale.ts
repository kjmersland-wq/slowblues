export const SUPPORTED_LOCALES = ["no", "en", "sv", "de", "pl"] as const;
export type ArtistLocale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: ArtistLocale = "no";

export function isLocale(v: string | undefined | null): v is ArtistLocale {
  return !!v && (SUPPORTED_LOCALES as readonly string[]).includes(v);
}

export function localePrefix(locale: ArtistLocale): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

export function artistsListPath(locale: ArtistLocale): string {
  return `${localePrefix(locale)}/artists`;
}

export function artistDetailPath(locale: ArtistLocale, slug: string): string {
  return `${localePrefix(locale)}/artists/${slug}`;
}

// English at the unprefixed URL (artists are Norwegian there), with the other
// four languages under /no, /sv, /de, /pl.
const ENGLISH_DEFAULT_PATHS = ["/", "/support", "/about/advertise", "/history", "/styles", "/festivals", "/reviews", "/guides", "/born-this-week"];

function englishDefaultPath(locale: ArtistLocale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export function homePath(locale: ArtistLocale): string {
  return englishDefaultPath(locale, "/");
}

export function advertisePath(locale: ArtistLocale): string {
  return englishDefaultPath(locale, "/about/advertise");
}

// Written in English and Norwegian only: English unprefixed, Norwegian under
// /no. Readers of the other languages get the English page. The two courses
// (/learn/play/guitar and /harmonica) have one URL for all five languages.
export const LEARN_GUIDE_LOCALES = ["en", "no"] as const satisfies readonly ArtistLocale[];
const LEARN_GUIDE_PATH = /^\/learn\/(?:instruments(?:\/[^/]+)?|play\/(?!(?:guitar|harmonica|feedback)$)[^/]+)$/;

/**
 * Maps any URL of a page that exists in all five languages to the same page in
 * `locale`. Pages with a single URL for every language are returned as null.
 */
export function localizedPath(pathname: string, locale: ArtistLocale): string | null {
  const path = pathname.replace(/^\/(?:no|en|sv|de|pl)(?=\/|$)/, "").replace(/\/+$/, "") || "/";
  if (ENGLISH_DEFAULT_PATHS.includes(path) || /^\/(?:reviews|guides|festivals|born-this-week)\/[^/]+$/.test(path)) return englishDefaultPath(locale, path);
  if (LEARN_GUIDE_PATH.test(path)) return englishDefaultPath((LEARN_GUIDE_LOCALES as readonly string[]).includes(locale) ? locale : "en", path);
  if (path === "/artists") return artistsListPath(locale);
  const detail = /^\/artists\/([^/]+)$/.exec(path);
  return detail ? artistDetailPath(locale, detail[1]) : null;
}

/** Open Graph wants language_TERRITORY, not a bare language code. */
export const OG_LOCALE: Record<ArtistLocale, string> = {
  no: "nb_NO",
  en: "en_US",
  sv: "sv_SE",
  de: "de_DE",
  pl: "pl_PL",
};

const LOCALE_LABELS: Record<ArtistLocale, string> = {
  no: "Norsk",
  en: "English",
  sv: "Svenska",
  de: "Deutsch",
  pl: "Polski",
};

export function localeLabel(l: ArtistLocale): string {
  return LOCALE_LABELS[l];
}
