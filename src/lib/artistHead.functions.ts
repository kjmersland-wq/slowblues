import { createServerFn } from "@tanstack/react-start";
import { getDB } from "@/integrations/d1/client";
import { parseArtistRow } from "@/integrations/d1/artistRow";
import { LIST_COLUMNS, type ArtistRecord } from "./artists";
import { buildNameIndex, normName } from "./nameIndex";
import { computeRelated } from "./relatedArtists";

const RELATED_COUNT = 8;
const LOCALES = ["en", "no", "sv", "de", "pl"] as const;

// Every person's name printed on the profile, in any language.
function namesOnProfile(artist: Record<string, any>): string[] {
  const names: unknown[] = [];
  for (const l of LOCALES) {
    names.push(...(artist[`influences_${l}`] ?? []));
    for (const f of artist[`family_${l}`] ?? []) names.push(f?.name);
    for (const c of artist[`collaborators_${l}`] ?? []) names.push(c?.name);
    for (const d of artist[`discography_${l}`] ?? []) for (const m of d?.musicians ?? []) names.push(m?.name);
  }
  return names.filter((n): n is string => typeof n === "string" && n.length > 0);
}

export type ArtistLink = { slug: string; name: string };

const ERA_ORDER = ["Pioneers", "Classic Era", "British Blues Boom", "Blues Rock Revival", "Modern Era"];

// One fixed reading order through the whole encyclopedia -- by era, then main style, then
// name -- so "next" from one profile and "previous" from the following one always agree.
function neighbours(slug: string, all: ArtistRecord[]): { prev: ArtistLink | null; next: ArtistLink | null } {
  const era = (a: ArtistRecord) => (ERA_ORDER.indexOf(a.era ?? "") + ERA_ORDER.length + 1) % (ERA_ORDER.length + 1);
  const compare = (x: string, y: string) => (x < y ? -1 : x > y ? 1 : 0);
  const ordered = [...all].sort(
    (x, y) => era(x) - era(y) || compare(x.styles?.[0] ?? "", y.styles?.[0] ?? "") || compare(normName(x.name), normName(y.name)) || compare(x.slug, y.slug),
  );
  if (ordered.length < 3) return { prev: null, next: null };
  const at = ordered.findIndex((a) => a.slug === slug);
  const link = (i: number) => {
    const a = ordered[(i + ordered.length) % ordered.length];
    return { slug: a.slug, name: a.name };
  };
  return { prev: link(at - 1), next: link(at + 1) };
}

// Artists here whose own profile names this artist as an influence.
function inspiredBy(slug: string, all: ArtistRecord[], index: Map<string, string>): ArtistLink[] {
  return all
    .filter((other) => other.slug !== slug && influenceNames(other).some((name) => index.get(normName(name)) === slug))
    .map((other) => ({ slug: other.slug, name: other.name }));
}

function influenceNames(a: Record<string, any>): string[] {
  const lists = [a.influences, ...LOCALES.map((l) => a[`influences_${l}`])];
  return lists.flatMap((l) => (Array.isArray(l) ? l : [])).filter((n): n is string => typeof n === "string");
}

// Despite the name this returns the FULL row: the same loader feeds both <head>
// (meta/JSON-LD, all 5 locales) and the server-rendered profile body, so
// crawlers see the complete biography in the first HTML instead of "Loading…".
// Related artists and the name -> profile links are resolved here too, so the
// internal links between artists are in that HTML. Only small columns are read
// for the full artist set; the 8 related cards get their texts in a second query.
export const loadArtistForHead = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => d)
  .handler(async ({ data }) => {
    const db = getDB();
    const [row, { results: allRows }] = await Promise.all([
      db.prepare("SELECT * FROM artists WHERE slug = ?").bind(data.slug).first(),
      db.prepare("SELECT slug, name, alt_name, birth_name, era, region, country, styles, influences, influences_i18n FROM artists ORDER BY sort_order ASC, name ASC").all(),
    ]);
    const nameLinks: Record<string, string> = {};
    if (!row) {
      return { artist: null as ArtistRecord | null, related: [] as ArtistRecord[], nameLinks, inspired: [] as ArtistLink[], prev: null as ArtistLink | null, next: null as ArtistLink | null };
    }

    const artist = parseArtistRow(row as Record<string, unknown>) as ArtistRecord;
    const all = (allRows ?? []).map((r) => parseArtistRow(r as Record<string, unknown>)) as ArtistRecord[];

    const index = buildNameIndex(all);
    for (const name of namesOnProfile(artist)) {
      const slug = index.get(normName(name));
      if (slug && slug !== artist.slug) nameLinks[normName(name)] = slug;
    }

    const slugs = computeRelated(artist, all, RELATED_COUNT).map((a) => a.slug);
    let related: ArtistRecord[] = [];
    if (slugs.length > 0) {
      const { results } = await db
        .prepare(`SELECT ${LIST_COLUMNS} FROM artists WHERE slug IN (${slugs.map(() => "?").join(",")})`)
        .bind(...slugs)
        .all();
      const bySlug = new Map((results ?? []).map((r) => [(r as { slug: string }).slug, parseArtistRow(r as Record<string, unknown>) as ArtistRecord]));
      related = slugs.map((s) => bySlug.get(s)).filter((a): a is ArtistRecord => !!a);
    }
    return { artist: artist as ArtistRecord | null, related, nameLinks, inspired: inspiredBy(artist.slug, all, index), ...neighbours(artist.slug, all) };
  });
