import { LEARN_GUIDES, learnGuidePath, learnGuideText, type LearnGuideId } from "@/data/learnGuides";
import { INSTRUMENT_GUIDES_LABEL, PLAY_LABEL } from "@/lib/guidesLabel";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";
const ORGANIZATION = { "@id": `${SITE}/#organization` };

/** Head for the guides under /learn. FAQ and HowTo data need the whole text and are written by LearnGuidePage. */
export function learnGuideHead(id: LearnGuideId, locale: ArtistLocale) {
  const { path, group, image: file } = LEARN_GUIDES[id];
  // Our own photos have a path on the site, and shared links need the whole address.
  const image = file.startsWith("/") ? `${SITE}${file}` : file;
  const { title, seoTitle, description } = learnGuideText(id, locale);
  const own = { name: title, path: learnGuidePath(id, locale) };
  const parent =
    group === "play"
      ? { name: PLAY_LABEL[locale], path: localizedPath("/learn/play", locale)! }
      : { name: INSTRUMENT_GUIDES_LABEL[locale], path: learnGuidePath("instruments", locale) };
  return {
    ...localizedHead({ path, locale, title: `${seoTitle} | SlowBlues`, description, image, type: "article" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          image,
          inLanguage: locale,
          mainEntityOfPage: `${SITE}${own.path}`,
          author: ORGANIZATION,
          publisher: ORGANIZATION,
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbs(locale, ...(id === "instruments" ? [own] : [parent, own]))) },
    ],
  };
}
