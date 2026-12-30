import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Hvem står hvor, hvilken kabel går hvor, og hva bør ligge i kofferten? Dette er sceneoppskriften for et lite bluesband, fra stua til festivalen, for folk på 15 og folk på 75.",
  sections: [
    {
      id: "stage",
      heading: "Hvem står hvor?",
      blocks: [
        { figure: "stage-plan" },
        "Det finnes én regel som er viktigere enn alle andre: **alle skal se trommeslageren, og trommeslageren skal se alle.** Resten følger av den.",
        {
          list: [
            "**Trommer** bak i midten, på et teppe.",
            "**Bass** på hi-hat-siden av trommene. Da ser bassisten foten til trommeslageren, og de to låter som én.",
            "**Gitar** på den andre siden, med forsterkeren litt på skrå bak seg.",
            "**Tangenter** ytterst, vendt halvt mot bandet, så hender og blikk er synlige.",
            "**Sang** foran i midten. **Munnspill** ved siden av, i ei egen lita lomme.",
          ],
        },
        "Står dere trangt, stå tett. Et band som må rope til hverandre, spiller dårligere enn et band som snubler litt.",
        { photo: "blues-band-stage", caption: "Geoff Garbow Band på Ealing Blues Festival i London. Se på monitorene foran, forsterkerne bak og avstanden mellom folk." },
      ],
    },
    {
      id: "sizes",
      heading: "Hvor mye trenger dere?",
      blocks: [
        {
          table: {
            columns: ["Hvor", "Dette går i lydanlegget", "Resten"],
            rows: [
              ["Stua og øvingsrommet", "Bare sangen", "Forsterkerne klarer seg selv"],
              ["Pub, 30 til 80 folk", "Sang, munnspill, tangenter", "Gitar, bass og trommer rett i rommet"],
              ["Sal, 80 til 200 folk", "Alt over, pluss bass og basstromme", "En mikrofon foran gitarforsterkeren"],
              ["Festival", "Alt", "Lydteknikeren bestemmer. Vær hyggelig"],
            ],
          },
        },
        "De fleste bluesband bruker for mye utstyr, ikke for lite. Begynn med sangen, og legg bare til det som mangler.",
      ],
    },
    {
      id: "wiring",
      heading: "Slik kobler dere sammen",
      blocks: [
        { figure: "stage-wiring" },
        {
          steps: [
            { title: "Mikrofoner", text: "Mikrofonkabel (XLR) fra hver mikrofon til mikseren, eller til en sceneboks." },
            { title: "Bass", text: "Jackkabel til en DI-boks. Derfra går én kabel til bassforsterkeren og én mikrofonkabel til mikseren." },
            { title: "Tangenter", text: "Jackkabel til DI-boks, mikrofonkabel videre." },
            { title: "Gitar", text: "Sett en mikrofon et par centimeter foran høyttaleren, litt utenfor midten." },
            { title: "Hovedhøyttalere", text: "Fra utgangen merket MAIN eller STEREO OUT på mikseren." },
            { title: "Monitorer", text: "Fra utgangen merket AUX. Hver AUX er en egen miks, så sangeren kan få mer sang uten at publikum merker det." },
          ],
        },
        "Slå på mikseren først og høyttalerne sist. Slå av høyttalerne først. Da slipper dere smellet.",
      ],
    },
    {
      id: "channels",
      heading: "Kanalliste til et band på fem",
      blocks: [
        {
          table: {
            columns: ["Kanal", "Hva", "Hvordan"],
            rows: [
              ["1", "Sang", "Mikrofon på stativ"],
              ["2", "Munnspill og kor", "Mikrofon på stativ"],
              ["3", "Gitar", "Mikrofon foran forsterkeren"],
              ["4", "Bass", "DI-boks"],
              ["5 og 6", "Tangenter", "Én eller to DI-bokser"],
              ["7", "Basstromme", "Mikrofon foran skinnet"],
              ["8", "Skarp og cymbaler", "Én mikrofon over settet"],
            ],
          },
        },
        "Send denne lista til stedet en uke før. Da er dere allerede blant de ti prosentene lydfolk liker.",
      ],
    },
    {
      id: "cables",
      heading: "Kabler på vanlig norsk",
      blocks: [
        { photo: "stage-box", caption: "En sceneboks. Alle kablene på scenen går hit, og én tykk kabel går videre til mikseren." },
        {
          list: [
            "**Jack:** fra instrument til forsterker. Hold den under seks meter, for lange kabler tar toppen av lyden.",
            "**XLR:** til mikrofoner og alt som skal langt. Tåler avstand uten å brumme.",
            "**Høyttalerkabel:** ser ut som jack, men er noe annet. Bruk aldri instrumentkabel fra forsterker til høyttaler.",
            "**DI-boks:** gjør instrumentsignalet om til noe mikseren liker. Brummer det, prøv knappen merket «ground lift».",
            "**Merk begge ender** med farget tape, én farge til hver person. Dere sparer ti minutter hver eneste gang.",
          ],
        },
        {
          gear: [
            { id: "xlr-cable-6m", text: "Kjøp én mer enn dere trenger. Det er alltid en som dør." },
            { id: "jack-cable-6m", text: "Reservekabelen som redder konserten." },
            { id: "stage-box-8", text: "Åtte innganger og 15 meter. Rydder scenen på et øyeblikk." },
            { id: "behringer-di100", text: "Til bass og tangenter. Går på batteri eller strøm fra mikseren." },
          ],
        },
      ],
    },
    {
      id: "monitors",
      heading: "Monitorer uten hyl",
      blocks: [
        "Hylet kommer når mikrofonen hører sin egen høyttaler.",
        {
          steps: [
            { title: "Hovedhøyttalerne foran mikrofonene", text: "Så langt fram som mulig, og aldri bak sangeren." },
            { title: "Løft dem", text: "Diskanten skal gå over hodene på første rad, rundt to meter opp." },
            { title: "Monitoren rett bak mikrofonen", text: "En vanlig sangmikrofon hører minst bakfra. Legg monitoren der." },
            { title: "Syng nært", text: "Leppene nesten inntil. Da kan alle skru ned." },
            { title: "Ikke hold rundt mikrofonhodet", text: "Det ser tøft ut og hyler med en gang. Munnspillere må gjøre det, så de får egen monitorstyrke." },
          ],
        },
        "Hører dere ikke sangen, skru ned forsterkerne før dere skrur opp sangen.",
      ],
    },
    {
      id: "pa",
      heading: "Velg lydanlegg",
      blocks: [
        "Mikser:",
        {
          gear: [
            { id: "yamaha-mg10", text: "Fire mikrofoninnganger og én monitorutgang. Enkel nok til at alle i bandet lærer den." },
            { id: "behringer-xr16", text: "Åtte mikrofoninnganger og fire monitorutganger, styrt fra nettbrett. Dere lagrer lyden til neste gang." },
          ],
        },
        "Høyttalere, to like:",
        {
          gear: [
            { id: "alto-tx410", text: "10 tommer og seks kilo. Kan ligge på gulvet som monitor også." },
            { id: "yamaha-dbr10", text: "Mer trykk og klarere sang. Holder i mange år." },
          ],
        },
        "Resten:",
        {
          gear: [
            { id: "active-floor-monitor-10", text: "Monitor med egen forsterker og mikrofoninngang. Sangeren vil elske dere." },
            { id: "speaker-stands", text: "To stativer i bag. Aldri høyttalere på stoler." },
            { id: "shure-sm58", text: "Sangmikrofonen som tåler alt, også den siste halvtimen." },
            { id: "boom-mic-stand", text: "Ett til hver som synger, og ett til gitarforsterkeren." },
          ],
        },
      ],
    },
    {
      id: "soundcheck",
      heading: "Lydprøve på ti minutter",
      blocks: [
        {
          steps: [
            { title: "Trommene først, uten mikrofon", text: "De bestemmer volumet i rommet." },
            { title: "Bassen inntil basstromma", text: "Like sterkt. Verken mer eller mindre." },
            { title: "Gitar og tangenter", text: "Skru opp til dere hører dem, ikke til dere kjenner dem." },
            { title: "Sangen på toppen", text: "Den skal ligge tydelig over alt." },
            { title: "Spill den sterkeste låta", text: "Ett vers og én solo. En av dere går ut i salen og lytter." },
            { title: "Skru ned litt til", text: "Rommet blir annerledes når det er fullt av folk." },
          ],
        },
        "Lad telefonen, og ta opp prøven fra midten av salen. Den lyver aldri.",
      ],
    },
    {
      id: "helpers",
      heading: "Smarte hjelpemidler",
      blocks: [
        "Noter er lov. Å stirre på dem i to timer er ikke.",
        "**Notestativ og nettbrett**",
        {
          gear: [
            { id: "music-stand", text: "Lett og sammenleggbart. Greit på øving." },
            { id: "conductor-music-stand", text: "Stødig, med plass til flere ark. Blåser ikke over ende utendørs like lett." },
            { id: "music-stand-light", text: "Lite lys med klype. Scener er mørkere enn dere husker." },
            { id: "km-19790-tablet-holder", text: "Holder iPaden på et mikrofonstativ, med klemme som passer de fleste nettbrett." },
            { id: "tablet-tripod", text: "Eget stativ til nettbrett eller telefon. Også fint til å filme øvingen." },
            { id: "page-turner-pedal", text: "Bla om med foten over Bluetooth, så hendene blir på instrumentet." },
            { id: "pageflip-butterfly", text: "To store pedaler, fram og tilbake. For deg som spiller mange konserter." },
          ],
        },
        "Slik unngår dere nettbrett-trøbbel:",
        {
          list: [
            "Last ned alt på forhånd. Aldri stol på nettet på stedet.",
            "Slå på «ikke forstyrr», og skru opp tiden før skjermen slukker.",
            "Lad til hundre, og ha strøm i nærheten.",
            "Skru ned lysstyrken, så ansiktet ditt ikke ser ut som et spøkelse.",
            "Sett stativet lavt og til siden, aldri foran ansiktet.",
            "Ha settlista på papir også. Papir går aldri tom for batteri.",
          ],
        },
        "**Det som gjør kvelden lettere**",
        {
          gear: [
            { id: "musician-earplugs", text: "Til alle i bandet, hver gang." },
            { id: "gaffer-tape", text: "Fest alle kabler der folk går. Sort og matt, så det ikke limer seg i gulvet." },
            { id: "equipment-trolley", text: "Kjør utstyret, ikke bær det. Ryggen er med i bandet." },
          ],
        },
      ],
    },
    {
      id: "ages",
      heading: "Uansett alder",
      blocks: [
        {
          list: [
            "**Under 18:** avtal aldersgrense, hentetid og voksen kontaktperson før dere sier ja. Skoler og ungdomsklubber har ofte lydanlegg dere kan låne.",
            "**Vonde knær eller rygg:** sitt. En høy krakk ser proft ut, og mange av de store satt.",
            "**Dårlig syn:** settliste med store bokstaver, én linje per låt, svart på hvitt.",
            "**Høreapparat:** spør audiografen om et musikkprogram, og prøv det på øving først.",
            "**Lite krefter:** ett tungt løft per person. Velg små forsterkere og send lyden gjennom anlegget.",
            "**Alle:** pause etter 45 minutter, vann til hver, og noe å spise før dere rigger.",
          ],
        },
        "Skal dere finne folkene først? [Slik starter du et bluesband](/learn/play/start-a-blues-band) har rådene som får band til å vare.",
      ],
    },
    {
      id: "power",
      heading: "Strøm og sikkerhet",
      blocks: [
        {
          list: [
            "Bruk jordede kontakter til alt. Klipp eller teip aldri bort jordingen for å bli kvitt brum.",
            "Ta strøm til hele bandet fra samme kurs hvis dere kan. Det gir mindre brum.",
            "Rull kabeltrommelen helt ut. En full trommel blir varm.",
            "Utendørs: tak over alt som har strøm, og jordfeilbryter. Regner det inn, slå av først og redd utstyret etterpå.",
            "Hold rømningsveien fri, også for kofferter.",
          ],
        },
      ],
    },
    {
      id: "bag",
      heading: "Kofferten som redder kvelden",
      blocks: [
        {
          list: [
            "To jackkabler og to mikrofonkabler ekstra",
            "Strenger, plekter, stikker, trommenøkkel",
            "Batterier i alle størrelser, og en lader",
            "Gaffatape, tusj, saks, lommelykt",
            "Skjøteledning med flere uttak",
            "Stemmeapparat, sikringer, et multiverktøy",
            "Ørepropper, plaster, vann",
            "Settliste til alle, og én ekstra til lydteknikeren",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Hva er det viktigste utstyret et nytt bluesband kan kjøpe sammen?", a: "En god sangmikrofon, to aktive høyttalere og en enkel mikser. Når folk hører sangen, låter hele bandet bedre." },
    { q: "Hvor skal bassisten stå på scenen?", a: "Ved siden av hi-haten til trommeslageren. Der ser bassisten foten på basstromma, og de to holder sammen." },
    { q: "Trenger vi monitorer på små steder?", a: "Ofte ikke. Hører sangeren seg selv når dere spiller svakt nok, klarer dere dere uten. Ellers holder det med én foran sangeren." },
    { q: "Er det greit å bruke iPad med noter på scenen?", a: "Ja. Sett den lavt og til siden, bruk pedal til å bla, og kan refrengene utenat. Publikum vil se øynene dine." },
    { q: "Hvorfor hyler det i lydanlegget?", a: "Mikrofonen fanger opp høyttaleren. Flytt høyttalerne lenger fram, syng nærmere og skru ned monitoren litt." },
  ],
};

export default body;
