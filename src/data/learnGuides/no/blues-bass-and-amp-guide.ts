import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "El-bass eller ståbass, hvor stor forsterker, og hvordan får du halsen til å slutte å krangle? Her er det du trenger for å kjøpe riktig første gang, stille inn bassen selv og få den til å låte som blues.",
  sections: [
    {
      id: "choose",
      heading: "El-bass eller ståbass?",
      blocks: [
        {
          table: {
            columns: ["", "El-bass", "Ståbass"],
            rows: [
              ["Kommer i gang", "Samme kveld", "Noen uker til tonen sitter"],
              ["Lyd", "Rund og tydelig, tåler høyt volum", "Varm og kort, treverk og luft"],
              ["Plass", "Bak en dør", "Et hjørne av stua, og en stor bil"],
              ["Uten forsterker", "Nesten lydløs", "Fyller et rom"],
              ["Passer til", "Chicago, Texas, soulblues, bluesrock", "Tidlig Chicago, jump, akustisk blues"],
            ],
          },
        },
        "Er du i tvil, velg el-bass. Du kan alltid gå til ståbass senere, og da kan du tonene fra før.",
      ],
    },
    {
      id: "electric",
      heading: "Velg el-bass",
      blocks: [
        { photo: "precision-bass", caption: "En Precision Bass i kofferten. Leo Fender begynte å selge modellen i 1951, og den delte mikrofonen kom i 1957." },
        {
          list: [
            "**P-bass:** én delt mikrofon midt på. Tykk, enkel og umulig å stille helt feil. Dette er lyden på svært mange bluesplater.",
            "**J-bass:** to mikrofoner og smalere hals. Mer knurr og flere valg.",
            "**PJ:** en P-mikrofon og en J-mikrofon på samme bass. God når du ikke vet hva du liker.",
            "**Kort hals (30 tommer):** kortere vei mellom båndene. Fin for barn, små hender og vonde skuldre. Vanlig lengde er 34 tommer.",
          ],
        },
        {
          gear: [
            { id: "la-select-bass", text: "Hel bass til en liten pris. Bruk det du sparer på forsterker og en time justering." },
            { id: "squier-affinity-pj", text: "To mikrofoner, så du får både den tykke og den knurrende lyden. Den tryggeste førstebassen på lista." },
            { id: "fender-player-ii-p", text: "Den klassiske P-bassen. Holder i tretti år og er lett å selge igjen." },
          ],
        },
        "Er halsen for lang, prøv denne:",
        {
          gear: [
            { id: "ibanez-tmb30", text: "Kort hals, lav vekt og to mikrofoner. God for ungdom og for deg som sitter og spiller." },
          ],
        },
      ],
    },
    {
      id: "strings",
      heading: "Strenger: blanke eller flate?",
      blocks: [
        "Strengene endrer lyden mer enn en ny bass gjør.",
        {
          list: [
            "**Roundwound** har riller du kan kjenne. Klar tone med litt skrap. De sitter på de fleste nye basser.",
            "**Flatwound** er glatte som en linjal. Mørk og kort tone, nær ståbassen. De varer lenge og er snille mot fingrene.",
          ],
        },
        {
          gear: [
            { id: "daddario-exl170", text: "Vanlige roundwound i 45 til 100. Bytt når bassen låter som et vått tau." },
            { id: "daddario-chromes-ecb81", text: "Flatwound for den gamle lyden. Sett dem på én gang, og du bytter kanskje aldri tilbake." },
          ],
        },
        "Bytt én streng om gangen, så holder halsen spenningen.",
      ],
    },
    {
      id: "setup",
      heading: "Still inn el-bassen selv",
      blocks: [
        "Du trenger umbrakonøkler, en liten skrutrekker, stemmeapparat, capo og en linjal med halve millimeter. Sett på nye strenger først, og gjør alt i denne rekkefølgen.",
        { figure: "bass-setup" },
        {
          steps: [
            { title: "Stem bassen", text: "Alle mål gjelder når strengene er stemt." },
            { title: "Mål halskurven", text: "Capo på 1. bånd. Trykk E-strengen ned på siste bånd. Ved 8. bånd skal det være rundt 0,3 mm luft, omtrent som et visittkort." },
            { title: "Juster halsstanga forsiktig", text: "For mye luft: vri med klokka. For lite: mot klokka. En kvart omdreining, stem på nytt, mål igjen. Er den stram og ikke vil, stopp og gå til en verksmann." },
            { title: "Still strenghøyden", text: "Mål ved 17. bånd, uten capo. Rundt 2,4 mm for E og 2,0 mm for G er et godt sted å begynne. Surrer det overalt, gå litt opp." },
            { title: "Still mikrofonen", text: "Trykk strengen ned på siste bånd. Rundt 2,8 mm under E og 2,0 mm under G. For nær gir ujevn lyd og rare toner." },
            { title: "Still oktaven", text: "Sammenlign flageoletten over 12. bånd med den nedtrykte tonen samme sted. Er den nedtrykte for høy, flytter du salen bakover. Er den for lav, flytter du den framover." },
          ],
        },
        "Tallene er Fenders utgangspunkt for en vanlig hals med radius 9,5 til 12 tommer. Slår du hardt, vil du ha litt høyere strenger. Vil du ikke skru selv, ta bassen til en gitarverksmann én gang. Det forandrer en billig bass mer enn noe annet.",
      ],
    },
    {
      id: "knobs",
      heading: "Knappene på bassen",
      blocks: [
        {
          list: [
            "**Volum:** begynn på full styrke, og gå litt ned hvis det blir hardt.",
            "**Tone:** skru av halvparten. For gammel blues, skru nesten helt ned.",
            "**To volumknapper (J eller PJ):** halsmikrofonen på fullt, den bakre på halvt.",
            "**Hvor du slår:** nær halsen gir varme, nær stolen gir knurr. Det er den beste toneknappen du har, og den er gratis.",
          ],
        },
      ],
    },
    {
      id: "upright",
      heading: "Velg ståbass",
      blocks: [
        "De fleste voksne spiller 3/4. Det høres lite ut, men det er den vanlige størrelsen. 4/4 er sjelden.",
        {
          list: [
            "**Finér** tåler tørr luft, bilturer og kjellere. Godt nok for blues, og mange foretrekker den korte tonen.",
            "**Massivt lokk** gir mer dybde og liv, men sprekker lettere når lufta er tørr. Hold 40 til 60 prosent fuktighet.",
            "**Elektrisk ståbass** har samme mensur og følelse, men får plass i en liten bil og hyler ikke på scenen.",
          ],
        },
        {
          gear: [
            { id: "electric-double-bass", text: "Slank ståbass med mikrofon, forforsterker og hodetelefonutgang. Du kan øve midt på natta." },
            { id: "student-double-bass", text: "Akustisk 3/4 med finérlokk, bue og trekk. Tåler et liv på veien." },
            { id: "deluxe-double-bass", text: "Massivt utskåret lokk og varmere bunn. Til deg som vet at det er ståbass det blir." },
          ],
        },
        "Sett av penger til en fiolinmaker eller bassverksted. En ny ståbass må nesten alltid stilles inn før den er god å spille på.",
      ],
    },
    {
      id: "upright-setup",
      heading: "Still inn ståbassen",
      blocks: [
        {
          list: [
            "**Stolen** er løs og holdes av strengene. Den skal stå rett, med føttene flatt mot lokket, midt mellom hakkene i f-hullene. Skråner den mot halsen, løsne strengene litt og rett den forsiktig med begge hender.",
            "**Strenghøyden** måles ved enden av gripebrettet. En vanlig klassisk innstilling er rundt 10 mm for E og 5 mm for G. Mange som spiller pizzicato, ligger på det halve. Har stolen justeringshjul, kan du skru selv, likt på begge sider.",
            "**Stemmepinnen** inni bassen må du aldri røre. Faller den, slakk strengene og ring verkstedet.",
            "**Strengene:** tarm eller syntetisk tarm gir dunk og kort klang. Stål gir lengre tone og er lettere å forsterke.",
          ],
        },
        { photo: "alex-dixon-basses", caption: "Alex Dixon med en P-bass og en ståbass. Samme jobb, to temperament." },
      ],
    },
    {
      id: "amps",
      heading: "Velg bassforsterker",
      blocks: [
        "Dype toner krever mer strøm enn lyse. En gitarforsterker på 20 watt er høy. En bassforsterker på 20 watt er for stua. Ikke spill bass høyt gjennom en gitarforsterker, for høyttaleren er ikke bygd for det.",
        { photo: "bass-and-amp", caption: "En Precision Bass og en Fender Bassman. Den første Bassman-forsterkeren ble laget for nettopp denne typen bass." },
        {
          table: {
            columns: ["Hvor", "Så mye trenger du"],
            rows: [
              ["Hjemme", "10 til 40 watt, 8 tommers høyttaler, eller hodetelefoner"],
              ["Øving uten trommer", "40 til 50 watt"],
              ["Band med trommer", "100 watt eller mer, 12 tommer eller 2 x 10"],
              ["Større scene", "300 til 500 watt, eller en linje rett til lydanlegget"],
            ],
          },
        },
        "Hjemme:",
        {
          gear: [
            { id: "vox-amplug-3-bass", text: "På størrelse med en fyrstikkeske. Rett i bassen, hodetelefoner i, og ingen hører deg." },
            { id: "fender-rumble-25", text: "Lett og enkel, med hodetelefonutgang. En hel generasjon har begynt på en slik." },
            { id: "ampeg-rocket-bass-108", text: "30 watt og den runde Ampeg-lyden mange bassister har vokst opp med." },
          ],
        },
        "Med band:",
        {
          gear: [
            { id: "orange-crush-bass-50", text: "12 tommer og innebygd stemmeapparat. Fin til øving og små steder." },
            { id: "fender-rumble-100", text: "Det minste vi ville tatt med til en trommeslager. Lett å bære." },
            { id: "fender-rumble-500", text: "2 x 10 tommer og krefter til overs. Veier mindre enn du tror." },
          ],
        },
      ],
    },
    {
      id: "settings",
      heading: "En god blueslyd på fem minutter",
      blocks: [
        {
          table: {
            columns: ["", "Bass", "Lav mellomtone", "Høy mellomtone", "Diskant"],
            rows: [
              ["Gammel Chicago", "5", "6", "4", "2"],
              ["Shuffle med band", "5", "7", "5", "4"],
              ["Slow blues", "6", "5", "4", "3"],
              ["Bluesrock", "5", "6", "7", "5"],
            ],
          },
        },
        "Tallene er på en skala der 5 er midten. Start der, og flytt én knapp om gangen. Forsvinner du i bandet, skru opp mellomtonen, ikke bassen. Bommer rommet, skru ned bassen og løft forsterkeren opp fra gulvet.",
      ],
    },
    {
      id: "pickup",
      heading: "Ståbassen gjennom forsterker",
      blocks: [
        "Ståbass og høyt volum er en krangel om hyling. Slik vinner du den:",
        {
          steps: [
            { title: "Sett på en pickup", text: "Den fanger lyden i treverket i stedet for i lufta." },
            { title: "Still deg foran og ved siden av", text: "Ikke la forsterkeren peke rett inn i f-hullene." },
            { title: "Skru ned bunnen", text: "Er det et filter merket HPF eller low cut, bruk det. Drønnet forsvinner, tonen blir igjen." },
            { title: "Snu fasen", text: "Har du en faseknapp, prøv begge stillinger og velg den som hyler minst." },
          ],
        },
        {
          gear: [
            { id: "kna-db-1", text: "Klemmes inn i stolen uten å gjøre noe med bassen. Enkelt å komme i gang med." },
            { id: "fishman-bp-100", text: "To elementer på stolens føtter og en kraftig, tydelig tone som skjærer gjennom." },
          ],
        },
      ],
    },
    {
      id: "used",
      heading: "Kjøper du brukt?",
      blocks: [
        {
          list: [
            "Sikt nedover halsen. Den skal være nesten rett, uten vridning.",
            "Spill hvert bånd på hver streng. Hør etter surr og døde toner.",
            "Vri på alle knapper. Knitring er billig å fikse, en skjev hals er det ikke.",
            "På ståbass: se etter sprekker i lokket, løse kanter og en hals som har sluppet.",
            "Ta med en som spiller. Det koster en kaffe.",
          ],
        },
        "Så er det bare å begynne. [Lær å spille bluesbass](/learn/play/blues-bass) tar deg gjennom den første 12-baren.",
      ],
    },
  ],
  faq: [
    { q: "Hvor mange watt trenger jeg til bass med trommer?", a: "Regn med 100 watt som et minimum med akustiske trommer. Har stedet lydanlegg, kan du ha en mindre forsterker for deg selv og sende en linje til mikseren." },
    { q: "Kan jeg bruke gitarforsterkeren min til bass?", a: "Svært lavt går det bra. Høyt kan du ødelegge høyttaleren. En liten bassforsterker eller en hodetelefonforsterker er tryggere." },
    { q: "Hvilken bass passer for barn?", a: "En med kort hals, 30 tommer. Den er lettere å nå rundt og veier mindre. Mange voksne beholder den også." },
    { q: "Hvor ofte må jeg stille inn bassen?", a: "Sjekk den når årstiden skifter. Halsen flytter seg med fuktigheten. Ofte holder en kvart omdreining på halsstanga." },
  ],
};

export default body;
