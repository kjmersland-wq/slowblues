import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Alle tonene ligger foran deg, ferdig stemt, på rad. Her lærer du å spille en hel blues i C med noen få fingre, en ordentlig boogie, en slow blues som gynger, og hvordan du får et orgel til å synge.",
  sections: [
    {
      heading: "Jobben din i et bluesband",
      blocks: [
        "Tangentene er limet. Du fyller rommet mellom gitaren og bassen, svarer sangeren og løfter refrenget uten å ta plassen til noen.",
        { photo: "pinetop-perkins", caption: "Pinetop Perkins på bluesfestival i Fort Lauderdale. Han overtok pianokrakken hos Muddy Waters etter Otis Spann." },
        "[Otis Spann](artist:otis-spann) er skolen for Chicago-piano. [Leroy Carr](artist:leroy-carr) er skolen for hvordan man synger sorgen ut i halvlys. Begge spilte mindre enn du tror.",
        {
          list: [
            "**Piano og keyboard:** tonen dør ut av seg selv. Du styrer med hvor hardt du slår.",
            "**Orgel:** tonen varer til du slipper. Du styrer med drawbarene og foten.",
            "**Ingen av delene hjemme?** Et enkelt keyboard holder de første månedene. [Utstyrsguiden](/learn/instruments/blues-piano-organ-keyboard-guide) hjelper deg å velge.",
          ],
        },
      ],
    },
    {
      id: "posture",
      heading: "Leksjon 1: Sitt, slipp skuldrene, finn C",
      blocks: [
        {
          steps: [
            { title: "Høyden", text: "Albuene på høyde med tangentene. Sitt på den fremste halvdelen av krakken." },
            { title: "Hendene", text: "Buede fingre, som om du holder en appelsin. Tyngden kommer fra armen, ikke fra fingeren." },
            { title: "Finn C", text: "De svarte tangentene ligger i grupper på to og tre. C er den hvite rett til venstre for to svarte." },
            { title: "Finn F og G", text: "F er rett til venstre for tre svarte. G er den neste hvite." },
          ],
        },
        "Nå kan du de tre tonene som bærer hele bluesen i C.",
      ],
    },
    {
      id: "shells",
      heading: "Leksjon 2: En hel blues med to fingre",
      blocks: [
        "Venstrehånda spiller én lav tone. Høyrehånda spiller to toner midt på klaviaturet. De to er hjertet i akkorden, og de er så godt som alltid nok.",
        { figure: "piano-shells" },
        {
          table: {
            columns: ["Akkord", "Venstrehånd", "Høyrehånd"],
            rows: [
              ["C7", "C", "E og B♭"],
              ["F7", "F", "E♭ og A"],
              ["G7", "G", "F og B"],
            ],
          },
        },
        "B♭ er den svarte tangenten rett til venstre for B. På norsk heter tonene B og H.",
        {
          table: {
            columns: ["Takt", "Akkord"],
            rows: [
              ["1 til 4", "C7"],
              ["5 og 6", "F7"],
              ["7 og 8", "C7"],
              ["9", "G7"],
              ["10", "F7"],
              ["11", "C7"],
              ["12", "G7, og så rundt igjen"],
            ],
          },
        },
        { tool: "counter" },
        "Du er klar når du spiller hele runden uten å se ned mellom hvert skifte.",
      ],
    },
    {
      id: "shuffle",
      heading: "Leksjon 3: Få det til å svinge",
      blocks: [
        "Hold venstrehånda på 1 og 3. La høyrehånda svare kort på 2 og 4, akkurat der skarptromma ligger. Slipp tangenten fort. Det er stillheten etterpå som svinger.",
        { figure: "shuffle" },
        "Neste steg: slå høyrehånda på den lille tonen *rett før* 1. Da lener du deg inn i takten, og alle andre følger etter.",
      ],
    },
    {
      id: "boogie",
      heading: "Leksjon 4: Boogie i venstrehånda",
      blocks: [
        { figure: "piano-boogie" },
        {
          steps: [
            { title: "Bare venstrehånda", text: "Én tone på hvert slag. Sakte nok til at du kan snakke samtidig." },
            { title: "Flytt figuren", text: "Samme form fra F, og så fra G." },
            { title: "Hele 12-baren", text: "Fortsatt bare venstre. Den skal gå av seg selv, som å gå i trapper." },
            { title: "Legg på høyre", text: "To toner fra leksjon 2, én gang per takt. Så to." },
          ],
        },
        {
          table: {
            columns: ["Akkord", "Tonene i figuren"],
            rows: [
              ["C7", "C E G A B♭ A G E"],
              ["F7", "F A C D E♭ D C A"],
              ["G7", "G B D E F E D B"],
            ],
          },
        },
        "**Vanlig feil:** å legge på høyrehånda for tidlig. Faller venstre fra hverandre, er det den som trenger øving.",
      ],
    },
    {
      id: "slow",
      heading: "Leksjon 5: Slow blues",
      blocks: [
        "I slow blues deler du hvert slag i tre. Høyrehånda ruller tre og tre, mykt: *en*-og-a, *to*-og-a.",
        {
          list: [
            "Venstrehånda spiller grunntonen på 1 og kvinten på 3.",
            "Høyrehånda spiller de to tonene fra leksjon 2 som trioler, svakere enn du tror.",
            "Når sangeren stopper, løfter du deg opp en oktav og svarer med tre eller fire toner. Så ned igjen.",
            "Bruk pedalen lite. Slipp den ved hvert akkordskifte, ellers blir det suppe.",
          ],
        },
        "[Slik spiller du slow blues](/learn/play/how-to-play-slow-blues) viser formen for hele bandet.",
      ],
    },
    {
      id: "licks",
      heading: "Leksjon 6: Blueslyden i høyrehånda",
      blocks: [
        "Blåtonene ligger mellom tangentene, så pianister jukser. De spiller to naboer nesten samtidig.",
        {
          steps: [
            { title: "Knust tone", text: "La fingeren skli fra E♭ (svart) ned på E (hvit) mens du holder G over. Det er hele bluesen i ett grep." },
            { title: "Bluesskalaen", text: "C, E♭, F, F♯, G, B♭. Alt du spiller med disse seks, låter riktig over hele runden." },
            { title: "Tremolo", text: "Rist hånda mellom to toner en oktav fra hverandre på slutten av en linje. Som vibrato på gitar." },
            { title: "Spørsmål og svar", text: "To takter lick, to takter stille. Stillheten er halve jobben." },
          ],
        },
      ],
    },
    {
      id: "organ",
      heading: "Leksjon 7: Orgel er et annet dyr",
      blocks: [
        { photo: "hammond-b3", caption: "En Hammond B-3 fra 1958. Drawbarene sitter over klaviaturet, og Leslie-kassa står til venstre." },
        "Et orgel bryr seg ikke om hvor hardt du slår. Uttrykket kommer fra fire steder:",
        {
          list: [
            "**Drawbarene** velger klangen. Tallet sier hvor langt hver av dem er dratt ut, fra 0 til 8.",
            "**Volumpedalen** er pusten din. Sving den hele tida, som en stemme.",
            "**Leslie-høyttaleren** roterer. Sakte til versene, rask når det tar av. Skift ved starten av en ny linje.",
            "**Bindingene:** hold en tone til den neste er nede. Slipper du for tidlig, blir det hull.",
          ],
        },
        { figure: "drawbars" },
        {
          table: {
            columns: ["Lyd", "Drawbarer", "Bruk den til"],
            rows: [
              ["Solo", "888000000, med percussion", "Tydelig melodi med litt «plopp» i starten"],
              ["Komp", "888800000, uten percussion", "Bak sang og gitar"],
              ["Gospelkveld", "888888888", "Siste refreng, sjelden før"],
              ["Venstrehånd bass", "808000000", "Når bassisten har fri"],
            ],
          },
        },
        "Skli med håndflata ned over tangentene når du skal inn i et nytt vers. Det er lov, og det er gøy.",
      ],
    },
    {
      id: "band",
      heading: "Leksjon 8: Spill med bandet",
      blocks: [
        {
          list: [
            "**Har dere bassist, ta venstrehånda di bort fra bunnen.** To basser i samme rom blir grøt.",
            "**Har dere gitar, ligg et annet sted.** Spiller gitaren lyst, spiller du midt på.",
            "**Aldri oppå sangen.** Svar i hullene.",
            "**Hold én akkord lenge på orgel** bak en solo. Ofte er det det eneste som trengs.",
          ],
        },
      ],
    },
    {
      id: "turnaround",
      heading: "Leksjon 9: Turnaround",
      blocks: [
        "De to siste taktene går oppover til G7:",
        {
          table: {
            columns: ["Slag", "1", "2", "3", "4"],
            rows: [
              ["Takt 11, venstre", "C", "E", "F", "F♯"],
              ["Takt 12, venstre", "G", "·", "G", "·"],
            ],
          },
        },
        "Høyrehånda holder E og B♭ i takt 11, og flytter til F og B i takt 12. Skal låta slutte, lander du på C i stedet.",
      ],
    },
    {
      id: "plan",
      heading: "En plan for fire uker",
      blocks: [
        {
          table: {
            columns: ["Uke", "De første fem minuttene", "Resten"],
            rows: [
              ["1", "Finn C, F og G i blinde", "12-bar med to fingre"],
              ["2", "Boogie med venstre på C", "Boogie gjennom hele runden"],
              ["3", "Bluesskalaen opp og ned", "Slow blues med trioler"],
              ["4", "Knust tone og tremolo", "Tre runder med turnaround, og ta det opp"],
            ],
          },
        },
      ],
    },
    {
      id: "listen",
      heading: "Lytt til disse",
      blocks: [
        {
          list: [
            "**Leroy Carr, «How Long, How Long Blues»:** 1928, og fortsatt slik man gjør det.",
            "**Muddy Waters, «Hoochie Coochie Man»:** Otis Spann svarer i hullene. Følg bare ham én gang.",
            "**Ray Charles, «What'd I Say»:** en 12-bar, et elektrisk piano og et helt dansegulv.",
            "**Booker T. & the M.G.'s, «Green Onions»:** hele skolen i orgelblues på tre minutter.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Må jeg kunne noter for å spille bluespiano?", a: "Nei. De fleste av de gamle lærte med ørene. Du trenger å finne C, F og G, og å kunne telle til tolv." },
    { q: "Kan jeg lære på et keyboard uten vektede tangenter?", a: "Ja, de første månedene. Skal du spille piano, bør du over på 88 vektede tangenter etter hvert. Skal du spille orgel, er de lette tangentene faktisk riktige." },
    { q: "Hvilken toneart bør jeg begynne i?", a: "C, for der er det lettest å se. Lær så G og F. Gitarister elsker E og A, så de kommer du til å møte på en jam." },
    { q: "Hvor lang tid tar det før jeg kan spille en hel blues?", a: "Med leksjon 2 klarer mange det den første uka. Boogie med begge hender tar gjerne to eller tre måneder." },
  ],
};

export default body;
