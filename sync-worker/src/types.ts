import type { Database } from "../../src/integrations/d1/client";

// The sync modules run inside the Vercel app (src/routes/api.cron.$chain.ts,
// Vercel Cron) against Turso. `DB` is the D1-compatible libSQL wrapper from
// src/integrations/d1/client.ts.
export interface Env {
  DB: Database;
  // Only used by the legacy Cloudflare entry (index.ts) to dispatch modules
  // as separate Worker invocations. Not used on Vercel.
  SELF?: { fetch(input: string, init?: RequestInit): Promise<Response> };
  // Optional secrets — Vercel environment variables.
  // Every module that needs one degrades gracefully (skip + log) when absent.
  DISCOGS_TOKEN?: string;
  BANDSINTOWN_APP_ID?: string;
  SONGKICK_API_KEY?: string;
}

export interface SyncIds {
  mbid?: string;
  discogs_artist_id?: string;
  wikidata_qid?: string;
}

export interface SyncData {
  official_website?: string;
  booking_contact?: string;
  tour_dates_url?: string;
  last_run?: {
    source: string;
    at: string;
    summary: string;
  };
}

export interface ArtistRow {
  id: string;
  slug: string;
  name: string;
  died: string | null;
  img: string | null;
  website_url: string | null;
  facebook_url: string | null;
  external_links: string; // JSON array
  article_references: string; // JSON array
  videos: string; // JSON array
  discography_i18n: string; // JSON {en:[...], no:[...]}
  link_check: string; // JSON object
  sync_ids: string; // JSON SyncIds
  sync_data: string; // JSON SyncData
}

export interface DiscographyEntry {
  year: number;
  title: string;
  producer?: string;
  label?: string;
  notes?: string;
  musicians?: Array<{ name: string; instrument: string }>;
  youtube_id?: string;
}

export interface RunSummary {
  module: string;
  startedAt: string;
  finishedAt: string;
  artistsSeen: number;
  artistsChanged: number;
  errors: string[];
  notes: string[];
}
