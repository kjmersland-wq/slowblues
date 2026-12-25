import { LEARN_GUIDES, learnGuidePath, learnGuideText, type LearnGuideId, type LearnLocale } from "@/data/learnGuides";
import { INSTRUMENT_GUIDES_LABEL, PLAY_LABEL } from "@/lib/guidesLabel";
import { LEARN_GUIDE_LOCALES } from "@/lib/locale";
import { breadcrumbs, localizedHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";
const ORGANIZATION = { "@id": `${SITE}/#organization` };

/** Head for the guides under /learn. FAQ and HowTo data need the whole text and are written by LearnGuidePage. */
export function learnGuideHead(id: LearnGuideId, locale: LearnLocale) {
  const { path, image, group } = LEARN_GUIDES[id];
  const { title, seoTitle, description } = learnGuideText(id, locale);
  const own = { name: title, path: learnGuidePath(id, locale) };
  const parent =
    group === "play"
      ? { name: PLAY_LABEL[locale], path: "/learn/play" }
      : { name: INSTRUMENT_GUIDES_LABEL[locale], path: learnGuidePath("instruments", locale) };
  return {
    ...localizedHead({ path, locale, title: `${seoTitle} | SlowBlues`, description, image, type: "article", locales: LEARN_GUIDE_LOCALES }),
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
