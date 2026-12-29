import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues krever ingen dyr gitar. Den krever en tone som kan bli hengende i lufta en stund. Her er seks gitarer i Strat-, Tele-, Les Paul- og 335-form, alle under 500 euro nye da vi sjekket hos Gear4music sent i 2026.",
  sections: [
    {
      heading: "Dette krever slow blues av gitaren",
      blocks: [
        "I sakte tempo er det ingen steder å gjemme seg. Du spiller færre toner, og hver av dem må bære mer.",
        {
          list: [
            "**En lang tone.** Slå an én på 3. streng rundt 9. bånd og tell. Dør den før du er kommet til fire, prøv en annen gitar.",
            "**Lette bends.** Du kommer til å dytte på strengene i hver eneste frase. Et 9- eller 10-sett og en glatt hals sparer fingrene.",
            "**En god halsmikrofon.** Der bor den runde, varme stemmen. Prøv den før du prøver den ved broen.",
            "**Stemming som holder.** Bend hardt ti ganger og sjekk. I en langsom låt har alle tid til å høre det.",
          ],
        },
      ],
    },
    {
      heading: "Fire former, fire stemmer",
      blocks: [
        {
          table: {
            columns: ["Form", "Stemme", "Hør på", "Tenk på"],
            rows: [
              [
                "Stratocaster",
                "Klar og glassaktig, med mellomlyder",
                "[Buddy Guy](artist:buddy-guy)",
                "Vippebroen kan gli ut av stemming. La armen ligge i kassa til å begynne med.",
              ],
              [
                "Telecaster",
                "Tørr og direkte",
                "[Albert Collins](artist:albert-collins)",
                "Den dekker ikke over en slurvete finger.",
              ],
              [
                "Les Paul",
                "Tykke, lange toner",
                "[Freddie King](artist:freddie-king) i starten, med en Goldtop fra 1954",
                "Ofte tyngre på skulderen.",
              ],
              [
                "335, halvhul",
                "Varm og luftig",
                "[Freddie King](artist:freddie-king) senere, med en ES-345",
                "Stor kropp. Den kan hyle hvis du står tett på en høy forsterker.",
              ],
            ],
          },
        },
        "De to første har litt lengre strenger, rundt 648 millimeter mot 628. Derfor kjennes Fender-formene en anelse stivere og Gibson-formene en anelse mykere.",
      ],
    },
    {
      heading: "Seks gitarer under 500 euro",
      blocks: [
        {
          gear: [
            { id: "la-select-electric", text: "Tre single coils og den klassiske formen for en liten penge. Begynn på halsmikrofonen og skru tonen litt ned." },
            { id: "knoxville-electric", text: "To single coils, kropp i poppel og fast bro. Den letteste her å holde stemt." },
            { id: "epiphone-lp-special", text: "To P-90-mikrofoner: fetere enn en Strat, røffere enn en humbucker. Mye gammel blues bor akkurat der." },
            { id: "epiphone-es339", text: "Den dyreste av de seks. To humbuckere og formen til ES-335, bare litt mindre og lettere, så den ligger godt i sofaen også. Førstevalget vårt til slow blues i denne prisen." },
            { id: "yamaha-pacifica-112", text: "To single coils og en humbucker. Den du kjøper når du ennå ikke vet hva slags gitarist du er." },
            { id: "squier-cv60-strat", text: "Tre alnico single coils og bro i gammel stil, for deg som alt vet at det må være en Strat." },
          ],
        },
        "Prisene flytter seg og er ulike fra land til land, så sjekk dagens pris før du forelsker deg.",
      ],
    },
    {
      heading: "Hvilken er din?",
      blocks: [
        {
          list: [
            "**Du vil ha én varm gitar til slow blues:** ES-339.",
            "**Du vil ha minst mulig styr:** Knoxville.",
            "**Du vil spille litt av hvert:** Pacifica.",
            "**Du skal kjøpe forsterker også:** LA Select eller Knoxville, og bruk resten på [forsterkeren](/learn/instruments/blues-amp-buying-guide).",
          ],
        },
        "Klarer du ikke å velge mellom de to Fender-formene? Vi har satt [Telecaster og Stratocaster](/learn/instruments/telecaster-vs-stratocaster-for-blues) side om side.",
      ],
    },
    {
      heading: "Her sparer de billige",
      blocks: [
        "En gitar i denne prisen er stort sett bygd av maskiner, og det går helt fint. Det de sparer på, merkes gjerne i det små: stemmeskruer, sadel, båndender og hvor nøye den er justert. Alt det kan rettes senere. En vridd hals kan ikke det, så [sjekk halsen først](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
    {
      heading: "Få en billig gitar til å synge",
      blocks: [
        {
          steps: [
            { title: "Få den justert", text: "En reparatør stiller hals, strengehøyde og intonasjon. Bedre kan du ikke bruke pengene på en billig gitar." },
            { title: "Sett på nye strenger", text: "Et nytt [10-sett](gear:daddario-exl110) vekker en gitar som har hengt på en butikkvegg." },
            { title: "Skru volumet ned til 7", text: "Da har du noe å gå på når soloen kommer." },
            { title: "Spill én runde med fem toner", text: "La resten stå tomt. [Slik spiller du slow blues](/learn/play/how-to-play-slow-blues) viser deg hvordan." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Er en skikkelig billig gitar god nok til blues?", a: "Ja, både til å lære på og til å spille ute med. LA Select og Knoxville her er Gear4musics egne merker, så du får ikke prøvd en i en hvilken som helst butikk. Bruk returfristen til å sjekke hals, bånd og stemming skikkelig." },
    { q: "Hvilke mikrofoner er best til slow blues?", a: "De som får deg til å spille færre toner. Humbuckere og P-90 gir en tykkere tone, single coils en klarere. Til slow blues begynner du med mikrofonen ved halsen." },
    { q: "Får jeg en ekte Fender eller Gibson for 500 euro?", a: "Ny, neppe. Brukt, av og til en Fender. Squier hører til Fender og Epiphone til Gibson, og gitarene deres følger de samme formene." },
  ],
};

export default body;
