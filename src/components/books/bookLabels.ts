import type { ArtistLocale } from "@/lib/locale";

export type BookLabels = {
  menu: string;
  shelfTitle: string;
  shelfLead: string;
  homeHeading: string;
  by: string;
  format: string;
  formatValue: (pages: number) => string;
  language: string;
  languageName: string;
  /** Shown for a book that only exists in English. */
  englishOnly: string;
  price: string;
  delivery: string;
  deliveryValue: string;
  published: string;
  buy: string;
  soon: string;
  pdfNoteTitle: string;
  pdfNote: string;
  look: string;
  whatYouGet: string;
  contents: string;
  contentsLead: string;
  share: string;
  copied: string;
  back: string;
  coverAlt: (title: string) => string;
  more: string;
  vat: string;
};

export const BOOK_LABELS: Record<ArtistLocale, BookLabels> = {
  no: {
    menu: "Bluesbøker",
    shelfTitle: "Bokhylla",
    shelfLead:
      "Bluesbøker skrevet for deg som vil spille selv. Last ned, finn fram instrumentet og sett i gang i kveld.",
    homeHeading: "Ta kurset med deg i én bok",
    by: "Av",
    format: "Format",
    formatValue: (p) => `PDF i A4, ${p} sider`,
    language: "Språk",
    languageName: "Norsk",
    englishOnly: "Engelsk (finnes bare på engelsk)",
    price: "Pris",
    delivery: "Levering",
    deliveryValue: "Last ned med en gang",
    published: "Utgitt",
    buy: "Kjøp boka",
    soon: "Kommer snart i salg",
    pdfNoteTitle: "Dette er en PDF, ikke en trykt bok",
    pdfNote:
      "Du laster ned boka og leser den på skjermen, eller skriver den ut selv på vanlig A4-papir. Vi sender ingen trykt eller innbundet bok i posten.",
    look: "Se boka",
    whatYouGet: "Dette får du",
    contents: "Innhold",
    contentsLead: "Undervisningen først, scenen etterpå.",
    share: "Del",
    copied: "Lenke kopiert!",
    back: "Til bokhylla",
    coverAlt: (t) => `Omslaget til «${t}»`,
    more: "Flere bøker",
    vat: "Eventuell mva. er med i prisen. Betalingen går trygt gjennom Payhip.",
  },
  en: {
    menu: "Blues Books",
    shelfTitle: "The Bookshelf",
    shelfLead:
      "Blues books for people who want to play it themselves. Download one, dig out your instrument and start tonight.",
    homeHeading: "Take the whole course in one book",
    by: "By",
    format: "Format",
    formatValue: (p) => `A4 PDF, ${p} pages`,
    language: "Language",
    languageName: "English",
    englishOnly: "English",
    price: "Price",
    delivery: "Delivery",
    deliveryValue: "Download right away",
    published: "Published",
    buy: "Buy the book",
    soon: "On sale soon",
    pdfNoteTitle: "This is a PDF, not a printed book",
    pdfNote:
      "You download the book and read it on screen, or print it yourself on ordinary A4 paper. We don’t send out a printed or bound copy.",
    look: "See the book",
    whatYouGet: "What you get",
    contents: "Contents",
    contentsLead: "The learning comes first, the stage after.",
    share: "Share",
    copied: "Link copied!",
    back: "Back to the bookshelf",
    coverAlt: (t) => `Cover of “${t}”`,
    more: "More books",
    vat: "Any VAT is included in the price. Payment is handled safely by Payhip.",
  },
  sv: {
    menu: "Bluesböcker",
    shelfTitle: "Bokhyllan",
    shelfLead:
      "Bluesböcker för dig som vill spela själv. Ladda ner, plocka fram instrumentet och sätt i gång i kväll.",
    homeHeading: "Ta med dig hela kursen i en bok",
    by: "Av",
    format: "Format",
    formatValue: (p) => `PDF i A4, ${p} sidor`,
    language: "Språk",
    languageName: "Svenska",
    englishOnly: "Engelska (finns bara på engelska)",
    price: "Pris",
    delivery: "Leverans",
    deliveryValue: "Ladda ner direkt",
    published: "Utgiven",
    buy: "Köp boken",
    soon: "Snart till salu",
    pdfNoteTitle: "Det här är en PDF, inte en tryckt bok",
    pdfNote:
      "Du laddar ner boken och läser den på skärmen, eller skriver ut den själv på vanligt A4-papper. Vi skickar ingen tryckt eller inbunden bok.",
    look: "Se boken",
    whatYouGet: "Det här får du",
    contents: "Innehåll",
    contentsLead: "Undervisningen först, scenen sedan.",
    share: "Dela",
    copied: "Länk kopierad!",
    back: "Till bokhyllan",
    coverAlt: (t) => `Omslaget till ”${t}”`,
    more: "Fler böcker",
    vat: "Eventuell moms ingår i priset. Betalningen går säkert genom Payhip.",
  },
  de: {
    menu: "Bluesbücher",
    shelfTitle: "Das Bücherregal",
    shelfLead:
      "Bluesbücher für alle, die selbst spielen wollen. Runterladen, Instrument rausholen und noch heute Abend loslegen.",
    homeHeading: "Nimm den ganzen Kurs als Buch mit",
    by: "Von",
    format: "Format",
    formatValue: (p) => `PDF in A4, ${p} Seiten`,
    language: "Sprache",
    languageName: "Deutsch",
    englishOnly: "Englisch (nur auf Englisch erhältlich)",
    price: "Preis",
    delivery: "Lieferung",
    deliveryValue: "Sofort herunterladen",
    published: "Erschienen",
    buy: "Buch kaufen",
    soon: "Bald erhältlich",
    pdfNoteTitle: "Das ist ein PDF, kein gedrucktes Buch",
    pdfNote:
      "Du lädst das Buch herunter und liest es am Bildschirm oder druckst es selbst auf normalem A4-Papier aus. Wir verschicken kein gedrucktes oder gebundenes Exemplar.",
    look: "Zum Buch",
    whatYouGet: "Das bekommst du",
    contents: "Inhalt",
    contentsLead: "Erst das Lernen, dann die Bühne.",
    share: "Teilen",
    copied: "Link kopiert!",
    back: "Zum Bücherregal",
    coverAlt: (t) => `Titelseite von „${t}“`,
    more: "Weitere Bücher",
    vat: "Gegebenenfalls anfallende MwSt. ist im Preis enthalten. Die Zahlung läuft sicher über Payhip.",
  },
  pl: {
    menu: "Książki o bluesie",
    shelfTitle: "Półka z książkami",
    shelfLead:
      "Bluesowe książki dla tych, którzy chcą grać sami. Pobierz, wyjmij instrument i zacznij jeszcze dziś wieczorem.",
    homeHeading: "Zabierz cały kurs w jednej książce",
    by: "Autor:",
    format: "Format",
    formatValue: (p) => `PDF w formacie A4, liczba stron: ${p}`,
    language: "Język",
    languageName: "Polski",
    englishOnly: "Angielski (dostępna tylko po angielsku)",
    price: "Cena",
    delivery: "Dostawa",
    deliveryValue: "Pobierasz od razu",
    published: "Wydano",
    buy: "Kup książkę",
    soon: "Wkrótce w sprzedaży",
    pdfNoteTitle: "To plik PDF, nie drukowana książka",
    pdfNote:
      "Pobierasz książkę i czytasz ją na ekranie albo drukujesz samodzielnie na zwykłym papierze A4. Nie wysyłamy drukowanego ani oprawionego egzemplarza.",
    look: "Zobacz książkę",
    whatYouGet: "Co dostajesz",
    contents: "Spis treści",
    contentsLead: "Najpierw nauka, potem scena.",
    share: "Udostępnij",
    copied: "Link skopiowany!",
    back: "Do półki z książkami",
    coverAlt: (t) => `Okładka książki „${t}”`,
    more: "Więcej książek",
    vat: "Cena zawiera ewentualny VAT. Płatność bezpiecznie obsługuje Payhip.",
  },
};
