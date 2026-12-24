// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// Nitro builds for Vercel: server code runs as a Vercel Function on the Node.js
// runtime (needed for nodemailer/SMTP), static files go to Vercel's CDN via
// .vercel/output/static. The Lovable config defaults to Cloudflare, so the
// preset is set explicitly. The options are passed through to Nitro as-is;
// they live in a variable because the Lovable config's type only lists
// `preset`/`output`/`cloudflare`.
const nitro = {
  preset: "vercel",
  vercel: {
    // Pro plan: up to 800 s. The weekly sync chain makes many outbound
    // requests (Discogs, MusicBrainz, Wikidata, link checks).
    functions: { maxDuration: 300 },
    // Sync-engine schedules (UTC), same as the old Cloudflare cron Worker.
    // Handled by src/routes/api.cron.$chain.ts.
    config: {
      crons: [
        { path: "/api/cron/daily", schedule: "0 5 * * *" },
        { path: "/api/cron/weekly", schedule: "0 3 * * 1" },
      ],
    },
  },
};

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  nitro,
});
