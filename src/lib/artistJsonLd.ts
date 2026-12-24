import type { ArtistRecord } from "./artists";
import { artistDetailPath, artistsListPath, type ArtistLocale } from "./locale";

const SITE = "https://www.slow-blues.com";

const BREADCRUMB_LABELS: Record<ArtistLocale, { home: string; artists: string }> = {
  no: { home: "Hjem", artists: "Artister" },
  en: { home: "Home", artists: "Artists" },
  sv: { home: "Hem", artists: "Artister" },
  de: { home: "Startseite", artists: "Künstler" },
  pl: { home: "Strona główna", artists: "Artyści" },
};

// Discography/signature_songs live per-locale (<field>_en, <field>_no, ...)
// once a row has gone through parseArtistRow(). JSON-LD doesn't need to match
// the page's locale, so prefer the requested locale, then fall back through
// en/no (the two locales guaranteed full content by the editorial standard)
// to whichever locale actually has data.
function pickAnyLocale<T>(a: Record<string, any>, field: string, locale: ArtistLocale): T[] {
  for (const l of [locale, "en", "no", "sv", "de", "pl"] as const) {
    const v = a[`${field}_${l}`];
    if (Array.isArray(v) && v.length) return v as T[];
  }
  return [];
}

// The table has no person/group column. Most groups are recognisable by name;
// the rest are listed here.
const GROUP_NAME = /\b(?:band|brothers|orchestra|combo|trio|quartet|quintet)\b|^the\s|\s(?:&|and) (?:the|his|her)\s|blues incorporated/i;
const GROUP_SLUGS = new Set([
  "bad-company", "blue-deal", "blues-company", "boogie-beasts", "boogie-boys", "brave-rival", "canned-heat", "catfish", "cheap-tobacco",
  "chicken-shack", "cream", "dewolff", "dzem", "el-fish", "fleetwood-mac-peter-green-era", "free-band", "harlem-lake",
  "jolly-jumper-and-big-moe", "sebastian-riedel-cree", "sky-high-clas-yngstrom",
  "howlin-bill", "kasa-chorych", "king-king", "king-of-the-world", "la-bedoune", "larkin-poe", "led-zeppelin", "malted-milk",
  "my-baby", "nocna-zmiana-bluesa", "savoy-brown", "slaska-grupa-bluesowa", "spoonful-of-blues", "ten-years-after",
  "tiger-city-jukes", "trickbag", "zz-top",
]);

export function isGroup(a: ArtistRecord): boolean {
  return GROUP_SLUGS.has(a.slug) || GROUP_NAME.test(a.name);
}

const MONTHS: Record<string, string> = {
  january: "01", januar: "01", february: "02", februar: "02", march: "03", mars: "03", april: "04", may: "05", mai: "05",
  june: "06", juni: "06", july: "07", juli: "07", august: "08", september: "09", october: "10", oktober: "10",
  november: "11", december: "12", desember: "12",
};

// schema.org dates must be ISO 8601, but `born`/`died` are editorial prose
// ("May 8, 1911, Hazlehurst, Mississippi"). Returns null when the text does not
// open with a plain date or says the date is uncertain: no date beats a wrong one.
export function isoDate(text: string | null | undefined): string | null {
  if (!text || /disputed|disagree|sometimes|claimed|variously|reported|census|sources|uncertain|omstridt|usikker|records|later/i.test(text)) return null;
  const s = text.trim();
  const iso = /^((?:18|19|20)\d\d)(-\d\d(?:-\d\d)?)?(?=$|[\s,(])/.exec(s);
  if (iso) return iso[1] + (iso[2] ?? "");
  const mdy = /^([a-z]+) (\d{1,2}), ((?:18|19|20)\d\d)\b/i.exec(s);
  const dmy = /^(\d{1,2})\.? ([a-z]+) ((?:18|19|20)\d\d)\b/i.exec(s);
  const [day, month, year] = mdy ? [mdy[2], mdy[1], mdy[3]] : dmy ? [dmy[1], dmy[2], dmy[3]] : [];
  const mm = month ? MONTHS[month.toLowerCase()] : undefined;
  return mm && day ? `${year}-${mm}-${day.padStart(2, "0")}` : null;
}

export function buildArtistJsonLd(a: ArtistRecord, canonicalUrl: string, imageUrl?: string | null, locale: ArtistLocale = "en") {
  const sameAs = Object.values(a.social_links ?? {}).filter(Boolean) as string[];
  if (a.website_url) sameAs.push(a.website_url);
  for (const ex of a.external_links ?? []) if (ex?.url) sameAs.push(ex.url);

  const isBand = isGroup(a);
  const richInstruments = pickAnyLocale<{ name: string }>(a as any, "instruments", locale);
  const knowsAbout = a.instruments_simple?.length
    ? a.instruments_simple
    : Array.from(new Set(richInstruments.map((i) => i.name).filter(Boolean)));
  const genres = a.styles?.length ? a.styles : a.tag ? [a.tag] : [];
  const birthDate = isoDate(a.born);
  const deathDate = isoDate(a.died);
  const personOrGroup: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": isBand ? "MusicGroup" : "Person",
    "@id": canonicalUrl,
    name: a.name,
    url: canonicalUrl,
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(a.alt_name ? { alternateName: a.alt_name } : {}),
    ...(isBand
      ? { ...(genres.length ? { genre: genres } : {}) }
      : {
          ...(birthDate ? { birthDate } : {}),
          ...(deathDate ? { deathDate } : {}),
          ...(a.birth_place ? { birthPlace: { "@type": "Place", name: a.birth_place } } : {}),
          // `genre` is not a Person property, so a solo artist's styles go in knowsAbout
          ...(genres.length || knowsAbout.length ? { knowsAbout: [...genres, ...knowsAbout] } : {}),
        }),
    ...(sameAs.length ? { sameAs: Array.from(new Set(sameAs)) } : {}),
  };

  const discography = pickAnyLocale<{ title: string; year?: number | string; label?: string }>(a as any, "discography", locale);
  const albums = discography.slice(0, 25).map((d) => ({
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: d.title,
    ...(d.year ? { datePublished: String(d.year) } : {}),
    ...(d.label ? { recordLabel: d.label } : {}),
    byArtist: { "@type": isBand ? "MusicGroup" : "Person", name: a.name },
  }));

  // Some rows store signature_songs as {title,year,note} objects rather than
  // plain strings (see pickLangArray in lib/artists.ts for the same issue on
  // the render path) -- coerce so JSON-LD `name` is always a string.
  const signatureSongsRaw = pickAnyLocale<string | { title?: string; name?: string }>(a as any, "signature_songs", locale);
  const signatureSongs = signatureSongsRaw.map((s) => (typeof s === "string" ? s : s?.title ?? s?.name ?? "")).filter(Boolean);
  const recordings = signatureSongs.slice(0, 20).map((s) => ({
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: s,
    byArtist: { "@type": isBand ? "MusicGroup" : "Person", name: a.name },
  }));

  return [personOrGroup, ...albums, ...recordings];
}

export function buildBreadcrumb(a: ArtistRecord, locale: ArtistLocale) {
  const labels = BREADCRUMB_LABELS[locale] ?? BREADCRUMB_LABELS.en;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: labels.home, item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: labels.artists, item: `${SITE}${artistsListPath(locale)}` },
      { "@type": "ListItem", position: 3, name: a.name, item: `${SITE}${artistDetailPath(locale, a.slug)}` },
    ],
  };
}
