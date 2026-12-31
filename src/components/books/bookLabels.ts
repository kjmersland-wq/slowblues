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
  vat: string;
  /** Used instead of the PDF note when the edition is also sold in print. */
  pdfNoteTitleWithPrint: string;
  pdfNoteWithPrint: string;
  /** The printed edition, made to order and sent by Lulu. */
  printTitle: string;
  printSpec: (pages: number) => string;
  printShipping: string;
  printBuy: string;
  /** The two editions side by side at the top of the book page, and on the shelf card. */
  pdfOption: string;
  buyPdf: string;
  printOption: string;
  plusShipping: string;
  alsoInPrint: string;
  formatBoth: (pdfPages: number, printPages: number) => string;
  deliveryBoth: string;
  editionsShort: string;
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
    vat: "Eventuell mva. er med i prisen. Betalingen går trygt gjennom Payhip.",
    pdfNoteTitleWithPrint: "PDF-en laster du ned med en gang",
    pdfNoteWithPrint: "Les den på skjermen, eller skriv den ut selv på vanlig A4-papir.",
    printTitle: "Trykt bok med spiral, pluss frakt",
    printSpec: (p) => `A4 i farger, ${p} sider. Ligger flatt på notestativet.`,
    printShipping:
      "Lulu trykker boka når du bestiller, og sender den i posten. Frakten kommer i tillegg og varierer fra land til land. Du ser frakt og eventuell moms i kassen før du betaler. Regn med fire til fem uker med den rimeligste frakten.",
    printBuy: "Bestill hos Lulu",
    pdfOption: "PDF",
    buyPdf: "Kjøp PDF-en",
    printOption: "Trykt bok med spiral",
    plusShipping: "pluss frakt",
    alsoInPrint: "Også som trykt bok",
    formatBoth: (p, q) => `PDF i A4, ${p} sider. Trykt i A4 med spiral, ${q} sider`,
    deliveryBoth: "PDF-en med en gang. Trykt bok i posten",
    editionsShort: "PDF og trykt bok",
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
    vat: "Any VAT is included in the price. Payment is handled safely by Payhip.",
    pdfNoteTitleWithPrint: "The PDF downloads right away",
    pdfNoteWithPrint: "Read it on screen, or print it yourself on ordinary A4 paper.",
    printTitle: "Printed, spiral-bound book, plus shipping",
    printSpec: (p) => `A4 in colour, ${p} pages. Lies flat on your music stand.`,
    printShipping:
      "Lulu prints your copy when you order and posts it to you. Shipping is extra and varies from country to country. You see shipping and any VAT at checkout before you pay. Allow four to five weeks with the cheapest shipping.",
    printBuy: "Order from Lulu",
    pdfOption: "PDF",
    buyPdf: "Buy the PDF",
    printOption: "Printed, spiral-bound",
    plusShipping: "plus shipping",
    alsoInPrint: "Also in print",
    formatBoth: (p, q) => `A4 PDF, ${p} pages. Printed in A4, spiral-bound, ${q} pages`,
    deliveryBoth: "PDF right away. Printed book by post",
    editionsShort: "PDF and print",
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
    vat: "Eventuell moms ingår i priset. Betalningen går säkert genom Payhip.",
    pdfNoteTitleWithPrint: "PDF:en laddar du ner direkt",
    pdfNoteWithPrint: "Läs den på skärmen, eller skriv ut den själv på vanligt A4-papper.",
    printTitle: "Tryckt bok med spiral, plus frakt",
    printSpec: (p) => `A4 i färg, ${p} sidor. Ligger platt på notstället.`,
    printShipping:
      "Lulu trycker boken när du beställer och skickar den med posten. Frakten tillkommer och varierar från land till land. Du ser frakt och eventuell moms i kassan innan du betalar. Räkna med fyra till fem veckor med den billigaste frakten.",
    printBuy: "Beställ hos Lulu",
    pdfOption: "PDF",
    buyPdf: "Köp PDF:en",
    printOption: "Tryckt bok med spiral",
    plusShipping: "plus frakt",
    alsoInPrint: "Finns även som tryckt bok",
    formatBoth: (p, q) => `PDF i A4, ${p} sidor. Tryckt i A4 med spiral, ${q} sidor`,
    deliveryBoth: "PDF:en direkt. Tryckt bok med posten",
    editionsShort: "PDF och tryckt bok",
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
    vat: "Gegebenenfalls anfallende MwSt. ist im Preis enthalten. Die Zahlung läuft sicher über Payhip.",
    pdfNoteTitleWithPrint: "Das PDF lädst du sofort herunter",
    pdfNoteWithPrint: "Lies es am Bildschirm oder druck es selbst auf normalem A4-Papier aus.",
    printTitle: "Gedrucktes Buch mit Spiralbindung, zzgl. Versand",
    printSpec: (p) => `A4 in Farbe, ${p} Seiten. Liegt flach auf dem Notenständer.`,
    printShipping:
      "Lulu druckt dein Exemplar, sobald du bestellst, und schickt es dir per Post. Der Versand kommt dazu und kostet je nach Land unterschiedlich viel. Versand und gegebenenfalls MwSt. siehst du an der Kasse, bevor du bezahlst. Rechne mit vier bis fünf Wochen beim günstigsten Versand.",
    printBuy: "Bei Lulu bestellen",
    pdfOption: "PDF",
    buyPdf: "PDF kaufen",
    printOption: "Gedruckt mit Spiralbindung",
    plusShipping: "zzgl. Versand",
    alsoInPrint: "Auch als gedrucktes Buch",
    formatBoth: (p, q) => `PDF in A4, ${p} Seiten. Gedruckt in A4 mit Spiralbindung, ${q} Seiten`,
    deliveryBoth: "PDF sofort. Gedrucktes Buch per Post",
    editionsShort: "PDF und gedruckt",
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
    vat: "Cena zawiera ewentualny VAT. Płatność bezpiecznie obsługuje Payhip.",
    pdfNoteTitleWithPrint: "PDF pobierasz od razu",
    pdfNoteWithPrint: "Czytaj na ekranie albo wydrukuj samodzielnie na zwykłym papierze A4.",
    printTitle: "Drukowana książka na spirali, plus dostawa",
    printSpec: (p) => `A4 w kolorze, liczba stron: ${p}. Leży płasko na pulpicie.`,
    printShipping:
      "Lulu drukuje książkę po złożeniu zamówienia i wysyła ją pocztą. Koszt dostawy jest doliczany i zależy od kraju. Dostawę i ewentualny VAT zobaczysz przy kasie, zanim zapłacisz. Przy najtańszej wysyłce licz się z czterema do pięciu tygodni.",
    printBuy: "Zamów w Lulu",
    pdfOption: "PDF",
    buyPdf: "Kup PDF",
    printOption: "Druk, oprawa na spirali",
    plusShipping: "plus dostawa",
    alsoInPrint: "Także w druku",
    formatBoth: (p, q) =>
      `PDF w formacie A4, liczba stron: ${p}. Druk A4 na spirali, liczba stron: ${q}`,
    deliveryBoth: "PDF od razu. Książka drukowana pocztą",
    editionsShort: "PDF i druk",
  },
};
