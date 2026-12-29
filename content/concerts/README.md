# Konserter og bluesjammer

Nye konserter legges i `listings.tsv` (én per linje, tabulator mellom kolonnene) og publiseres ved å flette til `main`. Databasen og PC-en til Kjell trengs ikke.

1. Søk i Norge, Sverige, Danmark, Finland, Tyskland, Østerrike, Sveits, Polen, Storbritannia og Irland (Island også, hvis noe dukker opp): klubber, puber, konserthus, kulturhus, festivaler og bluesjammer. Se særlig de nærmeste seks ukene.
2. Ta bare med blues, og bare det som står med dato på siden til stedet, arrangøren, billettselgeren eller en bluesforenings kalender. Ukjent klokkeslett står tomt. Aldri gjett, og aldri regn ut faste jammer uten at datoen er bekreftet.
3. Sjekk mot det som alt ligger på https://www.slow-blues.com/concerts (samme dato og by).
4. Kolonner: dato, klokkeslett, sluttdato, type (tom, `jam` eller `festival`), tittel, artist, artist-slug (bare når profilen finnes på siden), arrangør, sted, by, land på engelsk, billettlenke, status (`free`, `sold_out`, `door`, `cancelled` eller tom), kildelenke.
5. Rette eller avlyse: legg inn en linje med samme artist, arrangør/sted og dato. Den erstatter det som står i databasen. `cancelled` fjerner konserten. Flyttet dato: avlys den gamle og legg inn den nye.
6. Nye steder: legg gateadressen i `src/data/venueAddresses.ts` når den er bekreftet. Uten adresse søker kartlenken på stedsnavnet.
   Gode kilder: bluesireland.com/events (tre sider), swissblues.ch/de/agenda, mariansjazzroom.ch, bluesconvention.com, viennabluesspring.org, konzertefinder.de/genre/blues, mvp.de, datathistle.com, bluesinmunich.de, vischersbluesjam.de, jensidrums.de, alcook.at, amuzzme.at/en/vienna/blues, brumbluesgigs.co.uk/whatson, bluesnews.fi, blakaktus.com, bluesnews.dk/koncertkalender, bluesnews.no/konserter/konserter-nbu.
7. Kjør `python3 scripts/concerts_json.py`, `npx tsc --noEmit` og `npx vite build`.

`nordic.tsv` og `uk-de-pl.tsv` er de første listene, som ligger i databasen.

Kjell sa 25.12.2026 at konsertdata kan legges ut uten at han godkjenner lista først: «ok, gjør det, og at jeg slipper å godta alt, jeg har tillit til deg på dette». Det gjelder bare konserter og jammer.

Gateadresser uten kjent nettside er fra © OpenStreetMap contributors (ODbL).
