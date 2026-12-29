import { hasGearGuide } from "@/data/gearGuides/load";
import { learnGuidePath, learnGuideText, type LearnGuideId } from "@/data/learnGuides";
import type { ArtistRecord, InstrumentEntry } from "@/lib/artists";
import { COURSE_LABEL } from "@/lib/guidesLabel";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

const BRANDS = {
  hohner: "Hohner", "lee-oskar": "Lee Oskar", shure: "Shure", fender: "Fender", gibson: "Gibson", martin: "Martin", national: "National",
  "fender-amps": "Fender Amplifiers", marshall: "Marshall", vox: "Vox", dumble: "Dumble", ludwig: "Ludwig", gretsch: "Gretsch Drums",
} as const;
type BrandId = keyof typeof BRANDS;
type Rule = { match: RegExp; brand: { id: BrandId; name: string }; guides?: LearnGuideId[]; course?: "harmonica" };

const rule = (id: BrandId, match: RegExp, extra: Pick<Rule, "guides" | "course"> = {}): Rule => ({ match, brand: { id, name: BRANDS[id] }, ...extra });

// What the instrument list of a profile must say for a guide to be linked. The biography is not
// searched: it mentions people and places with the same names (Billy Gibson, Marshall Sehorn).
const RULES: Rule[] = [
  rule("hohner", /\b(harmonicas?|harp|munnspill|hohner)\b/i, { course: "harmonica", guides: ["how-to-choose-a-blues-harmonica"] }),
  rule("lee-oskar", /\blee oskar\b/i),
  rule("shure", /\b(shure|green bullet|520dx|(amplified|electric|forsterket|elektrisk) (harmonica|harp|munnspill))\b/i),
  rule("fender", /\b(stratocasters?|telecasters?|strats?|teles?|esquire|fender(?! (amp|bassman|twin|super|deluxe|vibro|concert|princeton|tweed|blues|champ)))\b/i, { guides: ["telecaster-vs-stratocaster-for-blues"] }),
  rule("gibson", /\b(gibson|les paul|es-?3[0-9]5|es-?1[0-9]{2}|flying v|firebird|lucille)\b/i),
  rule("national", /\b(resonator|resophonic|dobro|national (steel|duolian|style|reso|tricone|guitar|string))/i, { guides: ["resonator-vs-electric-guitar-for-delta-blues"] }),
  rule("martin", /\bmartin (0|d-|acoustic|guitar|gitar|om)/i),
  rule("fender-amps", /\b(fender (amp|bassman|twin|super|deluxe|vibro|concert|princeton|tweed|blues|champ)|bassman|super reverb|vibroverb|twin reverb)/i),
  rule("marshall", /\bmarshall\b/i),
  rule("vox", /\b(vox|ac-?30)\b/i),
  rule("dumble", /\bdumble\b/i),
  rule("ludwig", /\bludwig\b/i),
  rule("gretsch", /\bgretsch (drums?|kit|catalina|trommer|trommesett)/i),
];

// Profiles whose instrument list leaves out what the artist is known for playing.
const EXTRA: Record<string, { brands: BrandId[]; guides?: LearnGuideId[] }> = {
  "muddy-waters": { brands: ["fender"], guides: ["muddy-waters-gear"] },
  "john-mayall-bluesbreakers": { brands: ["gibson", "marshall"] },
  "luther-allison": { brands: ["gibson"] },
  "joe-bonamassa": { brands: ["gibson"] },
  "vibe-brothers-band": { brands: ["fender"] },
  "freddie-king": { brands: ["gibson"] },
  "lightnin-hopkins": { brands: ["gibson"] },
  "jimmy-reed": { brands: ["hohner"] },
  "good-time-charlie": { brands: ["hohner"] },
};

// Brands an instrument note mentions only to say that the artist did not play them.
const NOT: Record<string, BrandId[]> = { "charley-patton": ["gibson"] };

const LABEL: Record<ArtistLocale, { withGuide: string; story: string }> = {
  en: { withGuide: "{brand}: history and buyer's guide", story: "The story of {brand}" },
  no: { withGuide: "{brand}: historien og kjøpsguide", story: "Historien om {brand}" },
  sv: { withGuide: "{brand}: historien och köpguide", story: "Historien om {brand}" },
  de: { withGuide: "{brand}: Geschichte und Kaufberatung", story: "Die Geschichte von {brand}" },
  pl: { withGuide: "{brand}: historia i poradnik zakupowy", story: "Historia marki {brand}" },
};

