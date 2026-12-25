import https from "node:https";
import tls from "node:tls";
import type { Env, RunSummary } from "./types";

const UA = "SlowBlues-SyncEngine/1.0 (+https://www.slow-blues.com; ticker RSS sync)";

// Only feeds that actually exist go here. Bluesnews.no runs a bespoke CMS
// with no RSS/Atom infrastructure (confirmed: no <link rel=alternate>, no
// /feed path, not listed in its own sitemap.xml) — there is nothing to
// parse, so it's deliberately absent rather than silently broken. The
// Blues Foundation's own site (blues.org) has no feed either.
//
// Living Blues publishes in English; Jefferson Blues Magazine publishes in
// Swedish. Both are kept as-is in their original language — this is a
// deterministic, non-AI engine, so there's no reliable automated
// translation step, and a mistranslated headline is worse than a Swedish
// one. The ticker's [SOURCE] label already makes the origin clear.
//
// Jefferson Blues Magazine's server leaves out the intermediate certificate
// "Sectigo Public Server Authentication CA DV R36". Browsers on Windows fill
// the gap themselves; Node does not, and fails with
// UNABLE_TO_VERIFY_LEAF_SIGNATURE. For that feed only, we add the official
// intermediate (from the leaf's AIA URL
// http://crt.sectigo.com/SectigoPublicServerAuthenticationCADVR36.crt,
// SHA-256 8C:54:C3:34:B6:6B:A4:E4:26:77:2A:F4:A3:F9:13:6C:19:A1:AE:C7:29:FD:B2:8C:53:5C:07:A5:A4:EF:22:E0,
// valid to 2036-03-21) to the trusted set. Verification stays on.
// Their own certificate expires 2027-04-04; if the new one comes from another
// intermediate, update this (or drop it once they fix their server).
const SECTIGO_DV_R36 = `-----BEGIN CERTIFICATE-----
MIIGTDCCBDSgAwIBAgIQOXpmzCdWNi4NqofKbqvjsTANBgkqhkiG9w0BAQwFADBf
MQswCQYDVQQGEwJHQjEYMBYGA1UEChMPU2VjdGlnbyBMaW1pdGVkMTYwNAYDVQQD
Ey1TZWN0aWdvIFB1YmxpYyBTZXJ2ZXIgQXV0aGVudGljYXRpb24gUm9vdCBSNDYw
HhcNMjEwMzIyMDAwMDAwWhcNMzYwMzIxMjM1OTU5WjBgMQswCQYDVQQGEwJHQjEY
MBYGA1UEChMPU2VjdGlnbyBMaW1pdGVkMTcwNQYDVQQDEy5TZWN0aWdvIFB1Ymxp
YyBTZXJ2ZXIgQXV0aGVudGljYXRpb24gQ0EgRFYgUjM2MIIBojANBgkqhkiG9w0B
AQEFAAOCAY8AMIIBigKCAYEAljZf2HIz7+SPUPQCQObZYcrxLTHYdf1ZtMRe7Yeq
RPSwygz16qJ9cAWtWNTcuICc++p8Dct7zNGxCpqmEtqifO7NvuB5dEVexXn9RFFH
12Hm+NtPRQgXIFjx6MSJcNWuVO3XGE57L1mHlcQYj+g4hny90aFh2SCZCDEVkAja
EMMfYPKuCjHuuF+bzHFb/9gV8P9+ekcHENF2nR1efGWSKwnfG5RawlkaQDpRtZTm
M64TIsv/r7cyFO4nSjs1jLdXYdz5q3a4L0NoabZfbdxVb+CUEHfB0bpulZQtH1Rv
38e/lIdP7OTTIlZh6OYL6NhxP8So0/sht/4J9mqIGxRFc0/pC8suja+wcIUna0HB
pXKfXTKpzgis+zmXDL06ASJf5E4A2/m+Hp6b84sfPAwQ766rI65mh50S0Di9E3Pn
2WcaJc+PILsBmYpgtmgWTR9eV9otfKRUBfzHUHcVgarub/XluEpRlTtZudU5xbFN
xx/DgMrXLUAPaI60fZ6wA+PTAgMBAAGjggGBMIIBfTAfBgNVHSMEGDAWgBRWc1hk
lfmSGrASKgRieaFAFYghSTAdBgNVHQ4EFgQUaMASFhgOr872h6YyV6NGUV3LBycw
DgYDVR0PAQH/BAQDAgGGMBIGA1UdEwEB/wQIMAYBAf8CAQAwHQYDVR0lBBYwFAYI
KwYBBQUHAwEGCCsGAQUFBwMCMBsGA1UdIAQUMBIwBgYEVR0gADAIBgZngQwBAgEw
VAYDVR0fBE0wSzBJoEegRYZDaHR0cDovL2NybC5zZWN0aWdvLmNvbS9TZWN0aWdv
UHVibGljU2VydmVyQXV0aGVudGljYXRpb25Sb290UjQ2LmNybDCBhAYIKwYBBQUH
AQEEeDB2ME8GCCsGAQUFBzAChkNodHRwOi8vY3J0LnNlY3RpZ28uY29tL1NlY3Rp
Z29QdWJsaWNTZXJ2ZXJBdXRoZW50aWNhdGlvblJvb3RSNDYucDdjMCMGCCsGAQUF
BzABhhdodHRwOi8vb2NzcC5zZWN0aWdvLmNvbTANBgkqhkiG9w0BAQwFAAOCAgEA
YtOC9Fy+TqECFw40IospI92kLGgoSZGPOSQXMBqmsGWZUQ7rux7cj1du6d9rD6C8
ze1B2eQjkrGkIL/OF1s7vSmgYVafsRoZd/IHUrkoQvX8FZwUsmPu7amgBfaY3g+d
q1x0jNGKb6I6Bzdl6LgMD9qxp+3i7GQOnd9J8LFSietY6Z4jUBzVoOoz8iAU84OF
h2HhAuiPw1ai0VnY38RTI+8kepGWVfGxfBWzwH9uIjeooIeaosVFvE8cmYUB4TSH
5dUyD0jHct2+8ceKEtIoFU/FfHq/mDaVnvcDCZXtIgitdMFQdMZaVehmObyhRdDD
4NQCs0gaI9AAgFj4L9QtkARzhQLNyRf87Kln+YU0lgCGr9HLg3rGO8q+Y4ppLsOd
unQZ6ZxPNGIfOApbPVf5hCe58EZwiWdHIMn9lPP6+F404y8NNugbQixBber+x536
WrZhFZLjEkhp7fFXf9r32rNPfb74X/U90Bdy4lzp3+X1ukh1BuMxA/EEhDoTOS3l
7ABvc7BYSQubQ2490OcdkIzUh3ZwDrakMVrbaTxUM2p24N6dB+ns2zptWCva6jzW
r8IWKIMxzxLPv5Kt3ePKcUdvkBU/smqujSczTzzSjIoR5QqQA6lN1ZRSnuHIWCvh
JEltkYnTAH41QJ6SAWO66GrrUESwN/cgZzL4JLEqz1Y=
-----END CERTIFICATE-----`;

