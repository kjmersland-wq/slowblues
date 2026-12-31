import type { ArtistLocale } from "@/lib/locale";

export type ArtistCountry = {
  slug: string;
  /** As it stands in the `country` column of the artists table. */
  country: string;
  /** The artist whose photo stands behind the heading. */
  lead: string;
  /** Heading on the page, link text and title in search results. */
  title: Record<ArtistLocale, string>;
};

/** The pages that gather the artists of one country, at /artists/country/<slug>. Their texts are in artistCountryTexts.ts. */
export const ARTIST_COUNTRIES: ArtistCountry[] = [
  {
    slug: "norway",
    country: "Norway",
    lead: "knut-reiersrud",
    title: {
      no: "Norske bluesartister og gitarister",
      en: "Norwegian Blues Artists and Guitarists",
      sv: "Norska bluesartister och gitarrister",
      de: "Norwegische Bluesmusiker und Gitarristen",
      pl: "Norwescy bluesmani i gitarzyści",
    },
  },
  {
    slug: "sweden",
    country: "Sweden",
    lead: "louise-hoffsten",
    title: {
      no: "Svenske bluesartister og band",
      en: "Swedish Blues Artists and Bands",
      sv: "Svenska bluesartister och bluesband",
      de: "Schwedische Bluesmusiker und Bands",
      pl: "Szwedzcy bluesmani i zespoły bluesowe",
    },
  },
  {
    slug: "denmark",
    country: "Denmark",
    lead: "thorbjorn-risager",
    title: {
      no: "Danske bluesartister og sangere",
      en: "Danish Blues Artists and Singers",
      sv: "Danska bluesartister och sångare",
      de: "Dänische Bluesmusiker und Sänger",
      pl: "Duńscy bluesmani i wokaliści",
    },
  },
  {
    slug: "germany",
    country: "Germany",
    lead: "henrik-freischlader",
    title: {
      no: "Tyske bluesartister og gitarister",
      en: "German Blues Artists and Guitarists",
      sv: "Tyska bluesartister och gitarrister",
      de: "Deutsche Bluesmusiker und Blues-Gitarristen",
      pl: "Niemieccy bluesmani i gitarzyści",
    },
  },
  {
    slug: "poland",
    country: "Poland",
    lead: "tadeusz-nalepa",
    title: {
      no: "Polske bluesartister og bluesband",
      en: "Polish Blues Artists and Bands",
      sv: "Polska bluesartister och bluesband",
      de: "Polnische Bluesmusiker und Bluesbands",
      pl: "Polscy bluesmani i zespoły bluesowe",
    },
  },
  {
    slug: "united-kingdom",
    country: "United Kingdom",
    lead: "peter-green",
    title: {
      no: "Britiske bluesartister og gitarister",
      en: "British Blues Artists, Singers and Guitarists",
      sv: "Brittiska bluesartister och gitarrister",
      de: "Britische Bluesmusiker und Gitarristen",
      pl: "Brytyjscy bluesmani i gitarzyści",
    },
  },
  {
    slug: "italy",
    country: "Italy",
    lead: "fabio-treves",
    title: {
      no: "Italienske bluesartister og band",
      en: "Italian Blues Artists and Bands",
      sv: "Italienska bluesartister och bluesband",
      de: "Italienische Bluesmusiker und Bluesbands",
      pl: "Włoscy bluesmani i zespoły bluesowe",
    },
  },
  {
    slug: "france",
    country: "France",
    lead: "jean-jacques-milteau",
    title: {
      no: "Franske bluesartister og band",
      en: "French Blues Artists and Bands",
      sv: "Franska bluesartister och bluesband",
      de: "Französische Bluesmusiker und Bluesbands",
      pl: "Francuscy bluesmani i zespoły bluesowe",
    },
  },
];

export const countryPath = (slug: string) => `/artists/country/${slug}`;
