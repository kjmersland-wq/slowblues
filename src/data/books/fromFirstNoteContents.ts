import type { BookPart } from "./index";
import type { ArtistLocale } from "@/lib/locale";

/** Table of contents of the printed book: the seven parts, then the sheets to print. */
export const FROM_FIRST_NOTE_CONTENTS: Record<ArtistLocale, BookPart[]> = {
  en: [
    {
      title: "Part 1. Learn to play",
      chapters: [
        "Twelve bars: the whole blues on one page",
        "Guitar: from your first chord to your own solo",
        "Harmonica: from train rhythm to your first bend",
        "Bass: the notes everyone else stands on",
        "Drums: shuffle, slow and silence",
        "Piano, organ and keyboard",
        "Sing the blues with the voice you’ve got",
        "Slow blues: the art of waiting",
      ],
    },
    {
      title: "Part 2. Find your feet",
      chapters: [
        "Practise smart: a twelve-week plan",
        "Play with others, and survive your first jam",
      ],
    },
    {
      title: "Part 3. Make your own music",
      chapters: [
        "Write your first song: composing and tricks",
        "Record the song: gear and tricks",
        "Put it out: rights, royalties and streaming",
      ],
    },
    {
      title: "Part 4. Alone on stage",
      chapters: [
        "One person, one instrument and a stomping foot",
        "A 30-minute solo show",
        "A small rig you can carry yourself",
      ],
    },
    {
      title: "Part 5. Become a band",
      chapters: [
        "Find your people, whatever your age",
        "Rehearsals that make you better",
        "The songs, the set list and the signals",
      ],
    },
    {
      title: "Part 6. The big night",
      chapters: [
        "Who stands where, and what plugs into what",
        "Set up the PA and do a soundcheck",
        "Smart helpers: music stand, iPad holder, cables",
        "The first gig and the nerves",
        "Head, body and alcohol: how to play your best",
        "Get the room on your side",
        "When something goes wrong",
      ],
    },
    {
      title: "Part 7. Next time",
      chapters: [
        "Marketing new songs and gigs",
        "Deals and money",
        "How to get people to come back",
      ],
    },
    {
      title: "To print out, plus gear",
      chapters: [
        "Chord card",
        "Twelve bars, blank chart",
        "Lyric sheet",
        "Set list",
        "Stage plan",
        "Packing list",
        "Twelve-week practice plan",
        "Plan for a gig and a new song",
        "Instruments and gear",
      ],
    },
  ],
  no: [
    {
      title: "Del 1. Lær å spille",
      chapters: [
        "Tolv takter: hele bluesen på én side",
        "Gitar: fra første grep til din egen solo",
        "Munnspill: fra togrytme til første bend",
        "Bass: tonene alle andre står på",
        "Trommer: shuffle, slow og stillhet",
        "Piano, orgel og keyboard",
        "Syng blues med stemmen du har",
        "Slow blues: kunsten å vente",
      ],
    },
    {
      title: "Del 2. Bli trygg",
      chapters: ["Øv smart: en plan for tolv uker", "Spill med andre, og overlev din første jam"],
    },
    {
      title: "Del 3. Lag din egen musikk",
      chapters: [
        "Skriv din første låt: komponering og triks",
        "Spill inn låta: utstyr og triks",
        "Gi den ut: rettigheter, TONO og strømming",
      ],
    },
    {
      title: "Del 4. Alene på scenen",
      chapters: [
        "Én person, ett instrument og en fot som tramper",
        "Et soloshow på 30 minutter",
        "Liten rigg du bærer selv",
      ],
    },
    {
      title: "Del 5. Bli et band",
      chapters: [
        "Finn folkene, uansett alder",
        "Øvinger som gjør dere bedre",
        "Låtene, settlista og signalene",
      ],
    },
    {
      title: "Del 6. Kvelden",
      chapters: [
        "Hvem står hvor, og hva kobles til hva",
        "Still inn anlegget og ta lydprøve",
        "Smarte hjelpemidler: notestativ, iPad-holder, kabler",
        "Den første konserten og nervene",
        "Hode, kropp og alkohol: slik spiller du best",
        "Få rommet med deg",
        "Når noe går galt",
      ],
    },
    {
      title: "Del 7. Neste gang",
      chapters: [
        "Markedsføring av nye låter og konserter",
        "Avtaler og penger",
        "Slik får du folk til å komme igjen",
      ],
    },
    {
      title: "Til å skrive ut, og utstyr",
      chapters: [
        "Akkordkort",
        "Tolv takter, tomt skjema",
        "Tekstark",
        "Settliste",
        "Sceneplan",
        "Pakkeliste",
        "Øvingsplan for tolv uker",
        "Plan for konsert og ny låt",
        "Instrumenter og utstyr",
      ],
    },
  ],
  sv: [
    {
      title: "Del 1. Lär dig spela",
      chapters: [
        "Tolv takter: hela bluesen på en sida",
        "Gitarr: från första greppet till ditt eget solo",
        "Munspel: från tågrytm till första böjningen",
        "Bas: tonerna som alla andra står på",
        "Trummor: shuffle, slow och tystnad",
        "Piano, orgel och keyboard",
        "Sjung blues med den röst du har",
        "Slow blues: konsten att vänta",
      ],
    },
    {
      title: "Del 2. Bli trygg",
      chapters: [
        "Öva smart: en plan för tolv veckor",
        "Spela med andra, och överlev ditt första jam",
      ],
    },
    {
      title: "Del 3. Gör din egen musik",
      chapters: [
        "Skriv din första låt: komponering och knep",
        "Spela in låten: utrustning och knep",
        "Ge ut den: rättigheter, Stim och strömning",
      ],
    },
    {
      title: "Del 4. Ensam på scenen",
      chapters: [
        "En person, ett instrument och en fot som stampar",
        "En soloshow på 30 minuter",
        "En liten rigg du bär själv",
      ],
    },
    {
      title: "Del 5. Bli ett band",
      chapters: [
        "Hitta människorna, oavsett ålder",
        "Rep som gör er bättre",
        "Låtarna, låtlistan och signalerna",
      ],
    },
    {
      title: "Del 6. Kvällen",
      chapters: [
        "Vem står var, och vad kopplas till vad",
        "Ställ in anläggningen och gör soundcheck",
        "Smarta hjälpmedel: notställ, iPad-hållare, kablar",
        "Första spelningen och nerverna",
        "Huvud, kropp och alkohol: så spelar du som bäst",
        "Få med dig rummet",
        "När något går fel",
      ],
    },
    {
      title: "Del 7. Nästa gång",
      chapters: [
        "Marknadsföring av nya låtar och spelningar",
        "Avtal och pengar",
        "Så får du folk att komma tillbaka",
      ],
    },
    {
      title: "Att skriva ut, och utrustning",
      chapters: [
        "Ackordkort",
        "Tolv takter, tomt schema",
        "Textblad",
        "Låtlista",
        "Scenplan",
        "Packlista",
        "Övningsplan för tolv veckor",
        "Plan för spelning och ny låt",
        "Instrument och utrustning",
      ],
    },
  ],
  de: [
    {
      title: "Teil 1. Spielen lernen",
      chapters: [
        "Zwölf Takte: der ganze Blues auf einer Seite",
        "Gitarre: vom ersten Griff bis zum eigenen Solo",
        "Mundharmonika: vom Zugrhythmus bis zum ersten Bending",
        "Bass: die Töne, auf denen alle anderen stehen",
        "Schlagzeug: Shuffle, Slow Blues und Stille",
        "Klavier, Orgel und Keyboard",
        "Sing den Blues mit der Stimme, die du hast",
        "Slow Blues: die Kunst des Wartens",
      ],
    },
    {
      title: "Teil 2. Sicher werden",
      chapters: [
        "Klug üben: ein Plan für zwölf Wochen",
        "Mit anderen spielen und die erste Jam überleben",
      ],
    },
    {
      title: "Teil 3. Eigene Musik machen",
      chapters: [
        "Dein erster Song: Komponieren und Kniffe",
        "Den Song aufnehmen: Ausrüstung und Kniffe",
        "Veröffentlichen: Rechte, GEMA und Streaming",
      ],
    },
    {
      title: "Teil 4. Allein auf der Bühne",
      chapters: [
        "Ein Mensch, ein Instrument und ein stampfender Fuß",
        "Eine Soloshow von 30 Minuten",
        "Ein kleines Setup, das du selbst trägst",
      ],
    },
    {
      title: "Teil 5. Eine Band werden",
      chapters: [
        "Die richtigen Leute finden, egal wie alt ihr seid",
        "Proben, die euch besser machen",
        "Die Songs, die Setlist und die Zeichen",
      ],
    },
    {
      title: "Teil 6. Der Abend",
      chapters: [
        "Wer steht wo, und was kommt wohin",
        "Anlage einstellen und Soundcheck machen",
        "Kluge Helfer: Notenständer, iPad-Halter, Kabel",
        "Das erste Konzert und die Nerven",
        "Kopf, Körper und Alkohol: so spielst du am besten",
        "Hol dir den ganzen Raum",
        "Wenn etwas schiefgeht",
      ],
    },
    {
      title: "Teil 7. Das nächste Mal",
      chapters: [
        "Werbung für neue Songs und Konzerte",
        "Absprachen und Geld",
        "So kommen die Leute wieder",
      ],
    },
    {
      title: "Zum Ausdrucken, und Ausrüstung",
      chapters: [
        "Akkordkarte",
        "Zwölf Takte, leeres Schema",
        "Textblatt",
        "Setlist",
        "Bühnenplan",
        "Packliste",
        "Übungsplan für zwölf Wochen",
        "Plan für Konzert und neuen Song",
        "Instrumente und Ausrüstung",
      ],
    },
  ],
  pl: [
    {
      title: "Część 1. Naucz się grać",
      chapters: [
        "Dwanaście taktów: cały blues na jednej stronie",
        "Gitara: od pierwszego chwytu do własnej solówki",
        "Harmonijka: od rytmu pociągu do pierwszego podciągu",
        "Bas: dźwięki, na których stoją wszyscy inni",
        "Perkusja: shuffle, slow blues i cisza",
        "Pianino, organy i keyboard",
        "Śpiewaj bluesa głosem, który masz",
        "Slow blues: sztuka czekania",
      ],
    },
    {
      title: "Część 2. Nabierz pewności",
      chapters: [
        "Ćwicz mądrze: plan na dwanaście tygodni",
        "Graj z innymi i przeżyj swój pierwszy jam",
      ],
    },
    {
      title: "Część 3. Twórz własną muzykę",
      chapters: [
        "Twój pierwszy utwór: komponowanie i triki",
        "Nagraj utwór: sprzęt i triki",
        "Wydaj go: prawa, ZAiKS i streaming",
      ],
    },
    {
      title: "Część 4. Solo na scenie",
      chapters: [
        "Jedna osoba, jeden instrument i tupiąca stopa",
        "Solowy występ na 30 minut",
        "Mały zestaw, który udźwigniesz",
      ],
    },
    {
      title: "Część 5. Zostańcie zespołem",
      chapters: [
        "Znajdź swoich ludzi, bez względu na wiek",
        "Próby, po których gracie lepiej",
        "Utwory, setlista i znaki",
      ],
    },
    {
      title: "Część 6. Ten wieczór",
      chapters: [
        "Kto gdzie stoi i co do czego podłączyć",
        "Ustaw nagłośnienie i zrób próbę dźwięku",
        "Sprytne pomoce: pulpit, uchwyt na iPada, kable",
        "Pierwszy koncert i trema",
        "Głowa, ciało i alkohol: jak zagrać najlepiej",
        "Porwij całą salę",
        "Kiedy coś pójdzie nie tak",
      ],
    },
    {
      title: "Część 7. Następnym razem",
      chapters: [
        "Promocja nowych utworów i koncertów",
        "Umowy i pieniądze",
        "Jak sprawić, żeby ludzie wrócili",
      ],
    },
    {
      title: "Do druku oraz sprzęt",
      chapters: [
        "Karta akordów",
        "Dwanaście taktów, pusty schemat",
        "Kartka na tekst",
        "Setlista",
        "Plan sceny",
        "Lista rzeczy do spakowania",
        "Plan na dwanaście tygodni",
        "Plan koncertu i nowego utworu",
        "Instrumenty i sprzęt",
      ],
    },
  ],
};
