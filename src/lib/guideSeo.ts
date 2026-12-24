import { GUIDES, type Guide } from "@/data/guides";
import { GUIDES_LABEL } from "@/lib/guidesLabel";
import { OG_LOCALE, SUPPORTED_LOCALES, homePath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { pageHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";
const ORGANIZATION = { "@id": `${SITE}/#organization` };

export const guidePath = (slug: string, locale: ArtistLocale) => localizedPath(`/guides/${slug}`, locale)!;

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

function breadcrumbs(locale: ArtistLocale, last?: { name: string; url: string }) {
  const items = [
    { name: "SlowBlues", url: `${SITE}${homePath(locale)}` },
    { name: GUIDES_LABEL[locale], url: `${SITE}${localizedPath("/guides", locale)}` },
    ...(last ? [last] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function guidesHead(locale: ArtistLocale) {
  return {
    ...pageHead("/guides", locale),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbs(locale)) }],
  };
}

export function guideHead(slug: string, locale: ArtistLocale) {
  const guide = findGuide(slug);
  if (!guide) return { meta: [{ title: "SlowBlues" }] };
  const { title, description } = guide.text[locale];
  const url = `${SITE}${guidePath(slug, locale)}`;
  return {
    meta: [
      { title: `${title} — SlowBlues` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: guide.image },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: OG_LOCALE[locale] },
    ],
    links: [
      { rel: "canonical", href: url },
      ...SUPPORTED_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${guidePath(slug, l)}` })),
      { rel: "alternate", hreflang: "x-default", href: `${SITE}${guidePath(slug, "en")}` },
    ],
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
      { type: "application/ld+json", children: JSON.stringify(breadcrumbs(locale, { name: title, url })) },
    ],
  };
}
