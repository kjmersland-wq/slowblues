import { getTrack } from "@/data/learnPlay";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { PAGE_SEO, pageHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";

/** Head for the two courses, with the lessons as structured data. */
export function courseHead(id: "guitar" | "harmonica", locale: ArtistLocale) {
  const path = `/learn/play/${id}` as const;
  const base = pageHead(path, locale);
  const track = getTrack(id)!;
  const course = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: track.title[locale],
    description: PAGE_SEO[path].text[locale].description,
    url: `${SITE}${localizedPath(path, locale)}`,
    inLanguage: locale,
    isAccessibleForFree: true,
    educationalLevel: "Beginner",
    provider: { "@id": `${SITE}/#organization` },
    offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "EUR" },
    syllabusSections: track.lessons.map((l) => ({
      "@type": "Syllabus",
      name: l.title[locale],
      description: l.goal[locale],
    })),
  };
  return {
    ...base,
    scripts: [...base.scripts, { type: "application/ld+json", children: JSON.stringify(course) }],
  };
}
