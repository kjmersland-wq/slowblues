import type { ArtistLocale } from "@/lib/locale";

/** Everything the site says about shop links, in one place. `{shop}` is the shop's name. */
export const SHOP_TEXT = {
  en: {
    cta: "Check current price at {shop}",
    adLink: "Affiliate link",
    disclosure: "Disclosure: SlowBlues is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no extra cost to you.",
    readMore: "How it works",
    tiers: "€ is at the low end for that kind of gear, €€ in the middle and €€€ at the high end. The shop shows today's price and shipping.",
    tier: ["low price range", "middle price range", "high price range"],
    choice: "We choose the instruments ourselves. Buy where you like, new or used.",
  },
  no: {
    cta: "Sjekk dagens pris hos {shop}",
    adLink: "Annonselenke",
    disclosure: "Annonse: SlowBlues lever av leserne sine. Når du handler via lenker på siden, kan vi få provisjon, uten at det koster deg noe ekstra.",
    readMore: "Slik fungerer det",
    tiers: "€ er i det nedre sjiktet for den typen utstyr, €€ i midten og €€€ i det øvre. Butikken viser dagens pris og frakt.",
    tier: ["lav prisklasse", "middels prisklasse", "høy prisklasse"],
    choice: "Instrumentene velger vi selv. Kjøp der du vil, nytt eller brukt.",
  },
  sv: {
    cta: "Se dagens pris hos {shop}",
    adLink: "Annonslänk",
    disclosure: "Annons: SlowBlues lever på sina läsare. När du handlar via länkar på sidan kan vi få provision, utan att det kostar dig något extra.",
    readMore: "Så fungerar det",
    tiers: "€ ligger lågt för den sortens utrustning, €€ i mitten och €€€ högt. Butiken visar dagens pris och frakt.",
    tier: ["låg prisklass", "mellanprisklass", "hög prisklass"],
    choice: "Instrumenten väljer vi själva. Köp var du vill, nytt eller begagnat.",
  },
  de: {
    cta: "Aktuellen Preis bei {shop} ansehen",
    adLink: "Werbelink",
    disclosure: "Werbung: SlowBlues lebt von seinen Lesern. Wenn du über Links auf unserer Seite kaufst, bekommen wir möglicherweise eine Provision. Für dich entstehen keine Mehrkosten.",
    readMore: "So funktioniert es",
    tiers: "€ liegt für diese Art Equipment im unteren Bereich, €€ in der Mitte und €€€ im oberen. Aktuellen Preis und Versandkosten zeigt der Shop.",
    tier: ["untere Preisklasse", "mittlere Preisklasse", "obere Preisklasse"],
    choice: "Die Instrumente suchen wir selbst aus. Kauf, wo du willst, neu oder gebraucht.",
  },
  pl: {
    cta: "Sprawdź aktualną cenę w {shop}",
    adLink: "Link reklamowy",
    disclosure: "Reklama: SlowBlues utrzymuje się dzięki czytelnikom. Gdy kupujesz przez linki na naszej stronie, możemy otrzymać prowizję. Ty nie płacisz ani grosza więcej.",
    readMore: "Jak to działa",
    tiers: "€ to dolna półka cenowa dla tego rodzaju sprzętu, €€ środkowa, a €€€ górna. Aktualną cenę i koszt wysyłki pokazuje sklep.",
    tier: ["niska półka cenowa", "średnia półka cenowa", "wysoka półka cenowa"],
    choice: "Instrumenty wybieramy sami. Kupuj, gdzie chcesz, nowe albo używane.",
  },
} satisfies Record<ArtistLocale, unknown>;
