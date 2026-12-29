import { SUPPORTED_LOCALES, OG_LOCALE, homePath, type ArtistLocale } from "@/lib/locale";

const SITE = "https://www.slow-blues.com";

// `n` is the live artist count ("236+ "), or "" when the database is unreachable.
const HOME_SEO: Record<ArtistLocale, { title: (n: string) => string; description: string }> = {
  en: {
    title: (n) => `SlowBlues — The Blues Encyclopedia: ${n}Artists, History & Reviews`,
    description:
      "From the Delta porch to electric Chicago: artist stories, blues history, guides, album reviews and concerts. An independent blues archive.",
  },
  no: {
    title: (n) => `SlowBlues — Bluesleksikonet: ${n}artister, historie og anmeldelser`,
    description:
      "Fra verandaen i deltaet til det elektriske Chicago: artisthistorier, blueshistorie, guider, anmeldelser og konserter. Et uavhengig bluesarkiv.",
  },
  sv: {
    title: (n) => `SlowBlues — Blueslexikonet: ${n}artister, historia och recensioner`,
    description:
      "Från verandan i deltat till det elektriska Chicago: artisthistorier, blueshistoria, guider, recensioner och konserter. Ett oberoende bluesarkiv.",
  },
  de: {
    title: (n) => `SlowBlues — Die Blues-Enzyklopädie: ${n}Künstler, Geschichte & Rezensionen`,
    description:
      "Von der Veranda im Delta bis ins elektrische Chicago: Künstlerporträts, Bluesgeschichte, Ratgeber, Rezensionen und Konzerte. Ein unabhängiges Archiv.",
  },
  pl: {
    title: (n) => `SlowBlues — Encyklopedia bluesa: ${n}artystów, historia i recenzje`,
    description:
      "Od werandy w Delcie po elektryczne Chicago: sylwetki artystów, historia bluesa, poradniki, recenzje i koncerty. Niezależne archiwum bluesa.",
  },
};

export function homeHead(locale: ArtistLocale, artistCount: number | undefined) {
  const title = HOME_SEO[locale].title(artistCount ? `${artistCount}+ ` : "");
  const description = HOME_SEO[locale].description;
  const url = `${SITE}${homePath(locale)}`;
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
  };
}
