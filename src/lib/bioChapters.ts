// Divides a biography into chapters by life phase. The phases follow from years in the text
// and in the artist row (birth, first record, death), so the headings say no more than the
// data does, and they fall in the same places whichever language the page is in.
import { isGroup } from "./artistJsonLd";
import type { BioBlock } from "./artistProfile";
import type { ArtistRecord } from "./artists";
import type { ArtistLocale } from "./locale";

type Phase = "roots" | "groupRoots" | "rise" | "groupRise" | "road" | "recent" | "last";

const PHASES: Record<Phase, Record<ArtistLocale, string>> = {
  roots: {
    no: "Oppvekst og tidlige år",
    en: "Growing up and early years",
    sv: "Uppväxt och tidiga år",
    de: "Kindheit und frühe Jahre",
    pl: "Dzieciństwo i wczesne lata",
  },
  groupRoots: {
    no: "Slik startet det",
    en: "How it started",
    sv: "Så började det",
    de: "Wie alles begann",
    pl: "Jak to się zaczęło",
  },
  rise: {
    no: "Karrieren tar form",
    en: "A career takes shape",
    sv: "Karriären tar form",
    de: "Die Karriere nimmt Form an",
    pl: "Kariera nabiera kształtu",
  },
  groupRise: {
    no: "Bandet finner formen",
    en: "The band finds its feet",
    sv: "Bandet hittar formen",
    de: "Die Band findet ihren Weg",
    pl: "Zespół nabiera kształtu",
  },
  road: {
    no: "Videre på veien",
    en: "Further down the road",
    sv: "Vidare på vägen",
    de: "Weiter auf dem Weg",
    pl: "Dalsza droga",
  },
  recent: {
    no: "De senere årene",
    en: "Recent years",
    sv: "De senare åren",
    de: "Die späteren Jahre",
    pl: "Późniejsze lata",
  },
  last: {
    no: "De siste årene",
    en: "The final years",
    sv: "De sista åren",
    de: "Die letzten Lebensjahre",
    pl: "Ostatnie lata życia",
  },
};

export type BioChapter = { id: string; title: string | null; paragraphs: string[] };

const MIN_BLOCKS = 4; // shorter texts read fine without headings
const LONG_CHAPTER = 5;
const RECENT_YEARS = 10;
const YOUTH = 22;

const yearsIn = (text: string) =>
  [...text.matchAll(/\b(1[89]\d\d|20\d\d)\b/g)].map((m) => Number(m[1]));
const firstYear = (text: string | null | undefined) => yearsIn(text ?? "")[0];

/** The first chapter is the opening paragraph; it stands without a heading. */
export function bioChapters(
  blocks: BioBlock[],
  a: ArtistRecord,
  locale: ArtistLocale,
): BioChapter[] {
  const chapters: BioChapter[] = [];
  const add = (title: string | null, paragraphs: string[]) =>
    paragraphs.length > 0 &&
    chapters.push({ id: `biografi-${chapters.length + 1}`, title, paragraphs });

  // The text has headings of its own: those win.
  if (blocks.some((b) => b.type === "heading")) {
    let title: string | null = null;
    let paragraphs: string[] = [];
    for (const b of blocks) {
      if (b.type === "heading") {
        add(title, paragraphs);
        title = b.text;
        paragraphs = [];
      } else paragraphs.push(b.text);
    }
    add(title, paragraphs);
    return chapters;
  }

  const texts = blocks.map((b) => b.text);
  if (texts.length < MIN_BLOCKS) {
    add(null, texts);
    return chapters;
  }

  const group = isGroup(a);
  const phases = phasesOf(texts, a, group);
  add(null, texts.slice(0, 1));
  for (let i = 1; i < texts.length;) {
    let end = i + 1;
    while (end < texts.length && phases[end] === phases[i]) end++;
    add(PHASES[phases[i]][locale], texts.slice(i, end));
    i = end;
  }
  return chapters;
}

function phasesOf(texts: string[], a: ArtistRecord, group: boolean): Phase[] {
  const n = texts.length;
  const years = texts.map(yearsIn);
  const born = group ? undefined : firstYear(a.born);
  const died = group ? undefined : firstYear(a.died);
  // The English discography is the complete one, and using one language keeps the chapters
  // alike in all five.
  const records = (
    (a as unknown as { discography_en?: Array<{ year?: string | number }> }).discography_en ?? []
  )
    .map((d) => firstYear(String(d?.year ?? "")))
    .filter((y): y is number => !!y && (!born || y > born + 10));
  const debut = records.length > 0 ? Math.min(...records) : firstYear(a.active_years);

  // Roots: from the second paragraph for as long as the story is before the first record. A
  // person needs a birth or a youth in there; an incomplete discography is not a childhood.
  let rise = 1;
  if (debut) {
    const isBefore = (i: number) => {
      const known = years[i].filter((y) => !born || y >= born);
      return known.length > 0 && Math.min(...known) < debut;
    };
    for (let i = 1; i < n - 1; i++) {
      if (isBefore(i)) rise = i + 1;
      else if (years[i].length > 0) break;
    }
    const youth =
      !!born && years.slice(1, rise).some((ys) => ys.some((y) => y >= born && y <= born + YOUTH));
    if (!group && !youth) rise = 1;
  }
  // Some texts open with a scene from later in life before they get to the birth.
  if (born)
    rise = Math.max(rise, 1 + years.findIndex((ys, i) => i > 0 && i < n / 2 && ys.includes(born)));

  // The end: from the paragraph in the second half that reaches the year of death, or, for
  // someone still playing, a closing stretch that is all about the last ten years.
  let end = n;
  if (died) {
    const i = years.findIndex((y, k) => k >= rise && k >= n / 2 && y.includes(died));
    if (i > 0) end = i;
  } else if (!a.died) {
    const since = new Date().getFullYear() - RECENT_YEARS;
    // Someone who started out a few years ago has no "recent years" to tell apart.
    const established = !!debut && debut < since - RECENT_YEARS / 2;
    while (
      established &&
      end - 1 > rise &&
      years[end - 1].length > 0 &&
      Math.min(...years[end - 1]) >= since
    )
      end--;
  }

  const middle = end - rise;
  const road = middle >= LONG_CHAPTER ? rise + Math.ceil(middle / 2) : end;
  return texts.map((_, i) =>
    i < rise
      ? group
        ? "groupRoots"
        : "roots"
      : i < road
        ? group
          ? "groupRise"
          : "rise"
        : i < end
          ? "road"
          : died
            ? "last"
            : "recent",
  );
}

/** A quote short enough to set large between two chapters. */
export const isPullQuote = (quote: string) => quote.length >= 40 && quote.length <= 240;
