# Butikklenker og annonselenker

Sidene inneholder aldri en butikkadresse. De lenker til `/go/<produkt-id>?from=<side>`, og `src/routes/go.$product.ts` sender leseren videre. `/go/` er sperret i `robots.txt`.

| Hva | Hvor |
| --- | --- |
| Partnerlenker, per produkt, merke og land | `src/data/affiliateLinks.ts` |
| Produktene og prisnivået (€, €€, €€€) | `src/data/gearLinks.ts` |
| Tekstene på knapper, merking og opplysning | `src/components/gear/shopText.ts` |
| Tabell, kjøpsguide og FAQ på merkesidene | `src/data/gearGuides/<merke>.ts` |
| «Lignende i dag» på artistsidene | `src/data/similarGear.ts` |
| Boksen «Blueslyd og utstyr» på artistsidene | `src/lib/artistGear.ts` |
| Boksen «Anbefalt utstyr» under leksjonene | `src/data/lessonGear.ts` |
| Navn og e-post til utgiveren | `src/lib/publisher.ts` |
| Postadressen til utgiveren | Miljøvariabler i Vercel, se under |

## Riktig butikk for hver leser

Gear4music har én butikk per land. Språket på siden bestemmer: norsk går til gear4music.no, svensk til .se, tysk til .de (.at og .ch for lesere der) og polsk til .pl. Engelske sider sender leseren til butikken i landet leseren er i, på engelsk, ellers til den britiske. Produktkoden er den samme overalt, men kategorien i adressen er oversatt. Den står i `CATEGORIES` i `src/data/gearLinks.ts`.

## Slå på partnerlenker

I dag er alle lenkene vanlige lenker, og siden sier det. Alt slås på i `src/data/affiliateLinks.ts`:

1. Awin-nummeret ditt ligger allerede i `publisherId`. Alene endrer det ingenting.
2. Legg landene der Gear4music har godkjent deg i `approved`, for eksempel `["GB", "NO", "SE"]`. Det er ett program per land, og numrene ligger der allerede.

Da bytter merkingen på hele siden til «Annonselenke» av seg selv, også opplysningen øverst, ansvarsfraskrivelsen og `rel="sponsored"`. Land uten godkjenning får fortsatt vanlige lenker.

MyLead og Sovrn kan brukes der Awin ikke gjør det. Skriv `{url}` i `deepLink` der butikkadressen skal stå, eller legg lenker i `products` eller `brands`. Landet i `{ NO: "…", default: "…" }` er butikkens land.

Test før du publiserer: klikk en lenke på hvert språk og se at du havner på riktig produkt.

## Postadressen

Adressen ligger bare i Vercel, aldri i repoet, for historikken her kan ikke slettes. Legg inn `VITE_PUBLISHER_STREET`, `VITE_PUBLISHER_POSTAL_CODE` og `VITE_PUBLISHER_CITY` for Production, og kjør en ny deploy. Uten gate viser siden bare landet. Alt med `VITE_` er synlig for leserne, så legg aldri hemmeligheter der.

## Hva Gear4music krever

Kontrollert 29. desember 2026 mot [Gear4musics egen side](https://www.gear4music.com/information/affiliates-program) og [Awin](https://ui.awin.com/merchant-profile/1117).

- Søknaden går via Awin, med ett program per land. Spørsmål: gear4music@26pmx.com, som står på Awin-siden. Adressen affiliate@gear4music.com avviste e-post 29. desember 2026.
- Opptil 5 % provisjon. Awin oppgir 3,5 % og 5 % på Gear4musics egne merker for blant annet Polen. Informasjonskapselen varer i 30 dager.
- Ikke tillatt: rabattkodesider, cashback og kjøpt annonsering i søk. Trafikken må komme fra det registrerte domenet.

## Regler som alltid gjelder

- Ingen priser. Vis bare prisnivå og knappen til butikken.
- Lenk med `GearLink`, `ShopButton`, `ProductCard` eller `GearTable`. De setter riktig `rel` og `target="_blank"`.
- Sett `shopLinks` på `PageShell` når siden har butikklenker. Da kommer opplysningen øverst.
- Ikke bruk logoen, fargene eller bildene til butikken.

## Legge til et produkt

1. Finn produktet hos gear4music.com. Koden er det siste leddet i adressen, og kategorien er det første. Sjekk at det kan kjøpes.
2. Legg det til i `GEAR` med `category` og `code`. Sett `tier` etter reglene over `PriceTier`.
3. Vis det i en guide med `{ gear: [{ id, text }] }` eller `[tekst](gear:<id>)` i `src/data/learnGuides/`, eller i tabellen på en merkeside.

Tar du bort et produkt, så legg den gamle id-en i `REPLACED`. Da virker gamle lenker fortsatt.
