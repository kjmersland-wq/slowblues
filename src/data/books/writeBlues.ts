import type { Book, BookPart } from "./index";

/** The table of contents of each edition, word for word as in the book. */
const CONTENTS_EN: BookPart[] = [
  {
    title: "Part 1. Finding songs nobody else has",
    chapters: [
      "Stop writing about “blues”: the coffee-cup rule and concrete objects",
      "One story, three songs: slow minor, grinning shuffle, mean stop-time",
      "Changing the narrator: telling the same story from the other chair",
      "Building “The Drawer”: titles, riffs, first lines and leftovers that become hits",
    ],
  },
  {
    title: "Part 2. Lyrics that hit in the chest",
    chapters: [
      "Last line first: writing the punchline before the verse",
      "The AAB blues verse – and when to break it",
      "Near-rhymes, rhythm and cutting every word you don’t need",
      "Humour, grit and honesty: why a small truth beats a big drama",
    ],
  },
  {
    title: "Part 3. Composing music: riffs, chords and hooks",
    chapters: [
      "Turning ordinary speech into melody (the kitchen-table test)",
      "One-chord hypnotism and 3-note riffs (the John Lee Hooker and blues-rock engine)",
      "Beyond I–IV–V: minor blues, 8-bar forms, quick changes and the flat-six lift",
      "Building a killer blues-rock chorus and bridge (lifting from blues to stadium feel)",
      "Dynamics as composition: writing the silence, the drops and the stops into the song",
    ],
  },
  {
    title: "Part 4. Performing your own songs like a pro",
    chapters: [
      "Owning the story: how to sing your own words so the room goes quiet",
      "Playing guitar, harp or keys for the song (serving the vocal, not showing off)",
      "Solos that continue the lyric instead of interrupting it",
      "The 20-second introduction: how to set up an original song on stage",
      "Testing a new song live: reading faces, trimming fat and locking the ending",
    ],
  },
  {
    title: "Part 5. From first draft to signature song",
    chapters: [
      "The 4-pass editing method: draft, cut, groove-check, sleep on it",
      "Co-writing without losing your voice (splitting the work and the credit)",
      "Recording the honest demo so you hear what the song really is",
      "Putting together a 5-song EP or 10-song set of originals that breathe",
      "50 everyday song seeds (concrete starting points with suggested groove and mood)",
      "A 12-week songwriting and performing plan (one finished, stage-ready song every two weeks)",
    ],
  },
  {
    title: "To print out",
    chapters: [
      "Concrete object, last line first",
      "Speech-to-riff composition grid",
      "Form builder: blues",
      "Form builder: blues-rock",
      "“The Drawer” idea tracker",
      "Live test score card",
      "12-week song and gig tracker",
    ],
  },
];

const CONTENTS_NO: BookPart[] = [
  {
    title: "Del 1. Finn låtene ingen andre har",
    chapters: [
      "Slutt å skrive om «blues»: kaffekoppregelen og konkrete ting",
      "Én historie, tre låter: sakte moll, glisende shuffle, sint stop-time",
      "Bytt forteller: den samme historien fra den andre stolen",
      "Bygg skuffen: titler, riff, første linjer og rester som blir til hits",
    ],
  },
  {
    title: "Del 2. Tekster som treffer i brystet",
    chapters: [
      "Siste linje først: skriv poenget før verset",
      "AAB-verset i blues, og når du skal bryte det",
      "Nesten-rim, rytme og hvordan du kutter hvert ord du ikke trenger",
      "Humor, grus og ærlighet: hvorfor en liten sannhet slår et stort drama",
    ],
  },
  {
    title: "Del 3. Lag musikken: riff, akkorder og hooks",
    chapters: [
      "Gjør vanlig snakk om til melodi (kjøkkenbordprøven)",
      "Hypnose på én akkord og riff på tre toner (motoren til John Lee Hooker og bluesrocken)",
      "Videre fra I–IV–V: mollblues, åtte takter, raske skifter og løftet med senket sekser",
      "Bygg et bluesrockrefreng og en bro som dreper (løftet fra blues til stadion)",
      "Dynamikk som komponering: skriv stillheten, droppene og stoppene inn i låta",
    ],
  },
  {
    title: "Del 4. Framfør dine egne låter som en proff",
    chapters: [
      "Gjør historien til din: syng dine egne ord så det blir stille i rommet",
      "Spill gitar, munnspill eller tangenter for låta (løft stemmen, ikke deg selv)",
      "Soloer som fortsetter teksten i stedet for å avbryte den",
      "Tjue sekunder introduksjon: slik presenterer du en egen låt på scenen",
      "Test en ny låt på scenen: les ansikter, skjær bort fettet og lås slutten",
    ],
  },
  {
    title: "Del 5. Fra første kladd til din låt",
    chapters: [
      "Fire runder: kladd, kutt, groovesjekk, sov på det",
      "Skriv sammen uten å miste stemmen din (del arbeidet og æren)",
      "Den ærlige demoen: hør hva låta egentlig er",
      "Sett sammen en EP med fem låter eller et sett med ti egne som får puste",
      "50 hverdagslige frø til låter (konkrete utgangspunkt med forslag til groove og stemning)",
      "En plan for tolv uker med skriving og spilling (én ferdig, sceneklar låt annenhver uke)",
    ],
  },
  {
    title: "Til utskrift",
    chapters: [
      "Konkret ting, siste linje først",
      "Fra tale til riff",
      "Formbygger: blues",
      "Formbygger: bluesrock",
      "Skuffen: idéark",
      "Poengkort for livetest",
      "Tolv uker med låter og spilling",
    ],
  },
];

