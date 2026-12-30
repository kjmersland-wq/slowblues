import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Piano, orgel eller begge deler i ett? Hvor mange tangenter, hvilken forsterker, og hva gjør alle de spakene? Her er det du trenger for å kjøpe riktig og stille inn en ekte blueslyd.",
  sections: [
    {
      id: "choose",
      heading: "Hva vil du spille?",
      blocks: [
        {
          table: {
            columns: ["", "Digitalpiano", "Orgel eller «klon»", "Scenekeyboard"],
            rows: [
              ["Tangenter", "88, tunge, med hammere", "61, lette, raske", "61 til 88, midt imellom"],
              ["Styrker", "Pianofølelse, øving hjemme", "Hammond-lyd og Leslie", "Alt i én boks på jobb"],
              ["Svakhet", "Orgeltriks går tregt", "Dårlig til pianostykker", "Dyrere, flere menyer"],
              ["Passer til", "Deg som vil bli pianist", "Deg som drømmer om B-3", "Deg som spiller i band"],
            ],
          },
        },
        "Er du i tvil, velg digitalpiano. Fingre som er vant til tunge tangenter, klarer lette. Omvendt er vondt.",
      ],
    },
    {
      id: "piano",
      heading: "Piano til hjemmet",
      blocks: [
        "Se etter 88 vektede tangenter, pedalinngang og hodetelefonutgang. Antall lyder betyr nesten ingenting. Du kommer til å bruke tre.",
        {
          gear: [
            { id: "casio-cdp-s110", text: "88 tangenter med hammermekanikk i et slankt kabinett. Alt du trenger de første årene." },
            { id: "roland-fp-10", text: "Et trinn opp i hvordan tangentene kjennes under fingrene." },
            { id: "roland-fp-40", text: "Bedre høyttalere og flere lyder, til hjemmet og små scener." },
          ],
        },
        "**Har du et gammelt akustisk piano?** Få det stemt én eller to ganger i året, og hold det unna varmeovn, yttervegg og sol. Litt slitt klang er ikke en feil i blues. Det er en egenskap.",
      ],
    },
    {
      id: "organ",
      heading: "Orgellyden",
      blocks: [
        { photo: "hammond-b3", caption: "Hammond B-3 fra 1958, på musikkinstrumentmuseet i Phoenix. En slik veier godt over hundre kilo. Det er derfor «kloner» finnes." },
        "Hammond bygde B-3 fra 1955 til 1974. Inni snurrer 96 små metallhjul foran magneter, og drawbarene blander dem. Ved siden av står en Leslie, en kasse der lyden bokstavelig talt går rundt. I dag får du det i noe du kan bære under armen.",
        {
          gear: [
            { id: "yamaha-reface-yc", text: "37 små tangenter, ni drawbarer, roterende høyttalereffekt og innebygde høyttalere. Går på batteri. Et leketøy som ikke er et leketøy." },
            { id: "nord-electro-7-61", text: "Orgel med ekte drawbarer, piano og flere lyder i samme lette kasse. Laget for folk som spiller ute." },
            { id: "crumar-mojo", text: "Bygd som et ekte tonehjulorgel, med orgeltangenter og drawbarer. Bare ni kilo." },
          ],
        },
      ],
    },
    {
      id: "drawbars",
      heading: "Still inn orgelet",
      blocks: [
        { figure: "drawbars" },
        {
          steps: [
            { title: "Begynn med 888000000", text: "Tre første drawbarer helt ut, resten inne." },
            { title: "Skru på percussion", text: "Tredje harmoniske, kort og myk. Det gir ploppet foran hver tone." },
            { title: "Vibrato/chorus", text: "Av for tydelig lyd, C-3 for den store, varme." },
            { title: "Leslie", text: "Sakte først. Rask bare når det skal løfte seg." },
            { title: "Vreng", text: "Litt. Det skal knurre når pedalen er i gulvet, ikke hele tida." },
          ],
        },
        "**Uten Leslie-effekt på instrumentet?** Se etter «rotary» i menyen eller på forsterkeren. Bruk sakte innstilling og lite av den.",
      ],
    },
    {
      id: "sound",
      heading: "Still inn pianolyden",
      blocks: [
        {
          table: {
            columns: ["Følelse", "Lyd", "Innstilling"],
            rows: [
              ["Chicago", "Akustisk piano, gjerne «upright»", "Ta bort litt bass, løft mellomtonen, lite klang"],
              ["Soul og slow", "Elektrisk piano", "Sakte tremolo, litt vreng"],
              ["Balladen", "Flygel", "Romklang, og spill svakt"],
              ["Boogie", "Piano med hard anslagskurve", "Ingen klang, tydelig diskant"],
            ],
          },
        },
        "Finn «touch» eller «velocity» i menyen. Spiller du svakt og alt låter dødt, velg lettere. Hyler alt, velg tyngre. Det tar ett minutt og forandrer instrumentet.",
      ],
    },
    {
      id: "setup",
      heading: "Sett det opp riktig",
      blocks: [
        {
          list: [
            "**Høyden:** underarmene skal ligge vannrett når fingrene hviler på tangentene.",
            "**Stående:** samme regel. Ikke bøy håndleddene oppover for å nå.",
            "**Orgel og piano sammen:** orgelet øverst, litt på skrå mot deg.",
            "**Pedalen:** legg den på en gummimatte eller teip den fast. Ellers rømmer den i takt fem.",
            "**Gjør pedalen feil vei?** Slå av instrumentet, sett pedalen i, og slå på igjen uten å trå på den.",
          ],
        },
        {
          gear: [
            { id: "keyboard-stand", text: "X-stativ som kan legges sammen. Still det i riktig høyde og merk hullet med tape." },
            { id: "sustain-pedal", text: "En pedal med pianofølelse. De små firkantene som følger med, sklir alltid bort." },
          ],
        },
      ],
    },
    {
      id: "amps",
      heading: "Forsterker til tangenter",
      blocks: [
        "Ikke bruk gitarforsterker til piano. Den er laget for å farge lyden, og gjør pianoet grumsete. Til orgel kan det derimot låte fantastisk.",
        {
          gear: [
            { id: "dka-80-amp", text: "80 watt, 10 tommers høyttaler og Bluetooth. Til hjemmet og små øvinger." },
            { id: "vox-vx50-kb", text: "50 watt med tre kanaler og mikrofoninngang i en kasse du bærer i én hånd." },
            { id: "roland-kc-400", text: "150 watt, 12 tommers høyttaler og fire kanaler. Holder følge med en trommeslager." },
          ],
        },
        "Skal du spille gjennom et lydanlegg, trenger du bare en liten forsterker som egen monitor, eller ingen i det hele tatt.",
      ],
    },
    {
      id: "connect",
      heading: "Kople til",
      blocks: [
        {
          steps: [
            { title: "Mono eller stereo", text: "Har du bare én kabel, sett den i utgangen merket L/MONO. Bruker du R, mister du halve pianoet." },
            { title: "Til forsterker", text: "Vanlig jackkabel, helst under seks meter." },
            { title: "Til lydanlegg", text: "Jackkabel til DI-boks, og mikrofonkabel derfra til mikseren. Da slipper du brum." },
            { title: "Volum", text: "Rundt tre fjerdedeler på instrumentet, og resten på forsterkeren." },
            { title: "Rekkefølge", text: "Skru på instrumentet først og forsterkeren sist. Av i motsatt rekkefølge." },
          ],
        },
        {
          gear: [
            { id: "behringer-di100", text: "DI-boksen som ligger i halvparten av alle kabelkofferter i verden." },
          ],
        },
        "[Sceneguiden](/learn/instruments/blues-band-stage-setup) viser hele bandet koplet sammen.",
      ],
    },
    {
      id: "used",
      heading: "Kjøper du brukt?",
      blocks: [
        {
          list: [
            "Trykk ned hver eneste tangent, svakt og hardt. Alle skal svare likt.",
            "Dra i alle drawbarer og vri på alle knapper mens det lyder. Hør etter knitring.",
            "Sjekk at strømforsyningen følger med. Den er ofte det som mangler.",
            "Ekte Hammond: spør når den sist fikk olje, og ta med tre sterke venner.",
          ],
        },
        "Klar? [Lær bluespiano og orgel](/learn/play/blues-piano-and-organ) begynner med to fingre.",
      ],
    },
  ],
  faq: [
    { q: "Hvor mange tangenter trenger jeg til blues?", a: "88 hvis du vil lære piano, 61 hvis du vil spille orgel eller stå på en liten scene. Med færre enn 49 går du fort tom for plass til venstrehånda." },
    { q: "Må tangentene være vektede?", a: "Til piano ja, helst med hammermekanikk. Til orgel nei. Orgelspill bygger på raske, lette tangenter." },
    { q: "Hva er en Leslie?", a: "En høyttalerkasse der horn og trommel roterer, så lyden svever rundt i rommet. De fleste moderne orgler har en digital utgave innebygd." },
    { q: "Kan jeg bruke gitarforsterker til keyboard?", a: "Til orgel kan det være nydelig. Til piano blir det grumsete. En keyboardforsterker eller en aktiv høyttaler er riktig verktøy." },
  ],
};

export default body;
