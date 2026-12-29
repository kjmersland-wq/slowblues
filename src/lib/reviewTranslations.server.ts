import corrections from "@/data/reviewCorrections.json";
import translations from "@/data/reviewTranslations.json";

// Review texts published from the repository. They only fill columns that are
// empty in blues_reviews, so a text saved in the admin always wins. Polish has no
// columns there, so its texts are added next to the English ones.
const TRANSLATIONS = translations as Record<string, Record<string, string>>;

export function withReviewTranslations<T extends object>(row: T): T {
  const r = row as Record<string, unknown>;
  const texts = TRANSLATIONS[r.slug as string];
  if (!texts) return row;
  const out = { ...r };
  for (const [column, text] of Object.entries(texts)) {
    const field = column.slice(0, column.lastIndexOf("_"));
    if (`${field}_en` in r && !r[column]) out[column] = text;
    // Lists select has_xx instead of the full body.
    if (field === "body" && "has_no" in r) out[column.replace("body_", "has_")] = 1;
  }
  // Factual corrections to texts in blues_reviews. Once a text is changed there,
  // the old wording is gone and the correction does nothing.
  for (const c of corrections) {
    const text = out[c.column];
    if (c.slug === r.slug && typeof text === "string") out[c.column] = text.replace(c.from, c.to);
  }
  return out as T;
}
