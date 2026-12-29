import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Gitaren er bare halve handlelista. Den andre halvparten er liten, billig og lett å glemme til butikken har stengt. Her er det du trenger til blues, det som kan vente, og det du kan låne.",
  sections: [
    {
      heading: "Hele lista",
      blocks: [
        {
          table: {
            columns: ["Hva", "Trenger du det?", "Hvorfor"],
            rows: [
              [
                "Gitar",
                "Ja",
                "Se [seks gitarer under 500 euro](/learn/instruments/best-guitars-for-slow-blues-under-500)",
              ],
              ["Stemmeapparat", "Ja", "En gratis app holder. En klype virker når det er bråk i rommet."],
              ["Kabel", "Bare til elektrisk", "Tre meter er nok hjemme"],
              ["Øvingsforsterker", "Bare til elektrisk", "Liten, med hodetelefonutgang"],
              ["Plekter", "Ja", "Kjøp en neve. De forsvinner."],
              ["Ekstra strenger", "Ja", "Det ryker alltid en på en søndag"],
              ["Reim", "Ja, hvis du står", "Og den holder gitaren rolig når du sitter"],
              ["Slide", "Fra leksjon seks", "Glass er mykere, metall er lysere"],
              ["Capo", "Kan vente", "Grei å ha når du synger"],
            ],
          },
        },
      ],
    },
    {
      heading: "Småtingene vi ville kjøpt",
      blocks: [
        {
          gear: [
            { id: "korg-pitchclip-2", text: "Klypes på hodet og kjenner tonen gjennom treverket, så den bryr seg ikke om at TV-en står på." },
            { id: "daddario-exl110", text: "Nikkelstrenger fra 10 til 46. Et vanlig sett, tynt nok til å bende og tykt nok til å gi noe tilbake." },
            { id: "dunlop-tortex-088", text: "Tolv plekter på 0,88 mm. Stive nok til enkelttoner, myke nok til en shuffle." },
            { id: "boss-cable-3m", text: "Tre meter med rett plugg i begge ender. Ikke spennende, og det er hele poenget." },
          ],
        },
      ],
    },
    {
      heading: "Den første forsterkeren",
      blocks: [
        "Hjemme trenger du lite effekt og en hodetelefonutgang. [Boss Katana Mini](gear:boss-katana-mini) går på batteri og har begge deler. Vil du heller ha et ekte rør, se på [Marshall DSL5CR](gear:marshall-dsl5cr). Den koster mer, kan skrus ned til en halv watt og har hodetelefonutgang den også. Resten står i [guiden til bluesforsterkere](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Strenger: hvilke til blues?",
      blocks: [
        {
          list: [
            "**Elektrisk:** et 9-sett er lettest å bende, 10 gir litt mer å ta tak i. Begge er fine til blues.",
            "**Akustisk:** be om tynne strenger. De er snillere mens fingertuppene får et nytt lag.",
            "**Slide:** gå ett hakk tykkere, så glasset ikke dytter strengen ned på båndene.",
            "**Bytt dem** når de kjennes ru eller ikke vil holde stemmingen. Spiller du hver dag, blir det annenhver måned eller så.",
          ],
        },
      ],
    },
    {
      heading: "Trenger du capo?",
      blocks: [
        "Ikke til å begynne med. Kurset vårt går i E, med åpne strenger, og trenger ingenting på halsen. Capoen kommer inn når du synger og tonearten ikke passer stemmen: du beholder de lette grepene og flytter alt oppover. [Albert Collins](artist:albert-collins) brukte en høyt oppe på halsen, og ingen kalte det juks. [Dunlop Trigger Fly](gear:dunlop-trigger-fly) passer både på elektrisk og akustisk.",
      ],
    },
    {
      heading: "Dette kan vente",
      blocks: [
        {
          list: [
            "**Pedaler.** Spill noen måneder først. Les så om [romklang og overdrive](/learn/instruments/blues-amp-buying-guide#pedals).",
            "**Gitar nummer to.** Du kommer til å ville ha en. Vent likevel.",
            "**Hard kasse.** En polstret bag holder til du begynner å reise.",
            "**Looper.** Veldig moro når du klarer å holde takten, og et speil som aldri lyver.",
          ],
        },
      ],
    },
    {
      heading: "Spiller du heller munnspill?",
      blocks: [
        "Da er lista på én linje: et diatonisk munnspill i A. Det passer til hele [munnspillkurset](/learn/play/harmonica) vårt. [Hohner Special 20](gear:hohner-special-20-a) er et trygt sted å begynne.",
      ],
    },
    {
      heading: "Før den første kvelden",
      blocks: [
        {
          steps: [
            { title: "Stem gitaren", text: "Bruk klypa, eller tonene på [gitarsiden vår](/learn/instruments/best-blues-guitar-for-beginners)." },
            { title: "Skru ned forsterkeren før du plugger i", text: "Ørene og naboen takker deg." },
            { title: "La gitaren stå framme", text: "På et stativ eller en krok, ikke i bagen under senga. En gitar du ser, blir spilt på." },
            { title: "Åpne leksjon én", text: "[Gitarkurset](/learn/play/guitar) er gratis og begynner helt fra null." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Hva trenger en nybegynner for å spille bluesgitar?", a: "En gitar som holder stemmingen, stemmeapparat, noen plekter og ekstra strenger. Til elektrisk trenger du også en liten forsterker og en kabel. Alt annet kan vente." },
    { q: "Er startpakker en god idé?", a: "Noen er det. Se først på hvilken gitar som ligger i. Står det ikke på esken, velger du delene selv. Med lista over tar det ti minutter." },
    { q: "Kan jeg spille elektrisk gitar uten forsterker?", a: "Noen kvelder, ja, i et stille rom. Men da hører du ikke hva hånda gjør med tonen, og i blues er det halve leksjonen." },
  ],
};

export default body;
