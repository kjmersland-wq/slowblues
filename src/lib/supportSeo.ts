import { OG_LOCALE, type ArtistLocale } from "@/lib/locale";
import { DONATIONS_ENABLED } from "@/lib/donations";
import { SHOP_ENABLED } from "@/lib/shop";

const SITE = "https://www.slow-blues.com";

// English lives at /support; the other four languages at /no/support, /sv/support, /de/support, /pl/support.
export const SUPPORT_SEO: Record<ArtistLocale, { title: string; description: string }> = {
  en: {
    title: "Support SlowBlues — keep the blues archive alive",
    description:
      `${DONATIONS_ENABLED ? `Support SlowBlues with a one-time or monthly contribution${SHOP_ENABLED ? ", or buy official merch" : ""}` : "Support SlowBlues by buying official merch"}. An independent blues archive with no display ads in the artist articles.`,
  },
  no: {
    title: "Støtt SlowBlues — hold blues-arkivet i live",
    description:
      `${DONATIONS_ENABLED ? `Støtt SlowBlues med et engangsbeløp eller månedlig støtte${SHOP_ENABLED ? ", eller kjøp offisiell merch" : ""}` : "Støtt SlowBlues ved å kjøpe offisiell merch"}. Et uavhengig bluesarkiv uten displayannonser i artistartiklene.`,
  },
  sv: {
    title: "Stöd SlowBlues — håll bluesarkivet vid liv",
    description:
      `${DONATIONS_ENABLED ? `Stöd SlowBlues med ett engångsbelopp eller månatligt stöd${SHOP_ENABLED ? ", eller köp officiell merch" : ""}` : "Stöd SlowBlues genom att köpa officiell merch"}. Ett oberoende bluesarkiv utan displayannonser i artistartiklarna.`,
  },
  de: {
    title: "SlowBlues unterstützen — das Blues-Archiv am Leben halten",
    description:
      `${DONATIONS_ENABLED ? `Unterstütze SlowBlues mit einer einmaligen oder monatlichen Spende${SHOP_ENABLED ? " oder kaufe offiziellen Merch" : ""}` : "Unterstütze SlowBlues mit dem Kauf von offiziellem Merch"}. Ein unabhängiges Blues-Archiv ohne Display-Werbung in den Künstlerartikeln.`,
  },
  pl: {
    title: "Wesprzyj SlowBlues — utrzymaj archiwum bluesa przy życiu",
    description:
      `${DONATIONS_ENABLED ? `Wesprzyj SlowBlues jednorazowo lub miesięczną wpłatą${SHOP_ENABLED ? " albo kup oficjalny merch" : ""}` : "Wesprzyj SlowBlues, kupując oficjalny merch"}. Niezależne archiwum bluesa bez reklam displayowych w artykułach o artystach.`,
  },
};

export function supportPath(locale: ArtistLocale): string {
  return locale === "en" ? "/support" : `/${locale}/support`;
}

export function supportHead(locale: ArtistLocale) {
  const { title, description } = SUPPORT_SEO[locale];
  const url = `${SITE}${supportPath(locale)}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: OG_LOCALE[locale] },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hreflang: "en", href: `${SITE}/support` },
      { rel: "alternate", hreflang: "no", href: `${SITE}/no/support` },
      { rel: "alternate", hreflang: "sv", href: `${SITE}/sv/support` },
      { rel: "alternate", hreflang: "de", href: `${SITE}/de/support` },
      { rel: "alternate", hreflang: "pl", href: `${SITE}/pl/support` },
      { rel: "alternate", hreflang: "x-default", href: `${SITE}/support` },
    ],
  };
}
