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

## Slå på partnerlenker

Alt gjøres i `src/data/affiliateLinks.ts`. Nettverkene prøves ovenfra og ned, så det du helst vil bruke skal stå øverst. Uten noe fylt inn går leseren rett til produktet hos Thomann.

- **Thomann direkte:** lim inn parameterne i `params`, nøyaktig slik partnerprogrammet oppgir dem.
- **MyLead og Sovrn:** bruk `deepLink` hvis nettverket kan lenke til en hvilken som helst side. Skriv `{url}` der butikkadressen skal stå. Ellers legger du en lenke per produkt i `products` eller per merke i `brands`.
- **Land:** `{ NO: "…", DE: "…", default: "…" }`. Landet er der leseren er, ikke språket på siden.

Sjekk vilkårene til nettverket først. Noen forbyr at klikket går via en egen adresse som `/go/`.

## Postadressen

Adressen ligger bare i Vercel, aldri i repoet, for historikken her kan ikke slettes. Legg inn `VITE_PUBLISHER_STREET`, `VITE_PUBLISHER_POSTAL_CODE` og `VITE_PUBLISHER_CITY` for Production, og kjør en ny deploy. Uten gate viser siden bare landet. Alt med `VITE_` er synlig for leserne, så legg aldri hemmeligheter der.

## Hva Thomann krever

Kontrollert 29. desember 2026 mot [Thomanns side](https://www.thomann.co.uk/faq_question_how_do_i_become_a_thomann_affiliate.html), [Clickfire](https://thomann.clickfire.de/) og [partnerreglene](https://intercom.help/clickfire/en/articles/3651013-thomann-affiliate-policy).

- Minst 500 besøk om dagen, eller 5000 følgere i en sosial kanal. Provisjonen er 3,5 % for nettsider, og informasjonskapselen varer i 14 dager.
- Siden må ha et tydelig impressum.
- Ikke tillatt: butikklenker i nyhetsbrev, kjøpt annonsering i søk eller sosiale medier, rabattkodesider, prissammenligning og bruk av Thomanns merkenavn i reklame.
- Tilleggsbonusen «Referrer Bonus» krever at butikken ser hvilken side leseren kom fra. Lenkene våre har `noreferrer`, så den må avklares med Thomann først.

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
