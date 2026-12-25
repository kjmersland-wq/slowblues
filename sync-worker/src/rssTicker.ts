import type { Env, RunSummary } from "./types";

const UA = "SlowBlues-SyncEngine/1.0 (+https://www.slow-blues.com; ticker RSS sync)";

// Only feeds that actually exist go here. Bluesnews.no runs a bespoke CMS
// with no RSS/Atom infrastructure (confirmed: no <link rel=alternate>, no
// /feed path, not listed in its own sitemap.xml) — there is nothing to
// parse, so it's deliberately absent rather than silently broken. The
// Blues Foundation's own site (blues.org) has no feed either.
//
// Both sources publish in English and are kept as-is — this is a
// deterministic, non-AI engine, so there's no reliable automated
// translation step, and a mistranslated headline is worse than a Swedish
// one. The ticker's [SOURCE] label already makes the origin clear.
//
// Jefferson Blues Magazine (Swedish) was replaced on 2026-12-25 by Blues
// Rock Review and Blues Matters (UK, for European blues news): the ticker
// only shows English-language sources, and Jefferson's server sends an
// incomplete certificate chain that kept breaking the fetch on Vercel.
//
// European Blues Union (added 2026-12-25) covers blues across continental
// Europe, but posts rarely and sometimes re-dates old pages (e.g. "EBC 2015
// Location"), so its items are limited to the last 30 days and titles that
// name an earlier year are skipped.
type Feed = { source: string; url: string; maxAgeDays?: number; skipPastYearTitles?: boolean };
const FEEDS: Feed[] = [
  { source: "Blues Rock Review", url: "https://bluesrockreview.com/feed" },
  { source: "Blues Matters", url: "https://www.bluesmatters.com/feed/" },
  { source: "Living Blues", url: "https://livingblues.com/feed/" },
  { source: "European Blues Union", url: "https://europeanbluesunion.com/feed/", maxAgeDays: 30, skipPastYearTitles: true },
];

/** Per-feed filters for feeds that recycle old posts. */
function keepItem(feed: Feed, item: FeedItem, now: Date): boolean {
  if (feed.maxAgeDays && item.pubDate) {
    const t = Date.parse(item.pubDate);
    if (!Number.isNaN(t) && now.getTime() - t > feed.maxAgeDays * 86_400_000) return false;
  }
  if (feed.skipPastYearTitles) {
    const year = now.getUTCFullYear();
    for (const m of item.title.matchAll(/\b(19|20)\d{2}\b/g)) {
      if (Number(m[0]) < year) return false;
    }
  }
  return true;
}

const ITEMS_PER_FEED = 8;

type FeedItem = { title: string; link: string; pubDate?: string; guid?: string };

/**
 * Minimal, dependency-free RSS 2.0 <item> extractor. Deliberately
 * regex-based rather than a full XML parser: Workers has no built-in
 * DOMParser for XML, and WordPress-generated feeds (both sources here run
 * WordPress) are consistently well-formed enough that this is reliable
 * without pulling in a parser library. Pure string processing — no AI.
 */
function parseRssItems(xml: string): FeedItem[] {
  const items: FeedItem[] = [];
  const itemBlocks = xml.match(/<item\b[\s\S]*?<\/item>/g) ?? [];
  for (const block of itemBlocks) {
    const title = extractTag(block, "title");
    const link = extractTag(block, "link");
    const pubDate = extractTag(block, "pubDate");
    const guid = extractTag(block, "guid");
    if (title && link) {
      items.push({ title: decodeEntities(title), link: decodeEntities(link.trim()), pubDate: pubDate ?? undefined, guid: guid ?? undefined });
    }
  }
  return items;
}

function extractTag(block: string, tag: string): string | null {
  const cdataMatch = block.match(new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, "i"));
  if (cdataMatch) return cdataMatch[1].trim();
  const plainMatch = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return plainMatch ? plainMatch[1].trim() : null;
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'",
  nbsp: " ", mdash: "—", ndash: "–", hellip: "…",
  lsquo: "'", rsquo: "'", ldquo: "“", rdquo: "”",
};