const CONTENTS_SV: BookPart[] = [
  {
    title: "Del 1. Hitta låtarna som ingen annan har",
    chapters: [
      "Sluta skriva om ”blues”: kaffekoppsregeln och konkreta saker",
      "En historia, tre låtar: långsam moll, flinande shuffle, arg stop-time",
      "Byt berättare: samma historia från den andra stolen",
      "Bygg lådan: titlar, riff, första rader och rester som blir hits",
    ],
  },
  {
    title: "Del 2. Texter som träffar i bröstet",
    chapters: [
      "Sista raden först: skriv poängen före versen",
      "AAB-versen i blues, och när du ska bryta den",
      "Nästanrim, rytm och att stryka varje ord du inte behöver",
      "Humor, grus och ärlighet: varför en liten sanning slår ett stort drama",
    ],
  },
  {
    title: "Del 3. Gör musiken: riff, ackord och hooks",
    chapters: [
      "Gör vanligt prat till melodi (köksbordsprovet)",
      "Hypnos på ett ackord och riff på tre toner (motorn hos John Lee Hooker och i bluesrocken)",
      "Bortom I–IV–V: mollblues, åtta takter, snabba byten och lyftet med låg sexa",
      "Bygg en bluesrockrefräng och ett stick som golvar (lyftet från blues till arena)",
      "Dynamik som komposition: skriv in tystnaden, dropparna och stoppen i låten",
    ],
  },
  {
    title: "Del 4. Framför dina egna låtar som ett proffs",
    chapters: [
      "Äg historien: sjung dina egna ord så att det blir tyst i rummet",
      "Spela gitarr, munspel eller klaviatur för låten (lyft rösten, inte dig själv)",
      "Solon som fortsätter texten i stället för att avbryta den",
      "Tjugo sekunders presentation: så presenterar du en egen låt på scenen",
      "Testa en ny låt live: läs ansikten, skär bort fettet och lås slutet",
    ],
  },
  {
    title: "Del 5. Från första utkast till din låt",
    chapters: [
      "Fyra varv: utkast, klipp, groovekoll, sov på saken",
      "Skriv tillsammans utan att tappa din röst (dela på arbetet och äran)",
      "Den ärliga demon: hör vad låten egentligen är",
      "Sätt ihop en EP med fem låtar eller ett set med tio egna som får andas",
      "50 vardagliga frön till låtar (konkreta utgångspunkter med förslag på groove och stämning)",
      "En plan för tolv veckors skrivande och spelande (en färdig, scenklar låt varannan vecka)",
    ],
  },
  {
    title: "Att skriva ut",
    chapters: [
      "Konkret sak, sista raden först",
      "Från tal till riff",
      "Formbyggare: blues",
      "Formbyggare: bluesrock",
      "Lådan: idéblad",
      "Poängkort för livetest",
      "Tolv veckor, sex låtar",
    ],
  },
];

