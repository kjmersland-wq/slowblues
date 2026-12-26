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
      title: `${guide?.seoTitle ?? `${f.name}: ${f.title[locale] ?? f.title.en}`} | SlowBlues`,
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
