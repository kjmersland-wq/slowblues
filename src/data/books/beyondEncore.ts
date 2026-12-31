import type { ArtistLocale } from "@/lib/locale";
import type { Book, BookPart } from "./index";

/** The book is in English, so the table of contents is shown as it stands in the book. */
const CONTENTS: BookPart[] = [
  {
    title: "Part 1. Beyond E: moving up the neck",
    chapters: [
      "Five keys you actually need: E, A, G, C and D",
      "Variations on the map: quick change, eight bars, minor and stops",
      "Turnarounds and endings that make people turn their heads",
      "Beyond the first box: moving up the neck",
      "Harmonica: first, second and third position",
      "Bass and drums: tighter, softer and half as fast",
      "Keys and vocals: richer chords and harmonies that work",
    ],
  },
  {
    title: "Part 2. From one song to a real repertoire",
    chapters: [
      "Writing a collection of songs that don’t all sound the same",
      "Arrangements: intros, builds, drops, hooks and endings",
      "Putting together two 45-minute sets",
      "Making covers your own",
    ],
  },
  {
    title: "Part 3. Next level in the studio",
    chapters: [
      "Pre-production: rehearsing before you press record",
      "Recording drums, bass and acoustic guitar in a small room",
      "Better vocals, overdubs and recording live as a band",
      "Working with a mixing engineer, and mastering",
      "Releasing an EP or album: order, artwork, rights and timing",
    ],
  },
  {
    title: "Part 4. From pub to club and festival",
    chapters: [
      "Building a simple press kit (EPK) that promoters actually open",
      "Finding and booking better gigs",
      "Stage craft for bigger rooms",
      "Monitoring, in-ears, wedges and hearing protection",
      "Merch, vinyl, downloads and selling without feeling awkward",
    ],
  },
  {
    title: "Part 5. Running a band that lasts",
    chapters: [
      "Planning a weekend mini-tour",
      "Contracts, riders, cancellations and invoices",
      "Tax, the band kitty, gear and open books",
      "Band psychology: burnout, ego and keeping it fun",
      "Twelve-month growth plan",
    ],
  },
  {
    title: "To print out",
    chapters: [
      "Key and capo chart",
      "Eight bars and minor, blank",
      "Set list, 2 × 45 minutes",
      "Repertoire matrix",
      "EP or album: money and time",
      "Press kit, one page",
      "Stage rider",
      "Weekend run sheet",
      "Twelve-month growth tracker",
    ],
  },
];

const TITLE = "Beyond the First Encore";
const PAGES = 99;
/** The same Payhip product for every language: there is one edition, in English. */
const CHECKOUT: string | null = "https://payhip.com/buy?link=Lo4A3";

const same = <T>(value: T): Record<ArtistLocale, T> => ({
  no: value,
  en: value,
  sv: value,
  de: value,
  pl: value,
});

