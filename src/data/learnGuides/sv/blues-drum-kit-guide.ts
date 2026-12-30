import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Ett bluesset är litet, varmt och lätt att bära. Här är vad du bör köpa, hur du ställer in det efter din kropp, och hur du stämmer trummorna så att de sjunger i stället för att dunka.",
  sections: [
    {
      id: "choose",
      heading: "Akustiskt eller elektroniskt?",
      blocks: [
        {
          table: {
            columns: ["", "Akustiskt", "Elektroniskt"],
            rows: [
              ["Ljud", "Levande, men alltid högt", "Hörlurar, och lugn i huset"],
              ["Plats", "Två gånger två meter", "Ett hörn"],
              ["Känsla", "Riktiga skinn och cymbaler", "Nätskinn kommer nära, gummicymbaler inte riktigt"],
              ["Band", "Klart för scenen", "Behöver PA eller förstärkare"],
              ["Grannen", "Måste gilla blues", "Märker bara trampet i golvet"],
            ],
          },
        },
        "Bor du i lägenhet, välj elektroniskt hemma och använd det akustiska i replokalen. Många lokaler har ett set stående.",
      ],
    },
    {
      id: "parts",
      heading: "Vad behöver du till blues?",
      blocks: [
        { photo: "ludwig-kit", caption: "Fyra trummor och några få cymbaler. Mer behöver du inte. Lägg märke till mattan under och kudden inne i bastrumman." },
        {
          list: [
            "**Bastrumma:** 18 till 22 tum. Liten ger ett varmt ”bom”, stor ger mer tryck.",
            "**Virveltrumma:** 14 tum. Den viktigaste trumman du äger.",
            "**En puka och en golvpuka:** 12, och 14 eller 16 tum.",
            "**Hi-hat:** 14 tum, tunn och mörk hellre än ljus och vass.",
            "**Ride:** 20 till 22 tum. Det är här shufflen bor.",
            "**Pall, två stativ, pedal.** Pallen är det enda stället där du aldrig ska snåla.",
          ],
        },
      ],
    },
    {
      id: "kits",
      heading: "Välj trumset",
      blocks: [
        "Hemma, med hörlurar:",
        {
          gear: [
            { id: "visiondrum-kit", text: "Nätskinn som ger efter under stocken. Ett bra första år för lite pengar." },
            { id: "roland-td-02k", text: "Tystgående och stabilt. Låter dig öva med metronom och egna låtar i öronen." },
          ],
        },
        "Akustiskt:",
        {
          gear: [
            { id: "bdk-20-drum-kit", text: "Komplett med cymbaler och pall. Bra i replokalen. Byt cymbalerna först." },
            { id: "ludwig-breakbeats", text: "Små trummor med stort ljud, gjorda för trånga scener och små bilar. Cymbaler tillkommer." },
            { id: "gretsch-catalina-jazz", text: "Rund, gammaldags klang som passar slow blues perfekt. Stativ och cymbaler tillkommer." },
          ],
        },
      ],
    },
    {
      id: "snare",
      heading: "Virvel och cymbaler",
      blocks: [
        "Har du ett enkelt set är det här de två bästa ställena att lägga pengar på. En bra virvel och en bra ride får allt annat att låta dyrare.",
        {
          gear: [
            { id: "ludwig-supralite", text: "Stål, 14 x 6,5 tum. Svarar snabbt och tål hårda tag." },
            { id: "ludwig-supraphonic", text: "Virveln du har hört på otaliga skivor. Ett köp för livet." },
          ],
        },
        "Cymbaler:",
        {
          gear: [
            { id: "meinl-hcs-set", text: "Hi-hat och crash-ride i ett. En ärlig start." },
            { id: "zildjian-planet-z-set", text: "Ett helt set och ett tydligt steg upp från det som följer med billiga trummor." },
            { id: "zildjian-k-sweet-ride", text: "21 tum, mörk och tydlig. Spela shuffle på den i tio minuter, så förstår du priset." },
          ],
        },
      ],
    },
    {
      id: "setup",
      heading: "Ställ in setet efter din kropp",
      blocks: [
        { figure: "drum-kit" },
        "Börja med pallen och bygg setet runt dig. Aldrig tvärtom.",
        {
          steps: [
            { title: "Pallen", text: "Låren ska peka lite nedåt. Sätt fötterna på golvet där de landar av sig själva." },
            { title: "Pedalerna", text: "Flytta bastrumman och hi-haten till fötterna, inte fötterna till pedalerna." },
            { title: "Virveln", text: "Mellan knäna, runt fem centimeter ovanför låret. Den får luta svagt mot dig." },
            { title: "Hi-haten", text: "Så högt att vänsterhanden slår fritt på virveln under höger arm." },
            { title: "Pukorna", text: "Lätt lutning mot dig. Branta pukor ger hårda slag och förstörda skinn." },
            { title: "Riden", text: "Så nära att armbågen hänger ner när du spelar. Värker axeln står den för långt bort." },
            { title: "Mattan", text: "Lägg en matta under och märk med tejp var allt står. Då är du klar på fem minuter nästa gång." },
          ],
        },
        "Är du vänsterhänt, spegelvänd hela uppställningen.",
      ],
    },
    {
      id: "tuning",
      heading: "Stäm trummorna",
      blocks: [
        "Trummor ska stämmas, precis som gitarrer. Du behöver en trumnyckel och tio lugna minuter per trumma.",
        {
          steps: [
            { title: "Lägg på skinnet", text: "Torka av kanten. Skruva alla skruvar med fingrarna så långt det går." },
            { title: "Gå i kors", text: "Ett kvarts varv på en skruv, sedan den mitt emot. Fortsätt tills rynkorna är borta." },
            { title: "Knacka vid varje skruv", text: "Ett par centimeter in från kanten. Alla ska ha samma ton. Skruva upp den låga." },
            { title: "Undersidan", text: "På pukorna ungefär samma ton som ovansidan. På virveln lite högre." },
            { title: "Lyssna på avstånd", text: "Från pallen hör du mest klick. Be någon annan slå, och gå ut i rummet." },
          ],
        },
        "**Bastrumman:** spänn tills rynkorna försvinner, och sedan ungefär ett halvt varv till. Lägg en hoprullad handduk lätt mot båda skinnen. Då får du bom i stället för boooom.",
        "**Sejaren under virveln:** spänn tills den svarar på svaga slag, inte mer. För hårt spänd kväver den trumman.",
        "**Skallrar det när basen spelar?** Det gör det hos alla. Lossa de två skruvarna bredvid sejaren lite.",
        {
          gear: [
            { id: "remo-ambassador-14", text: "Vitt, strävt skinn till virveln. Det här måste du ha om du vill spela med vispar." },
          ],
        },
      ],
    },
    {
      id: "damping",
      heading: "Dämpa smart",
      blocks: [
        "Prova att stämma om innan du dämpar. Behövs det ändå, håll dig till lite:",
        {
          list: [
            "En liten bit gaffatejp ytterst på skinnet.",
            "En plånbok på virveln ger det torra sextiotalsljudet.",
            "En tunn kökshandduk över hela trumman ger det riktigt gamla, mörka dunket.",
          ],
        },
      ],
    },
    {
      id: "sticks",
      heading: "Stockar, vispar och det du alltid behöver",
      blocks: [
        {
          gear: [
            { id: "premier-practice-pad", text: "Öva överallt. Den bästa tiden du lägger på trummor är framför tv:n." },
            { id: "vic-firth-7a", text: "Tunna och lätta. Snälla mot handleder och små scener." },
            { id: "vic-firth-heritage-brushes", text: "Vispar till slow blues och små rum." },
            { id: "drum-throne", text: "En pall som inte vinglar. Ryggen tackar dig om tio år." },
            { id: "musician-earplugs", text: "Dämpar utan att göra allt till gröt. Använd dem varje gång." },
          ],
        },
        "Amerikanska hälsoråd säger 8 timmar vid 85 decibel, men bara runt 15 minuter vid 100. Ett trumset i ett litet rum passerar lätt 100.",
      ],
    },
    {
      id: "stage",
      heading: "På en liten scen",
      blocks: [
        {
          list: [
            "Fråga om stället har trummor. Ta då bara med virvel, cymbaler och pall.",
            "På en pub behövs sällan mikrofon på setet. Ska du ha en, ställ den framför bastrumman.",
            "Spela efter rummet. Tunna stockar eller vispar är bättre än att de andra höjer.",
            "[Scenguiden](/learn/instruments/blues-band-stage-setup) visar var alla ska stå och vad som kopplas var.",
          ],
        },
        "Nu ska det spelas. [Lär dig bluestrummor](/learn/play/blues-drums) börjar med den allra första takten.",
      ],
    },
  ],
  faq: [
    { q: "Hur stort trumset behöver jag till blues?", a: "Fyra trummor räcker: bastrumma, virvel, en puka och en golvpuka. Med hi-hat och ride har du allt. Många klarar sig med bara tre trummor." },
    { q: "Hur ofta måste jag byta skinn?", a: "När skinnet har gropar, har tappat beläggningen i mitten eller inte längre går att stämma rent. För den som övar hemma är det ofta en gång om året på virveln." },
    { q: "Låter ett elektroniskt trumset mycket?", a: "Lite i luften, men baspedalen går rakt ner i golvet. En tjock matta eller en dämpmatta hjälper mycket i lägenhet." },
    { q: "Vad ska jag uppgradera först?", a: "Skinnen, sedan riden, sedan virveln. Nya skinn och bra stämning gör ett billigt set oigenkännligt." },
  ],
};

export default body;
