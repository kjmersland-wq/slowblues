import { PARTNER_LINKS_ON } from "@/data/affiliateLinks";
import type { ArtistLocale } from "@/lib/locale";

/** Everything the site says about shop links, in one place. `{shop}` is the shop's name.
 * The labels follow the facts: ordinary links until a partner link is filled in, advertising after that. */
export const SHOP_TEXT = {
  en: {
    cta: "Check current price at {shop}",
    adLink: PARTNER_LINKS_ON ? "Affiliate link" : "Shop link",
    disclosure: PARTNER_LINKS_ON
      ? "Disclosure: SlowBlues is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no extra cost to you."
      : "The gear links on this page go to the shop Gear4music. They are ordinary links, and we earn nothing if you buy.",
    readMore: "How it works",
    tiers: "€ is at the low end for that kind of gear, €€ in the middle and €€€ at the high end. The shop shows today's price and shipping.",
    tier: ["low price range", "middle price range", "high price range"],
    choice: "We choose the instruments ourselves. Buy where you like, new or used.",
  },
  no: {
    cta: "Sjekk dagens pris hos {shop}",
    adLink: PARTNER_LINKS_ON ? "Annonselenke" : "Butikklenke",
    disclosure: PARTNER_LINKS_ON
      ? "Annonse: SlowBlues lever av leserne sine. Når du handler via lenker på siden, kan vi få provisjon, uten at det koster deg noe ekstra."
      : "Utstyrslenkene på denne siden går til butikken Gear4music. De er vanlige lenker, og vi tjener ingenting om du handler.",
    readMore: "Slik fungerer det",
    tiers: "€ er i det nedre sjiktet for den typen utstyr, €€ i midten og €€€ i det øvre. Butikken viser dagens pris og frakt.",
    tier: ["lav prisklasse", "middels prisklasse", "høy prisklasse"],
    choice: "Instrumentene velger vi selv. Kjøp der du vil, nytt eller brukt.",
  },
  sv: {
    cta: "Se dagens pris hos {shop}",
    adLink: PARTNER_LINKS_ON ? "Annonslänk" : "Butikslänk",
    disclosure: PARTNER_LINKS_ON
      ? "Annons: SlowBlues lever på sina läsare. När du handlar via länkar på sidan kan vi få provision, utan att det kostar dig något extra."
      : "Utrustningslänkarna på den här sidan går till butiken Gear4music. De är vanliga länkar, och vi tjänar ingenting om du handlar.",
    readMore: "Så fungerar det",
    tiers: "€ ligger lågt för den sortens utrustning, €€ i mitten och €€€ högt. Butiken visar dagens pris och frakt.",
    tier: ["låg prisklass", "mellanprisklass", "hög prisklass"],
    choice: "Instrumenten väljer vi själva. Köp var du vill, nytt eller begagnat.",
  },
  de: {
    cta: "Aktuellen Preis bei {shop} ansehen",
    adLink: PARTNER_LINKS_ON ? "Werbelink" : "Shop-Link",
    disclosure: PARTNER_LINKS_ON
      ? "Werbung: SlowBlues lebt von seinen Lesern. Wenn du über Links auf unserer Seite kaufst, bekommen wir möglicherweise eine Provision. Für dich entstehen keine Mehrkosten."
      : "Die Equipment-Links auf dieser Seite führen zum Shop Gear4music. Es sind gewöhnliche Links, und wir verdienen nichts, wenn du kaufst.",
    readMore: "So funktioniert es",
    tiers: "€ liegt für diese Art Equipment im unteren Bereich, €€ in der Mitte und €€€ im oberen. Aktuellen Preis und Versandkosten zeigt der Shop.",
    tier: ["untere Preisklasse", "mittlere Preisklasse", "obere Preisklasse"],
    choice: "Die Instrumente suchen wir selbst aus. Kauf, wo du willst, neu oder gebraucht.",
  },
  pl: {
    cta: "Sprawdź aktualną cenę w {shop}",
    adLink: PARTNER_LINKS_ON ? "Link reklamowy" : "Link do sklepu",
    disclosure: PARTNER_LINKS_ON
      ? "Reklama: SlowBlues utrzymuje się dzięki czytelnikom. Gdy kupujesz przez linki na naszej stronie, możemy otrzymać prowizję. Ty nie płacisz ani grosza więcej."
      : "Linki do sprzętu na tej stronie prowadzą do sklepu Gear4music. To zwykłe linki i nic nie zarabiamy, gdy coś kupisz.",
    readMore: "Jak to działa",
    tiers: "€ to dolna półka cenowa dla tego rodzaju sprzętu, €€ środkowa, a €€€ górna. Aktualną cenę i koszt wysyłki pokazuje sklep.",
    tier: ["niska półka cenowa", "średnia półka cenowa", "wysoka półka cenowa"],
    choice: "Instrumenty wybieramy sami. Kupuj, gdzie chcesz, nowe albo używane.",
  },
} satisfies Record<ArtistLocale, unknown>;
