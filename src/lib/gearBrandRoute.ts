import { notFound, redirect } from "@tanstack/react-router";
import { FOUNDERS, type FounderProfile } from "@/data/gearFounders";
import { loadGearGuide } from "@/data/gearGuides/load";
import type { GearGuide } from "@/data/gearGuides/types";
import { IMG } from "@/data/images";
import { GEAR_LABEL } from "@/lib/guidesLabel";
import { isLocale, localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";

export type LoadedGearBrand = { id: string; locale: ArtistLocale; founder: FounderProfile; guide?: GearGuide };

/** The brand page at /learn/gear/<id>, or a 404. */
export async function loadGearBrand(id: string, locale: ArtistLocale): Promise<LoadedGearBrand> {
  const founder = Object.hasOwn(FOUNDERS, id) ? FOUNDERS[id] : undefined;
  if (!founder) throw notFound();
  return { id, locale, founder, guide: await loadGearGuide(id, locale) };
}

/** The same for /<locale>/learn/gear/<id>. English lives unprefixed. */
export function loadLocalizedGearBrand(id: string, locale: string): Promise<LoadedGearBrand> {
  if (!isLocale(locale)) throw notFound();
  if (locale === "en") throw redirect({ to: "/learn/gear/$id", params: { id }, statusCode: 301 });
  return loadGearBrand(id, locale);
}

/** The brand pages under /learn/gear, by the name on the instrument. */
export const BRAND_NAMES: Record<string, string> = {
  fender: "Fender",
  gibson: "Gibson",
  martin: "Martin",
  national: "National",
  "fender-amps": "Fender Amps",
  marshall: "Marshall",
  vox: "Vox",
  dumble: "Dumble",
  hohner: "Hohner",
  "lee-oskar": "Lee Oskar",
  ludwig: "Ludwig",
  gretsch: "Gretsch",
  shure: "Shure",
  astatic: "Astatic",
};

// Search titles for the brands without a buying guide; the headline on the page is too long for Google.
const BRAND_TITLES: Record<string, Record<ArtistLocale, string>> = {
  martin: {
    en: "C. F. Martin Guitars and the Delta Blues",
    no: "C. F. Martin: gitarene bak deltabluesen",
    sv: "C. F. Martin: gitarrerna bakom deltabluesen",
    de: "C. F. Martin: die Gitarren hinter dem Delta Blues",
    pl: "C. F. Martin: gitary, na których grała Delta",
  },
  national: {
    en: "National Resonator Guitars: John Dopyera's Story",
    no: "National resonatorgitarer: historien om John Dopyera",
    sv: "National resonatorgitarrer: historien om John Dopyera",
    de: "National-Resonatorgitarren: John Dopyeras Geschichte",
    pl: "Gitary rezofoniczne National: historia Johna Dopyery",
  },
  dumble: {
    en: "Dumble Amps: The Story of Howard Alexander Dumble",
    no: "Dumble-forsterkere: historien om Alexander Dumble",
    sv: "Dumble-förstärkare: historien om Alexander Dumble",
    de: "Dumble-Verstärker: Alexander Dumbles Geschichte",
    pl: "Wzmacniacze Dumble: historia Alexandra Dumble'a",
  },
  astatic: {
    en: "Astatic: The Blues Harp Mic Before the Green Bullet",
    no: "Astatic: bluesharp-mikrofonen før Green Bullet",
    sv: "Astatic: bluesharpans mikrofon före Green Bullet",
    de: "Astatic: das Blues-Harp-Mikrofon vor dem Green Bullet",
    pl: "Astatic: mikrofon do harmonijki sprzed Green Bulleta",
  },
};

/** FAQ data needs the whole text and is written by FaqSection. */
export function gearBrandHead(brand: LoadedGearBrand | undefined) {
  if (!brand) return { meta: [{ title: "SlowBlues" }] };
  const { id, locale, founder: f, guide } = brand;
  const path = `/learn/gear/${id}`;
  const own = localizedPath(path, locale)!;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE}${path}`,
    name: f.name,
    url: `${SITE}${own}`,
    ...(f.image ? { image: f.image } : {}),
    ...(f.birthplace ? { birthPlace: typeof f.birthplace === "string" ? f.birthplace : (f.birthplace[locale] ?? f.birthplace.en) } : {}),
    description: f.lede[locale] ?? f.lede.en,
    jobTitle: f.title[locale] ?? f.title.en,
  };
  return {
    ...localizedHead({
      path,
      locale,
      title: `${guide?.seoTitle ?? BRAND_TITLES[id]?.[locale] ?? `${f.name}: ${f.title[locale] ?? f.title.en}`} | SlowBlues`,
      description: guide?.description ?? f.lede[locale] ?? f.lede.en,
      image: f.image ?? IMG.guitar,
      type: "article",
    }),
    scripts: [person, breadcrumbs(locale, { name: GEAR_LABEL[locale], path: localizedPath("/learn/gear", locale)! }, { name: f.name, path: own })].map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
  };
}
