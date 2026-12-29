import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Hälften av bluestonen kommer från gitarren och händerna. Resten kommer från lådan bakom dig. Här är sex förstärkare för blues, från den lilla på köksbänken till Fender Blues Junior.",
  sections: [
    {
      heading: "Rör, transistor eller modellering?",
      blocks: [
        "Rör ger efter när du tar i. Det är den mjuka knäcken du hör på så många gamla bluesskivor. Men rör vill jobba lite innan de sjunger, och jobb låter.",
        {
          table: {
            columns: ["", "Rör", "Transistor och modellering"],
            rows: [
              ["Klang", "Varm, svarar på handen", "Ren och jämn, många ljud i samma låda"],
              ["Låg volym", "Vaknar först när du vrider upp", "Låter bra även när huset sover"],
              ["Hörlurar", "Ofta inte", "Oftast"],
              ["Vikt", "Tung", "Lätt"],
              ["Skötsel", "Rör slits och måste bytas", "Nästan ingen"],
            ],
          },
        },
        "Det finns inget rätt svar här. Spelar du mest när de andra har gått och lagt sig vinner modellering. Vill du känna att tonen svarar dig vinner rör.",
      ],
    },
    {
      heading: "Hur många watt behöver du?",
      blocks: [
        "Färre än du tror. Det krävs ungefär tio gånger så många watt för att det ska låta dubbelt så högt. En rörförstärkare låter också högre än en transistorförstärkare med samma siffra på kartongen.",
        {
          list: [
            "**Hemma:** 1 till 5 watt rör, eller en modellerande förstärkare som går att vrida långt ner.",
            "**Rep med trummor:** runt 15 watt rör, eller 50 watt transistor.",
            "**Spelning:** samma sak. På större scener ställer de en mikrofon framför högtalaren.",
          ],
        },
        "Leta efter en omkopplare som sänker effekten. Då får du den goda tonen och får behålla grannarna.",
      ],
    },
    {
      heading: "Hemma: tre små",
      blocks: [
        {
          gear: [
            { id: "boss-katana-mini", text: "Går på batteri, har hörlursutgång och väger drygt ett kilo. Den får följa med till stugan." },
            { id: "harley-benton-tube5", text: "Riktiga rör, två rattar och en omkopplare från 5 ner till 1 watt. Enkel som en bra låt. Den har varken reverb eller hörlursutgång." },
            { id: "boss-katana-25", text: "Många ljud, 8-tumshögtalare och hörlursutgång. Ett tryggt val när du inte vet vad du gillar än." },
          ],
        },
        "Femwattaren är den som ligger närmast de gamla, små förstärkarna. Vrid upp, och sköt resten med volymratten på gitarren.",
      ],
    },
    {
      heading: "Rep och scen: tre som hänger med ett band",
      blocks: [
        {
          gear: [
            { id: "harley-benton-tube15", text: "15 watt rör, 12-tumshögtalare och fjäderreverb, och en omkopplare ner till 1 watt. Mycket blues för pengarna." },
            { id: "boss-katana-50", text: "50 watt som går att vrida ner till en halv. Hörlurar på natten, trummis på lördag." },
            { id: "fender-blues-junior", text: "Den lilla legenden. 15 watt rör, 12-tumshögtalare, fjäderreverb och en FAT-knapp som gör tonen tjockare." },
          ],
        },
      ],
    },
    {
      heading: "Fender Blues Junior: värd pengarna?",
      blocks: [
        "Fender släppte den 1995, och sedan dess har den stått på otaliga små scener. En kanal, få rattar och en varm röst. Du pluggar in och spelar, och det är hela hemligheten.",
        {
          list: [
            "**För:** enkel, fin fjäderreverb, tillräckligt stark för klubben, och lätt att sälja vidare.",
            "**Emot:** ingen hörlursutgång, ingen omkopplare för lägre effekt, och 14 kilo att bära. Hemma kan den bli i starkaste laget.",
          ],
        },
        "Vårt råd: spelar du bara hemma, köp en av de små och lägg resten på lektioner och skivor. Har du ett band är Blues Junior en förstärkare du kan bli gammal med.",
      ],
    },
    {
      id: "pedals",
      heading: "Reverb och overdrive: de två pedalerna som betyder något",
      blocks: [
        "Slow blues behöver inget pedalbord. Ska du köpa något alls, köp de här två, och i den här ordningen.",
        {
          list: [
            "**Reverb** ställer tonen i ett rum. Vrid upp tills du hör det, och sedan tillbaka lite. Fender Blues Junior, TUBE15 och Katana-förstärkarna har det inbyggt. TUBE5 har det inte, och där passar [TC Electronic Hall of Fame 2 Mini](gear:tc-hof2-mini) fint: tre rattar och inget batteri, så du behöver nätadapter.",
            "**Overdrive** ger tonen en knuff, så att den spricker upp utan att hela gatan hör det. Håll gain lågt och nivån högt, och låt förstärkaren göra resten.",
          ],
        },
        {
          gear: [
            { id: "ibanez-ts-mini", text: "Den klassiska gröna i en liten låda. Stevie Ray Vaughan gjorde Tube Screamern berömd. Den lyfter mellanregistret, och det är där gitarren sjunger. Den behöver nätadapter." },
            { id: "boss-bd2", text: "Öppnare och lite strävare. Den följer handen väl: spela mjukt så blir den ren. Går på 9-voltsbatteri eller nätadapter." },
          ],
        },
        "Har du en modelleringsförstärkare? Prova ljuden som redan finns i den innan du lägger några pengar.",
      ],
    },
    {
      heading: "Munspel genom förstärkare",
      blocks: [
        "En liten rörförstärkare är munspelets gamla vän. Kupa händerna tätt om mikrofonen, börja på låg volym och vrid ner diskanten. Tjuter det, ta ett steg bort från högtalaren innan du rör något annat.",
      ],
    },
    {
      heading: "Fem minuters koll innan du köper",
      blocks: [
        {
          steps: [
            { title: "Ta med din egen gitarr", text: "En ny gitarr och en ny förstärkare samtidigt säger dig ingenting." },
            { title: "Spela mjukt, sedan hårt", text: "Tonen ska ändras med handen, inte bara bli högre." },
            { title: "Prova den på hemmavolym", text: "I butiken låter allt fint på fem. Du ska bo med den på två." },
            { title: "Vrid på alla rattar", text: "Sprak går ofta att bota. Köper du begagnat, ta med en vän som kan förstärkare." },
            { title: "Lyft den", text: "Trappan hemma är längre än den i butiken." },
          ],
        },
        "En sak till: skruva aldrig upp en rörförstärkare själv. Det kan finnas farlig spänning i den även när sladden är utdragen. Låt en tekniker göra det.",
      ],
    },
    {
      heading: "När den står hemma",
      blocks: [
        "Börja med [våra inställningar för blueston](/learn/instruments/best-blues-guitar-for-beginners#amp-settings). Där ser du hur rattarna ska stå för single coil och humbucker. Saknar du gitarren har vi en [guide till den också](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
  ],
  faq: [
    { q: "Vilken är den bästa billiga förstärkaren för blues?", a: "Vill du ha riktiga rör är Harley Benton TUBE5 ett ärligt ställe att börja. Behöver du hörlurar, ta en Boss Katana Mini eller en Katana 25." },
    { q: "Är Fender Blues Junior för stark att ha hemma?", a: "Den kan bli det. 15 watt rör fyller en liten klubb, och den har ingen omkopplare för lägre effekt. I lägenhet är 1 till 5 watt ett vänligare val." },
    { q: "Måste jag ha rörförstärkare för att spela blues?", a: "Nej. [B.B. King](artist:bb-king) spelade i åratal på en Lab Series L5, och i den finns inte ett enda rör. Ingen bad om pengarna tillbaka." },
  ],
};

export default body;
