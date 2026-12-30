import { ConcertIcon } from "@/components/ConcertIcons";
import { tr, type Lang } from "@/i18n";
import { mapUrl, placeLine, venueAddress, type ConcertRow } from "@/lib/concerts";

/** Where the concert is, with the street address and a link to Google Maps. */
export function ConcertPlace({ c, lang }: { c: ConcertRow; lang: Lang }) {
  const address = venueAddress(c);
  const map = mapUrl(c);
  return (
    <span className="cr-fact">
      <ConcertIcon id="pin" className="cr-icon" />
      <span>
        {placeLine(c, lang, true)}
        {address && <span className="block">{address}</span>}
        {map && (
          <a
            href={map}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${tr(lang, {
              no: "Vis i Google Maps",
              en: "Open in Google Maps",
              sv: "Visa i Google Maps",
              de: "In Google Maps öffnen",
              pl: "Otwórz w Google Maps",
            })}: ${c.venue}`}
            className="cr-link block w-fit"
          >
            {tr(lang, {
              no: "Vis i kart",
              en: "Show on map",
              sv: "Visa på karta",
              de: "Auf der Karte zeigen",
              pl: "Pokaż na mapie",
            })}
          </a>
        )}
      </span>
    </span>
  );
}
