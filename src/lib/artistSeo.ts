import { redirect } from "@tanstack/react-router";
import { TITLE_MAX, fitDescription } from "./seoText";
import type { Lang } from "./artists";
import { artistDetailPath, artistsListPath, type ArtistLocale } from "./locale";

const BRAND = " | SlowBlues";

// Profiles that were published under another slug earlier. Google still lists
// the old addresses, so they answer 301 to the profile instead of 404.
const RENAMED: Record<string, string> = {
  "allman-brothers-band": "the-allman-brothers-band",
  "bb-blues-shacks": "bb-and-the-blues-shacks",
  "bergen-blues-band": "hungry-john-bergen-blues-band",
  // Derek Trucks no longer has a profile of his own; his story is on the band's.
  "derek-trucks": "tedeschi-trucks-band",
  "johnny-augland": "johnny-guitar-augland",
  "kenn-lending": "kenn-lending-blues-band",
};
// Old category pages; the categories are filters on the artist list now.
const OLD_CATEGORIES = new Set(["british", "nordic", "european", "african"]);

export function redirectOldArtistUrl(slug: string, locale: ArtistLocale): void {
  if (Object.hasOwn(RENAMED, slug)) throw redirect({ href: artistDetailPath(locale, RENAMED[slug]), statusCode: 301 });
  if (OLD_CATEGORIES.has(slug)) throw redirect({ href: artistsListPath(locale), statusCode: 301 });
}

const TITLE_WORDS: Record<Lang, { bio: string; albums: string; videos: string; and: string }> = {
  no: { bio: "biografi", albums: "album", videos: "videoer", and: " og " },
  en: { bio: "Biography", albums: "Albums", videos: "Videos", and: " & " },
  sv: { bio: "biografi", albums: "album", videos: "videor", and: " och " },
  de: { bio: "Biografie", albums: "Alben", videos: "Videos", and: " und " },
  pl: { bio: "biografia", albums: "płyty", videos: "wideo", and: " i " },
};

/** Title for a profile without its own seo_title: names only what the page has. */
export function fallbackArtistTitle(name: string, locale: Lang, has: { albums: boolean; videos: boolean }): string {
  const w = TITLE_WORDS[locale];
  const parts = [w.bio, ...(has.albums ? [w.albums] : []), ...(has.videos ? [w.videos] : [])];
  const join = (p: string[]) => (p.length > 1 ? `${p.slice(0, -1).join(", ")}${w.and}${p[p.length - 1]}` : p[0]);
  const full = `${name}: ${join(parts)}`;
  const options = [`${full}${BRAND}`, full, `${name}: ${join(parts.slice(0, 2))}`, `${name}: ${parts[0]}`, name];
  return options.find((t) => t.length <= TITLE_MAX) ?? name;
}

const READ_MORE: Record<Lang, (name: string) => string> = {
  no: (n) => `Les historien om ${n}, og hør platene hos SlowBlues.`,
  en: (n) => `Read the story of ${n} and hear the records on SlowBlues.`,
  sv: (n) => `Läs historien om ${n} och hör skivorna hos SlowBlues.`,
  de: (n) => `Die Geschichte von ${n} und die Platten dazu auf SlowBlues.`,
  pl: (n) => `Historia i płyty: ${n} na SlowBlues.`,
};

/**
 * A description that names the artist and ends where a sentence ends.
 * Text is only cut inside a clause when the first one is longer than Google shows.
 */
export function artistDescription(text: string, name: string, locale: Lang): string {
  let s = (text ?? "").replace(/\s+/g, " ").trim();
  const plainName = name.replace(/\s*\(.*?\)\s*/g, " ").trim();
  const lastName = plainName.split(" ").pop() ?? plainName;
  if (!s.toLowerCase().includes(lastName.toLowerCase())) s = s ? `${plainName}: ${s}` : plainName;
  if (s.length < 50) s = `${s.replace(/([^.!?…])$/, "$1.")} ${READ_MORE[locale](plainName)}`;
  return fitDescription(s);
}
