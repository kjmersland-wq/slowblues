import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getDB } from "@/integrations/d1/client";
import { runDiscogsSync } from "../../sync-worker/src/discogs";
import { runMusicBrainzSync } from "../../sync-worker/src/musicbrainz";
import { runWikidataSync } from "../../sync-worker/src/wikidataSync";
import { runTourSync } from "../../sync-worker/src/tours";
import { runHealthCheck } from "../../sync-worker/src/healthcheck";
import { runRssTickerSync } from "../../sync-worker/src/rssTicker";
import { runQuizPublish } from "../../sync-worker/src/quizPublish";
import { runTickerBatch } from "../../sync-worker/src/tickerBatch";
import type { Env, RunSummary } from "../../sync-worker/src/types";

// Sync-engine on Vercel Cron (replaces the Cloudflare cron Worker
// "slowblues-sync-engine"). Schedules live in vite.config.ts (nitro.vercel.config.crons):
//   "0 5 * * *" -> /api/cron/daily   RSS ticker, quiz publish, ticker batch
//   "0 3 * * 1" -> /api/cron/weekly  discogs, musicbrainz, wikidata, tours, link health
// Vercel calls these with `Authorization: Bearer $CRON_SECRET`. Without a
// matching CRON_SECRET the route refuses to run.
//
// The modules run one after another in one invocation. Cloudflare's
// 50-subrequest cap (why the Worker chained itself via a service binding)
// doesn't exist on Vercel; the function's maxDuration is the limit instead.
const CHAINS: Record<string, Record<string, (env: Env) => Promise<RunSummary>>> = {
  daily: {
    "rss-ticker": runRssTickerSync,
    "quiz-publish": runQuizPublish,
    "ticker-batch": runTickerBatch,
  },
  weekly: {
    discogs: runDiscogsSync,
    musicbrainz: runMusicBrainzSync,
    wikidata: runWikidataSync,
    tours: runTourSync,
    healthcheck: runHealthCheck,
  },
};

async function runChain(chain: Record<string, (env: Env) => Promise<RunSummary>>, only: string | null): Promise<RunSummary[]> {
  const env: Env = {
    DB: getDB(),
    DISCOGS_TOKEN: process.env.DISCOGS_TOKEN,
    BANDSINTOWN_APP_ID: process.env.BANDSINTOWN_APP_ID,
    SONGKICK_API_KEY: process.env.SONGKICK_API_KEY,
  };
  const summaries: RunSummary[] = [];
  for (const [name, fn] of Object.entries(chain)) {
    if (only && only !== name) continue;
    const startedAt = new Date().toISOString();
    try {
      summaries.push(await fn(env));
    } catch (e) {
      summaries.push({
        module: name,
        startedAt,
        finishedAt: new Date().toISOString(),
        artistsSeen: 0,
        artistsChanged: 0,
        errors: [e instanceof Error ? e.message : String(e)],
        notes: [],
      });
    }
  }
  return summaries;
}

export const Route = createFileRoute("/api/cron/$chain")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const secret = process.env.CRON_SECRET;
        if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
          return new Response("unauthorized", { status: 401 });
        }
        const chain = CHAINS[params.chain];
        if (!chain) return new Response("unknown chain", { status: 404 });
        // ?module=<name> runs a single module, for manual testing.
        const only = new URL(request.url).searchParams.get("module");
        const summaries = await runChain(chain, only);
        console.log(`[cron ${params.chain}] ` + JSON.stringify(summaries));
        return Response.json({ chain: params.chain, summaries });
      },
    },
  },
});
