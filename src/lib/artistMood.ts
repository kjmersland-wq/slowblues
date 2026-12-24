// The "feel" and "sound & technique" lines on an artist profile. Neither has a column of its
// own: the feel follows from the styles on the profile, and the technique line only repeats
// what the profile's own text says about tuning, playing style and guitars.
import type { ArtistRecord, InstrumentEntry } from "./artists";
import { canonicalGenre } from "./artistTerms";
import type { ArtistLocale } from "./locale";

type Words = Record<ArtistLocale, string>;

const MOODS = {
  raw: { no: "Rå", en: "Raw", sv: "Rå", de: "Rau", pl: "Surowy" },
  electric: {
    no: "Elektrisk",
    en: "Electric",
    sv: "Elektrisk",
    de: "Elektrisch",
    pl: "Elektryczny",
  },
  hypnotic: {
    no: "Hypnotisk",
    en: "Hypnotic",
    sv: "Hypnotisk",
    de: "Hypnotisch",
    pl: "Hipnotyczny",
  },
  lateNight: {
    no: "Sen kveld",
    en: "Late night",
    sv: "Sen kväll",
    de: "Spätabends",
    pl: "Późny wieczór",
  },
  smoky: {
    no: "Røykfylt klubb",
    en: "Smoky club",
    sv: "Rökig klubb",
    de: "Verrauchter Club",
    pl: "Zadymiony klub",
  },
  porch: {
    no: "Verandakveld",
    en: "Front porch",
    sv: "Verandakväll",
    de: "Abend auf der Veranda",
    pl: "Wieczór na werandzie",
  },
  stripped: {
    no: "Nedstrippet",
    en: "Stripped back",
    sv: "Avskalad",
    de: "Reduziert",
    pl: "Oszczędny",
  },
  close: { no: "Tett på", en: "Up close", sv: "Nära", de: "Ganz nah", pl: "Kameralny" },
  loud: { no: "Høyt volum", en: "Turned up", sv: "Hög volym", de: "Laut aufgedreht", pl: "Głośny" },
  driving: { no: "Trøkk", en: "Hard-driving", sv: "Tryck", de: "Druckvoll", pl: "Z ikrą" },
  soulful: { no: "Sjelfull", en: "Soulful", sv: "Själfull", de: "Seelenvoll", pl: "Pełen duszy" },
  warm: { no: "Varm", en: "Warm", sv: "Varm", de: "Warm", pl: "Ciepły" },
  swinging: { no: "Svingende", en: "Swinging", sv: "Svängig", de: "Swingend", pl: "Rozkołysany" },
  dancing: {
    no: "Dansegulv",
    en: "Dance floor",
    sv: "Dansgolv",
    de: "Tanzboden",
    pl: "Na parkiet",
  },
  playful: { no: "Leken", en: "Playful", sv: "Lekfull", de: "Verspielt", pl: "Figlarny" },
  wailing: { no: "Klagende", en: "Wailing", sv: "Klagande", de: "Klagend", pl: "Zawodzący" },
  uplifting: {
    no: "Oppløftende",
    en: "Uplifting",
    sv: "Upplyftande",
    de: "Erhebend",
    pl: "Podnoszący na duchu",
  },
  groovy: { no: "Groovy", en: "In the pocket", sv: "Groovig", de: "Groovig", pl: "Z groove’em" },
  wistful: { no: "Vemodig", en: "Wistful", sv: "Vemodig", de: "Wehmütig", pl: "Melancholijny" },
  dusty: {
    no: "Støvete landevei",
    en: "Dusty road",
    sv: "Dammig landsväg",
    de: "Staubige Landstraße",
    pl: "Zakurzona droga",
  },
  barroom: {
    no: "Barpiano",
    en: "Barroom piano",
    sv: "Barpiano",
    de: "Barpiano",
    pl: "Pianino w barze",
  },
  dreamy: { no: "Drømmende", en: "Dreamy", sv: "Drömsk", de: "Verträumt", pl: "Senny" },
} satisfies Record<string, Words>;

type Mood = keyof typeof MOODS;

/** First match wins. `style` is the anchor on /styles, for the styles described there. */
const STYLE_MOODS: Array<[RegExp, Mood[], string?]> = [
  [/delta/, ["raw", "stripped", "hypnotic"], "delta"],
  [/chicago/, ["electric", "smoky", "raw"], "chicago"],
  [/texas/, ["electric", "swinging", "driving"], "texas"],
  [/british/, ["loud", "wistful", "electric"], "british"],
  [/piedmont|ragtime/, ["playful", "porch", "close"], "piedmont"],
  [/jump|swing/, ["swinging", "dancing", "playful"], "jump"],
  [/soul|memphis/, ["soulful", "warm", "lateNight"], "soul-blues"],
  [/hill country|desert|voodoo|swamp/, ["hypnotic", "raw", "dusty"]],
  [/boogie/, ["dancing", "hypnotic", "barroom"]],
  [/gospel/, ["uplifting", "soulful", "raw"]],
  [/funk|reggae/, ["groovy", "dancing", "warm"]],
  [/country|folk|roots|americana|yodel|singer-songwriter|chanson/, ["porch", "dusty", "close"]],
  [/acoustic/, ["close", "stripped", "porch"]],
  [/slide/, ["wailing", "electric", "raw"]],
  [/harmonica/, ["wailing", "smoky", "close"]],
  [/piano|new orleans/, ["barroom", "playful", "warm"]],
  [/jazz|vaudeville|west coast|kansas city/, ["lateNight", "swinging", "smoky"]],
  [/rhythm and blues|rock and roll/, ["dancing", "smoky", "warm"]],
  [/psychedelic/, ["dreamy", "loud", "electric"]],
  [/rock/, ["loud", "driving", "electric"]],
  [/nordic/, ["wistful", "lateNight", "close"]],
  [/contemporary/, ["warm", "electric", "lateNight"], "modern-electric"],
  [/electric|power trio/, ["electric", "smoky", "driving"], "modern-electric"],
  [/blues/, ["smoky", "lateNight", "raw"]],
];

