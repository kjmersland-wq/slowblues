# Butikklenker og affiliate

Alle butikklenker på siden bygges fra `src/data/gearLinks.ts`. Sidene inneholder aldri en butikkadresse. De lenker til `/go/<produkt-id>?from=<side>`, og `src/routes/go.$product.ts` sender leseren videre med `utm_source=slow-blues.com`, `utm_medium` og `utm_campaign=<side>`. `/go/` er sperret i `robots.txt`.

## Slå på Thomann

1. Søk om partnerskap hos Thomann. De krever at nettstedet viser tydelig hvem som eier det.
2. Fyll inn `tracking` for `thomann` i `STORES`, for eksempel `"offid=1&affid=<din id>"`. Bruk nøyaktig de parameterne partnerprogrammet oppgir.

Da skjer resten av seg selv: alle lenkene får partner-id og `rel="sponsored"`, og sidene viser at det er annonselenker. Så lenge `tracking` er tom, står det at vi ikke tjener noe på lenkene.

3. Oppdater teksten på `/disclaimer`, som i dag bare nevner merch og billetter.

## Legge til en butikk

1. Legg butikken til i `StoreId` og `STORES`.
2. Legg den til under `shops` på produktene den fører. Den første butikken i lista er den vi lenker til.

## Legge til et produkt eller oppdatere priser

- Produktene står i `GEAR`. Bruk `{ path }` når du har en fast produktside og `{ search }` ellers.
- `eur` er en avrundet pris med moms. Utelat den hvis du ikke har sett prisen selv.
- Sett `PRICES_CHECKED` til måneden prisene ble sjekket. Den vises på sidene.
- Produktet vises i en guide med `{ gear: [{ id, text }] }` eller `[tekst](gear:<id>)` i `src/data/learnGuides/`.
