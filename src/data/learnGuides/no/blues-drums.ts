import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Trommeslageren er den som bestemmer om folk nikker eller går for å kjøpe øl. Her lærer du å sitte riktig, spille shuffle og slow blues, og holde et band samlet gjennom en hel 12-bar.",
  sections: [
    {
      heading: "Jobben din i et bluesband",
      blocks: [
        "Du skal ikke imponere. Du skal gjøre det lett å spille for de andre. En god bluestrommis er jevn, lytter hele tida og vet når det skal være stille.",
        { photo: "rob-townsend-drums", caption: "Rob Townsend i The Blues Band. Se på hendene: rolige, lave og avslappede." },
        "[Little Walter](artist:little-walter) fikk drahjelp av Fred Below, som hadde lært å lese noter og spille swing på skole i Chicago før han ble husets trommis hos Chess på 1950-tallet. Den svingen fra jazzen er noe av hemmeligheten bak Chicago-shufflen.",
        "Du trenger ikke et trommesett den første uka. En pute, to stikker og en fot mot gulvet er nok.",
      ],
    },
    {
      id: "hold",
      heading: "Leksjon 1: Sitt riktig og hold stikkene",
      blocks: [
        {
          steps: [
            { title: "Still krakken", text: "Hoftene litt høyere enn knærne. Begge føttene flatt på pedalene uten å strekke seg." },
            { title: "Finn balansepunktet", text: "Hold stikka mellom tommel og pekefinger, omtrent en tredel opp fra enden. La de andre fingrene ligge løst rundt." },
            { title: "La stikka sprette", text: "Slipp den mot trommen og la den hoppe selv. Du leder den, du slår den ikke." },
            { title: "Spill lavt", text: "Løft stikka omtrent en håndsbredd. Lave slag blir jevnere, og naboen sover." },
          ],
        },
        "Spill høyre, venstre, høyre, venstre i ett minutt på 60 BPM. Er alle slagene like sterke? Fint. Da er du trommeslager.",
      ],
    },
    {
      id: "kit",
      heading: "Leksjon 2: Hvor er alt?",
      blocks: [
        { figure: "drum-kit" },
        "Sett trommene der hendene faller naturlig, ikke omvendt. Må du strekke deg etter noe, flytt det. [Utstyrsguiden](/learn/instruments/blues-drum-kit-guide) viser hvordan du stiller inn og stemmer settet.",
        {
          list: [
            "**Høyrehånda** spiller hi-hat eller ride. Den er klokka.",
            "**Venstrehånda** spiller skarptromma på 2 og 4. Den er svaret.",
            "**Høyrefoten** spiller basstromma. Den er hjertet.",
            "**Venstrefoten** lukker hi-haten på 2 og 4. Den kommer sist, så ta det med ro.",
          ],
        },
      ],
    },
    {
      id: "first",
      heading: "Leksjon 3: Den aller første takten",
      blocks: [
        "Tell «en, to, tre, fire» høyt, og bygg ett lag om gangen.",
        {
          table: {
            columns: ["Tell", "1", "2", "3", "4"],
            rows: [
              ["Hi-hat", "x", "x", "x", "x"],
              ["Skarptromme", "·", "x", "·", "x"],
              ["Basstromme", "x", "·", "x", "·"],
            ],
          },
        },
        "Bare hi-hat først, i åtte takter. Så legger du til basstromma. Så skarpen. Faller det fra hverandre, ta bort ett lag igjen.",
        { tool: "counter" },
        "Du er klar når du klarer to minutter uten stopp mens du teller høyt.",
      ],
    },
    {
      id: "shuffle",
      heading: "Leksjon 4: Shuffle",
      blocks: [
        "Shuffle er motoren i bluesen. Hvert slag er delt i tre, og du spiller nummer én og nummer tre. Lang, kort, lang, kort.",
        { figure: "drum-shuffle" },
        {
          steps: [
            { title: "Si den først", text: "«Hum-pe, hum-pe.» Klarer du å si den, klarer du å spille den." },
            { title: "Bare høyrehånda", text: "Spill mønsteret på hi-haten til det gynger av seg selv." },
            { title: "Legg på 2 og 4", text: "Skarpen skal være det sterkeste i hele takten." },
            { title: "Legg på foten", text: "Begynn med 1 og 3. Senere kan du spille basstromma svakt på alle fire. Den skal kjennes mer enn høres." },
          ],
        },
        "**Vanlig feil:** den korte tonen kommer for tidlig, og alt blir likt og stivt. Vent litt lenger enn du tror.",
        "Når den sitter, prøver du **dobbeltshuffle**. Da spiller venstrehånda det samme mønsteret som høyre, men nesten uten lyd, og bare 2 og 4 er sterke. Det tar noen måneder. Det er verdt det.",
      ],
    },
    {
      id: "slow",
      heading: "Leksjon 5: Slow blues i 12/8",
      blocks: [
        "I slow blues teller du tre på hvert slag: «en-og-a, to-og-a, tre-og-a, fire-og-a.» Tolv små slag, fire store.",
        { figure: "drum-slow" },
        { tool: "backing" },
        {
          list: [
            "Hi-haten går som en klokke på veggen. Aldri fortere.",
            "Skarpen kommer på 2 og 4, bredt og sent.",
            "Når noen synger, spiller du svakere. Når gitaren svarer, åpner du litt.",
          ],
        },
        "Det er her nybegynnere løper. Slow blues er vanskelig fordi det er langt mellom slagene. Tell alle tolv inni deg hele tida.",
      ],
    },
    {
      id: "brushes",
      heading: "Leksjon 6: Visper",
      blocks: [
        "Med visper kan du spille i ei stue uten at noen flytter ut.",
        {
          steps: [
            { title: "Venstrehånda rører", text: "Tegn sakte sirkler på skarptromma, som om du rører i en gryte. Det skal suse jevnt." },
            { title: "Høyrehånda klapper", text: "Spill shuffle eller rolige slag oppå suset, lett som regn." },
            { title: "Legg på 2 og 4", text: "Trykk venstre visp litt hardere der." },
          ],
        },
        "Skinnet på tromma må være ru, altså «coated». På et blankt skinn suser det ikke.",
      ],
    },
    {
      id: "fills",
      heading: "Leksjon 7: Små fills, store pauser",
      blocks: [
        "Et fill er en setning mellom to vers. Det skal si «nå kommer noe nytt», ikke «se på meg».",
        {
          table: {
            columns: ["Hvor", "Hva du kan gjøre"],
            rows: [
              ["Takt 4", "Ett ekstra slag på skarpen, for å løfte bandet mot A7"],
              ["Takt 8", "Åpne hi-haten på det siste slaget"],
              ["Takt 12", "En kort runde med tre slag på hver tromme, og cymbal på 1"],
              ["Når sangeren begynner", "Ingenting"],
            ],
          },
        },
        "Regel: kan du ikke synge fillet, skal du ikke spille det. Og du skal alltid være tilbake på 1.",
      ],
    },
    {
      id: "cues",
      heading: "Leksjon 8: Start, stopp og slutt",
      blocks: [
        {
          list: [
            "**Telle inn:** si «en, to, en-to-tre-fire» i riktig tempo. Syng første linje inni deg før du teller, så treffer du.",
            "**Stops:** bandet slår sammen på 1 og er stille mens sangeren synger. Tell videre, for du er den som skal hente alle tilbake.",
            "**Slutten:** se på den som leder. De to siste taktene blir ofte litt langsommere, og det siste slaget er ditt.",
            "**Tempoet:** ta opp øvingen. Slutter låta fortere enn den begynte, er du i godt selskap. Øv med metronom som bare klikker på 2 og 4.",
          ],
        },
        "[Slik spiller du med andre](/learn/play/playing-blues-together) forklarer tegnene dere bruker på en jam.",
      ],
    },
    {
      id: "bass",
      heading: "Bli venn med bassisten",
      blocks: [
        "Basstromma og bassen er ett dyr med fire bein. Sett dere tett, og spill en hel runde med bare dere to. Låter det som musikk, kan de andre komme inn. [Basskurset](/learn/play/blues-bass) viser hva bassisten tenker på.",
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
              ["1", "Høyre, venstre på en pute", "Den aller første takten, sakte"],
              ["2", "Shuffle med bare høyrehånda", "Shuffle med alle lag"],
              ["3", "Tell 12/8 høyt", "Slow blues til backing track"],
              ["4", "Metronom på 2 og 4", "Tre hele runder med ett fill i takt 12"],
            ],
          },
        },
        "Femten minutter hver dag. Bruk ørepropper fra første dag, også på en liten øving. Hørsel vokser ikke ut igjen.",
      ],
    },
    {
      id: "listen",
      heading: "Lytt til disse",
      blocks: [
        {
          list: [
            "**Little Walter, «Juke»:** hør hvordan trommene danser i stedet for å slå.",
            "**Chuck Berry, «Maybellene»:** Fred Below fra blueshuset Chess, midt i fødselen av rock'n'roll.",
            "**Muddy Waters, «Hoochie Coochie Man»:** en skole i stops.",
            "**B.B. King, «The Thrill Is Gone»:** nesten ingenting skjer, og det er derfor det virker.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Kan jeg lære trommer uten trommesett?", a: "Ja. En øvingspute, to stikker og en stol holder de første ukene. Foten kan du øve mot gulvet. Skaff settet når shufflen sitter i hendene." },
    { q: "Hvor gammel må man være for å begynne på trommer?", a: "Mange begynner i sju- eller åtteårsalderen, når beina når pedalene. Det finnes ingen øvre grense. Rytmen har du alt i beina når du går." },
    { q: "Hva er det vanskeligste i bluestrommer?", a: "Å spille sakte, svakt og jevnt. En slow blues på 60 BPM avslører mer enn en rask rockelåt." },
    { q: "Hvordan unngår jeg å skynde meg?", a: "Tell de små slagene inni deg, ta opp øvingene og øv med metronom på 2 og 4. Pust ut når du spiller et fill. De fleste løper akkurat der." },
  ],
};

export default body;
