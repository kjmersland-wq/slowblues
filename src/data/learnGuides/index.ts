import { IMG } from "@/data/images";
import { LEARN_GUIDE_LOCALES, localizedPath, type ArtistLocale } from "@/lib/locale";

// Titles and descriptions only: route heads, the sitemap, search and the menus
// need these on every page. The texts themselves are in ./bodies.ts and load
// with the guide pages.

export type LearnLocale = (typeof LEARN_GUIDE_LOCALES)[number];

export type LearnGuideMeta = {
  path: string;
  group: "instruments" | "play";
  image: string;
  /** `seoTitle` is for the browser tab and search results, `title` for headings and links. */
  text: Record<LearnLocale, { title: string; seoTitle: string; description: string }>;
};

export const LEARN_GUIDES = {
  instruments: {
    path: "/learn/instruments",
    group: "instruments",
    image: IMG.guitar,
    text: {
      en: { title: "Choose your blues instrument", seoTitle: "Blues Instruments: Which One Should You Learn?", description: "Guitar, resonator, harmonica, bass, drums or piano? What each one does in the blues, what a good first one costs, and the mistakes to avoid. For any age." },
      no: { title: "Velg ditt bluesinstrument", seoTitle: "Bluesinstrumenter: hvilket bør du lære?", description: "Gitar, resonator, munnspill, bass, trommer eller piano? Hva hvert av dem gjør i bluesen, hva et godt førsteinstrument koster, og feilene du kan unngå." },
    },
  },
  "best-blues-guitar-for-beginners": {
    path: "/learn/instruments/best-blues-guitar-for-beginners",
    group: "instruments",
    image: IMG.guitar,
    text: {
      en: { title: "Best blues guitar for beginners", seoTitle: "Best Blues Guitar for Beginners: A Buying Guide", description: "Acoustic or electric, single coil or humbucker, new or used? An honest buying guide to a first blues guitar, with three price levels and a shop checklist." },
      no: { title: "Beste bluesgitar for nybegynnere", seoTitle: "Beste bluesgitar for nybegynnere: kjøpeguide", description: "Akustisk eller elektrisk, single coil eller humbucker, ny eller brukt? En ærlig kjøpeguide til den første bluesgitaren, med tre prisklasser og sjekkliste." },
    },
  },
  "how-to-choose-a-blues-harmonica": {
    path: "/learn/instruments/how-to-choose-a-blues-harmonica",
    group: "instruments",
    image: IMG.harmonica,
    text: {
      en: { title: "How to choose a blues harmonica", seoTitle: "How to Choose a Blues Harmonica: Keys and Models", description: "Which harmonica do blues players use, which key should you buy first, and is a cheap one good enough? Cross harp keys, models and care, in plain words." },
      no: { title: "Slik velger du munnspill til blues", seoTitle: "Munnspill til blues: toneart, modell og pris", description: "Hvilket munnspill bruker bluesfolk, hvilken toneart kjøper du først, og holder det med et billig? Cross harp, modeller og stell, forklart med enkle ord." },
    },
  },
  "resonator-vs-electric-guitar-for-delta-blues": {
    path: "/learn/instruments/resonator-vs-electric-guitar-for-delta-blues",
    group: "instruments",
    image: IMG.sonHouse,
    text: {
      en: { title: "Resonator or electric for Delta blues?", seoTitle: "Resonator vs Electric Guitar for Delta Blues", description: "Steel body, wooden box or a plugged-in Telecaster? How resonator, acoustic and electric guitars compare for Delta blues and slide, and which to buy first." },
      no: { title: "Resonator eller elektrisk til delta blues?", seoTitle: "Resonator eller elektrisk gitar til delta blues?", description: "Stålkropp, trekasse eller en Telecaster med ledning? Slik skiller resonator, akustisk og elektrisk gitar seg til delta blues og slide, og dette kjøper du først." },
    },
  },
  "affordable-blues-instruments": {
    path: "/learn/instruments/affordable-blues-instruments",
    group: "instruments",
    image: IMG.jukeJoint,
    text: {
      en: { title: "Affordable blues instruments for all ages", seoTitle: "Affordable Blues Instruments for Teens and Adults", description: "How to start playing blues for 35, 200 or 400 euros: complete budgets, what to check on a used instrument, and what fits a 12-year-old or stiff fingers." },
      no: { title: "Rimelige bluesinstrumenter for alle aldre", seoTitle: "Rimelige bluesinstrumenter for unge og voksne", description: "Slik kommer du i gang med blues for 35, 200 eller 400 euro: hele budsjetter, hva du sjekker på et brukt instrument, og hva som passer for 12-åringen og stive fingre." },
    },
  },
  "first-12-weeks": {
    path: "/learn/play/first-12-weeks",
    group: "play",
    image: IMG.vinyl,
    text: {
      en: { title: "Your first 12 weeks of blues", seoTitle: "Learn Blues Guitar or Harmonica: 12-Week Plan", description: "A week-by-week plan for blues guitar or harmonica, 15 minutes a day. It follows our free lessons, with a tuner, a 12-bar counter and fixes for what goes wrong." },
      no: { title: "Dine første 12 uker med blues", seoTitle: "Lær bluesgitar eller munnspill: plan for 12 uker", description: "En plan uke for uke for bluesgitar eller munnspill, 15 minutter om dagen. Den følger de gratis leksjonene våre, med stemmetoner, taktteller og hjelp når det butter." },
    },
  },
  "how-to-play-slow-blues": {
    path: "/learn/play/how-to-play-slow-blues",
    group: "play",
    image: IMG.bbKing,
    text: {
      en: { title: "How to play slow blues", seoTitle: "How to Play Slow Blues: Timing, Feel and Space", description: "Slow blues looks easy and is not. How to count 12/8, stay in the pocket, bend a note in tune, answer your own phrases and leave room, on guitar or harmonica." },
      no: { title: "Slik spiller du slow blues", seoTitle: "Slik spiller du slow blues: timing, feeling og rom", description: "Slow blues ser lett ut, og er det ikke. Slik teller du 12/8, holder igjen, bender en tone rent, svarer deg selv og gir musikken rom, på gitar eller munnspill." },
    },
  },
  "start-blues-at-any-age": {
    path: "/learn/play/start-blues-at-any-age",
    group: "play",
    image: IMG.road,
    text: {
      en: { title: "Start playing blues at 12, 45 or 80", seoTitle: "Start Blues Late in Life, or at 12: It Works", description: "Too old, too young, no talent? Honest time frames, tips for teens and for stiff fingers, and true stories of blues players who started early and very late." },
      no: { title: "Begynn med blues som 12-, 45- eller 80-åring", seoTitle: "Begynne med blues sent i livet, eller som 12-åring", description: "For gammel, for ung, ikke noe talent? Ærlige tidsrammer, tips for unge og for stive fingre, og sanne historier om bluesfolk som begynte tidlig og svært sent." },
    },
  },
  "playing-blues-together": {
    path: "/learn/play/playing-blues-together",
    group: "play",
    image: IMG.crowd,
    text: {
      en: { title: "Playing blues together", seoTitle: "Playing Blues Together: Jams and Backing Tracks", description: "How to practise with backing tracks, play with one friend, and join your first blues jam without fear: what to say, when to play, and when to leave space." },
      no: { title: "Spille blues sammen", seoTitle: "Spille blues sammen: jam og backing tracks", description: "Slik øver du med backing tracks, spiller med én venn og blir med på din første bluesjam uten å grue deg: hva du sier, når du spiller, og når du lar være." },
    },
  },
  "start-a-blues-band": {
    path: "/learn/play/start-a-blues-band",
    group: "play",
    image: IMG.stage,
    text: {
      en: { title: "How to start a blues band", seoTitle: "How to Start a Blues Band: Teens and Adults", description: "Find the people, pick ten songs, book a room and play your first gig. A practical guide to starting a blues band, with a gear list and tips for teens and adults." },
      no: { title: "Slik starter du et bluesband", seoTitle: "Slik starter du et bluesband: unge og voksne", description: "Finn folkene, velg ti låter, skaff et øvelokale og spill den første konserten. En praktisk guide til å starte bluesband, med utstyrsliste og tips for unge og voksne." },
    },
  },
} satisfies Record<string, LearnGuideMeta>;

export type LearnGuideId = keyof typeof LEARN_GUIDES;

export const LEARN_GUIDE_IDS = Object.keys(LEARN_GUIDES) as LearnGuideId[];

/** The guide at /learn/<group>/<slug>, or undefined. */
export function findLearnGuide(group: LearnGuideMeta["group"], slug: string): LearnGuideId | undefined {
  return LEARN_GUIDE_IDS.find((id) => LEARN_GUIDES[id].path === `/learn/${group}/${slug}`);
}

export const isLearnLocale = (v: string): v is LearnLocale => (LEARN_GUIDE_LOCALES as readonly string[]).includes(v);

/** The language the guides are shown in for a reader of `locale`. */
export const learnLocale = (locale: ArtistLocale): LearnLocale => (isLearnLocale(locale) ? locale : "en");

export const learnGuideText = (id: LearnGuideId, locale: ArtistLocale) => LEARN_GUIDES[id].text[learnLocale(locale)];

export const learnGuidePath = (id: LearnGuideId, locale: ArtistLocale) => localizedPath(LEARN_GUIDES[id].path, locale)!;