export type MoodTag = { label: string; style?: string };

/** Two to four words for how the music feels, taken in turn from each style on the profile. */
export function moodTags(styles: string[], locale: ArtistLocale): MoodTag[] {
  const rules = styles
    .map((s) => STYLE_MOODS.find(([pattern]) => pattern.test(canonicalGenre(s))))
    .filter((r) => !!r);
  const tags = new Map<Mood, string | undefined>();
  for (let round = 0; round < 3; round++) {
    for (const [, moods, style] of rules) {
      const mood = moods[round];
      if (mood && !tags.has(mood) && tags.size < 4) tags.set(mood, style);
    }
  }
  if (tags.size < 2) return [];
  return [...tags].map(([mood, style]) => ({ label: MOODS[mood][locale], style }));
}

/* ---------- Sound & technique ---------- */

const TECHNIQUES: Array<[RegExp, Words]> = [
  [
    /bottleneck/i,
    {
      no: "Bottleneck-slide",
      en: "Bottleneck slide",
      sv: "Bottleneck-slide",
      de: "Bottleneck-Slide",
      pl: "Bottleneck slide",
    },
  ],
  [
    /\bslide\b/i,
    {
      no: "Slidegitar",
      en: "Slide guitar",
      sv: "Slidegitarr",
      de: "Slide-Gitarre",
      pl: "Gitara slide",
    },
  ],
  [
    /\blap[- ]?steel\b/i,
    { no: "Lap steel", en: "Lap steel", sv: "Lap steel", de: "Lap Steel", pl: "Lap steel" },
  ],
  [
    /finger-?(?:pick|style)/i,
    {
      no: "Fingerspill",
      en: "Fingerpicking",
      sv: "Fingerspel",
      de: "Fingerpicking",
      pl: "Fingerpicking",
    },
  ],
  [
    /upside[- ]down/i,
    {
      no: "Gitaren opp ned",
      en: "Guitar upside down",
      sv: "Gitarren upp och ner",
      de: "Gitarre verkehrt herum",
      pl: "Gitara do góry nogami",
    },
  ],
  [
    /(?:12|twelve)[- ]string/i,
    {
      no: "Tolvstrengs",
      en: "Twelve-string",
      sv: "Tolvsträngad",
      de: "Zwölfsaitig",
      pl: "Dwunastostrunowa",
    },
  ],
  [
    /(?:8|eight)[- ]string/i,
    {
      no: "Åttestrengs",
      en: "Eight-string",
      sv: "Åttasträngad",
      de: "Achtsaitig",
      pl: "Ośmiostrunowa",
    },
  ],
  [/tremolo/i, { no: "Tremolo", en: "Tremolo", sv: "Tremolo", de: "Tremolo", pl: "Tremolo" }],
  [
    /\btuned down\b/i,
    {
      no: "Stemt ned",
      en: "Tuned down",
      sv: "Nedstämd",
      de: "Tiefer gestimmt",
      pl: "Obniżony strój",
    },
  ],
];

const MINOR: Words = { no: "-moll", en: " minor", sv: "-moll", de: "-Moll", pl: "-moll" };

// Models only: their names read the same in every language.
const GUITARS =
  /\b(?:Stratocaster|Telecaster|Jazzmaster|Les Paul|Flying V|Firebird|Explorer|ES-\d{3}|Gibson SG|Danelectro|Silvertone|Rickenbacker|National (?:[Ss]teel|Duolian|Triolian|Style O)|Stella|Dobro|ResoLectric|Epiphone \w+)\b/g;

/** Tuning, playing style and guitars, as far as the profile's own text mentions them. */
export function techniqueTags(a: ArtistRecord, locale: ArtistLocale): string[] {
  const row = a as unknown as Record<string, unknown>;
  // The English texts are read because every profile has them; only the wording found is
  // shown, in the page language.
  const gear = ((row.instruments_en ?? []) as Array<InstrumentEntry | string>)
    .map((i) => (typeof i === "string" ? i : `${i.name ?? ""}. ${i.note ?? ""}`))
    .join(" ");
  const played = [gear, ...a.instruments_simple].join(" ");
  const prose = [played, a.biography_en, a.influence_en].join(" ");

  const tunings = [...prose.matchAll(/\bopen[- ]([A-G])\b([- ]minor|m\b)?/g)].map(
    (m) => `Open ${m[1]}${m[2] ? MINOR[locale] : ""}`,
  );
  if (/\bDADGAD\b/.test(prose)) tunings.push("DADGAD");
  const plays = /guitar|gitar|slide|steel|dobro/i.test(played);
  const techniques = TECHNIQUES.filter(([pattern]) => plays && pattern.test(played)).map(
    ([, words]) => words[locale],
  );
  if (/bottleneck/i.test(played)) techniques.splice(1, 1); // plain "slide" adds nothing next to it
  const guitars = [...gear.matchAll(GUITARS)].map((m) => m[0]);
  return [...new Set([...tunings, ...techniques.slice(0, 3), ...guitars])].slice(0, 4);
}
