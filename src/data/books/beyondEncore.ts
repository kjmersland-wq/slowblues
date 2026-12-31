import type { ArtistLocale } from "@/lib/locale";
import type { Book, BookPart } from "./index";

/** The table of contents of each edition, word for word as in the book. */
const CONTENTS_EN: BookPart[] = [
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

const CONTENTS_NO: BookPart[] = [
  {
    title: "Del 1. Lenger enn E: oppover halsen",
    chapters: [
      "Fem tonearter du faktisk trenger: E, A, G, C og D",
      "Nye veier på kartet: quick change, åtte takter, moll og stopp",
      "Turnarounder og avslutninger som får folk til å snu seg",
      "Ut av den første boksen: oppover halsen",
      "Munnspill: første, andre og tredje posisjon",
      "Bass og trommer: tettere, svakere og halvparten så fort",
      "Tangenter og vokal: rikere akkorder og korstemmer som virker",
    ],
  },
  {
    title: "Del 2. Fra én låt til et ordentlig repertoar",
    chapters: [
      "Skriv en samling låter som ikke låter likt",
      "Arrangementer: introer, oppbygging, dropp, hooks og slutt",
      "Sett sammen to sett på 45 minutter",
      "Gjør andres låter til dine egne",
    ],
  },
  {
    title: "Del 3. Neste nivå i studio",
    chapters: [
      "Forarbeidet: øv før du trykker på opptak",
      "Ta opp trommer, bass og kassegitar i et lite rom",
      "Bedre vokal, pålegg og opptak med hele bandet live",
      "Samarbeid med en mikser, og hva mastring er",
      "Gi ut EP eller album: rekkefølge, omslag, rettigheter og tid",
    ],
  },
  {
    title: "Del 4. Fra pub til klubb og festival",
    chapters: [
      "En enkel pressemappe (EPK) som arrangører faktisk åpner",
      "Finn og få bedre spillejobber",
      "Sceneteknikk for større rom",
      "Monitor, ørepropper med lyd og vern om hørselen",
      "Merch, vinyl, nedlasting og salg uten å bli flau",
    ],
  },
  {
    title: "Del 5. Et band som varer",
    chapters: [
      "Planlegg en minitur på én helg",
      "Kontrakter, rider, avlysning og faktura",
      "Skatt, bandkasse, utstyr og åpne bøker",
      "Bandpsykologi: utbrenthet, ego og hvordan det fortsatt er gøy",
      "Vekstplan for tolv måneder",
    ],
  },
  {
    title: "Til utskrift",
    chapters: [
      "Toneart- og capotabell",
      "Åtte takter og moll, tomt ark",
      "Settliste, 2 × 45 minutter",
      "Repertoaroversikt",
      "EP eller album: penger og tid",
      "Pressemappe på én side",
      "Scenerider",
      "Kjøreplan for helga",
      "Vekstplan for tolv måneder",
    ],
  },
];

const CONTENTS_SV: BookPart[] = [
  {
    title: "Del 1. Längre än E: uppför halsen",
    chapters: [
      "Fem tonarter du faktiskt behöver: E, A, G, C och D",
      "Nya vägar på kartan: quick change, åtta takter, moll och stopp",
      "Turnarounder och avslut som får folk att vända sig om",
      "Ut ur den första boxen: uppför halsen",
      "Munspel: första, andra och tredje position",
      "Bas och trummor: tightare, svagare och hälften så fort",
      "Klaviatur och sång: rikare ackord och stämmor som fungerar",
    ],
  },
  {
    title: "Del 2. Från en låt till en riktig repertoar",
    chapters: [
      "Skriv en samling låtar som inte låter likadant",
      "Arrangemang: intron, uppbyggnad, drop, hooks och slut",
      "Sätt ihop två set på 45 minuter",
      "Gör andras låtar till dina egna",
    ],
  },
  {
    title: "Del 3. Nästa nivå i studion",
    chapters: [
      "Förarbetet: repa innan du trycker på inspelning",
      "Spela in trummor, bas och akustisk gitarr i ett litet rum",
      "Bättre sång, pålägg och inspelning med hela bandet live",
      "Jobba med en mixare, och vad mastring är",
      "Släpp en EP eller ett album: ordning, omslag, rättigheter och tid",
    ],
  },
  {
    title: "Del 4. Från pub till klubb och festival",
    chapters: [
      "Ett enkelt presskit (EPK) som arrangörer faktiskt öppnar",
      "Hitta och få bättre spelningar",
      "Scenteknik för större rum",
      "Monitorer, in-ear och skydd för hörseln",
      "Merch, vinyl, nedladdning och att sälja utan att skämmas",
    ],
  },
  {
    title: "Del 5. Ett band som håller",
    chapters: [
      "Planera en miniturné över en helg",
      "Kontrakt, rider, inställda spelningar och fakturor",
      "Skatt, bandkassa, utrustning och öppna böcker",
      "Bandpsykologi: utbrändhet, ego och att fortsätta ha roligt",
      "Tillväxtplan för tolv månader",
    ],
  },
  {
    title: "Att skriva ut",
    chapters: [
      "Tabell för tonarter och capo",
      "Åtta takter och moll, tomt blad",
      "Låtlista, 2 × 45 minuter",
      "Repertoaröversikt",
      "EP eller album: pengar och tid",
      "Presskit på en sida",
      "Scenrider",
      "Körschema för helgen",
      "Tillväxtplan för tolv månader",
    ],
  },
];

const CONTENTS_DE: BookPart[] = [
  {
    title: "Teil 1. Mehr als E: den Hals hinauf",
    chapters: [
      "Fünf Tonarten, die du wirklich brauchst: E, A, G, C und D",
      "Neue Wege auf der Karte: Quick Change, acht Takte, Moll und Stops",
      "Turnarounds und Schlüsse, bei denen sich die Leute umdrehen",
      "Raus aus der ersten Box: den Hals hinauf",
      "Harp: erste, zweite und dritte Position",
      "Bass und Schlagzeug: dichter, leiser und halb so schnell",
      "Tasten und Gesang: reichere Akkorde und Chorstimmen, die funktionieren",
    ],
  },
  {
    title: "Teil 2. Von einem Song zum richtigen Repertoire",
    chapters: [
      "Schreib Songs, die nicht alle gleich klingen",
      "Arrangements: Intros, Steigerung, Drops, Hooks und Schluss",
      "Stellt zwei Sets zu je 45 Minuten zusammen",
      "Mach Songs von anderen zu deinen eigenen",
    ],
  },
  {
    title: "Teil 3. Die nächste Stufe im Studio",
    chapters: [
      "Die Vorproduktion: proben, bevor ihr auf Aufnahme drückt",
      "Schlagzeug, Bass und Akustikgitarre in einem kleinen Raum aufnehmen",
      "Besserer Gesang, Overdubs und die Band live aufnehmen",
      "Mixen lassen und was Mastering ist",
      "EP oder Album veröffentlichen: Reihenfolge, Cover, Rechte und Zeitplan",
    ],
  },
  {
    title: "Teil 4. Von der Kneipe zum Club und Festival",
    chapters: [
      "Eine einfache Pressemappe (EPK), die wirklich geöffnet wird",
      "Bessere Gigs finden und bekommen",
      "Bühnenhandwerk für größere Räume",
      "Monitore, In-Ears und Gehörschutz",
      "Merch, Vinyl, Downloads und Verkaufen, ohne rot zu werden",
    ],
  },
  {
    title: "Teil 5. Eine Band, die hält",
    chapters: [
      "Eine Minitour übers Wochenende planen",
      "Verträge, Rider, Absagen und Rechnungen",
      "Steuern, Bandkasse, Equipment und offene Bücher",
      "Bandpsychologie: Ausbrennen, Ego und der Spaß an der Sache",
      "Wachstumsplan für zwölf Monate",
    ],
  },
  {
    title: "Zum Ausdrucken",
    chapters: [
      "Tonart- und Kapotabelle",
      "Acht Takte und Moll, leer",
      "Setlist, 2 × 45 Minuten",
      "Repertoire-Übersicht",
      "EP oder Album: Geld und Zeit",
      "Pressemappe auf einer Seite",
      "Bühnen-Rider",
      "Ablaufplan fürs Wochenende",
      "Wachstumsplan für zwölf Monate",
    ],
  },
];

const CONTENTS_PL: BookPart[] = [
  {
    title: "Część 1. Dalej niż E: w górę gryfu",
    chapters: [
      "Pięć tonacji, które naprawdę się przydają: E, A, G, C i D",
      "Nowe drogi na mapie: quick change, osiem taktów, moll i stop-time",
      "Turnaroundy i zakończenia, po których ludzie się odwracają",
      "Wyjdź z pierwszego boksu: w górę gryfu",
      "Harmonijka: pierwsza, druga i trzecia pozycja",
      "Bas i perkusja: ciaśniej, ciszej i dwa razy wolniej",
      "Klawisze i wokal: bogatsze akordy i chórki, które działają",
    ],
  },
  {
    title: "Część 2. Od jednego numeru do repertuaru",
    chapters: [
      "Napisz zbiór numerów, które nie brzmią tak samo",
      "Aranże: intro, budowanie, drop, hook i zakończenie",
      "Ułóżcie dwa sety po 45 minut",
      "Cudze numery, które stają się twoje",
    ],
  },
  {
    title: "Część 3. Następny poziom w studiu",
    chapters: [
      "Preprodukcja: próba, zanim wciśniecie nagrywanie",
      "Nagraj perkusję, bas i gitarę akustyczną w małym pokoju",
      "Lepszy wokal, dogrywki i nagranie zespołu na setkę",
      "Oddaj miks w dobre ręce i dowiedz się, czym jest mastering",
      "Wydajcie EP albo album: kolejność, okładka, prawa i terminy",
    ],
  },
  {
    title: "Część 4. Z pubu do klubu i na festiwal",
    chapters: [
      "Prosty press kit (EPK), który organizatorzy naprawdę otwierają",
      "Znajdźcie i zdobądźcie lepsze koncerty",
      "Sceniczne rzemiosło w większych salach",
      "Odsłuchy, in-eary i słuch, który zostaje",
      "Merch, winyl, pliki i sprzedawanie bez rumieńca",
    ],
  },
  {
    title: "Część 5. Zespół, który przetrwa",
    chapters: [
      "Zaplanujcie weekendową minitrasę",
      "Umowy, ridery, odwołania i faktury",
      "Podatki, kasa zespołu, sprzęt i otwarte księgi",
      "Psychologia zespołu: wypalenie, ego i radość z grania",
      "Plan rozwoju na 12 miesięcy",
    ],
  },
  {
    title: "Do wydruku",
    chapters: [
      "Tabela tonacji i kapodastra",
      "Osiem taktów i moll, pusty arkusz",
      "Setlista, 2 × 45 minut",
      "Przegląd repertuaru",
      "EP-ka czy album: pieniądze i czas",
      "Press kit na jednej stronie",
      "Rider techniczny",
      "Plan weekendu",
      "Plan rozwoju na 12 miesięcy",
    ],
  },
];

export const BEYOND_ENCORE: Book = {
  slug: "beyond-the-first-encore",
  author: "Kjell Mersland",
  year: 2026,
  updated: "2026-12-31",
  price: 14.9,
  contents: {
    no: CONTENTS_NO,
    en: CONTENTS_EN,
    sv: CONTENTS_SV,
    de: CONTENTS_DE,
    pl: CONTENTS_PL,
  },
  text: {
    no: {
      title: "Etter det første ekstranummeret",
      subtitle:
        "Fra den første konserten til ordentlig bluesrepertoar, plate og trygghet på scenen.",
      short:
        "Bok nummer to, for deg som har spilt den første konserten og vil videre. Flere tonearter, to hele sett, en plate du er stolt av og et band som holder.",
      seoTitle: "Etter det første ekstranummeret: bluesbok nummer to, PDF og trykt",
      seoDescription:
        "Bluesbok for deg som har spilt første konsert: nye tonearter, to sett, studio, booking og bandøkonomi. Som PDF eller trykt med spiral.",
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
      pages: 97,
      madeWith: "Laget med hjelp av KI, redigert av Kjell Mersland.",
      contentsLead: "Først halsen, så låtene, så veien.",
      checkout: "https://payhip.com/buy?link=fOtGA",
      print: {
        url: "https://www.lulu.com/shop/kjell-mersland/etter-det-f%C3%B8rste-ekstranummeret/paperback/product-657gm42.html",
        price: 19.9,
        pages: 98,
      },
    },
    en: {
      title: "Beyond the First Encore",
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
      pages: 99,
      madeWith: "Made with the help of AI, edited by Kjell Mersland.",
      contentsLead: "First the neck, then the songs, then the road.",
      checkout: "https://payhip.com/buy?link=Lo4A3",
    },
    sv: {
      title: "Efter det första extranumret",
      subtitle:
        "Från första spelningen till en riktig bluesrepertoar, skiva och trygghet på scenen.",
      short:
        "Bok nummer två, för dig som har gjort första spelningen och vill vidare. Fler tonarter, två hela set, en skiva du är stolt över och ett band som håller.",
      seoTitle: "Efter det första extranumret: bluesbok nummer två (PDF)",
      seoDescription:
        "Bluesbok för dig som har gjort första spelningen: nya tonarter, två set, studio, bokning och bandekonomi. PDF på 98 sidor, att ladda ner.",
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
      pages: 98,
      madeWith: "Gjord med hjälp av AI, redigerad av Kjell Mersland.",
      contentsLead: "Först halsen, sedan låtarna, sedan vägen.",
      checkout: "https://payhip.com/buy?link=egR9y",
    },
    de: {
      title: "Nach der ersten Zugabe",
      subtitle:
        "Vom ersten Gig zum richtigen Bluesrepertoire, zur eigenen Platte und zur großen Bühne.",
      short:
        "Buch Nummer zwei, für alle, die den ersten Gig hinter sich haben und weiterwollen. Mehr Tonarten, zwei volle Sets, eine Platte, auf die du stolz bist, und eine Band, die hält.",
      seoTitle: "Nach der ersten Zugabe: Bluesbuch Nummer zwei (PDF)",
      seoDescription:
        "Das Bluesbuch für die Zeit nach dem ersten Gig: neue Tonarten, zwei Sets, Studio, Booking und Bandkasse. PDF mit 106 Seiten, zum Download.",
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
      pages: 106,
      madeWith: "Mit Hilfe von KI erstellt, redigiert von Kjell Mersland.",
      contentsLead: "Erst der Hals, dann die Songs, dann die Straße.",
      checkout: "https://payhip.com/buy?link=j0fGx",
    },
    pl: {
      title: "Po pierwszym bisie",
      subtitle: "Od pierwszego koncertu do prawdziwego repertuaru, własnej płyty i większej sceny.",
      short:
        "Druga książka, na czas po pierwszym koncercie. Więcej tonacji, dwa pełne sety, płyta, z której można być dumnym, i zespół, który przetrwa.",
      seoTitle: "Po pierwszym bisie: druga książka o bluesie (PDF)",
      seoDescription:
        "Książka o bluesie na czas po pierwszym koncercie: nowe tonacje, dwa sety, studio, koncerty i finanse zespołu. PDF, 99 stron.",
      about: [
        "Pierwszy koncert już za tobą, a ktoś zapytał, kiedy gracie następny. Teraz zaczyna się prawdziwa zabawa. Ta książka rusza tam, gdzie skończyła się „Od pierwszej nuty po bis”.",
        "Poznasz pięć tonacji, nowe układy na gryfie i zakończenia, które ludzie zapamiętują. Potem ułożysz dwa sety po 45 minut, nagrasz EP-kę albo album i zagrasz w miastach, w których nie masz żadnej rodziny. Ostatnia część jest o tym, co trzyma zespół razem: o umowach, pieniądzach, słuchu i atmosferze w samochodzie w drodze do domu.",
      ],
      highlights: [
        "26 rozdziałów i 37 rysunków oraz schematów: gryfy, tabulatury, układy taktów i ustawienia mikrofonów",
        "Dwa pełne sety po 45 minut i utwory, które nie brzmią tak samo",
        "Nagrywanie w małych pomieszczeniach, miks, mastering i wydanie",
        "Materiały prasowe, szukanie koncertów, umowy, faktury i weekend w trasie",
        "Dziewięć arkuszy do druku, od tabeli kapodastra po plan rozwoju na 12 miesięcy",
      ],
      pages: 99,
      madeWith: "Książka powstała z pomocą AI, pod redakcją Kjella Merslanda.",
      contentsLead: "Najpierw gryf, potem numery, potem droga.",
      checkout: "https://payhip.com/buy?link=T9H0a",
    },
  },
};
