import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Bassen er den ingen legger merke til før den blir borte. Her lærer du å holde den, dempe den og gå med den gjennom en hel 12-bar, på el-bass og på ståbass. Du trenger ikke kunne noter.",
  sections: [
    {
      heading: "Jobben din i et bluesband",
      blocks: [
        "Gitaristen forteller historien. Du bygger huset den foregår i. Bassen sier hvilken akkord vi er på, og hvor slaget er, og den gjør det så rolig at de andre tør å slippe seg løs.",
        { photo: "alex-dixon-basses", caption: "Alex Dixon, barnebarnet til Willie Dixon, med begge verktøyene: ståbass og Fender-bass." },
        "[Willie Dixon](artist:willie-dixon) spilte ståbass på mange av platene fra Chess i Chicago. Utover 1950-tallet tok den elektriske over på stadig flere scener. Jobben forble den samme, så alt på denne siden gjelder begge.",
        {
          list: [
            "**El-bass** er raskest å komme i gang med. Båndene hjelper deg å treffe tonen.",
            "**Ståbass** har ingen bånd, tar mer plass og gir deg en varm, kort tone som ingenting annet ligner på.",
            "**Usikker?** Begynn på el-bass. Fingrene lærer rekkefølgen, og den tar du med deg over. [Utstyrsguiden](/learn/instruments/blues-bass-and-amp-guide) hjelper deg å velge.",
          ],
        },
      ],
    },
    {
      id: "electric",
      heading: "Leksjon 1: Stem og hold el-bassen",
      blocks: [
        {
          steps: [
            { title: "Stem fra den tykkeste", text: "Strengene heter E, A, D og G. Det er de samme som de fire dypeste på gitaren, bare en oktav lavere." },
            { title: "Heng den riktig", text: "Bruk reim også når du sitter. Bassen skal ligge likt når du reiser deg. Halsen peker litt opp." },
            { title: "Ankre tommelen", text: "Hvil tommelen på høyre hånd på mikrofonen eller på E-strengen. Det er rekkverket ditt." },
            { title: "Slå an med to fingre", text: "Pekefinger og langfinger går annenhver gang. Dra fingeren gjennom strengen, så den lander på strengen over." },
            { title: "Trykk rett bak båndet", text: "Venstre finger skal ligge tett inntil metallet. Midt mellom to bånd må du klemme dobbelt så hardt, og det surrer likevel." },
          ],
        },
        { tool: "bass-tuner" },
        { photo: "bass-headstock", caption: "Skru alltid opp til tonen. Har du stemt for høyt, går du under og kommer opp igjen, ellers siger strengen." },
        "Du er klar når du kan spille fire jevne toner på hver streng uten å se på høyrehånda.",
      ],
    },
    {
      id: "upright",
      heading: "Leksjon 2: Stå med ståbassen",
      blocks: [
        "En ståbass skal lene seg mot deg, ikke omvendt. Bærer du den med venstrehånda, blir du sliten på ti minutter.",
        {
          steps: [
            { title: "Still høyden", text: "Dra ut piggen nederst til sadelen på toppen av gripebrettet er omtrent på høyde med øyenbrynene. Skru godt fast." },
            { title: "Finn balansen", text: "Stå litt på skrå bak bassen. La bakkanten hvile mot hoften og innsiden av venstre kne. Slipp med begge hender et øyeblikk. Står den, står du riktig." },
            { title: "Lag en C med venstrehånda", text: "Tommelen bak halsen, rett overfor langfingeren. Trykk med vekten av armen, ikke med tommelen." },
            { title: "Grip med 1, 2 og 4", text: "Nederst på halsen bruker du pekefinger, langfinger og lillefinger. Ringfingeren hjelper lillefingeren. Fra peke- til lillefinger er det to halvtoner, ikke tre som på el-bass." },
            { title: "Dra med siden av fingeren", text: "Legg høyre tommel mot kanten av gripebrettet, nær enden. Dra strengen sidelengs med hele siden av pekefingeren. Lyden kommer fra kjøtt og vekt, ikke fra fart." },
          ],
        },
        "Uten bånd er det øret som bestemmer. Spill den åpne A-strengen, finn A på E-strengen og flytt fingeren til de to slutter å skjære mot hverandre. Fem minutter av det hver dag er bedre enn alle klistremerker på halsen.",
        "Får du blemmer, stopp. Hard hud kommer av korte økter, ikke av tapperhet.",
      ],
    },
    {
      id: "roots",
      heading: "Leksjon 3: Grunntonene gjennom 12-bar",
      blocks: [
        "Nå skal du spille en hel blues med tre toner. Fire like slag i hver takt, og bare grunntonen.",
        {
          table: {
            columns: ["Takt", "Akkord", "Slik finner du den på bassen"],
            rows: [
              ["1 til 4", "E7", "Åpen E-streng"],
              ["5 og 6", "A7", "Åpen A-streng"],
              ["7 og 8", "E7", "Åpen E-streng"],
              ["9", "B7", "2. bånd på A-strengen"],
              ["10", "A7", "Åpen A-streng"],
              ["11", "E7", "Åpen E-streng"],
              ["12", "B7", "2. bånd på A-strengen, og så begynner alt på nytt"],
            ],
          },
        },
        "Tell høyt. Bassisten er den eneste som aldri får lov til å gå seg bort.",
        { tool: "counter" },
        { tool: "backing" },
        "Du er klar når du kan spille tre runder på rad og føre en samtale etterpå uten å være svett.",
      ],
    },
    {
      id: "muting",
      heading: "Leksjon 4: Stillheten mellom tonene",
      blocks: [
        "Forskjellen på en nybegynner og en bassist er ikke tonene. Det er hva som skjer når tonen skal slutte.",
        {
          list: [
            "**Venstre hånd:** slipp trykket, men la fingeren ligge. Tonen dør med en gang.",
            "**Høyre hånd:** fingeren som skal spille neste tone, lander litt før og stopper den gamle.",
            "**Strengene du ikke bruker:** tommelen flytter seg med oppover og hviler på dem.",
            "**Gammel klang:** legg kanten av håndflata lett på strengene ved stolen og spill med tommelen. Kort, rund og dunkende, nesten som en ståbass.",
          ],
        },
        "Øv slik: én tone på 1, stille på 2, én tone på 3, stille på 4. Stillheten skal være like presis som tonen.",
      ],
    },
    {
      id: "shuffle",
      heading: "Leksjon 5: Shuffle",
      blocks: [
        "I en shuffle er hvert slag delt i tre, og du spiller det første og det siste. Lang, kort, lang, kort.",
        { figure: "shuffle" },
        {
          list: [
            "**Enklest:** hold deg på fire rolige slag og la trommene svinge rundt deg. Mange store plater gjør akkurat det.",
            "**Et hakk opp:** legg inn den korte tonen bare før 1 og 3. Den dytter bandet framover.",
            "**Vanlig feil:** å gjøre alle åttendedelene like lange. Da marsjerer det. Si «hum-pe, hum-pe» høyt mens du spiller.",
          ],
        },
      ],
    },
    {
      id: "walking",
      heading: "Leksjon 6: Walking bass",
      blocks: [
        "Å walke er å gå en tur gjennom akkorden: én ny tone på hvert slag. Du trenger bare én figur.",
        { figure: "bass-walk" },
        {
          table: {
            columns: ["Akkord", "Første takt", "Andre takt"],
            rows: [
              ["E7", "E-streng 0, 4 · A-streng 2, 4", "A-streng 5, 4, 2 · E-streng 4"],
              ["A7", "A-streng 0, 4 · D-streng 2, 4", "D-streng 5, 4, 2 · A-streng 4"],
              ["B7 (én takt)", "A-streng 2 · D-streng 1, 4 · G-streng 1", "gå videre til A7"],
            ],
          },
        },
        "Når figuren sitter, kommer hemmeligheten: Den siste tonen i takten skal peke på neste akkord. Skal du til A, kan du spille G♯ rett før. Det kalles en ledetone, og det er den som får folk til å nikke.",
        "Begynn på 60 BPM. Tempo er noe som kommer når du ikke tenker på det.",
      ],
    },
    {
      id: "slow",
      heading: "Leksjon 7: Slow blues",
      blocks: [
        "I slow blues er det langt mellom slagene, og det er fristende å fylle hullene. La være.",
        {
          steps: [
            { title: "Spill grunntonen på 1", text: "La den stå helt til 3." },
            { title: "Legg kvinten på 3", text: "Over E7 er det 2. bånd på A-strengen." },
            { title: "Svar bare én gang per linje", text: "Gå opp til neste akkord i den fjerde takten, og hold deg ellers hjemme." },
          ],
        },
        "[Slik spiller du slow blues](/learn/play/how-to-play-slow-blues) forklarer 12/8 for alle instrumentene.",
      ],
    },
    {
      id: "drummer",
      heading: "Leksjon 8: Bli venn med basstromma",
      blocks: [
        "Bass og basstromme skal låte som ett instrument. Still deg så du ser foten til trommisen.",
        {
          list: [
            "Spill bare sammen med basstromma i én hel runde. Ikke én tone til.",
            "Legg deg et hår bak slaget i slow blues, og midt på i shuffle. Aldri foran.",
            "Får du ikke med deg hva trommisen gjør, spiller du for mye.",
          ],
        },
        "Har du ingen trommis ennå, bruk [trommesidene](/learn/play/blues-drums) til å lære hva du skal lytte etter.",
      ],
    },
    {
      id: "turnaround",
      heading: "Leksjon 9: Turnaround og slutt",
      blocks: [
        "De to siste takter er skiltet som sier «én gang til». Denne klatrer rett opp i B7:",
        {
          table: {
            columns: ["Slag", "1", "2", "3", "4"],
            rows: [
              ["Takt 11", "E-streng 0", "E-streng 4", "A-streng 0", "A-streng 1"],
              ["Takt 12", "A-streng 2, la den stå", "·", "·", "·"],
            ],
          },
        },
        "Når låta skal slutte, spiller du takt 11 likt, og lander på E i stedet for B7. Se på den som synger. Slutten kommer med et nikk.",
      ],
    },
    {
      id: "plan",
      heading: "En plan for fire uker",
      blocks: [
        "Femten minutter om dagen slår to timer på søndag.",
        {
          table: {
            columns: ["Uke", "De første fem minuttene", "Resten"],
            rows: [
              ["1", "Stemme, holde, to fingre", "Grunntoner til backing track"],
              ["2", "Tone og stillhet", "Hele 12-bar uten å telle høyt"],
              ["3", "Shuffle på én akkord", "Walking over E7 og A7"],
              ["4", "Walking med ledetoner", "Tre runder med turnaround, og ta det opp"],
            ],
          },
        },
        "Etter fire uker er du klar for [din første jam](/learn/play/playing-blues-together). Bassister får alltid bli med.",
      ],
    },
    {
      id: "listen",
      heading: "Lytt til disse",
      blocks: [
        "Spill dem på noe med skikkelig bunn. På telefonen finnes ikke bassen.",
        {
          list: [
            "**Muddy Waters, «Hoochie Coochie Man»:** Willie Dixon på ståbass. Hør hvor mye pausen betyr.",
            "**Howlin' Wolf, «The Red Rooster»:** Dixon igjen, så sent og så tungt at det nesten stopper.",
            "**Albert King, «Born Under a Bad Sign»:** Donald «Duck» Dunn. Bassriffet er låta.",
            "**B.B. King, «The Thrill Is Gone»:** Jerry Jemmott viser hvor lite du trenger å spille.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Er bass lettere enn gitar?", a: "Det går fortere å bli til nytte på bass. Du kan spille en hel blues med tre toner etter noen dager. Å bli virkelig god tar like lang tid som på alt annet." },
    { q: "Kan jeg lære bass uten å kunne gitar?", a: "Ja. Bassen er et eget instrument, og mange av de beste begynte rett på den. Kan du gitar fra før, kjenner du igjen strengene, men du må lære å spille mindre." },
    { q: "Hvor lang tid tar det å lære ståbass?", a: "Regn med noen uker før tonen blir rund, og noen måneder før du treffer rent uten å lete. En lærer de første timene er vel anvendte penger, for feil håndstilling kan gi vondt i hånda." },
    { q: "Bør jeg spille med fingre eller plekter?", a: "Begge deler er lov. Fingrene gir den runde bluestonen de fleste er ute etter. Plekter gir mer klikk og passer til hardere bluesrock." },
  ],
};

export default body;