const CONTENTS_DE: BookPart[] = [
  {
    title: "Teil 1. Finde die Songs, die sonst keiner hat",
    chapters: [
      "Schreib nicht über „den Blues“: die Kaffeetassen-Regel und echte Dinge",
      "Eine Story, drei Songs: langsames Moll, grinsender Shuffle, wütender Stop-Time",
      "Wechsel den Erzähler: dieselbe Story vom anderen Stuhl aus",
      "Bau dir die Schublade: Titel, Riffs, erste Zeilen und Reste, aus denen Hits werden",
    ],
  },
  {
    title: "Teil 2. Texte, die in der Brust ankommen",
    chapters: [
      "Die letzte Zeile zuerst: schreib die Pointe vor der Strophe",
      "Die AAB-Strophe im Blues, und wann du sie brichst",
      "Beinahe-Reime, Rhythmus und wie du jedes überflüssige Wort streichst",
      "Humor, Dreck und Ehrlichkeit: warum eine kleine Wahrheit ein großes Drama schlägt",
    ],
  },
  {
    title: "Teil 3. Mach die Musik: Riffs, Akkorde und Hooks",
    chapters: [
      "Mach aus Reden Melodie (die Küchentisch-Probe)",
      "Hypnose auf einem Akkord und Riffs aus drei Tönen (der Motor bei John Lee Hooker und im Bluesrock)",
      "Mehr als I–IV–V: Mollblues, acht Takte, schnelle Wechsel und der Aufstieg über die tiefe Sechs",
      "Bau einen Bluesrock-Refrain und eine Bridge, die umhauen (der Sprung vom Blues in die Arena)",
      "Dynamik als Komposition: schreib Stille, Drops und Stopps mit in den Song",
    ],
  },
  {
    title: "Teil 4. Spiel deine eigenen Songs wie ein Profi",
    chapters: [
      "Die Story gehört dir: sing deine eigenen Worte so, dass der Raum still wird",
      "Spiel Gitarre, Harp oder Tasten für den Song (trag die Stimme, nicht dich selbst)",
      "Soli, die den Text weitererzählen, statt ihn zu unterbrechen",
      "Zwanzig Sekunden Ansage: so stellst du einen eigenen Song auf der Bühne vor",
      "Teste einen neuen Song live: Gesichter lesen, Fett wegschneiden, den Schluss festmachen",
    ],
  },
  {
    title: "Teil 5. Vom ersten Entwurf zu deinem Song",
    chapters: [
      "Vier Runden: Entwurf, Kürzen, Groove-Check, drüber schlafen",
      "Zu zweit schreiben, ohne deine Stimme zu verlieren (Arbeit und Anerkennung teilen)",
      "Das ehrliche Demo: hör, was der Song wirklich ist",
      "Stell eine EP mit fünf Songs oder ein Set mit zehn eigenen zusammen, das Luft hat",
      "50 Funken aus dem Alltag (konkrete Anfänge mit Vorschlag für Groove und Stimmung)",
      "Ein Plan für zwölf Wochen Schreiben und Spielen (alle zwei Wochen ein fertiger, bühnenreifer Song)",
    ],
  },
  {
    title: "Zum Ausdrucken",
    chapters: [
      "Konkretes Ding, letzte Zeile zuerst",
      "Vom Sprechen zum Riff",
      "Formbaukasten: Blues",
      "Formbaukasten: Bluesrock",
      "Die Schublade: Ideenblatt",
      "Punktekarte für den Livetest",
      "Zwölf Wochen, sechs Songs",
    ],
  },
];