// Profiles with an empty instrument list, where the text says what is played.
const PLAYS: Record<string, string> = {
  "amund-maarud": "Guitar",
  "big-bill-broonzy": "Acoustic guitar",
  "blind-willie-johnson": "Slide guitar",
  "copenhagen-blues-band": "Guitar",
  "free-band": "Guitar",
  "hungry-john-bergen-blues-band": "Guitar",
  "skip-james": "Acoustic guitar",
};

// When a profile names no make, it still says what is played. Then we link to the guide for that
// kind of instrument, and claim nothing about which one the artist has.
function byInstrument(played: string): { guides: LearnGuideId[]; course?: "guitar" } {
  const guitar = played.replace(/bass[- ]?(guitar|git)/gi, "");
  if (/\b(slide|bottleneck|lap[- ]?(steel|style))/i.test(guitar)) return { guides: ["resonator-vs-electric-guitar-for-delta-blues"], course: "guitar" };
  if (/guitar|gitar/i.test(guitar)) {
    const electric = /electric|elektrisk/i.test(guitar);
    const acoustic = /acoustic|akustisk|12-string/i.test(guitar);
    if (acoustic && !electric) return { guides: ["best-blues-guitar-for-beginners"], course: "guitar" };
    return { guides: ["best-guitars-for-slow-blues-under-500", electric ? "blues-amp-buying-guide" : "best-blues-guitar-for-beginners"], course: "guitar" };
  }
  if (/\b(piano|keyboards?|bass|drums?|trommer|kontrabass)\b/i.test(played)) return { guides: ["instruments"] };
  return { guides: [] };
}

export type ArtistGearLink = { path: string; label: string };

/**
 * Guides and brand pages for the instruments a profile lists, for the "Blues Sound & Gear" box.
 * `documented` is false when the profile only says which kind of instrument is played.
 */
export function artistGearLinks(a: ArtistRecord, locale: ArtistLocale): { links: ArtistGearLink[]; documented: boolean } {
  const row = a as unknown as Record<string, unknown>;
  // Every language is read, so that the box says the same in all five.
  const listed = ["instruments", "instruments_en", "instruments_no"].flatMap((field) => (Array.isArray(row[field]) ? (row[field] as Array<InstrumentEntry | string | null>) : []));
  const text = [...listed.map((i) => (typeof i === "string" ? i : [i?.category, i?.name, i?.note].filter(Boolean).join(" "))), ...(a.instruments_simple ?? [])].join("\n");
  const extra = Object.hasOwn(EXTRA, a.slug) ? EXTRA[a.slug] : undefined;
  const not = Object.hasOwn(NOT, a.slug) ? NOT[a.slug] : [];
  const hits = RULES.filter(({ match, brand }) => (match.test(text) && !not.includes(brand.id)) || extra?.brands.includes(brand.id));
  const documented = hits.length > 0 || !!extra?.guides;
  const played = [...listed.map((i) => (typeof i === "string" ? i : [i?.category, i?.name].filter(Boolean).join(" "))), ...(a.instruments_simple ?? []), Object.hasOwn(PLAYS, a.slug) ? PLAYS[a.slug] : ""].join("\n");
  const kind = documented ? undefined : byInstrument(played);
  const courses = [...(hits.some((r) => r.course) ? (["harmonica"] as const) : []), ...(kind?.course ? [kind.course] : [])];
  const guides = new Set([...(extra?.guides ?? []), ...hits.flatMap((r) => r.guides ?? []), ...(kind?.guides ?? [])]);

  const links = [
    ...hits.map(({ brand }) => ({
      path: localizedPath(`/learn/gear/${brand.id}`, locale)!,
      label: LABEL[locale][hasGearGuide(brand.id) ? "withGuide" : "story"].replace("{brand}", brand.name),
    })),
    ...courses.map((course) => ({ path: `/learn/play/${course}`, label: COURSE_LABEL[locale][course] })),
    ...[...guides].map((id) => ({ path: learnGuidePath(id, locale), label: learnGuideText(id, locale).title })),
  ];
  return { links, documented };
}
