// Turns a stored artist row into what the profile page shows: readable paragraphs, a
// timeline, key songs, life years. Everything here is derived from the row -- nothing is
// invented, and text that does not fit one place on the page is passed on to another.
import { isGroup } from "./artistJsonLd";
import type { ArtistRecord, DiscographyEntry, InstrumentEntry } from "./artists";
import {
  isCountry,
  localizeInstrumentCategory,
  localizeInstruments,
  localizePlace,
} from "./artistTerms";
import type { ArtistLocale } from "./locale";
import { normName } from "./nameIndex";

/* ---------- Source notes ---------- */

const SOURCE_WORD = "(?:Kilder?|Källa|Källor|Kalla|Quellen?|Źródł[oa]|Zrodl[oa]|Sources?)";
const INLINE_SOURCE = new RegExp(
  `\\s*\\(${SOURCE_WORD}\\s*:\\s*((?:[^()]|\\([^()]*\\))*)\\)`,
  "gi",
);
const TRAILING_SOURCE = new RegExp(`(^|[.!?»”")]\\s+)${SOURCE_WORD}\\s*:\\s*([^\\n]{1,240})$`, "i");

/** Removes "(Kilde: Wikipedia)" and the like, handing each source name to `onSource`. */
export function stripSources(text: string, onSource?: (name: string) => void): string {
  const collect = (list: string) =>
    list.split(/\s*;\s*/).forEach((s) => s.trim() && onSource?.(s.trim().replace(/\.$/, "")));
  return text
    .replace(INLINE_SOURCE, (_, list: string) => {
      collect(list);
      return "";
    })
    .replace(TRAILING_SOURCE, (_, before: string, list: string) => {
      collect(list);
      return before.trimEnd();
    })
    .trim();
}

/** stripSources for every string inside a JSON value. URLs never match the pattern. */
export function stripSourcesDeep<T>(value: T, onSource?: (name: string) => void): T {
  if (typeof value === "string") return stripSources(value, onSource) as T;
  if (Array.isArray(value)) return value.map((v) => stripSourcesDeep(v, onSource)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, stripSourcesDeep(v, onSource)]),
    ) as T;
  }
  return value;
}

export type ProfileSource = { label: string; url?: string };

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/** The article list plus every source that was named in the text and is not already covered by it. */
export function collectSources(a: ArtistRecord, cited: Iterable<string>): ProfileSource[] {
  const out: ProfileSource[] = a.article_references
    .filter((r) => r?.url)
    .map((r) => ({ label: r.title || r.url, url: r.url }));
  const has = (host: string) =>
    out.some((s) => s.url && (hostOf(s.url) === host || hostOf(s.url).endsWith(`.${host}`)));
  const seen = new Set(out.map((s) => s.label.toLowerCase()));

  for (const name of cited) {
    const id = name.toLowerCase();
    if (seen.has(id)) continue;
    seen.add(id);
    const isAddress = /^(?:https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}(?:\/\S*)?$/i.test(name);
    if (isAddress) {
      const url = /^https?:/i.test(name) ? name : `https://${name}`;
      if (!has(hostOf(url))) out.push({ label: name, url });
      continue;
    }
    if (/wikip[eé]dia/i.test(name) && has("wikipedia.org")) continue;
    if (/^discogs$/i.test(name) && has("discogs.com")) continue;
    // "AllMusic" adds nothing next to a link called "AllMusic — Joanne Shaw Taylor".
    if (out.some((s) => s.url && s.label.toLowerCase().includes(id))) continue;
    if (/^(?:offisiell|official|officiell|offizielle|oficjalna)\b/i.test(name) && a.website_url) {
      if (!has(hostOf(a.website_url))) out.push({ label: name, url: a.website_url });
      continue;
    }
    out.push({ label: name });
  }
  return out;
}

/* ---------- Text ---------- */