const FEEDS: Array<{ source: string; url: string; extraCa?: string }> = [
  { source: "Jefferson Blues Magazine", url: "https://jeffersonbluesmag.com/feed/", extraCa: SECTIGO_DV_R36 },
  { source: "Living Blues", url: "https://livingblues.com/feed/" },
];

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

/** GET over node:https, trusting Node's root store plus one extra intermediate. */
function getWithExtraCa(url: string, extraPem: string): Promise<Response> {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: FEED_HEADERS, ca: [...tls.rootCertificates, extraPem], timeout: 15_000 }, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (c: Buffer) => chunks.push(c));
      res.on("end", () => resolve(new Response(Buffer.concat(chunks), { status: res.statusCode ?? 0 })));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error("timeout after 15 s")));
    req.on("error", reject);
  });
}

/** Fetch a feed, retrying once after a short pause if the connection itself fails. */
async function fetchFeed(url: string, extraCa?: string): Promise<Response> {
  const get = extraCa
    ? () => getWithExtraCa(url, extraCa)
    : () => fetch(url, { headers: FEED_HEADERS, signal: AbortSignal.timeout(15_000) });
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
      const res = await fetchFeed(feed.url, feed.extraCa);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      const items = parseRssItems(xml).slice(0, ITEMS_PER_FEED);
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
