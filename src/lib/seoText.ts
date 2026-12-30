/** Google shows about this many characters of a title and of a description. */
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;

/** Drops the site name from a title that Google would cut anyway. */
export function fitTitle(title: string): string {
  return title.length > TITLE_MAX ? title.replace(/\s*[|—–-]\s*SlowBlues$/, "") : title;
}

/** The first of the titles that Google shows whole, or the last one. */
export function firstFittingTitle(...titles: string[]): string {
  return titles.find((t) => t.length <= TITLE_MAX) ?? titles[titles.length - 1];
}

/** Ends a long description where a sentence ends, or else at a clause. */
export function fitDescription(text: string): string {
  const s = text.replace(/\s+/g, " ").trim();
  if (s.length <= DESCRIPTION_MAX) return s;

  const head = s.slice(0, DESCRIPTION_MAX + 1);
  // A sentence ends at . ! or ? (and a closing quote) before a space and a
  // capital, but not after an initial or a short abbreviation ("B.B. King", "St. Louis").
  const ends = [...head.matchAll(/(?<=[\p{L}\p{N})"»”]{3})[.!?]["»”]?(?=\s+["«„“]?\p{Lu})/gu)].map(
    (m) => m.index + m[0].length,
  );
  const end = ends.pop() ?? 0;
  if (end >= 70) return s.slice(0, end);
  // Otherwise the last whole clause before a dash or a semicolon stands on its own.
  const clause = [...head.matchAll(/\s[—–]\s|;\s/g)]
    .map((m) => m.index)
    .filter((i) => i >= 70 && i < DESCRIPTION_MAX)
    .pop();
  if (clause) return `${s.slice(0, clause)}.`;
  return `${s.slice(0, DESCRIPTION_MAX - 3).replace(/[\s,;:–—-]+\S*$/, "")}…`;
}
