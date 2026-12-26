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
| Navn, postadresse og e-post til utgiveren | `src/lib/publisher.ts` |

## Slå på partnerlenker

Alt gjøres i `src/data/affiliateLinks.ts`. Nettverkene prøves ovenfra og ned, så det du helst vil bruke skal stå øverst. Uten noe fylt inn går leseren rett til produktet hos Thomann.

- **Thomann direkte:** lim inn parameterne i `params`, nøyaktig slik partnerprogrammet oppgir dem.
- **MyLead og Sovrn:** bruk `deepLink` hvis nettverket kan lenke til en hvilken som helst side. Skriv `{url}` der butikkadressen skal stå. Ellers legger du en lenke per produkt i `products` eller per merke i `brands`.
- **Land:** `{ NO: "…", DE: "…", default: "…" }`. Landet er der leseren er, ikke språket på siden.

Sjekk vilkårene til nettverket først. Noen forbyr at klikket går via en egen adresse som `/go/`.

## Regler som alltid gjelder

- Ingen priser. Vis bare prisnivå og knappen til butikken.
- Lenk med `GearLink`, `ShopButton`, `ThomannProductCard` eller `GearTable`. De setter `rel="nofollow sponsored noopener noreferrer"` og `target="_blank"`.
- Sett `shopLinks` på `PageShell` når siden har butikklenker. Da kommer opplysningen øverst.
- Ikke bruk logoen, fargene eller bildene til butikken.

## Legge til et produkt

1. Legg det til i `GEAR`. Bruk `{ path }` når du har en fast produktside og `{ search }` ellers. Sett `tier` etter reglene over `PriceTier`.
2. Vis det i en guide med `{ gear: [{ id, text }] }` eller `[tekst](gear:<id>)` i `src/data/learnGuides/`, eller i tabellen på en merkeside.

## Legge til en butikk

Legg den til i `StoreId` og `STORES`, og under `shops` på produktene den fører. Den første butikken i lista er den vi lenker til.
