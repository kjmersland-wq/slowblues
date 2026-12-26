import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Bluesen ble skapt av folk med svært lite penger, på det de fikk tak i. Du trenger ikke sette deg i gjeld for å være med. Her er hele budsjetter, en sjekkliste for brukte instrumenter, og hva som passer for små hender, store hender og slitne hender.",
  sections: [
    {
      heading: "Tre budsjetter som fungerer",
      blocks: [
        {
          list: [
            "**Det minste budsjettet: munnspill.** Ett [Hohner Special 20](gear:hohner-special-20-a), et glass vann og [det gratis kurset vårt](/learn/play/harmonica). Da har du alt. Ingenting annet i musikken er så billig.",
            "**Det midterste: akustisk gitar.** En [Yamaha F370](gear:yamaha-f370), en gratis stemmeapp, noen plekter og et ekstra strengesett.",
            "**Det største av de tre: elektrisk gitar.** En [Harley Benton TE-52](gear:harley-benton-te52), en [Boss Katana Mini](gear:boss-katana-mini), en kabel og en reim. Bass kommer omtrent på det samme med en [PB-50](gear:harley-benton-pb50).",
          ],
        },
        "Er det mer på boka? Bruk rundt tre fjerdedeler på instrumentet, og spar resten til en justering og to eller tre timer med et levende menneske. En time med en god lærer sparer deg for måneder med en dårlig vane.",
      ],
    },
    {
      heading: "Brukt er bra",
      blocks: [
        "Gitarer blir ikke sure som melk. Verden er full av instrumenter som ble kjøpt i januar og glemt før påske, og mange av dem koster halvparten av nypris. Se på Finn.no, i musikkbutikker med brukthjørne, og spør på jobben. Noen har en under senga.",
        {
          steps: [
            { title: "Se på halsen", text: "Sikt langs den. En svak bue kan justeres, en vridning kan ikke." },
            { title: "Sjekk skjøtene", text: "Sprekker der halsen møter kroppen, eller en stol som løsner fra lokket på en akustisk, er dyrt. Riper er bare historie." },
            { title: "Spill eller bank på hver tone", text: "Alle bånd, alle strenger. Ta med noen som spiller hvis du ikke gjør det selv." },
            { title: "Plugg den i", text: "Vri på alle knottene og rikk på kabelen. Be om å få høre den gjennom forsterkeren til selgeren." },
            { title: "Regn med det ekstra", text: "Nye strenger, og som regel en justering. Da vet du hva prisen egentlig er." },
            { title: "Sjekk at selgeren eier den", text: "Spør etter kvittering eller historien. Er prisen for god og historien for kort, så gå." },
          ],
        },
        "Det eneste du bør kjøpe nytt, er munnspill, av grunner du kan gjette.",
        "Å låne er enda billigere. Spør kulturskolen, skolekorpset, biblioteket eller den lokale bluesklubben. Mange har instrumenter som gjerne vil ut.",
      ],
    },
    {
      heading: "Bluesinstrumenter for barn og ungdom",
      blocks: [
        {
          list: [
            "**Under ca. 11 år:** en trekvart gitar, en short scale-bass eller et munnspill. La dem holde i det før du kjøper.",
            "**Fra ca. 12 år:** de fleste klarer elektrisk gitar og bass i full størrelse. Smal hals og tynne strenger hjelper mer enn liten kropp.",
            "**La dem velge fargen.** Helt ærlig. En rød gitar blir spilt på. En fornuftig brun en blir støvete.",
            "**Det er lov å bråke.** Bli enige om en time da det er lov, og bruk hodetelefoner resten av tida. Hold volumet nede i hodetelefonene også.",
            "**Til foreldre:** si «spill noe for meg» i stedet for «har du øvd?». Det er samme spørsmål, og bare det ene virker.",
          ],
        },
      ],
    },
    {
      heading: "Når hendene ikke er som før",
      blocks: [
        {
          list: [
            "**Tynne strenger og lav strengehøyde.** Et 9-sett på en elektrisk krever lite kraft.",
            "**Slide i åpen stemming.** Én finger med et glassrør kan spille en hel akkord. [Elmore James](artist:elmore-james) bygde et liv på det.",
            "**Munnspill** krever ingenting av knær, rygg eller fingertupper.",
            "**Digitalt piano** krever ikke at du trykker mot stål, og du kan skru opp lyden hvis hørselen ikke er helt på topp.",
            "**Ti minutter to ganger** er bedre enn tjue minutter én gang. Varm hendene i varmt vann først. Gjør det vondt, så stopp, og spør lege eller fysioterapeut hvis smertene ikke gir seg.",
          ],
        },
      ],
    },
    {
      heading: "Her skal du ikke spare",
      blocks: [
        {
          list: [
            "**Stemming.** Et instrument som ikke holder stemmingen, får deg til å låte dårlig når du spiller bra.",
            "**Justeringen.** En billig gitar som er godt justert, slår en dyrere som ikke er det.",
            "**Ørene dine.** Ørepropper laget for musikk koster mindre enn en middag ute.",
          ],
        },
        "Og smiler noen av den billige gitaren din, så fortell dem om [Hound Dog Taylor](artist:hound-dog-taylor). Han kjøpte en billig japansk gitar, plugget den i en forsterker med sprukne høyttalere, og folk danser fortsatt.",
      ],
    },
  ],
  faq: [
    { q: "Hva er det billigste instrumentet til ekte blues?", a: "Et godt munnspill i riktig toneart. Andreplassen går til din egen stemme og en fot mot gulvet." },
    { q: "Er startpakker verdt det?", a: "Noen ganger. Se på gitaren først, og regn resten som bonus. Står det ikke hvilken gitar som er i pakka, så velg noe annet." },
    { q: "Er det smartere å leie?", a: "For trommer, piano og barn som vokser, ofte ja. Spør om noe av leien trekkes fra hvis du bestemmer deg for å kjøpe." },
  ],
};

export default body;
