import { SUPPORTED_LOCALES, OG_LOCALE, homePath, type ArtistLocale } from "@/lib/locale";
import heroJukeImg from "@/assets/hero-juke.webp";

const SITE = "https://www.slow-blues.com";

const HOME_SEO: Record<ArtistLocale, { title: string; description: string }> = {
  en: {
    title: "SlowBlues — Blues Artists, History & Listening Guides",
    description:
      "Explore blues artist stories, recordings and history, from Delta roots to Chicago electric. Find listening guides and learn to play guitar or harmonica.",
  },
  no: {
    title: "SlowBlues — Bluesartister, historie og lytteguider",
    description:
      "Bli kjent med bluesens artister, opptak og historie, fra Delta til elektriske Chicago. Finn lytteguider og lær å spille gitar eller munnspill.",
  },
  sv: {
    title: "SlowBlues — Bluesartister, historia och lyssningsguider",
    description:
      "Upptäck bluesens artister, inspelningar och historia, från deltat till elektriska Chicago. Hitta lyssningstips och lär dig spela gitarr eller munspel.",
  },
  de: {
    title: "SlowBlues — Blues-Künstler, Geschichte & Hörtipps",
    description:
      "Entdecke Blues-Künstler, Aufnahmen und Geschichte, vom Delta bis zum elektrischen Chicago. Finde Hörtipps und lerne Gitarre oder Mundharmonika spielen.",
  },
  pl: {
    title: "SlowBlues — Artyści bluesowi, historia i czego posłuchać",
    description:
      "Poznaj artystów, nagrania i historię bluesa, od Delty po elektryczne Chicago. Sprawdź, czego posłuchać, i zacznij grać na gitarze lub harmonijce.",
  },
};

export function homeHead(locale: ArtistLocale) {
  const { title, description } = HOME_SEO[locale];
  const url = `${SITE}${homePath(locale)}`;
  const imageUrl = new URL(heroJukeImg, SITE).href;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "SlowBlues.com — Global Blues Encyclopedia. Live the blues. Discover more." },
      { property: "og:locale", content: OG_LOCALE[locale] },
    ],
    links: [
      { rel: "canonical", href: url },
      ...SUPPORTED_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${homePath(l)}` })),
      { rel: "alternate", hreflang: "x-default", href: `${SITE}${homePath("en")}` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: title,
              description,
              inLanguage: locale,
              isPartOf: { "@id": `${SITE}/#website` },
              publisher: { "@id": `${SITE}/#publisher` },
              primaryImageOfPage: { "@id": `${url}#primaryimage` },
            },
            {
              "@type": "ImageObject",
              "@id": `${url}#primaryimage`,
              contentUrl: imageUrl,
              width: 1920,
              height: 1080,
            },
          ],
        }).replace(/</g, "\\u003c"),
      },
    ],
  };
}
