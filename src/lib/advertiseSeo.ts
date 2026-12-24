import { SUPPORTED_LOCALES, OG_LOCALE, advertisePath, type ArtistLocale } from "@/lib/locale";

const SITE = "https://www.slow-blues.com";

const ADVERTISE_SEO: Record<ArtistLocale, { title: string; description: string }> = {
  en: {
    title: "Advertise & Partner — SlowBlues",
    description: "Partner with SlowBlues — sponsored stories, festival features and collaborations reaching a global blues audience.",
  },
  no: {
    title: "Annonser og samarbeid — SlowBlues",
    description: "Samarbeid med SlowBlues — sponsede saker, festivalomtaler og partnerskap som når et globalt bluespublikum.",
  },
  sv: {
    title: "Annonsera och samarbeta — SlowBlues",
    description: "Samarbeta med SlowBlues — sponsrade artiklar, festivalreportage och partnerskap som når en global bluespublik.",
  },
  de: {
    title: "Werbung & Partnerschaft — SlowBlues",
    description: "Partner von SlowBlues werden — gesponserte Beiträge, Festival-Features und Kooperationen für ein weltweites Blues-Publikum.",
  },
  pl: {
    title: "Reklama i współpraca — SlowBlues",
    description: "Współpracuj ze SlowBlues — artykuły sponsorowane, prezentacje festiwali i partnerstwa docierające do fanów bluesa na całym świecie.",
  },
};

export function advertiseHead(locale: ArtistLocale) {
  const { title, description } = ADVERTISE_SEO[locale];
  const url = `${SITE}${advertisePath(locale)}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: OG_LOCALE[locale] },
    ],
    links: [
      { rel: "canonical", href: url },
      ...SUPPORTED_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${advertisePath(l)}` })),
      { rel: "alternate", hreflang: "x-default", href: `${SITE}${advertisePath("en")}` },
    ],
  };
}
