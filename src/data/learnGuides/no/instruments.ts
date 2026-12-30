import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Seks instrumenter bygde lyden av blues. Du trenger ett av dem, og det behøver ikke være dyrt. Her får du vite hva hvert av dem gjør, hva et brukbart førsteinstrument koster, og hva du bør se etter.",
  sections: [
    {
      heading: "Hvilket er ditt?",
      blocks: [
        "Velg lyden du alltid lytter etter. Når en bluesplate spiller, følger du gitaren til sangeren, munnspillet som gråter bak stemmen, eller bassen du kjenner i magen? Det svaret er verdt mer enn noen test. Instrumentet du er glad i, blir spilt på. Det fornuftige blir stående i et hjørne.",
        {
          table: {
            columns: ["Instrument", "Brukbar start koster", "Første låt etter", "Naboene"],
            rows: [
              ["[Munnspill](#harmonica)", "svært lite", "noen dager", "Ganske greit"],
              ["[Akustisk gitar](#acoustic-guitar)", "en del mer", "noen uker", "Greit"],
              ["[Elektrisk gitar](#electric-guitar)", "en del mer, med liten forsterker", "noen uker", "Lydløst med hodetelefoner"],
              ["[Bass](#bass)", "en del mer, med liten forsterker", "noen uker", "Lydløst med hodetelefoner"],
              ["[Piano](#piano-and-organ)", "en del mer, digitalt", "noen uker", "Lydløst med hodetelefoner"],
              ["[Trommer](#drums)", "en del mer", "noen uker", "Elektronisk sett, eller ta en prat"],
            ],
          },
        },
        "Alt dette går når du er 12, og det går når du er 80. Det som endrer seg, er størrelsen på instrumentet, tykkelsen på strengene og hvor lenge du sitter om gangen. Det har vi skrevet mer om i [Rimelige bluesinstrumenter for alle aldre](/learn/instruments/affordable-blues-instruments).",
      ],
    },
    {
      id: "acoustic-guitar",
      heading: "Akustisk gitar og resonator",
      blocks: [
        "Det er her den innspilte delta bluesen bor: én stemme, én gitar og en tommel som aldri stopper. [Charley Patton](artist:charley-patton) og [Robert Johnson](artist:robert-johnson) gjorde det på vanlige tregitarer. Mot slutten av 1920-årene kom resonatoren, en gitar med en metallkjegle inni, bygd for å høres i et bråkete rom før forsterkerne kom. [Son House](artist:son-house), [Bukka White](artist:bukka-white) og [Tampa Red](artist:tampa-red) gjorde det metalliske bjeffet til en del av bluesen.",
        "Derfor passer den til blues: Du er hele bandet selv. Tommelen er bass og trommer, og fingrene svarer sangeren. Ingen ledning, ingen forsterker.",
        {
          gear: [
            { id: "yamaha-f370", text: "En ærlig tregitar som holder stemmingen. Den rekker til hele kurset vårt." },
            { id: "yamaha-fg800", text: "Heltre lokk i gran, så den har mer klang å gi og blir bedre av å bli spilt på." },
            { id: "gretsch-honey-dipper", text: "Resonator med metallkropp og rund hals. Høy, lys og frekk, på den beste måten." },
          ],
        },
        {
          list: [
            "**Se etter:** strenger som ligger lavt nok til at du kan trykke dem ned uten smerte, særlig ved første bånd.",
            "**Vanlig feil:** å kjøpe en resonator med firkantet hals. Den er laget for å ligge flatt i fanget og kan ikke holdes som en vanlig gitar.",
            "**Kjøpstips:** betal en gitarreparatør for justering før du betaler mer for gitaren.",
          ],
        },
        "Les mer: [Resonator eller elektrisk til delta blues?](/learn/instruments/resonator-vs-electric-guitar-for-delta-blues)",
      ],
    },
    {
      id: "electric-guitar",
      heading: "Elektrisk gitar",
      blocks: [
        "Da folk flyttet nordover fra Mississippi til Chicago, var klubbene mer høylytte enn verandaene. [Muddy Waters](artist:muddy-waters) plugget i, [T-Bone Walker](artist:t-bone-walker) hadde alt vist hva en solo på én streng kunne si, og [B.B. King](artist:bb-king) lot én bendet tone gjøre jobben til ti.",
        "Derfor passer den til blues: Tynne strenger er lette å bende, tonene blir hengende i lufta, og du kan hviske. Den er også snillere mot såre fingertupper enn en akustisk.",
        {
          gear: [
            { id: "knoxville-electric", text: "En enkel gitar i Telecaster-stil med to single coil-mikrofoner. Mye gitar for pengene. Husk å sette av til en liten forsterker." },
            { id: "yamaha-pacifica-112", text: "Godt bygd, behagelig å holde, og dekker både de lyse og de tykke blueslydene." },
            { id: "epiphone-es335", text: "Den halvhule formen som B.B. King og Freddie King er kjent for. Stor kropp, varm stemme." },
          ],
        },
        {
          list: [
            "**Se etter:** en hals som ligger godt i hånda. Fargen kommer som nummer to, men en gitar du liker å se på, blir spilt mer på.",
            "**Vanlig feil:** en stor forsterker til et lite soverom. Fem til tjue watt er mer enn nok hjemme.",
            "**Kjøpstips:** en liten forsterker som [Boss Katana Mini](gear:boss-katana-mini) er blant de rimeligste og går på batterier.",
          ],
        },
        "Les mer: [Beste bluesgitar for nybegynnere](/learn/instruments/best-blues-guitar-for-beginners)",
      ],
    },
    {
      id: "harmonica",
      heading: "Munnspill",
      blocks: [
        "Munnspillet var billig, tålte juling og fikk plass i lomma, så det ble med overalt der bluesen dro. Det lille diatoniske munnspillet med ti hull var laget for folkeviser. Bluesfolk fant ut at spiller du det i «feil» toneart og drar tonene ned med munnen, så gråter det. [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) snakket gjennom det, og [Little Walter](artist:little-walter) holdt det tett mot en mikrofon og fikk det til å brøle.",
        "Derfor passer det til blues: Du puster gjennom det. Ingenting annet i bandet er så nær en stemme.",
        {
          gear: [
            { id: "hohner-special-20-a", text: "Tett, lettspilt og snilt mot leppene. Kjøp det i A til kurset vårt." },
            { id: "seydel-session-steel", text: "Stemmetunger av rustfritt stål, som varer lenge selv om du spiller hardt." },
            { id: "hohner-crossover-a", text: "Et Marine Band med lakkert kam av bambus. Svarer raskt og er godt å bende på." },
          ],
        },
        {
          list: [
            "**Se etter:** et diatonisk munnspill med ti hull i den dur-tonearten du trenger. Ikke tremolo og ikke kromatisk.",
            "**Vanlig feil:** et sett med tolv tonearter til samme pris som to gode. Utette munnspill er nesten umulige å bende på, og du kommer til å tro at det er din feil.",
            "**Kjøpstips:** kjøp ett godt først. Den neste tonearten kommer når du spiller med andre.",
          ],
        },
        "Les mer: [Slik velger du munnspill til blues](/learn/instruments/how-to-choose-a-blues-harmonica)",
      ],
    },
    {
      id: "bass",
      heading: "Bass",
      blocks: [
        "[Willie Dixon](artist:willie-dixon) sto bak kontrabassen i Chicago og skrev halve sangboka mens han holdt på. Den elektriske bassen tok over utover 1950-tallet, men jobben er den samme: gå fra akkord til akkord, så alle andre vet hvor hjemme er.",
        "Derfor passer den til blues: 12-bar-formen gjentar seg, så én god basslinje bærer en hel låt. Bassister er dessuten vanskelige å finne. Lær deg ti låter, så ringer folk.",
        {
          gear: [
            { id: "la-select-bass", text: "En enkel bass i Precision-stil. Én mikrofon, to knotter, vanskelig å gjøre feil." },
            { id: "squier-affinity-pj", text: "En ekstra mikrofon ved stolen gir deg en lysere lyd å velge i." },
            { id: "fender-player-ii-p", text: "Den ekte varen, for den som vet at bassen skal bli." },
          ],
        },
        {
          list: [
            "**Se etter:** en vekt du klarer å bære i to timer. Prøv den stående, med reim.",
            "**Vanlig feil:** å spille høyt på bass gjennom en gitarforsterker. Høyttaleren kan bli ødelagt. Bruk hodetelefoner eller bassforsterker.",
            "**Kjøpstips:** til mindre hender passer en short scale-bass godt, med mensur på rundt 76 cm i stedet for 86.",
          ],
        },
        "Klar for mer? [Lær å spille bluesbass](/learn/play/blues-bass) tar deg fra første tone, og [guiden til bass og bassforsterker](/learn/instruments/blues-bass-and-amp-guide) tar for seg ståbass, justering og alle innstillingene.",
      ],
    },
    {
      id: "drums",
      heading: "Trommer",
      blocks: [
        "Fred Below spilte trommer på mange av de store Chicago-platene fra 1950-tallet, og han svingte som en jazztrommis mens han gjorde det. Det er hemmeligheten med en bluesshuffle: den ruller, den marsjerer ikke.",
        "Derfor passer de til blues: Du trenger få trommer og mye lytting. Basstromme, skarptromme, hi-hat og én cymbal holder til alle låtene på en jamkveld.",
        {
          gear: [
            { id: "visiondrum-kit", text: "Elektronisk sett med mesh-skinn. Du hører det i hodetelefonene, familien hører tapping." },
            { id: "bdk-20-drum-kit", text: "Et komplett akustisk sett med cymbaler og krakk. Fint i øvelokalet. Bytt cymbalene først." },
            { id: "gretsch-catalina-jazz", text: "Små trommer med rund, gammeldags klang. Prisen gjelder bare trommene: stativer og cymbaler kommer i tillegg." },
          ],
        },
        {
          list: [
            "**Se etter:** en liten basstromme, 18 eller 20 tommer. Den passer til blues, små scener og små biler.",
            "**Vanlig feil:** å glemme gulvet. Pedalene dunker ned til naboen under selv på et elektronisk sett, så legg en tykk matte under.",
            "**Kjøpstips:** bruk hørselvern fra første dag, uansett alder. Hørselen vokser ikke ut igjen.",
          ],
        },
        "Klar for mer? [Lær å spille bluestrommer](/learn/play/blues-drums) begynner med første takt, og [guiden til trommesett](/learn/instruments/blues-drum-kit-guide) viser størrelser, skinn og stemming.",
      ],
    },
    {
      id: "piano-and-organ",
      heading: "Piano og orgel",
      blocks: [
        "Før gitaren tok plassen fremst på scenen, var pianoet ofte hele orkesteret i barrelhousen. [Otis Spann](artist:otis-spann) var ryggraden i bandet til Muddy Waters, og [Dr. John](artist:dr-john) bar videre måten de ruller tangentene på i New Orleans. Hammondorgelet kom fra kirken og ble igjen til de langsomme låtene.",
        "Derfor passer det til blues: Venstre hånd er bandet, høyre hånd er sangeren. Og tonene er allerede stemt når du setter deg.",
        {
          gear: [
            { id: "casio-cdp-s110", text: "88 tangenter med hammermekanikk i et slankt kabinett. Alt du trenger de første årene." },
            { id: "roland-fp-10", text: "Et trinn opp i hvordan tangentene kjennes under fingrene." },
            { id: "roland-fp-40", text: "Bedre høyttalere og flere lyder, til hjemmet og små scener." },
          ],
        },
        {
          list: [
            "**Se etter:** 88 vektede tangenter. Lette leketangenter lærer fingrene feil styrke.",
            "**Vanlig feil:** å betale for 500 lyder. Du trenger ett godt piano og en dag kanskje ett godt orgel.",
            "**Kjøpstips:** gamle pianoer blir ofte gitt bort. Betal en pianostemmer for å se på det før du betaler noen for å bære det.",
          ],
        },
        "Klar for mer? [Lær bluespiano og orgel](/learn/play/blues-piano-and-organ) begynner fra null, og [guiden til piano, orgel og keyboard](/learn/instruments/blues-piano-organ-keyboard-guide) hjelper deg å velge riktig.",
      ],
    },
    {
      heading: "Hvor går du videre?",
      blocks: [
        "Når instrumentet er i hendene dine, begynner de gratis kursene våre i [gitar](/learn/play/guitar) og [munnspill](/learn/play/harmonica) helt fra null, og [Dine første 12 uker](/learn/play/first-12-weeks) gjør dem om til en plan. Vil du heller lese om de gamle National-gitarene, Marine Band-munnspillene og tweed-forsterkerne først, ligger den historien i [bluesens gear-historie](/instruments), og produsentene har sin egen side under [Utstyr & Merker](/learn/gear).",
      ],
    },
  ],
  faq: [
    { q: "Hvilket bluesinstrument er lettest å lære?", a: "Munnspillet gir deg blueslyd raskest og koster minst, men å bende toner tar måneder. Bass er den korteste veien inn i et band. Gitar tar lengre tid i starten, og har flest lærere, leksjoner og låter." },
    { q: "Hvilke instrumenter er det i et bluesband?", a: "Som regel sang, én eller to gitarer, bass og trommer. Munnspill, piano og orgel er vanlig, og blåsere dukker opp i de større bandene. To personer er nok til å begynne." },
    { q: "Hvor mye bør jeg bruke på mitt første instrument?", a: "Lite, hvis det blir munnspill fra en kjent produsent. Til gitar tar du den billigste fra et merke med godt navn, og til elektrisk sparer du litt til en liten forsterker. Under det er instrumentene ofte vanskelige å stemme og vanskelige å spille på, og det er verre enn dyrt." },
  ],
};

export default body;
