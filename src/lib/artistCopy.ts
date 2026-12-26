import type { ArtistLocale } from "./locale";

// Listing-page copy. The profile count is ALWAYS passed in from the live
// `artists` table (fetchArtistStats) -- never hardcode a number here.
const COPY: Record<ArtistLocale, { title: string; seo: (n: string) => { title: string; description: string }; eyebrow: (n: number) => string; lead: (n: number) => string }> = {
  no: {
    title: "Artister",
    seo: (n) => ({
      title: `Bluesartister fra A til Å: ${n}biografier | SlowBlues`,
      description: `Finn bluesartisten du leter etter: ${n}biografier med album, videoer og historier, fra Robert Johnson og Muddy Waters til dagens norske og nordiske navn.`,
    }),
    eyebrow: (n) => `${n}+ profiler`,
    lead: (n) => `${n}+ bluesartist-profiler — pionerene, mestrene og dagens stemmer.`,
  },
  en: {
    title: "Artists",
    seo: (n) => ({
      title: `Blues Artists A–Z: ${n}Biographies | SlowBlues`,
      description: `Find your blues artist: ${n}biographies with albums, videos and stories, from Robert Johnson and Muddy Waters to the names on the road today.`,
    }),
    eyebrow: (n) => `${n}+ profiles`,
    lead: (n) => `${n}+ blues artist profiles — pioneers, masters and today's voices.`,
  },
  sv: {
    title: "Artister",
    seo: (n) => ({
      title: `Bluesartister från A till Ö: ${n}biografier | SlowBlues`,
      description: `Hitta bluesartisten du söker: ${n}biografier med album, videor och historier, från Robert Johnson och Muddy Waters till dagens svenska och nordiska namn.`,
    }),
    eyebrow: (n) => `${n}+ profiler`,
    lead: (n) => `${n}+ artistprofiler — pionjärerna, mästarna och dagens röster.`,
  },
  de: {
    title: "Künstler",
    seo: (n) => ({
      title: `Blues-Künstler von A bis Z: ${n}Biografien | SlowBlues`,
      description: `Finde deinen Blues-Künstler: ${n}Biografien mit Alben, Videos und Geschichten, von Robert Johnson und Muddy Waters bis zu den Bluesbands von heute.`,
    }),
    eyebrow: (n) => `${n}+ Profile`,
    lead: (n) => `${n}+ Blues-Künstlerprofile — Pioniere, Meister und heutige Stimmen.`,
  },
  pl: {
    title: "Artyści",
    seo: () => ({
      title: "Artyści bluesowi od A do Z – biografie i płyty | SlowBlues",
      description: "Znajdź swojego artystę bluesowego: biografie, płyty, wideo i historie, od Roberta Johnsona i Muddy’ego Watersa po polskich bluesmanów, jak Tadeusz Nalepa i Dżem.",
    }),
    eyebrow: (n) => `${n}+ profili`,
    lead: (n) => `${n}+ profili bluesmanów — pionierzy, mistrzowie i głosy dnia dzisiejszego.`,
  },
};

export function artistListCopy(locale: ArtistLocale, count: number) {
  const c = COPY[locale];
  // count === 0 only when the DB call failed -- drop the number rather than print "0+".
  const n = count > 0 ? count : 0;
  return {
    title: c.title,
    // What Google shows; the heading on the page stays short.
    seo: c.seo(n ? `${n} ` : ""),
    eyebrow: n ? c.eyebrow(n) : "Hall of Fame",
    lead: n ? c.lead(n) : c.lead(0).replace(/^0\+\s*/, ""),
  };
}

// schema.org ItemList for an artist archive page.
export function buildArtistItemList(
  site: string,
  artists: Array<{ slug: string; name: string }>,
  pathFor: (slug: string) => string,
  name: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: artists.length,
    itemListElement: artists.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site}${pathFor(a.slug)}`,
      name: a.name,
    })),
  };
}