const CONTENTS_PL: BookPart[] = [
  {
    title: "Część 1. Znajdź piosenki, których nikt inny nie ma",
    chapters: [
      "Nie pisz o „bluesie”: zasada kubka i konkretne rzeczy",
      "Jedna historia, trzy piosenki: wolny moll, uśmiechnięty shuffle, wściekły stop-time",
      "Zmień narratora: ta sama historia z drugiego krzesła",
      "Zbuduj szufladę: tytuły, riffy, pierwsze linijki i resztki, z których robią się hity",
    ],
  },
  {
    title: "Część 2. Teksty, które trafiają w pierś",
    chapters: [
      "Najpierw ostatnia linijka: napisz puentę przed zwrotką",
      "Zwrotka AAB w bluesie i kiedy ją łamać",
      "Prawie-rymy, rytm i skreślanie każdego zbędnego słowa",
      "Humor, brud i szczerość: czemu mała prawda bije wielki dramat",
    ],
  },
  {
    title: "Część 3. Zrób muzykę: riffy, akordy i hooki",
    chapters: [
      "Zamień gadanie w melodię (próba kuchennego stołu)",
      "Hipnoza na jednym akordzie i riffy z trzech dźwięków (silnik Johna Lee Hookera i blues-rocka)",
      "Dalej niż I–IV–V: blues molowy, osiem taktów, szybkie zmiany i wejście przez obniżoną szóstkę",
      "Zbuduj blues-rockowy refren i mostek, które powalają (skok z bluesa na arenę)",
      "Dynamika jako kompozycja: wpisz w piosenkę ciszę, dropy i stopy",
    ],
  },
  {
    title: "Część 4. Graj własne piosenki jak zawodowiec",
    chapters: [
      "To twoja historia: śpiewaj własne słowa tak, żeby ucichła sala",
      "Graj na gitarze, harmonijce albo klawiszach dla piosenki (unoś głos, nie siebie)",
      "Solówki, które prowadzą tekst dalej, zamiast mu przerywać",
      "Zapowiedź w dwadzieścia sekund: jak przedstawić na scenie własną piosenkę",
      "Sprawdź nową piosenkę na żywo: czytaj twarze, wytnij tłuszcz, ustal koniec",
    ],
  },
  {
    title: "Część 5. Od pierwszego szkicu do twojej piosenki",
    chapters: [
      "Cztery rundy: szkic, cięcie, test groove’u, prześpij się",
      "Pisanie we dwoje bez utraty własnego głosu (jak dzielić robotę i zasługi)",
      "Uczciwa demówka: usłysz, czym ta piosenka naprawdę jest",
      "Ułóż EP-kę z pięciu piosenek albo set z dziesięciu własnych, który ma czym oddychać",
      "50 ziaren piosenek z codziennego życia (konkretne początki z propozycją groove’u i nastroju)",
      "Plan na dwanaście tygodni pisania i grania (co dwa tygodnie jedna gotowa piosenka na scenę)",
    ],
  },
  {
    title: "Do wydruku",
    chapters: [
      "Rzecz i ostatnia linijka",
      "Od mowy do riffu",
      "Budowa formy: blues",
      "Budowa formy: blues-rock",
      "Szuflada: arkusz pomysłów",
      "Karta ocen: test na żywo",
      "Dwanaście tygodni, sześć piosenek",
    ],
  },
];

