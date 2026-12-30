import { GUIDES, type Guide } from "@/data/guides";
import { GUIDES_LABEL } from "@/lib/guidesLabel";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead, pageHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";
const ORGANIZATION = { "@id": `${SITE}/#organization` };

export const guidePath = (slug: string, locale: ArtistLocale) => localizedPath(`/guides/${slug}`, locale)!;

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

const guidesCrumb = (locale: ArtistLocale) => ({ name: GUIDES_LABEL[locale], path: localizedPath("/guides", locale)! });

export function guidesHead(locale: ArtistLocale) {
  return {
    ...pageHead("/guides", locale),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbs(locale, guidesCrumb(locale))) }],
  };
}

export function guideHead(slug: string, locale: ArtistLocale) {
  const guide = findGuide(slug);
  if (!guide) return { meta: [{ title: "SlowBlues" }] };
  const { title, seoTitle, description } = guide.text[locale];
  const url = `${SITE}${guidePath(slug, locale)}`;
  return {
    ...localizedHead({ path: `/guides/${slug}`, locale, title: `${seoTitle ?? title} — SlowBlues`, description, image: guide.image, type: "article" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          image: guide.image,
          inLanguage: locale,
          mainEntityOfPage: url,
          author: ORGANIZATION,
          publisher: ORGANIZATION,
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbs(locale, guidesCrumb(locale), { name: title, path: guidePath(slug, locale) })) },
    ],
  };
}
