import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Trummisen avgör om folk nickar eller går och köper en öl. Här lär du dig sitta rätt, spela shuffle och slow blues, och hålla ihop ett band genom en hel 12-bar.",
  sections: [
    {
      heading: "Ditt jobb i ett bluesband",
      blocks: [
        "Du ska inte imponera. Du ska göra det lätt för de andra att spela. En bra bluestrummis är jämn, lyssnar hela tiden och vet när det ska vara tyst.",
        { photo: "rob-townsend-drums", caption: "Rob Townsend i The Blues Band. Titta på händerna: lugna, låga och avslappnade." },
        "[Little Walter](artist:little-walter) fick skjuts av Fred Below, som hade lärt sig läsa noter och spela swing på en trumskola i Chicago innan han blev husets trummis hos Chess på 1950-talet. Den svängen från jazzen är en del av hemligheten bakom Chicago-shufflen.",
        "Du behöver inget trumset den första veckan. En kudde, två stockar och en fot mot golvet räcker.",
      ],
    },
    {
      id: "hold",
      heading: "Lektion 1: Sitt rätt och håll stockarna",
      blocks: [
        {
          steps: [
            { title: "Ställ in pallen", text: "Höfterna lite högre än knäna. Båda fötterna platt på pedalerna utan att sträcka sig." },
            { title: "Hitta balanspunkten", text: "Håll stocken mellan tumme och pekfinger, ungefär en tredjedel upp från änden. Låt de andra fingrarna ligga löst runt om." },
            { title: "Låt stocken studsa", text: "Släpp den mot trumman och låt den hoppa själv. Du styr den, du slår inte." },
            { title: "Spela lågt", text: "Lyft stocken ungefär en handsbredd. Låga slag blir jämnare, och grannen sover." },
          ],
        },
        "Spela höger, vänster, höger, vänster i en minut på 60 BPM. Är alla slag lika starka? Bra. Då är du trummis.",
      ],
    },
    {
      id: "kit",
      heading: "Lektion 2: Var sitter allt?",
      blocks: [
        { figure: "drum-kit" },
        "Ställ trummorna där händerna faller naturligt, inte tvärtom. Måste du sträcka dig efter något, flytta det. [Utrustningsguiden](/learn/instruments/blues-drum-kit-guide) visar hur du ställer in och stämmer setet.",
        {
          list: [
            "**Högerhanden** spelar hi-hat eller ride. Den är klockan.",
            "**Vänsterhanden** spelar virveltrumman på 2 och 4. Den är svaret.",
            "**Högerfoten** spelar bastrumman. Den är hjärtat.",
            "**Vänsterfoten** stänger hi-haten på 2 och 4. Den kommer sist, så ta det lugnt.",
          ],
        },
      ],
    },
    {
      id: "first",
      heading: "Lektion 3: Den allra första takten",
      blocks: [
        "Räkna ”ett, två, tre, fyra” högt och bygg ett lager i taget.",
        {
          table: {
            columns: ["Räkna", "1", "2", "3", "4"],
            rows: [
              ["Hi-hat", "x", "x", "x", "x"],
              ["Virveltrumma", "·", "x", "·", "x"],
              ["Bastrumma", "x", "·", "x", "·"],
            ],
          },
        },
        "Bara hi-hat först, i åtta takter. Sedan lägger du till bastrumman. Sedan virveln. Faller det isär, ta bort ett lager igen.",
        { tool: "counter" },
        "Du är redo när du klarar två minuter utan stopp medan du räknar högt.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lektion 4: Shuffle",
      blocks: [
        "Shufflen är motorn i bluesen. Varje slag är delat i tre, och du spelar nummer ett och nummer tre. Lång, kort, lång, kort.",
        { figure: "drum-shuffle" },
        {
          steps: [
            { title: "Säg den först", text: "”Hum-pa, hum-pa.” Kan du säga den kan du spela den." },
            { title: "Bara högerhanden", text: "Spela mönstret på hi-haten tills det gungar av sig självt." },
            { title: "Lägg till 2 och 4", text: "Virveln ska vara det starkaste i hela takten." },
            { title: "Lägg till foten", text: "Börja med 1 och 3. Senare kan du spela bastrumman svagt på alla fyra. Den ska kännas mer än höras." },
          ],
        },
        "**Vanligt misstag:** den korta tonen kommer för tidigt, och allt blir jämnt och stelt. Vänta lite längre än du tror.",
        "När den sitter provar du **dubbelshuffle**. Då spelar vänsterhanden samma mönster som höger, men nästan ljudlöst, och bara 2 och 4 är starka. Det tar några månader. Det är värt det.",
      ],
    },
    {
      id: "slow",
      heading: "Lektion 5: Slow blues i 12/8",
      blocks: [
        "I slow blues räknar du tre på varje slag: ”ett-och-a, två-och-a, tre-och-a, fyr-och-a.” Tolv små slag, fyra stora.",
        { figure: "drum-slow" },
        { tool: "backing" },
        {
          list: [
            "Hi-haten går som en klocka på väggen. Aldrig fortare.",
            "Virveln kommer på 2 och 4, brett och sent.",
            "När någon sjunger spelar du svagare. När gitarren svarar öppnar du lite.",
          ],
        },
        "Det är här nybörjare springer. Slow blues är svårt för att det är långt mellan slagen. Räkna alla tolv inom dig hela tiden.",
      ],
    },
    {
      id: "brushes",
      heading: "Lektion 6: Vispar",
      blocks: [
        "Med vispar kan du spela i ett vardagsrum utan att någon flyttar ut.",
        {
          steps: [
            { title: "Vänsterhanden rör", text: "Rita långsamma cirklar på virveln, som om du rör i en gryta. Det ska susa jämnt." },
            { title: "Högerhanden klappar", text: "Spela shuffle eller lugna slag ovanpå suset, lätt som regn." },
            { title: "Lägg till 2 och 4", text: "Tryck vänster visp lite hårdare där." },
          ],
        },
        "Trumskinnet måste vara strävt, det som i affären heter ”coated”. På ett blankt skinn susar det inte.",
      ],
    },
    {
      id: "fills",
      heading: "Lektion 7: Små fills, stora pauser",
      blocks: [
        "Ett fill är en mening mellan två verser. Det ska säga ”nu kommer något nytt”, inte ”titta på mig”.",
        {
          table: {
            columns: ["Var", "Vad du kan göra"],
            rows: [
              ["Takt 4", "Ett extra slag på virveln, för att lyfta bandet mot A7"],
              ["Takt 8", "Öppna hi-haten på sista slaget"],
              ["Takt 12", "En kort runda med tre slag på varje trumma, och cymbal på 1"],
              ["När sångaren börjar", "Ingenting"],
            ],
          },
        },
        "Regeln: kan du inte sjunga fillet ska du inte spela det. Och du ska alltid vara tillbaka på 1.",
      ],
    },
    {
      id: "cues",
      heading: "Lektion 8: Start, stopp och slut",
      blocks: [
        {
          list: [
            "**Räkna in:** säg ”ett, två, ett-två-tre-fyra” i rätt tempo. Sjung första raden inom dig innan du räknar, så träffar du.",
            "**Stops:** bandet slår ihop på 1 och är tyst medan sångaren sjunger. Fortsätt räkna, för det är du som hämtar tillbaka alla.",
            "**Slutet:** titta på den som leder. De två sista takterna blir ofta lite långsammare, och sista slaget är ditt.",
            "**Tempot:** spela in repet. Slutar låten fortare än den började är du i gott sällskap. Öva med en metronom som bara klickar på 2 och 4.",
          ],
        },
        "[Så spelar du med andra](/learn/play/playing-blues-together) förklarar tecknen ni använder på ett jam.",
      ],
    },
    {
      id: "bass",
      heading: "Bli vän med basisten",
      blocks: [
        "Bastrumman och basen är ett djur med fyra ben. Sitt tätt och spela en hel runda med bara er två. Låter det som musik får de andra komma in. [Baskursen](/learn/play/blues-bass) visar vad basisten tänker på.",
      ],
    },
    {
      id: "plan",
      heading: "En plan för fyra veckor",
      blocks: [
        {
          table: {
            columns: ["Vecka", "De första fem minuterna", "Resten"],
            rows: [
              ["1", "Höger, vänster på en kudde", "Den allra första takten, långsamt"],
              ["2", "Shuffle med bara högerhanden", "Shuffle med alla lager"],
              ["3", "Räkna 12/8 högt", "Slow blues till backing track"],
              ["4", "Metronom på 2 och 4", "Tre hela rundor med ett fill i takt 12"],
            ],
          },
        },
        "Femton minuter varje dag. Använd öronproppar från första dagen, även på ett litet rep. Hörsel växer inte tillbaka.",
      ],
    },
    {
      id: "listen",
      heading: "Lyssna på de här",
      blocks: [
        {
          list: [
            "**Little Walter, ”Juke”:** hör hur trummorna dansar i stället för att banka.",
            "**Chuck Berry, ”Maybellene”:** Fred Below från blueshuset Chess, mitt i rock'n'rollens födelse.",
            "**Muddy Waters, ”Hoochie Coochie Man”:** en skola i stops.",
            "**B.B. King, ”The Thrill Is Gone”:** nästan ingenting händer, och det är därför det fungerar.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Kan jag lära mig trummor utan trumset?", a: "Ja. En övningsplatta, två stockar och en stol räcker de första veckorna. Foten kan du öva mot golvet. Skaffa setet när shufflen sitter i händerna." },
    { q: "Hur gammal måste man vara för att börja på trummor?", a: "Många börjar i sju- eller åttaårsåldern, när benen når pedalerna. Det finns ingen övre gräns. Rytmen har du redan i benen när du går." },
    { q: "Vad är svårast i bluestrummor?", a: "Att spela långsamt, svagt och jämnt. En slow blues på 60 BPM avslöjar mer än en snabb rocklåt." },
    { q: "Hur slutar jag rusa?", a: "Räkna de små slagen inom dig, spela in repen och öva med metronom på 2 och 4. Andas ut när du spelar ett fill. Det är där de flesta springer." },
  ],
};

export default body;