export const WRITE_BLUES: Book = {
  slug: "write-blues-that-hits",
  author: "Kjell Mersland",
  year: 2026,
  updated: "2026-12-31",
  price: 14.9,
  contents: { no: CONTENTS_NO, en: CONTENTS_EN, sv: CONTENTS_SV, de: CONTENTS_DE, pl: CONTENTS_PL },
  text: {
    no: {
      title: "Skriv blues som treffer",
      subtitle:
        "Slik lager, former og framfører du egen blues og bluesrock som folk aldri glemmer.",
      short:
        "Bok nummer tre handler om å skrive egne låter. Du får følge én sang fra en reservenøkkel under en blomsterpotte til ferdig bluesrock, og skriver din egen ved siden av.",
      seoTitle: "Skriv blues som treffer: bok om å skrive blueslåter, PDF og trykt",
      seoDescription:
        "Lær å skrive egne blueslåter: tekst, riff, refreng, demo og framføring. 50 frø til låter og en plan for tolv uker. Som PDF eller trykt med spiral.",
      about: [
        "Du kan spille, og du har sikkert skrevet en låt eller to. Folk klapper høflig, og så roper noen etter en de kan. Denne boka handler om å skrive den låta de roper etter neste gang.",
        "Vi begynner med små ting: en kopp, en nøkkel, en parkeringsbot. Derfra går det videre til siste linje, verset, riffet, refrenget og stillheten på scenen. Låtene handler om livet slik det er, med kjærlighet, sorg, tunge dager og de gode kveldene innimellom.",
      ],
      highlights: [
        "24 kapitler med 33 tegninger og diagrammer",
        "Én låt fra første kladd til siste akkord, med overstrykninger og alt",
        "50 frø til låter med første linje, groove og stemning, til fri bruk",
        "Råd fra blant andre Willie Dixon, Koko Taylor, John Lee Hooker og Buddy Guy, med kilde",
        "Sju ark til å skrive ut og en plan for tolv uker som gir seks ferdige låter",
      ],
      pages: 88,
      madeWith: "Laget med hjelp av KI, redigert av Kjell Mersland.",
      contentsLead: "Først historien, så riffet, så scenen.",
      checkout: "https://payhip.com/buy?link=hvxCP",
      print: {
        url: "https://www.lulu.com/shop/kjell-mersland/skriv-blues-som-treffer/paperback/product-v8evpr6.html",
        price: 19.9,
        pages: 88,
      },
    },
    en: {
      title: "Write Blues That Hits",
      subtitle:
        "How to compose, shape and perform original blues and blues-rock songs people never forget.",
      short:
        "Book three is about writing your own songs. You follow one from a spare key under a flowerpot to finished blues-rock, and write yours alongside it.",
      seoTitle: "Write Blues That Hits: Blues Songwriting Book (PDF)",
      seoDescription:
        "Learn to write your own blues songs: lyrics, riffs, choruses, demos and stage work. 50 song seeds and a 12-week plan. A 90-page PDF to download.",
      about: [
        "You can play, and you’ve probably written a song or two. People clap politely, and then somebody shouts for one they know. This book is about writing the one they’ll shout for next time.",
        "We start small: a cup, a key, a parking ticket. From there it’s the last line, the verse, the riff, the chorus and the moment the room goes quiet. The songs are about life as it is, with love, grief, heavy days and the good nights in between.",
      ],
      highlights: [
        "24 chapters with 33 drawings and diagrams",
        "One song from first scribble to last chord, crossed-out lines and all",
        "50 song seeds with a first line, a groove and a mood, free to use",
        "Advice from Willie Dixon, Koko Taylor, John Lee Hooker, Buddy Guy and others, with the source given",
        "Seven sheets to print and a 12-week plan that gets you six finished songs",
      ],
      pages: 90,
      madeWith: "Made with the help of AI, edited by Kjell Mersland.",
      contentsLead: "First the story, then the riff, then the stage.",
      checkout: "https://payhip.com/buy?link=LpNzb",
    },
    sv: {
      title: "Skriv blues som träffar",
      subtitle:
        "Så skapar, formar och framför du egen blues och bluesrock som folk aldrig glömmer.",
      short:
        "Bok nummer tre handlar om att skriva egna låtar. Du får följa en låt från en reservnyckel under en blomkruka till färdig bluesrock, och skriver din egen bredvid.",
      seoTitle: "Skriv blues som träffar: bok om att skriva blueslåtar (PDF)",
      seoDescription:
        "Lär dig skriva egna blueslåtar: text, riff, refräng, demo och framförande. 50 frön till låtar och en plan för tolv veckor. PDF på 87 sidor.",
      about: [
        "Du kan spela, och du har säkert skrivit en låt eller två. Folk applåderar artigt, och sedan ropar någon på en de kan. Den här boken handlar om att skriva låten de ropar på nästa gång.",
        "Vi börjar i det lilla: en kopp, en nyckel, en parkeringsbot. Därifrån går det vidare till sista raden, versen, riffet, refrängen och stunden när det blir tyst i rummet. Låtarna handlar om livet som det är, med kärlek, sorg, tunga dagar och de bra kvällarna däremellan.",
      ],
      highlights: [
        "24 kapitel med 33 teckningar och diagram",
        "En låt från första klottret till sista ackordet, med överstrykningar och allt",
        "50 frön till låtar med första rad, groove och stämning, fria att använda",
        "Råd från bland andra Willie Dixon, Koko Taylor, John Lee Hooker och Buddy Guy, med källa",
        "Sju ark att skriva ut och en plan för tolv veckor som ger sex färdiga låtar",
      ],
      pages: 87,
      madeWith: "Gjord med hjälp av AI, redigerad av Kjell Mersland.",
      contentsLead: "Först historien, sedan riffet, sedan scenen.",
      checkout: "https://payhip.com/buy?link=SBkeP",
    },
    de: {
      title: "Schreib Blues, der sitzt",
      subtitle:
        "So schreibst, formst und spielst du eigenen Blues und Bluesrock, den keiner mehr vergisst.",
      short:
        "In Buch Nummer drei geht es um eigene Songs. Du begleitest einen davon vom Ersatzschlüssel unter dem Blumentopf bis zum fertigen Bluesrock und schreibst deinen daneben.",
      seoTitle: "Schreib Blues, der sitzt: Blues-Songwriting (PDF)",
      seoDescription:
        "Eigene Bluessongs schreiben: Text, Riff, Refrain, Demo und Bühne. Mit 50 Songideen und einem Zwölf-Wochen-Plan. PDF mit 92 Seiten, zum Download.",
      about: [
        "Du kannst spielen, und ein, zwei Songs hast du bestimmt auch schon geschrieben. Die Leute klatschen höflich, und dann ruft jemand nach einem, den sie kennen. In diesem Buch geht es um den Song, nach dem sie beim nächsten Mal rufen.",
        "Wir fangen klein an: eine Tasse, ein Schlüssel, ein Strafzettel. Von da geht es weiter zur letzten Zeile, zur Strophe, zum Riff, zum Refrain und zu dem Moment, in dem der Raum still wird. Die Songs handeln vom Leben, wie es ist: Liebe, Trauer, schwere Tage und die guten Abende dazwischen.",
      ],
      highlights: [
        "24 Kapitel mit 33 Zeichnungen und Diagrammen",
        "Ein Song vom ersten Gekritzel bis zum letzten Akkord, samt allem, was gestrichen wird",
        "50 Funken für neue Songs, mit erster Zeile, Groove und Stimmung, frei verwendbar",
        "Ratschläge von Willie Dixon, Koko Taylor, John Lee Hooker, Buddy Guy und anderen, mit Quelle",
        "Sieben Blätter zum Ausdrucken und ein Zwölf-Wochen-Plan für sechs fertige Songs",
      ],
      pages: 92,
      madeWith: "Mit Hilfe von KI erstellt, redigiert von Kjell Mersland.",
      contentsLead: "Erst die Story, dann das Riff, dann die Bühne.",
      checkout: "https://payhip.com/buy?link=GENaV",
    },
    pl: {
      title: "Napisz bluesa, który trafia",
      subtitle:
        "Jak tworzyć, szlifować i grać własnego bluesa i blues-rocka, których nikt nie zapomni.",
      short:
        "Trzecia książka jest o pisaniu własnych piosenek. Idziesz za jedną z nich od zapasowego klucza pod doniczką do gotowego blues-rocka, a obok piszesz swoją.",
      seoTitle: "Napisz bluesa, który trafia: jak pisać bluesa (PDF)",
      seoDescription:
        "Jak pisać własne bluesowe piosenki: tekst, riff, refren, demówka i scena. 50 ziaren piosenek i plan na dwanaście tygodni. PDF, 90 stron.",
      about: [
        "Grać już umiesz, a jedna czy dwie własne piosenki pewnie też już są. Ludzie grzecznie klaszczą, a potem ktoś krzyczy, żeby zagrać coś znanego. Ta książka jest o tym, jak napisać piosenkę, o którą będą wołać następnym razem.",
        "Zaczynamy od drobiazgów: kubka, klucza, mandatu za parkowanie. Potem przychodzi ostatnia linijka, zwrotka, riff, refren i chwila, w której cichnie sala. Te piosenki są o życiu takim, jakie jest: o miłości, żałobie, ciężkich dniach i dobrych wieczorach pomiędzy.",
      ],
      highlights: [
        "24 rozdziały oraz 33 rysunki i schematy",
        "Jedna piosenka od pierwszych bazgrołów do ostatniego akordu, razem z tym, co wyleciało z tekstu",
        "50 ziaren piosenek z pierwszą linijką, groove’em i nastrojem, do swobodnego użytku",
        "Rady między innymi Williego Dixona, Koko Taylor, Johna Lee Hookera i Buddy’ego Guya, z podanym źródłem",
        "Siedem arkuszy do wydruku i plan na dwanaście tygodni, po którym masz sześć gotowych piosenek",
      ],
      pages: 90,
      madeWith: "Książka powstała z pomocą AI, pod redakcją Kjella Merslanda.",
      contentsLead: "Najpierw historia, potem riff, potem scena.",
      checkout: "https://payhip.com/buy?link=BMex9",
    },
  },
};
