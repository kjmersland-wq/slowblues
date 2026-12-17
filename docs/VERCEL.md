# Vercel-kopi av SlowBlues

Produksjon er fortsatt Cloudflare Workers (`npm run build` → `npx nitro deploy --prebuilt`).
Vercel-bygget er en ekstra kopi som leser det samme innholdet fra D1 via Cloudflare sitt REST-API.

## Hvordan det virker

- Vercel setter `VERCEL=1` under bygging. Bare da bytter `vite.config.ts` Nitro til `vercel`-preset
  og bytter ut `worker-mailer` (trenger `cloudflare:sockets`) med en nodemailer-versjon.
  Uten `VERCEL` er Cloudflare-bygget helt som før.
- `getDB()` bruker D1-bindingen når den finnes (Cloudflare). Finnes den ikke (Vercel), går spørringene
  over `https://api.cloudflare.com/.../d1/database/<id>/query` (`src/integrations/d1/http.ts`).
- **Skrivebeskyttet som standard**: på Vercel blokkeres INSERT/UPDATE/DELETE mot D1, så Vercel-kopien
  kan ikke endre produksjonsdataene. Gjestebok, kontaktskjema-logg, admin osv. gir derfor feil der
  til du eventuelt slår på `D1_ALLOW_WRITES=1`.
- Cron-jobbene (ticker, quiz, nyheter) kjører fortsatt i `sync-worker/` på Cloudflare og oppdaterer D1;
  Vercel ser endringene med en gang.

## Miljøvariabler i Vercel (Project → Settings → Environment Variables)

| Variabel | Verdi |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare-kontoens ID (Dashboard → høyre kolonne på Workers-siden) |
| `CLOUDFLARE_D1_DATABASE_ID` | `f46d1da0-6f38-4629-9b56-b34fe9d8ff2b` (fra `wrangler.jsonc`) |
| `CLOUDFLARE_D1_API_TOKEN` | API-token med tillatelsen **Account → D1 → Read** |
| `D1_ALLOW_WRITES` | (valgfri) `1` for å tillate skriving — krever da et token med **D1 Edit** |

Øvrige hemmeligheter (`GMAIL_USER`, `GMAIL_APP_PASSWORD`, `YOUTUBE_API_KEY`, `SESSION_SECRET`,
`ADMIN_PASSWORD_HASH` osv.) legges inn i Vercel på samme måte hvis de funksjonene skal virke der.

## Bygg

`vercel.json` setter install til `npm install` og build til `npm run build`; Nitro skriver
`.vercel/output`, som Vercel tar i bruk direkte. Ingen andre innstillinger trengs i Vercel-prosjektet.

Merk: hver D1-spørring er et HTTP-kall fra Vercel til Cloudflare, så sider kan bli litt tregere enn på Workers.