const ABBREVIATION =
  /(?:^|[\s(«"“„.])(?:\p{Lu}|\d{1,2}|St|Dr|Mr|Mrs|Ms|Jr|Sr|Prof|feat|ft|vs|ca|c|nr|No|Nr|Vol|bl\.a|f\.eks|t\.ex|bl|z\.\s?B|u\.a|m\.fl|tzw|np|ok|ur|św|inkl)$/iu;

/** Splits on sentence ends, but not after initials, dates ("4. april") and common abbreviations. */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (const m of text.matchAll(/([.!?…][»”"'’)]*)\s+(?=[«„“"'(]?[\p{Lu}\d])/gu)) {
    const end = m.index + m[1].length;
    if (/\.\.|…/.test(text.slice(m.index - 1, m.index + 2))) continue;
    if (m[1] === "." && ABBREVIATION.test(text.slice(start, m.index))) continue;
    out.push(text.slice(start, end).trim());
    start = end;
  }
  const rest = text.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

const PARAGRAPH_TARGET = 420; // about five lines at the biography's column width
const SHORT_TAIL = 140;

export type BioBlock = { type: "heading" | "paragraph"; text: string };

/** Biography as headings (where the text has them) and paragraphs of about five lines at most. */
export function biographyBlocks(text: string): BioBlock[] {
  const blocks: BioBlock[] = [];
  for (const raw of text.split(/\n+/)) {
    const line = raw.trim();
    if (!line) continue;
    const heading = /^(?:#{1,6}\s+(.+?)|\*\*([^*]+)\*\*)$/.exec(line);
    if (heading) {
      blocks.push({ type: "heading", text: (heading[1] ?? heading[2]).replace(/:$/, "") });
      continue;
    }
    const paragraphs: string[] = [];
    let current = "";
    for (const sentence of splitSentences(line)) {
      if (current && current.length + sentence.length + 1 > PARAGRAPH_TARGET) {
        paragraphs.push(current);
        current = sentence;
      } else {
        current = current ? `${current} ${sentence}` : sentence;
      }
    }
    if (current) {
      const last = paragraphs.length - 1;
      if (
        last >= 0 &&
        current.length < SHORT_TAIL &&
        paragraphs[last].length + current.length < PARAGRAPH_TARGET + SHORT_TAIL
      ) {
        paragraphs[last] += ` ${current}`;
      } else paragraphs.push(current);
    }
    blocks.push(...paragraphs.map((p) => ({ type: "paragraph" as const, text: p })));
  }
  return blocks;
}

/**
 * Two or three sentences: who the artist is (short text), then why they matter (influence).
 * Without a short text the influence text leads, introduced by the biography's opening
 * sentence when it does not name the artist itself.
 */
export function buildIntro(name: string, short: string | null, influence: string | null, biography: string | null): string {
  const sentences = (t: string | null) => (t ? splitSentences(t.replace(/\*\*/g, "").replace(/\s+/g, " ")) : []);
  const why = sentences(influence);
  const opening = sentences(biography);
  const namesArtist = (s = "") => normName(name).split(" ").some((w) => w.length > 2 && w !== "the" && normName(s).includes(w));
  const intro = short ? sentences(short).slice(0, 2) : namesArtist(why[0]) ? [] : opening.slice(0, 1);
  let length = intro.join(" ").length;
  for (const s of why.length > 0 ? why : opening.slice(intro.length)) {
    if (intro.length >= 3 || (intro.length >= 2 && length + s.length > 480)) break;
    intro.push(s);
    length += s.length;
  }
  return intro.map((s) => (/[.!?…][»”"'’)]*$/.test(s) ? s : `${s}.`)).join(" ");
}

/* ---------- Timeline ---------- */

export type Milestone = { when: string; text: string };

const CIRCA: Record<ArtistLocale, string> = { no: "ca.", en: "c.", sv: "ca", de: "ca.", pl: "ok." };
const YEAR = /\b(?:18|19|20)\d\d\b/g;
const MAX_MILESTONES = 6;

/**
 * Dated entries ("1943: Moved to Chicago …") become the timeline, one sentence each.
 * `rest` holds every entry the timeline does not show in full, so no text is lost.
 */
export function splitMilestones(
  formative: string[],
  locale: ArtistLocale,
): { milestones: Milestone[]; rest: string[] } {
  const milestones: Milestone[] = [];
  const rest: string[] = [];
  for (const entry of formative) {
    const prefixed = /^([^:]{4,32}):\s+(.+)$/s.exec(entry);
    let when = "";
    let text = entry;
    if (prefixed && prefixed[1].match(YEAR)) {
      when = prefixed[1].replace(/^(?:c|ca|circa)\.?\s+(?=\d)/i, `${CIRCA[locale]} `);
      text = prefixed[2];
    } else {
      const years = entry.match(YEAR);
      if (years?.length === 1) when = years[0];
    }
    if (!when || milestones.length >= MAX_MILESTONES) {
      rest.push(entry);
      continue;
    }
    const [first, ...more] = splitSentences(text);
    milestones.push({ when, text: first.charAt(0).toUpperCase() + first.slice(1) });
    if (more.length > 0) rest.push(entry);
  }
  return { milestones, rest };
}

/* ---------- Songs ---------- */

export type KeySong = { title: string; year?: string; note?: string; youtubeId?: string };

const unquote = (s: string) => s.replace(/^[«"“„]\s*(.*?)\s*[»"”“]$/, "$1").trim();
const padded = (s: string) => ` ${normName(s)} `;

function parseSong(item: unknown): KeySong | null {
  if (item && typeof item === "object") {
    const o = item as { title?: string; name?: string; year?: string | number; note?: string };
    const title = o.title ?? o.name;
    return title
      ? {
          title: unquote(title),
          year: o.year ? String(o.year) : undefined,
          note: o.note || undefined,
        }
      : null;
  }
  if (typeof item !== "string" || !item.trim()) return null;
  const [head, ...tail] = item.split(/\s+[—–]\s+/);
  let year: string | undefined;
  let extra = "";
  const title = head
    .replace(/\s*\(((?:18|19|20)\d\d)(?:,\s*([^)]*))?\)/, (_, y: string, more?: string) => {
      year = y;
      extra = more ?? "";
      return "";
    })
    .replace(/\s*\((?:offisiell|official|officiell|offizielles|oficjalne)[^)]*\)/i, "");
  return {
    title: unquote(title.trim()),
    year,
    note: [extra, ...tail].filter(Boolean).join(" — ") || undefined,
  };
}

/** The artist's known songs with a year and a stored YouTube video where the row has them. */
export function keySongs(
  a: ArtistRecord,
  stored: unknown[],
  discography: DiscographyEntry[],
): KeySong[] {
  let songs = stored.map(parseSong).filter((s): s is KeySong => !!s);
  if (songs.length === 0) songs = a.signature_songs.map(parseSong).filter((s): s is KeySong => !!s);
  if (songs.length === 0) {
    songs = a.key_recordings.slice(0, 5).map((r) => ({
      title: r.title.toLowerCase().startsWith(`${a.name.toLowerCase()} - `)
        ? r.title.slice(a.name.length + 3)
        : r.title,
      youtubeId: r.youtube_id,
    }));
  }

  const yearOf = (d: DiscographyEntry) =>
    Number(/^(?:18|19|20)\d\d/.exec(String(d.year))?.[0] ?? 0);
  const debut = Math.min(...discography.map(yearOf).filter(Boolean));
  // A late album named after an old song ("I'm Ready", 1978) does not date the song (1954),
  // so an album title only counts in the first part of a career. No year beats a wrong one.
  const datesSong = (d: DiscographyEntry) => /[«"“„]/.test(d.title) || yearOf(d) - debut < 20;

  return songs.map((song) => {
    const wanted = padded(song.title);
    if (wanted.trim().length < 2) return song;
    // A row can hold two sides of a single: "«A» / «B»".
    const releases = discography.filter(
      (d) =>
        padded(d.title) === wanted ||
        d.title.split(/\s+\/\s+/).some((side) => padded(side) === wanted),
    );
    const recording =
      a.key_recordings.find((r) => padded(r.title) === wanted) ??
      a.key_recordings.find((r) => padded(r.title).includes(wanted));
    const video = a.videos.find((v) => v.youtube_id && v.title && padded(v.title).includes(wanted));
    const years = releases.filter(datesSong).map(yearOf).filter(Boolean).sort();
    return {
      ...song,
      year: song.year ?? (years.length > 0 ? String(years[0]) : undefined),
      youtubeId:
        song.youtubeId ??
        recording?.youtube_id ??
        video?.youtube_id ??
        (releases.find((d) => d.youtube_id)?.youtube_id || undefined),
    };
  });
}

/** Songs to start with: those that can be played here come first. */
export const startSongs = (songs: KeySong[]) =>
  [...songs.filter((s) => s.youtubeId), ...songs.filter((s) => !s.youtubeId)].slice(0, 3);

export const songHref = (artistName: string, song: KeySong) =>
  song.youtubeId
    ? `https://www.youtube.com/watch?v=${song.youtubeId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${artistName} ${song.title}`)}`;

/* ---------- Dates and places ---------- */

const MONTHS: Record<ArtistLocale, string[]> = {
  no: [
    "januar",
    "februar",
    "mars",
    "april",
    "mai",
    "juni",
    "juli",
    "august",
    "september",
    "oktober",
    "november",
    "desember",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  sv: [
    "januari",
    "februari",
    "mars",
    "april",
    "maj",
    "juni",
    "juli",
    "augusti",
    "september",
    "oktober",
    "november",
    "december",
  ],
  de: [
    "Januar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember",
  ],
  pl: [
    "stycznia",
    "lutego",
    "marca",
    "kwietnia",
    "maja",
    "czerwca",
    "lipca",
    "sierpnia",
    "września",
    "października",
    "listopada",
    "grudnia",
  ],
};
const monthNumber = (word: string) => {
  const w = word.toLowerCase();
  for (const l of ["en", "no"] as const) {
    const i = MONTHS[l].findIndex((m) => m.toLowerCase() === w);
    if (i >= 0) return i;
  }
  return -1;
};

function formatDate(locale: ArtistLocale, year: string, month: number, day?: string): string {
  const name = MONTHS[locale][month];
  const d = day ? String(Number(day)) : "";
  if (!d) return `${name} ${year}`;
  if (locale === "en") return `${name} ${d}, ${year}`;
  return locale === "no" || locale === "de" ? `${d}. ${name} ${year}` : `${d} ${name} ${year}`;
}

const UNCERTAIN =
  /disput|disagree|claimed|variously|suggest|\blists\b|listed|census|omstridt|usikker/i;
const ROUGH = /^(?:c\.|ca\.?|circa|claimed)\s+/i;

export type LifeEvent = {
  year: string | null;
  approximate: boolean;
  uncertain: boolean;
  date: string;
  place: string;
  who: string;
};

/**
 * Reads `born` / `died`, which are editorial prose in English or Norwegian:
 * "April 4, 1913 (per most documentary evidence; …), most likely Jug's Corner, Mississippi".
 */
export function parseLifeEvent(text: string | null, locale: ArtistLocale): LifeEvent | null {
  if (!text) return null;
  // Member of a band: "December 5, 1947, Newbridge, Wales (Kim Simmonds)"
  const who = /\((\p{Lu}[\p{L}'.-]+(?: \p{Lu}[\p{L}'.-]+){1,2})\)\s*$/u.exec(text)?.[1] ?? "";
  const plain = text
    .replace(/\s*\([^()]*\)?/g, "")
    .split(/\s+[—–]\s+|;/)[0]
    .trim();
  const approximate = ROUGH.test(plain);
  const s = plain.replace(ROUGH, "");
  const Y = "((?:18|19|20)\\d\\d)";
  const patterns: Array<[RegExp, (m: RegExpExecArray) => [string, number, string | undefined]]> = [
    [new RegExp(`^${Y}-(\\d\\d)(?:-(\\d\\d))?`), (m) => [m[1], Number(m[2]) - 1, m[3]]],
    [new RegExp(`^(\\p{L}+) (\\d{1,2}), ${Y}`, "u"), (m) => [m[3], monthNumber(m[1]), m[2]]],
    [new RegExp(`^(\\d{1,2})\\.? (\\p{L}+) ${Y}`, "u"), (m) => [m[3], monthNumber(m[2]), m[1]]],
    [new RegExp(`^(\\p{L}+) ${Y}`, "u"), (m) => [m[2], monthNumber(m[1]), undefined]],
    [new RegExp(`^${Y}`), (m) => [m[1], -1, undefined]],
  ];
  for (const [pattern, read] of patterns) {
    const m = pattern.exec(s);
    if (!m) continue;
    const [year, month, day] = read(m);
    const circa = approximate ? `${CIRCA[locale]} ` : "";
    const place = s
      .slice(m[0].length)
      .replace(/^[–-][^,]*/, "")
      .replace(/,?\s*age \d.*$/i, "")
      .replace(/^[\s,]+|[\s,]+$/g, "");
    return {
      year,
      approximate,
      uncertain: approximate || UNCERTAIN.test(text),
      // A rough date is reduced to its year: "c. January 1888–January 1889" is not a month.
      date: circa + (month >= 0 && !approximate ? formatDate(locale, year, month, day) : year),
      place: localizePlace(place, locale),
      who,
    };
  }
  return null;
}

const NOW: Record<ArtistLocale, string> = {
  no: "i dag",
  en: "present",
  sv: "i dag",
  de: "heute",
  pl: "dziś",
};
const DECADE: Record<ArtistLocale, (d: string) => string> = {
  no: (d) => `${d}-tallet`,
  en: (d) => `${d}s`,
  sv: (d) => `${d}-talet`,
  de: (d) => `${d}er`,
  pl: (d) => `lata ${d.slice(2)}. ${d.startsWith("20") ? "XXI" : "XX"} w.`,
};

/** "1970-tallet–", "2000s–present", "2007–nu" in the page language, without the notes in parentheses. */
export function formatActiveYears(text: string | null, locale: ArtistLocale): string {
  if (!text) return "";
  return text
    .replace(/\s*\([^()]*\)/g, "")
    .replace(/\s*[-–]\s*(?:present|i dag|nu|heute|dziś)\b/gi, "–")
    .replace(/(\d)\s*-\s*(?=\d{4}|$)/g, "$1–")
    .replace(/\b(\d{3}0)(?:s|-tallet)\b/g, (_, d: string) => DECADE[locale](d))
    .replace(/\bc(?:a)?\.\s?(?=\d)/g, `${CIRCA[locale]} `)
    .replace(/–\s*$/, `–${NOW[locale]}`)
    .trim();
}

const BORN_SHORT: Record<ArtistLocale, string> = {
  no: "f.",
  en: "b.",
  sv: "f.",
  de: "geb.",
  pl: "ur.",
};
const ACTIVE_SHORT: Record<ArtistLocale, string> = {
  no: "aktiv",
  en: "active",
  sv: "aktiv",
  de: "aktiv",
  pl: "lata aktywności:",
};

/** Real name (when it differs) and life years, or the active years of a band. */
export function subtitleParts(a: ArtistRecord, locale: ArtistLocale): string[] {
  const active = formatActiveYears(a.active_years, locale);
  if (isGroup(a)) return active ? [active] : [];
  const parts: string[] = [];
  if (a.birth_name && !/&| and /.test(a.birth_name) && normName(a.birth_name) !== normName(a.name))
    parts.push(a.birth_name);
  const born = parseLifeEvent(a.born, locale);
  const died = parseLifeEvent(a.died, locale);
  if (born?.year) {
    const from = born.approximate ? `${CIRCA[locale]} ${born.year}` : born.year;
    parts.push(died?.year ? `${from}–${died.year}` : `${BORN_SHORT[locale]} ${from}`);
  } else if (died?.year) parts.push(`† ${died.year}`);
  else if (active) parts.push(`${ACTIVE_SHORT[locale]} ${active}`);
  return parts;
}

export function originText(a: ArtistRecord, locale: ArtistLocale): string {
  const clean = (s: string | null) =>
    (s ?? "")
      .split(/\s+[—–]\s+/)[0]
      .replace(/\s*\([^()]*\)/g, "")
      .split(/\s+\/\s+/)
      .filter((part, i) => i === 0 || !/records|circuit/i.test(part))
      .join(" / ")
      .trim();
  const origin = clean(a.origin);
  const birthPlace = clean(a.birth_place);
  // "Italia" says less than "Trieste, Italia"; "Stockholm (resident)" is where they live now.
  const useBirthPlace =
    !!birthPlace &&
    !isGroup(a) &&
    (!origin || isCountry(origin) || /\(resident\)/i.test(a.origin ?? ""));
  return localizePlace(
    useBirthPlace ? birthPlace : origin || birthPlace || a.country || "",
    locale,
  );
}

/* ---------- Fact box fallbacks and table ---------- */

const EMPTY = /^[\s—–\-./]*$|^(?:n\/a|none|null|ukjent|unknown)$/i;
export const hasValue = (v: unknown): boolean =>
  v !== null && v !== undefined && (Array.isArray(v) ? v.length > 0 : !EMPTY.test(String(v)));

export function instrumentNames(
  a: ArtistRecord,
  detailed: InstrumentEntry[],
  locale: ArtistLocale,
): string[] {
  if (a.instruments_simple.length > 0) return localizeInstruments(a.instruments_simple, locale);
  return localizeInstruments(
    detailed.flatMap((i) => localizeInstrumentCategory(i.category ?? "", locale)),
    locale,
  );
}

const NOT_A_LABEL =
  /^(?:cd|lp|ep|dvd|vinyl.*|diverse.*|flere|free|independent|uavhengig|selvutgitt|egen utgivelse|self-released|various.*|several|multiple)$/i;

const INDEPENDENT: Record<ArtistLocale, string> = {
  no: "egne utgivelser",
  en: "self-released",
  sv: "egna utgåvor",
  de: "Eigenveröffentlichungen",
  pl: "wydania własne",
};
const MAX_LABELS = 5;

/** Stored labels, or else the labels the artist's records came out on. */
export function labelNames(
  a: ArtistRecord,
  discography: DiscographyEntry[],
  locale: ArtistLocale,
): string[] {
  if (a.labels.length > 0) {
    return a.labels
      .slice(0, MAX_LABELS)
      .map((l) =>
        /^(?:independent|uavhengig|selvutgitt|self-released)$/i.test(l)
          ? INDEPENDENT[locale]
          : l.replace(/\s*\([^()]*\)/g, ""),
      );
  }
  const names = discography
    .flatMap((d) =>
      hasValue(d.label)
        ? String(d.label)
            .replace(/\s*\([^()]*\)/g, "")
            .split(/\s*\/\s*/)
        : [],
    )
    .filter((l) => l && !NOT_A_LABEL.test(l));
  const count = new Map<string, number>();
  for (const n of names) count.set(n, (count.get(n) ?? 0) + 1);
  return [...count.entries()]
    .sort((x, y) => y[1] - x[1])
    .slice(0, MAX_LABELS - 1)
    .map(([n]) => n);
}
