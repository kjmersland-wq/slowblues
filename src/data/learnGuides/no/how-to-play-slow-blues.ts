import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues har få toner og ingen steder å gjemme seg. Derfor er det vanskelig, og derfor kan en nybegynner si noe sant med det den første kvelden. Fem ting teller: tid, anslag, bends, svar og stillhet.",
  sections: [
    {
      heading: "Tell riktig: den langsomme triolen",
      blocks: [
        "En rask shuffle hopper. En slow blues gynger. Hvert slag har tre små steg inni seg, og musikere skriver det som 12/8. Si dette sakte, og tramp på tallene:",
        "**EN**-og-a, **TO**-og-a, **TRE**-og-a, **FIRE**-og-a.",
        "Det er én takt. Ved 60 slag i minuttet varer den i fire sekunder, og du blir overrasket over hvor lenge fire sekunder er. Den vanligste feilen i slow blues er å bli nervøs og skynde seg. Øv med bare foten og stemmen før du tar opp instrumentet.",
        { tool: "counter" },
        "[Guiden om 12-bar](/guides/12-bar-blues) forklarer hvor akkordene kommer fra, hvis du vil ha kartet i tillegg til veien.",
      ],
    },
    {
      heading: "Spill sent, men ikke sakte",
      blocks: [
        "Hør hvordan [Jimmy Reed](artist:jimmy-reed) eller [Muddy Waters](artist:muddy-waters) ligger rett bak slaget, som om de lener seg tilbake i en stol. Takten går videre. De har bare ikke noe hastverk med å møte den.",
        "Prøv dette: la låta gå, og legg én tone nøyaktig på ENEREN i åtte takter. Legg så den samme tonen et hårstrå etter ENEREN i åtte takter. Den andre er feeling. Det er ikke magi, det er noen hundredels sekunder og en avslappet skulder.",
      ],
    },
    {
      heading: "Anslag: én tone, fem måter",
      blocks: [
        "Ta én tone og bli på den i et minutt. Spill den mykt, spill den hardt, la den stå, kutt den, få den til å skjelve. [B.B. King](artist:bb-king) kunne gå på scenen og vinne rommet med akkurat det.",
        {
          list: [
            "**Gitar:** slå nær halsen for varme og nær stolen for bitt. Prøv tommelen i stedet for plekter. Vibratoen kommer fra håndleddet, ikke fra fingertuppen.",
            "**Munnspill:** start tonen med et mykt «ha», så med et hardt «ka». Åpne og lukk hendene. Klangen lages i halsen og brystet, ikke i munnspillet.",
          ],
        },
      ],
    },
    {
      heading: "Pentatonskalaen: fem toner og en blå",
      blocks: [
        "Er pentatonskalaen viktig å lære? Ja. Skal du lære én skala i livet, er det denne. Fem toner, og nesten alt du har hørt av bluessolo bor der. I A er de A, C, D, E og G. I kurset spiller du [de samme fem trinnene på én streng i E](/learn/play/guitar). Her ligger de samlet under hånda.",
        { figure: "pentatonic" },
        "Den blå tonen ligger mellom D og E. Gå gjennom den, ikke flytt inn. Den skal svi litt og så slippe taket. Slik går du gjennom en 12-bar i A:",
        {
          steps: [
            { title: "Takt 1 til 4: vær hjemme", text: "Tre eller fire toner, og land på A." },
            { title: "Takt 5 og 6: akkorden blir D", text: "Samme boks, men hvil på D. Hør hvordan rommet skifter farge." },
            { title: "Takt 7 og 8: hjem igjen", text: "Tilbake til A. La det være stille en stund." },
            { title: "Takt 9 og 10: først E, så D", text: "Land på E når E7 kommer, og på D når D7 kommer." },
            { title: "Takt 11 og 12: rund av", text: "Finn A en siste gang, og gjør deg klar for neste runde." },
          ],
        },
        "Flytter du hele boksen opp til 12. bånd, spiller du i E. Samme fingre, ny toneart. Munnspillere har også skalaen: på et A-munnspill ligger den i E, og veien opp er 2 sug, 3 sug bendet en halv tone, 4 blås, 4 sug, 5 sug, 6 blås. Den blå tonen er 4 sug, bendet ned.",
      ],
    },
    {
      heading: "Bends: sikt før du skyver",
      blocks: [
        "En bend trenger et mål. Stopper den halvveis ved et uhell, låter det surt. Stopper den der fordi du ville det, er det blues. Forskjellen er at du hørte det inni deg først.",
        {
          steps: [
            { title: "Spill tonen du skal til", text: "På gitar: to bånd opp. På munnspill: syng den." },
            { title: "Gå tilbake og bend opp til den, eller ned til den", text: "Gitarstrenger går opp i tone, munnspilltunger går som regel ned." },
            { title: "Sammenlign", text: "Spill måltonen igjen. Var du der? Nesten er fint denne uka." },
            { title: "Hold den i to slag", text: "En bend du kan holde, er en bend du eier." },
          ],
        },
        "Bruk tre fingre sammen på gitaren: ringfingeren på strengen, to bak som hjelper til. [Bending-leksjonen](/learn/play/guitar) og [første bend på munnspill](/learn/play/harmonica) tar det helt fra begynnelsen.",
        { figure: "guitar-bend" },
        { figure: "harp-bend" },
      ],
    },
    {
      heading: "Fingerspill: tommelen er bandet",
      blocks: [
        "Legg bort plekteret en kveld. [Lightnin' Hopkins](artist:lightnin-hopkins) og [Big Bill Broonzy](artist:big-bill-broonzy) lot tommelen dunke på én dyp tone mens fingrene fortalte historien. Det låter som to personer. Det er én, med en sta tommel.",
        { figure: "fingerpicking" },
        "Begynn med tommelen alene i to minutter, til foten følger med av seg selv. Legg så til én finger. Stopper tommelen når fingeren kommer, går du for fort. Senere kan du la tommelen veksle mellom to basstrenger, slik [Mississippi John Hurt](artist:mississippi-john-hurt) gjorde. Munnspillere kan gjøre det samme med foten: den holder takten, munnen svarer.",
      ],
    },
    {
      heading: "Rop og svar",
      blocks: [
        "Bluesen er en samtale. Sangeren sier en linje, gitaren svarer. Det kommer fra arbeidssangene og fra kirken, der én stemme ropte og alle svarte.",
        {
          steps: [
            { title: "Syng eller nynn en linje over to takter", text: "Hva som helst. «I woke up this morning» har fungert før." },
            { title: "Svar på instrumentet i to takter", text: "Bruk rytmen i det du nettopp sang. Tre eller fire toner." },
            { title: "Syng linja en gang til", text: "Samme ord. Det er slik verset er bygd." },
            { title: "Svar på en annen måte", text: "Endre bare den siste tonen." },
            { title: "Syng poenget, og svar for siste gang", text: "Slutt på hjemmetonen, og la den stå." },
          ],
        },
        "Liker du ikke å synge? Nynn. Ingen hører på, og spillet ditt kommer til å puste på de riktige stedene.",
        { figure: "verse" },
      ],
    },
    {
      heading: "Stillheten",
      blocks: [
        "Her er en øvelse som gjør litt vondt: spill i én takt, vær stille i én takt, hele veien gjennom. Ikke fyll den. Lytt til bandet, rommet eller din egen fot. Etter noen runder merker du at folk venter på den neste tonen din. Det fikk du til ved å ikke spille.",
        "[Peter Green](artist:peter-green) var en mester i det. Det var [Otis Rush](artist:otis-rush) også. Sett på en av dem, og tell hvor lenge de venter.",
      ],
    },
    {
      heading: "Turnaround: veien tilbake til start",
      blocks: [
        "De to siste taktene i en 12-bar kalles turnaround. De sier: vi er ikke ferdige, bli sittende. [Robert Johnson](artist:robert-johnson) laget små mesterverk av dem.",
        { figure: "turnaround" },
        "Spill den så sakte at du kan telle høyt, og sørg for at B7 kommer akkurat på eneren. Munnspill: bli på hull 2 på sug i takt 11, og gå til hull 1 på sug i takt 12. Skal låta slutte, dropper du B7 og blir hjemme på E.",
      ],
    },
    {
      heading: "Spill det nå",
      blocks: [
        "Slow blues i E, 60 slag i minuttet. Gitar: bruk de fem tonene fra [Dine første bluestoner](/learn/play/guitar). Munnspill: A-munnspill, og hold deg nær hull 2 på sug.",
        { tool: "backing" },
        "Første runde: bare tell. Andre runde: én tone i hver takt. Tredje runde: spør og svar. Ta så en pause, og gjør det igjen i morgen.",
      ],
    },
  ],
  faq: [
    { q: "Hvilket tempo har slow blues?", a: "Vanligvis et sted mellom 40 og 70 slag i minuttet, telt i fire langsomme slag med tre små steg i hvert. Klarer du å si «en-og-a» rolig på hvert slag, er du omtrent riktig." },
    { q: "Hvilken skala brukes i slow blues?", a: "Begynn med mollpentaton, fem toner. Legg så til den senkede kvinten, som kalles blue note, og senere durtersen, som gjør det søtere. B.B. King blandet søtt og surt hele tida." },
    { q: "Hvilken slow blues bør jeg lære først?", a: "Velg en du er glad i, med tydelig 12-bar-form. «Five Long Years», «Sweet Little Angel» og «Stormy Monday» spilles på jammer over hele verden. La de ekstra akkordene i «Stormy Monday» vente." },
  ],
};

export default body;
