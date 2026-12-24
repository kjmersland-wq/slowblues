export type NameIndex = Map<string, string>; // normalised name -> slug

export const normName = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

type Named = { slug: string; name: string; alt_name?: string | null; birth_name?: string | null };

export function buildNameIndex(all: Named[]): NameIndex {
  const m = new Map<string, string>();
  for (const a of all) {
    if (a.name) m.set(normName(a.name), a.slug);
    if (a.alt_name) m.set(normName(a.alt_name), a.slug);
    if (a.birth_name) m.set(normName(a.birth_name), a.slug);
  }
  return m;
}