function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code))) // numeric, e.g. &#8211; or &#038;
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))) // hex, e.g. &#x2013;
    .replace(/&([a-zA-Z]+);/g, (m, name) => NAMED_ENTITIES[name] ?? m) // named
    .trim();
}

function stableId(source: string, item: FeedItem): string {
  const key = item.guid || item.link;
  // FNV-1a — small, deterministic, dependency-free.
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  const hex = (h >>> 0).toString(16).padStart(8, "0");
  return `ext-${source.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${hex}`;
}

const FEED_HEADERS = { "User-Agent": UA, Accept: "application/rss+xml, application/xml, text/xml" };

/** Fetch a feed, retrying once after a short pause if the connection itself fails. */
async function fetchFeed(url: string): Promise<Response> {
  const get = () => fetch(url, { headers: FEED_HEADERS, signal: AbortSignal.timeout(15_000) });
  try {
    return await get();
  } catch (first) {
    await new Promise((r) => setTimeout(r, 2_000));
    try {
      return await get();
    } catch (second) {
      throw new Error(`${describeError(second)}; first attempt: ${describeError(first)}`);
    }
  }
}

/** Node's fetch reports network failures as "fetch failed" and keeps the real reason in `cause`. */
function describeError(e: unknown): string {
  if (!(e instanceof Error)) return String(e);
  const cause = (e as Error & { cause?: unknown }).cause;
  if (cause instanceof Error) {
    const code = (cause as Error & { code?: string }).code;
    return `${e.message} (cause: ${code ? `${code} ` : ""}${cause.message})`;
  }
  return cause !== undefined ? `${e.message} (cause: ${String(cause)})` : e.message;
}

/**
 * Fetches Jefferson Blues Magazine and Living Blues RSS feeds and replaces
 * each source's ticker_items rows wholesale with today's fetch — a daily
 * "fresh snapshot" per source (per the '1x per day' request), not an
 * ever-accumulating archive. Each source's old rows are deleted, then the
 * current top ITEMS_PER_FEED are inserted; if a feed fetch fails, that
 * source's existing rows are left untouched rather than wiped with
 * nothing to replace them.
 */
export async function runRssTickerSync(env: Env): Promise<RunSummary> {
  const startedAt = new Date().toISOString();
  const errors: string[] = [];
  const notes: string[] = [];
  let artistsSeen = 0; // repurposed here as "items seen" for report symmetry
  let artistsChanged = 0;

  for (const feed of FEEDS) {
    try {
      const res = await fetchFeed(feed.url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      const now = new Date();
      const items = parseRssItems(xml).filter((it) => keepItem(feed, it, now)).slice(0, ITEMS_PER_FEED);
      artistsSeen += items.length;

      // Replace, don't accumulate: clear this source's previous snapshot
      // before inserting today's, so the ticker only ever shows the
      // current day's top items per source.
      await env.db.prepare(`DELETE FROM ticker_items WHERE source = ?`).bind(feed.source).run();

      for (const item of items) {
        const id = stableId(feed.source, item);
        const publishedAt = item.pubDate ? safeIso(item.pubDate) : null;
        await env.db.prepare(
          `INSERT INTO ticker_items (id, text, href, source, pinned, published_at)
           VALUES (?, ?, ?, ?, 0, ?)`
        )
          .bind(id, item.title, item.link, feed.source, publishedAt)
          .run();
      }

      artistsChanged += items.length;
      notes.push(`${feed.source}: replaced with today's ${items.length} item(s)`);
    } catch (e) {
      errors.push(`${feed.source}: ${describeError(e)} (existing items left untouched)`);
    }
  }

  return {
    module: "rss-ticker",
    startedAt,
    finishedAt: new Date().toISOString(),
    artistsSeen,
    artistsChanged,
    errors,
    notes,
  };
}

function safeIso(dateStr: string): string | null {
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
