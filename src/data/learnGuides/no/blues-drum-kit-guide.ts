import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Et bluessett er lite, varmt og lett å bære. Her er hva du bør kjøpe, hvordan du setter det opp til kroppen din, og hvordan du stemmer trommene så de synger i stedet for å dunke.",
  sections: [
    {
      id: "choose",
      heading: "Akustisk eller elektronisk?",
      blocks: [
        {
          table: {
            columns: ["", "Akustisk", "Elektronisk"],
            rows: [
              ["Lyd", "Levende, men alltid høy", "Hodetelefoner, og ro i huset"],
              ["Plass", "To ganger to meter", "Et hjørne"],
              ["Følelse", "Ekte skinn og cymbaler", "Nettingskinn kommer nær, cymbaler av gummi gjør det ikke helt"],
              ["Band", "Klar for scenen", "Trenger lydanlegg eller forsterker"],
              ["Naboen", "Må like blues", "Merker bare tråkking i gulvet"],
            ],
          },
        },
        "Bor du i leilighet, velg elektronisk hjemme, og bruk det akustiske settet i øvingsrommet. Mange øvingsrom har et sett stående.",
      ],
    },
    {
      id: "parts",
      heading: "Hva trenger du til blues?",
      blocks: [
        { photo: "ludwig-kit", caption: "Fire trommer og noen få cymbaler. Mer trenger du ikke. Legg merke til teppet under, og putene inni basstromma." },
        {
          list: [
            "**Basstromme:** 18 til 22 tommer. Liten gir varm «bom», stor gir mer trykk.",
            "**Skarptromme:** 14 tommer. Den viktigste tromma du eier.",
            "**Én tam og én gulvtam:** 12 og 14 eller 16 tommer.",
            "**Hi-hat:** 14 tommer, tynn og mørk framfor lys og skarp.",
            "**Ride:** 20 til 22 tommer. Det er her shufflen bor.",
            "**Krakk, to stativer, pedal.** Krakken er det eneste stedet du aldri skal spare.",
          ],
        },
      ],
    },
    {
      id: "kits",
      heading: "Velg trommesett",
      blocks: [
        "Hjemme, med hodetelefoner:",
        {
          gear: [
            { id: "visiondrum-kit", text: "Nettingskinn som gir seg under stikka. Et godt første år til en liten pris." },
            { id: "roland-td-02k", text: "Stillegående og solid. Lar deg øve med metronom og egne låter i ørene." },
          ],
        },
        "Akustisk:",
        {
          gear: [
            { id: "bdk-20-drum-kit", text: "Komplett med cymbaler og krakk. Fint i øvelokalet. Bytt cymbalene først." },
            { id: "ludwig-breakbeats", text: "Små trommer med stor lyd, laget for trange scener og små biler. Cymbaler kommer i tillegg." },
            { id: "gretsch-catalina-jazz", text: "Rund, gammeldags klang som passer slow blues perfekt. Stativer og cymbaler kommer i tillegg." },
          ],
        },
      ],
    },
    {
      id: "snare",
      heading: "Skarptromme og cymbaler",
      blocks: [
        "Har du et enkelt sett, er dette de to beste stedene å bruke penger. En god skarptromme og en god ride får alt annet til å låte dyrere.",
        {
          gear: [
            { id: "ludwig-supralite", text: "Stål, 14 x 6,5 tommer. Svarer raskt og tåler hard bruk." },
            { id: "ludwig-supraphonic", text: "Skarptromma du har hørt på utallige plater. Et kjøp for livet." },
          ],
        },
        "Cymbaler:",
        {
          gear: [
            { id: "meinl-hcs-set", text: "Hi-hat og crash-ride i ett. Ærlig start." },
            { id: "zildjian-planet-z-set", text: "Et helt sett som er et klart steg opp fra det som følger med billige trommer." },
            { id: "zildjian-k-sweet-ride", text: "21 tommer, mørk og tydelig. Spill shuffle på den i ti minutter, så skjønner du prisen." },
          ],
        },
      ],
    },
    {
      id: "setup",
      heading: "Sett opp settet til kroppen din",
      blocks: [
        { figure: "drum-kit" },
        "Begynn med krakken, og bygg settet rundt deg. Aldri omvendt.",
        {
          steps: [
            { title: "Krakken", text: "Lårene skal peke litt nedover. Sett føttene på gulvet der de lander av seg selv." },
            { title: "Pedalene", text: "Flytt basstromma og hi-haten til føttene, ikke føttene til pedalene." },
            { title: "Skarptromma", text: "Mellom knærne, rundt fem centimeter over låret. Den kan helle svakt mot deg." },
            { title: "Hi-haten", text: "Så høyt at venstrehånda slår fritt på skarpen under høyre arm." },
            { title: "Tammene", text: "Lett helling mot deg. Bratte tammer gir harde slag og ødelagte skinn." },
            { title: "Rida", text: "Så nær at albuen henger ned når du spiller. Verker skulderen, står den for langt unna." },
            { title: "Teppet", text: "Legg et teppe under, og merk av med tape hvor alt står. Da er du ferdig på fem minutter neste gang." },
          ],
        },
        "Er du venstrehendt, speil hele oppsettet.",
      ],
    },
    {
      id: "tuning",
      heading: "Stem trommene",
      blocks: [
        "Trommer skal stemmes, akkurat som gitarer. Du trenger en trommenøkkel og ti rolige minutter per tromme.",
        {
          steps: [
            { title: "Legg på skinnet", text: "Tørk av kanten. Skru alle skruene til med fingrene, så langt du får." },
            { title: "Gå i kryss", text: "Kvart omdreining på én skrue, så den rett overfor. Fortsett til rynkene er borte." },
            { title: "Bank ved hver skrue", text: "Et par centimeter inn fra kanten. Alle skal ha samme tone. Skru den lave opp." },
            { title: "Undersida", text: "På tammene omtrent samme tone som oversida. På skarpen litt høyere." },
            { title: "Lytt på avstand", text: "Den som sitter bak, hører mest klikk. Be noen andre slå, og gå ut i rommet." },
          ],
        },
        "**Basstromma:** stram til rynkene forsvinner, og så omtrent en halv omdreining til. Legg et sammenrullet håndkle lett inntil begge skinnene. Da får du bom i stedet for boooom.",
        "**Seiden under skarpen:** stram til den svarer på svake slag, ikke mer. For stram seide kveler tromma.",
        "**Rasler det når bassen spiller?** Det gjør det hos alle. Løsne de to skruene ved siden av seiden litt.",
        {
          gear: [
            { id: "remo-ambassador-14", text: "Hvitt, ru skinn til skarpen. Dette må du ha hvis du vil bruke visper." },
          ],
        },
      ],
    },
    {
      id: "damping",
      heading: "Demp smart",
      blocks: [
        "Prøv å stemme på nytt før du demper. Trenger du det likevel, hold deg til lite:",
        {
          list: [
            "En liten bit gaffatape ytterst på skinnet.",
            "En lommebok på skarpen gir den tørre sekstitallslyden.",
            "Et tynt tørkle over hele tromma gir det helt gamle, mørke dunket.",
          ],
        },
      ],
    },
    {
      id: "sticks",
      heading: "Stikker, visper og det du alltid trenger",
      blocks: [
        {
          gear: [
            { id: "premier-practice-pad", text: "Øv overalt. Den beste tida du bruker på trommer, er foran TV-en." },
            { id: "vic-firth-7a", text: "Tynne og lette. Snille mot håndledd og små scener." },
            { id: "vic-firth-heritage-brushes", text: "Visper til slow blues og små rom." },
            { id: "drum-throne", text: "En krakk som ikke vakler. Ryggen din takker deg om ti år." },
            { id: "musician-earplugs", text: "Demper uten å gjøre alt grøtete. Bruk dem hver gang." },
          ],
        },
        "Amerikanske helseråd sier 8 timer ved 85 desibel, men bare rundt 15 minutter ved 100. Et trommesett i et lite rom passerer fort 100.",
      ],
    },
    {
      id: "stage",
      heading: "På en liten scene",
      blocks: [
        {
          list: [
            "Spør om scenen har trommer. Ta da bare med skarptromme, cymbaler og krakk.",
            "I en pub trengs sjelden mikrofon på settet. Skal du ha én, sett den foran basstromma.",
            "Spill etter rommet. Tynne stikker eller visper er bedre enn at de andre skrur opp.",
            "[Sceneguiden](/learn/instruments/blues-band-stage-setup) viser hvor alle skal stå, og hva som kobles hvor.",
          ],
        },
        "Nå skal det spilles. [Lær bluestrommer](/learn/play/blues-drums) begynner med den aller første takten.",
      ],
    },
  ],
  faq: [
    { q: "Hvor stort trommesett trenger jeg til blues?", a: "Fire trommer holder: basstromme, skarptromme, en tam og en gulvtam. Med hi-hat og ride har du alt. Mange klarer seg med bare tre trommer." },
    { q: "Hvor ofte må jeg bytte skinn?", a: "Når skinnet har groper, har mistet belegget i midten eller ikke lenger lar seg stemme rent. For en som øver hjemme, er det ofte en gang i året på skarpen." },
    { q: "Bråker et elektronisk trommesett?", a: "Lite i lufta, men basspedalen går rett i gulvet. Et tykt teppe eller en dempematte hjelper mye i leilighet." },
    { q: "Hva bør jeg oppgradere først?", a: "Skinnene, så rida, så skarptromma. Nye skinn og god stemming gjør et billig sett ugjenkjennelig." },
  ],
};

export default body;
