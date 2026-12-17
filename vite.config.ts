// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { fileURLToPath } from "node:url";

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Vercel sets VERCEL=1 during its builds. Only then do we switch Nitro to the
// Vercel preset and swap Workers-only packages for Node versions. Without it
// (the normal Cloudflare build, `npm run build` + `nitro deploy`) the config
// is exactly what it was before.
const isVercel = Boolean(process.env.VERCEL);

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  ...(isVercel
    ? {
        nitro: { preset: "vercel" },
        vite: {
          resolve: {
            alias: {
              // worker-mailer imports `cloudflare:sockets` (Workers-only).
              "worker-mailer": fileURLToPath(
                new URL("./src/integrations/vercel/worker-mailer.ts", import.meta.url),
              ),
            },
          },
        },
      }
    : {}),
});