export const BEYOND_ENCORE: Book = {
  slug: "beyond-the-first-encore",
  author: "Kjell Mersland",
  year: 2026,
  updated: "2026-12-31",
  price: 14.9,
  edition: "en",
  contents: same(CONTENTS),
  text: {
    no: {
      title: TITLE,
      subtitle: "Fra den første spillejobben til eget repertoar, plate og større scener.",
      short:
        "Bok nummer to, for deg som har spilt den første konserten og vil videre. Flere tonearter, to hele sett, en plate du er stolt av og et band som holder. Boka er på engelsk.",
      seoTitle: "Beyond the First Encore: bluesbok nummer to (PDF)",
      seoDescription:
        "Bluesbok for deg som har spilt første konsert: nye tonearter, to sett, studio, booking og bandøkonomi. PDF på 99 sider, på engelsk, til å laste ned.",
      about: [
        "Du har spilt den første konserten, og noen spurte når dere spiller neste gang. Nå begynner moroa. Denne boka tar over der «Fra første tone til ekstranummer» slapp.",
        "Du lærer fem tonearter, nye former og avslutninger folk legger merke til. Så bygger du to sett på 45 minutter, spiller inn en EP eller et album og får spillejobber der ingen er i slekt med deg. Til slutt handler det om det som får band til å holde: avtaler, penger, hørsel og tonen i bilen hjem.",
      ],
      highlights: [
        "26 kapitler med 37 tegninger og diagrammer: gripebrett, tabber, skjemaer og mikrofonoppsett",
        "To hele sett på 45 minutter, og låter som ikke ligner på hverandre",
        "Innspilling i små rom, miksing, mastering og utgivelse",
        "Pressepakke, booking, avtaler, faktura og en helg på veien",
        "Ni ark til å skrive ut, fra capotabell til vekstplan for tolv måneder",
      ],
      pages: PAGES,
      madeWith: "Laget med hjelp av KI, redigert av Kjell Mersland.",
      contentsLead: "Boka er på engelsk, så kapitlene står slik de gjør i boka.",
      checkout: CHECKOUT,
    },
    en: {
      title: TITLE,
      subtitle:
        "Moving from your first gig to a real blues repertoire, studio release and stage presence.",
      short:
        "Book two, for when you’ve played the first gig and want more. More keys, two full sets, a record you’re proud of and a band that lasts.",
      seoTitle: "Beyond the First Encore: Blues Band Book (PDF)",
      seoDescription:
        "The blues book for after your first gig: new keys, two full sets, studio recording, booking, contracts and band life. A 99-page PDF to download.",
      about: [
        "You played the first gig, and somebody asked when you’re playing next. Now the real fun starts. This book picks up where “From First Note to Encore” left off.",
        "You’ll learn five keys, new shapes and endings that people notice. Then you build two 45-minute sets, record an EP or an album, and get gigs in towns where nobody’s related to you. The last part is about what keeps a band together: agreements, money, your hearing and the mood in the car on the way home.",
      ],
      highlights: [
        "26 chapters with 37 drawings and diagrams: fretboards, tabs, charts and mic set-ups",
        "Two full 45-minute sets, and songs that don’t all sound the same",
        "Recording in small rooms, mixing, mastering and releasing",
        "Press kit, booking, contracts, invoices and a weekend on the road",
        "Nine sheets to print, from a capo chart to a twelve-month growth tracker",
      ],
      pages: PAGES,
      madeWith: "Made with the help of AI, edited by Kjell Mersland.",
      contentsLead: "First the neck, then the songs, then the road.",
      checkout: CHECKOUT,
    },
    sv: {
      title: TITLE,
      subtitle: "Från första spelningen till egen repertoar, skiva och större scener.",
      short:
        "Bok nummer två, för dig som har gjort första spelningen och vill vidare. Fler tonarter, två hela set, en skiva du är stolt över och ett band som håller. Boken är på engelska.",
      seoTitle: "Beyond the First Encore: bluesbok nummer två (PDF)",
      seoDescription:
        "Bluesbok för dig som har gjort första spelningen: nya tonarter, två set, studio, bokning och bandekonomi. PDF på 99 sidor, på engelska, att ladda ner.",
      about: [
        "Du har gjort första spelningen, och någon frågade när ni spelar nästa gång. Nu börjar det roliga. Den här boken tar vid där ”Från första ton till extranummer” slutade.",
        "Du lär dig fem tonarter, nya former och avslut som folk lägger märke till. Sedan bygger du två set på 45 minuter, spelar in en EP eller ett album och får spelningar där ingen är släkt med dig. Till sist handlar det om det som får ett band att hålla: avtal, pengar, hörsel och stämningen i bilen hem.",
      ],
      highlights: [
        "26 kapitel med 37 teckningar och diagram: greppbrädor, tabbar, scheman och mikrofonuppställningar",
        "Två hela set på 45 minuter, och låtar som inte liknar varandra",
        "Inspelning i små rum, mixning, mastring och släpp",
        "Presskit, bokning, avtal, fakturor och en helg på vägen",
        "Nio blad att skriva ut, från capotabell till tillväxtplan för tolv månader",
      ],
      pages: PAGES,
      madeWith: "Gjord med hjälp av AI, redigerad av Kjell Mersland.",
      contentsLead: "Boken är på engelska, så kapitlen står som de gör i boken.",
      checkout: CHECKOUT,
    },
    de: {
      title: TITLE,
      subtitle: "Vom ersten Gig zum eigenen Repertoire, zur Platte und auf größere Bühnen.",
      short:
        "Buch Nummer zwei, für alle, die den ersten Gig hinter sich haben und weiterwollen. Mehr Tonarten, zwei volle Sets, eine Platte, auf die du stolz bist, und eine Band, die hält. Das Buch ist auf Englisch.",
      seoTitle: "Beyond the First Encore: Bluesbuch Nummer zwei (PDF)",
      seoDescription:
        "Das Bluesbuch für die Zeit nach dem ersten Gig: neue Tonarten, zwei Sets, Studio, Booking und Bandkasse. PDF mit 99 Seiten, auf Englisch, zum Download.",
      about: [
        "Du hast den ersten Gig gespielt, und jemand wollte wissen, wann ihr wieder spielt. Jetzt fängt der Spaß erst an. Dieses Buch macht da weiter, wo „Vom ersten Ton bis zur Zugabe“ aufhört.",
        "Du lernst fünf Tonarten, neue Griffbilder und Schlüsse, die auffallen. Dann baust du zwei Sets von je 45 Minuten, nimmst eine EP oder ein Album auf und bekommst Gigs in Orten, in denen niemand mit dir verwandt ist. Am Ende geht es um das, was eine Band zusammenhält: Absprachen, Geld, dein Gehör und die Stimmung im Auto auf dem Heimweg.",
      ],
      highlights: [
        "26 Kapitel mit 37 Zeichnungen und Diagrammen: Griffbretter, Tabs, Schemata und Mikrofonaufstellungen",
        "Zwei volle Sets von je 45 Minuten und Songs, die nicht alle gleich klingen",
        "Aufnehmen in kleinen Räumen, Mix, Mastering und Veröffentlichung",
        "Pressemappe, Booking, Verträge, Rechnungen und ein Wochenende auf Tour",
        "Neun Blätter zum Ausdrucken, von der Kapo-Tabelle bis zum Zwölf-Monats-Plan",
      ],
      pages: PAGES,
      madeWith: "Mit Hilfe von KI erstellt, redigiert von Kjell Mersland.",
      contentsLead: "Das Buch ist auf Englisch, deshalb stehen die Kapitel hier wie im Buch.",
      checkout: CHECKOUT,
    },
    pl: {
      title: TITLE,
      subtitle: "Od pierwszego koncertu do własnego repertuaru, płyty i większych scen.",
      short:
        "Druga książka, na czas po pierwszym koncercie. Więcej tonacji, dwa pełne sety, płyta, z której można być dumnym, i zespół, który przetrwa. Książka jest po angielsku.",
      seoTitle: "Beyond the First Encore: druga książka o bluesie (PDF)",
      seoDescription:
        "Książka o bluesie na czas po pierwszym koncercie: nowe tonacje, dwa sety, studio, koncerty i finanse zespołu. PDF po angielsku, 99 stron.",
      about: [
        "Pierwszy koncert już za tobą, a ktoś zapytał, kiedy gracie następny. Teraz zaczyna się prawdziwa zabawa. Ta książka rusza tam, gdzie skończyła się „Od pierwszej nuty po bis”.",
        "Poznasz pięć tonacji, nowe układy na gryfie i zakończenia, które ludzie zapamiętują. Potem ułożysz dwa sety po 45 minut, nagrasz EP-kę albo album i zagrasz w miastach, w których nie masz żadnej rodziny. Ostatnia część jest o tym, co trzyma zespół razem: o umowach, pieniądzach, słuchu i atmosferze w samochodzie w drodze do domu.",
      ],
      highlights: [
        "26 rozdziałów i 37 rysunków oraz schematów: gryfy, tabulatury, układy taktów i ustawienia mikrofonów",
        "Dwa pełne sety po 45 minut i utwory, które nie brzmią tak samo",
        "Nagrywanie w małych pomieszczeniach, miks, mastering i wydanie",
        "Materiały prasowe, szukanie koncertów, umowy, faktury i weekend w trasie",
        "Dziewięć arkuszy do druku, od tabeli kapodastra po plan rozwoju na dwanaście miesięcy",
      ],
      pages: PAGES,
      madeWith: "Książka powstała z pomocą AI, pod redakcją Kjella Merslanda.",
      contentsLead: "Książka jest po angielsku, dlatego rozdziały podajemy tak jak w książce.",
      checkout: CHECKOUT,
    },
  },
};
