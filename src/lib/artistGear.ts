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

export type ArtistGearLink = { path: string; label: string };

/** Guides and brand pages for the instruments a profile lists, for the "Blues Sound & Gear" box. */
export function artistGearLinks(a: ArtistRecord, locale: ArtistLocale): ArtistGearLink[] {
  const row = a as unknown as Record<string, unknown>;
  // Every language is read, so that the box says the same in all five.
  const listed = ["instruments", "instruments_en", "instruments_no"].flatMap((field) => (Array.isArray(row[field]) ? (row[field] as Array<InstrumentEntry | string | null>) : []));
  const text = [...listed.map((i) => (typeof i === "string" ? i : [i?.category, i?.name, i?.note].filter(Boolean).join(" "))), ...(a.instruments_simple ?? [])].join("\n");
  const extra = Object.hasOwn(EXTRA, a.slug) ? EXTRA[a.slug] : undefined;
  const not = Object.hasOwn(NOT, a.slug) ? NOT[a.slug] : [];
  const hits = RULES.filter(({ match, brand }) => (match.test(text) && !not.includes(brand.id)) || extra?.brands.includes(brand.id));
  const guides = new Set([...(extra?.guides ?? []), ...hits.flatMap((r) => r.guides ?? [])]);

  return [
    ...hits.map(({ brand }) => ({
      path: localizedPath(`/learn/gear/${brand.id}`, locale)!,
      label: LABEL[locale][hasGearGuide(brand.id) ? "withGuide" : "story"].replace("{brand}", brand.name),
    })),
    ...(hits.some((r) => r.course) ? [{ path: "/learn/play/harmonica", label: COURSE_LABEL[locale].harmonica }] : []),
    ...[...guides].map((id) => ({ path: learnGuidePath(id, locale), label: learnGuideText(id, locale).title })),
  ];
}
