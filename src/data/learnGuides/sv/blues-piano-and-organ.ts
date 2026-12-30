import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Alla toner ligger framför dig, färdigstämda, på rad. Här lär du dig spela en hel blues i C med några få fingrar, en riktig boogie, en slow blues som gungar, och hur du får en orgel att sjunga.",
  sections: [
    {
      heading: "Ditt jobb i ett bluesband",
      blocks: [
        "Tangenterna är limmet. Du fyller rummet mellan gitarren och basen, svarar sångaren och lyfter refrängen utan att ta någons plats.",
        { photo: "pinetop-perkins", caption: "Pinetop Perkins på bluesfestival i Fort Lauderdale. Han tog över pianopallen hos Muddy Waters efter Otis Spann." },
        "[Otis Spann](artist:otis-spann) är skolan för Chicago-piano. [Leroy Carr](artist:leroy-carr) är skolan för hur man sjunger ut sorgen i halvljus. Båda spelade mindre än du tror.",
        {
          list: [
            "**Piano och keyboard:** tonen dör ut av sig själv. Du styr med hur hårt du slår.",
            "**Orgel:** tonen varar tills du släpper. Du styr med drawbars och foten.",
            "**Inget av dem hemma?** Ett enkelt keyboard räcker de första månaderna. [Utrustningsguiden](/learn/instruments/blues-piano-organ-keyboard-guide) hjälper dig att välja.",
          ],
        },
      ],
    },
    {
      id: "posture",
      heading: "Lektion 1: Sitt, släpp axlarna, hitta C",
      blocks: [
        {
          steps: [
            { title: "Höjden", text: "Armbågarna i höjd med tangenterna. Sitt på främre halvan av pallen." },
            { title: "Händerna", text: "Böjda fingrar, som om du håller en apelsin. Tyngden kommer från armen, inte från fingret." },
            { title: "Hitta C", text: "De svarta tangenterna ligger i grupper om två och tre. C är den vita precis till vänster om två svarta." },
            { title: "Hitta F och G", text: "F är precis till vänster om tre svarta. G är nästa vita." },
          ],
        },
        "Nu kan du de tre toner som bär hela bluesen i C.",
      ],
    },
    {
      id: "shells",
      heading: "Lektion 2: En hel blues med två fingrar",
      blocks: [
        "Vänsterhanden spelar en låg ton. Högerhanden spelar två toner mitt på klaviaturen. De två är hjärtat i ackordet, och de räcker nästan alltid.",
        { figure: "piano-shells" },
        {
          table: {
            columns: ["Ackord", "Vänster hand", "Höger hand"],
            rows: [
              ["C7", "C", "E och B♭"],
              ["F7", "F", "E♭ och A"],
              ["G7", "G", "F och B"],
            ],
          },
        },
        "B♭ är den svarta tangenten precis till vänster om B. I äldre svenska noter heter tonerna B och H.",
        {
          table: {
            columns: ["Takt", "Ackord"],
            rows: [
              ["1 till 4", "C7"],
              ["5 och 6", "F7"],
              ["7 och 8", "C7"],
              ["9", "G7"],
              ["10", "F7"],
              ["11", "C7"],
              ["12", "G7, och så runt igen"],
            ],
          },
        },
        { tool: "counter" },
        "Du är redo när du spelar hela rundan utan att titta ner vid varje byte.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lektion 3: Få det att svänga",
      blocks: [
        "Håll vänsterhanden på 1 och 3. Låt högerhanden svara kort på 2 och 4, precis där virveltrumman ligger. Släpp tangenterna snabbt. Det är tystnaden efteråt som svänger.",
        { figure: "shuffle" },
        "Nästa steg: slå högerhanden på den lilla tonen *precis före* 1. Då lutar du dig in i takten, och alla andra följer efter.",
      ],
    },
    {
      id: "boogie",
      heading: "Lektion 4: Boogie i vänsterhanden",
      blocks: [
        { figure: "piano-boogie" },
        {
          steps: [
            { title: "Bara vänsterhanden", text: "En ton på varje slag. Så långsamt att du kan prata samtidigt." },
            { title: "Flytta figuren", text: "Samma form från F, och sedan från G." },
            { title: "Hela 12-baren", text: "Fortfarande bara vänster. Den ska gå av sig själv, som att gå i trappor." },
            { title: "Lägg till höger", text: "Två toner från lektion 2, en gång per takt. Sedan två." },
          ],
        },
        {
          table: {
            columns: ["Ackord", "Tonerna i figuren"],
            rows: [
              ["C7", "C E G A B♭ A G E"],
              ["F7", "F A C D E♭ D C A"],
              ["G7", "G B D E F E D B"],
            ],
          },
        },
        "**Vanligt misstag:** att lägga till högerhanden för tidigt. Faller vänstern isär är det den som behöver övas.",
      ],
    },
    {
      id: "slow",
      heading: "Lektion 5: Slow blues",
      blocks: [
        "I slow blues delar du varje slag i tre. Högerhanden rullar tre och tre, mjukt: *ett*-och-a, *två*-och-a.",
        {
          list: [
            "Vänsterhanden spelar grundtonen på 1 och kvinten på 3.",
            "Högerhanden spelar de två tonerna från lektion 2 som trioler, svagare än du tror.",
            "När sångaren slutar lyfter du en oktav och svarar med tre eller fyra toner. Sedan ner igen.",
            "Använd pedalen sparsamt. Släpp den vid varje ackordbyte, annars blir det soppa.",
          ],
        },
        "[Så spelar du slow blues](/learn/play/how-to-play-slow-blues) visar formen för hela bandet.",
      ],
    },
    {
      id: "licks",
      heading: "Lektion 6: Bluesljudet i högerhanden",
      blocks: [
        "Blåtonerna ligger mellan tangenterna, så pianister fuskar. De spelar två grannar nästan samtidigt.",
        {
          steps: [
            { title: "Krossad ton", text: "Låt fingret glida från E♭ (svart) ner på E (vit) medan du håller G ovanför. Det är hela bluesen i ett grepp." },
            { title: "Bluesskalan", text: "C, E♭, F, F♯, G, B♭. Allt du spelar med de sex låter rätt genom hela rundan." },
            { title: "Tremolo", text: "Skaka handen mellan två toner en oktav isär i slutet av en rad. Som vibrato på gitarr." },
            { title: "Fråga och svar", text: "Två takter lick, två takter tyst. Tystnaden är halva jobbet." },
          ],
        },
      ],
    },
    {
      id: "organ",
      heading: "Lektion 7: Orgel är ett annat djur",
      blocks: [
        { photo: "hammond-b3", caption: "En Hammond B-3 från 1958. Drawbars sitter ovanför klaviaturen, och Leslielådan står till vänster." },
        "En orgel bryr sig inte om hur hårt du slår. Uttrycket kommer från fyra ställen:",
        {
          list: [
            "**Drawbars** väljer klangen. Siffran säger hur långt var och en är utdragen, från 0 till 8.",
            "**Volympedalen** är din andning. Rör den hela tiden, som en röst.",
            "**Lesliehögtalaren** roterar. Långsamt till verserna, snabbt när det lyfter. Byt i början av en ny rad.",
            "**Bindningarna:** håll en ton tills nästa är nere. Släpper du för tidigt blir det hål.",
          ],
        },
        { figure: "drawbars" },
        {
          table: {
            columns: ["Ljud", "Drawbars", "Använd det till"],
            rows: [
              ["Solo", "888000000, med percussion", "Tydlig melodi med lite ”plopp” i början"],
              ["Komp", "888800000, utan percussion", "Bakom sång och gitarr"],
              ["Gospelkväll", "888888888", "Sista refrängen, sällan innan"],
              ["Vänsterhandsbas", "808000000", "När basisten är ledig"],
            ],
          },
        },
        "Glid med handflatan ner över tangenterna på väg in i en ny vers. Det är tillåtet, och det är kul.",
      ],
    },
    {
      id: "band",
      heading: "Lektion 8: Spela med bandet",
      blocks: [
        {
          list: [
            "**Har ni basist, ta bort vänsterhanden från botten.** Två basar i samma rum blir gröt.",
            "**Har ni gitarr, håll till någon annanstans.** Spelar gitarren ljust spelar du i mitten.",
            "**Aldrig ovanpå sången.** Svara i hålen.",
            "**Håll ett ackord länge på orgel** bakom ett solo. Ofta är det allt som behövs.",
          ],
        },
      ],
    },
    {
      id: "turnaround",
      heading: "Lektion 9: Turnaround",
      blocks: [
        "De två sista takterna klättrar upp till G7:",
        {
          table: {
            columns: ["Slag", "1", "2", "3", "4"],
            rows: [
              ["Takt 11, vänster", "C", "E", "F", "F♯"],
              ["Takt 12, vänster", "G", "·", "G", "·"],
            ],
          },
        },
        "Högerhanden håller E och B♭ i takt 11 och flyttar till F och B i takt 12. Ska låten sluta landar du på C i stället.",
      ],
    },
    {
      id: "plan",
      heading: "En plan för fyra veckor",
      blocks: [
        {
          table: {
            columns: ["Vecka", "De första fem minuterna", "Resten"],
            rows: [
              ["1", "Hitta C, F och G i blindo", "12-bar med två fingrar"],
              ["2", "Boogie med vänster på C", "Boogie genom hela rundan"],
              ["3", "Bluesskalan upp och ner", "Slow blues med trioler"],
              ["4", "Krossad ton och tremolo", "Tre rundor med turnaround, och spela in det"],
            ],
          },
        },
      ],
    },
    {
      id: "listen",
      heading: "Lyssna på de här",
      blocks: [
        {
          list: [
            "**Leroy Carr, ”How Long, How Long Blues”:** 1928, och fortfarande så man gör.",
            "**Muddy Waters, ”Hoochie Coochie Man”:** Otis Spann svarar i hålen. Följ bara honom en gång.",
            "**Ray Charles, ”What'd I Say”:** en 12-bar, ett elpiano och ett helt dansgolv.",
            "**Booker T. & the M.G.'s, ”Green Onions”:** hela skolan i orgelblues på tre minuter.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Måste jag kunna noter för att spela bluespiano?", a: "Nej. De flesta av de gamla lärde sig med öronen. Du behöver hitta C, F och G, och kunna räkna till tolv." },
    { q: "Kan jag lära mig på ett keyboard utan vägda tangenter?", a: "Ja, de första månaderna. Vill du spela piano bör du gå över till 88 vägda tangenter så småningom. Vill du spela orgel är de lätta tangenterna faktiskt rätt." },
    { q: "Vilken tonart ska jag börja i?", a: "C, för där är det lättast att se. Lär dig sedan G och F. Gitarrister älskar E och A, så dem möter du på ett jam." },
    { q: "Hur lång tid tar det innan jag kan spela en hel blues?", a: "Med lektion 2 klarar många det första veckan. Boogie med båda händerna tar gärna två eller tre månader." },
  ],
};

export default body;
