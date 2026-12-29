import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues har få toner och ingenstans att gömma sig. Därför är det svårt, och därför kan en nybörjare säga något sant med det redan första kvällen. Fem saker räknas: tid, anslag, bends, svar och tystnad.",
  sections: [
    {
      heading: "Räkna rätt: den långsamma triolen",
      blocks: [
        "En snabb shuffle studsar. En slow blues gungar. Varje slag har tre små steg inuti sig, och musiker skriver det som 12/8. Säg det här långsamt, och stampa på siffrorna:",
        "**ETT**-och-a, **TVÅ**-och-a, **TRE**-och-a, **FYR**-och-a.",
        "Det är en takt. Vid 60 slag i minuten varar den i fyra sekunder, och du blir förvånad över hur länge fyra sekunder är. Det vanligaste felet i slow blues är att bli nervös och skynda på. Öva med bara foten och rösten innan du tar upp instrumentet.",
        { tool: "counter" },
        "[Guiden om 12-bar](/guides/12-bar-blues) förklarar var ackorden kommer ifrån, om du vill ha kartan också och inte bara vägen.",
      ],
    },
    {
      heading: "Spela sent, men inte långsamt",
      blocks: [
        "Hör hur [Jimmy Reed](artist:jimmy-reed) eller [Muddy Waters](artist:muddy-waters) ligger precis bakom slaget, som om de lutade sig tillbaka i en stol. Takten går vidare. De har bara ingen brådska att möta den.",
        "Prova så här: sätt på låten och lägg en ton exakt på ETTAN i åtta takter. Lägg sedan samma ton en hårsmån efter ETTAN i åtta takter. Den andra är feeling. Det är ingen magi, det är några hundradelar och en avslappnad axel.",
      ],
    },
    {
      heading: "Anslag: en ton, fem sätt",
      blocks: [
        "Ta en ton och stanna på den i en minut. Spela den mjukt, spela den hårt, låt den ringa, klipp av den, få den att darra. [B.B. King](artist:bb-king) kunde kliva upp på en scen och vinna rummet med precis det.",
        {
          list: [
            "**Gitarr:** slå nära halsen för värme och nära stallet för bett. Prova tummen i stället för plektrum. Vibratot kommer från handleden, inte från fingertoppen.",
            "**Munspel:** börja tonen med ett mjukt ”ha”, sedan med ett hårt ”ka”. Öppna och stäng händerna. Klangen bor i halsen och bröstet, inte i munspelet.",
          ],
        },
      ],
    },
    {
      heading: "Pentatonskalan: fem toner och en blå",
      blocks: [
        "Är pentatonskalan viktig att lära sig? Ja. Ska du lära dig en enda skala i livet är det den här. Fem toner, och nästan alla bluessolon du har hört bor där. I A är de A, C, D, E och G. I kursen spelar du [samma fem steg på en sträng i E](/learn/play/guitar). Här ligger de samlade under handen.",
        { figure: "pentatonic" },
        "Den blå tonen ligger mellan D och E. Gå igenom den, flytta inte in. Den ska svida lite och sedan släppa taget. Så här går du igenom en 12-bar i A:",
        {
          steps: [
            { title: "Takt 1 till 4: var hemma", text: "Tre eller fyra toner, och landa på A." },
            { title: "Takt 5 och 6: ackordet blir D", text: "Samma box, men vila på D. Hör hur rummet byter färg." },
            { title: "Takt 7 och 8: hem igen", text: "Tillbaka till A. Låt det vara tyst en stund." },
            { title: "Takt 9 och 10: först E, sedan D", text: "Landa på E när E7 kommer, och på D när D7 kommer." },
            { title: "Takt 11 och 12: runda av", text: "Hitta A en sista gång, och gör dig redo för nästa varv." },
          ],
        },
        "Flyttar du hela boxen upp till 12:e bandet spelar du i E. Samma fingrar, ny tonart. Munspelare har också skalan: på ett A-munspel ligger den i E, och vägen upp är 2 sug, 3 sug bendad en halv ton, 4 blås, 4 sug, 5 sug, 6 blås. Den blå tonen är 4 sug, bendad neråt.",
      ],
    },
    {
      heading: "Bends: sikta innan du trycker",
      blocks: [
        "En bend behöver ett mål. Stannar den halvvägs av misstag låter det surt. Stannar den där för att du ville det är det blues. Skillnaden är att du hörde den inom dig först.",
        {
          steps: [
            {
              title: "Spela tonen du ska till",
              text: "På gitarr: två band upp. På munspel: sjung den.",
            },
            {
              title: "Gå tillbaka och benda upp till den, eller ner till den",
              text: "Gitarrsträngar går upp i ton, munspelstungor går oftast ner.",
            },
            {
              title: "Jämför",
              text: "Spela måltonen igen. Var du där? Nästan räcker den här veckan.",
            },
            { title: "Håll den i två slag", text: "En bend du kan hålla är en bend du äger." },
          ],
        },
        "Använd tre fingrar ihop på gitarren: ringfingret på strängen, två bakom som hjälper till. [Bendinglektionen](/learn/play/guitar) och [första benden på munspel](/learn/play/harmonica) tar det från allra första början.",
        { figure: "guitar-bend" },
        { figure: "harp-bend" },
      ],
    },
    {
      heading: "Fingerspel: tummen är bandet",
      blocks: [
        "Lägg undan plektrumet en kväll. [Lightnin' Hopkins](artist:lightnin-hopkins) och [Big Bill Broonzy](artist:big-bill-broonzy) lät tummen dunka på en enda djup ton medan fingrarna berättade historien. Det låter som två personer. Det är en, med en envis tumme.",
        { figure: "fingerpicking" },
        "Börja med bara tummen i två minuter, tills foten hänger med av sig själv. Lägg sedan till ett finger. Stannar tummen när fingret kommer spelar du för fort. Senare kan du låta tummen växla mellan två bassträngar, så som [Mississippi John Hurt](artist:mississippi-john-hurt) gjorde. Munspelare kan göra samma sak med foten: den håller takten, munnen svarar.",
      ],
    },
    {
      heading: "Rop och svar",
      blocks: [
        "Bluesen är ett samtal. Sångaren säger en rad, gitarren svarar. Det kommer från arbetssångerna och från kyrkan, där en röst ropade och alla svarade.",
        {
          steps: [
            {
              title: "Sjung eller nynna en rad över två takter",
              text: "Vad som helst. ”I woke up this morning” har funkat förr.",
            },
            {
              title: "Svara på instrumentet i två takter",
              text: "Låna rytmen från det du nyss sjöng. Tre eller fyra toner.",
            },
            { title: "Sjung raden en gång till", text: "Samma ord. Så är versen byggd." },
            { title: "Svara på ett annat sätt", text: "Ändra bara den sista tonen." },
            {
              title: "Sjung poängen, och svara en sista gång",
              text: "Sluta på hemtonen och låt den ringa ut.",
            },
          ],
        },
        "Gillar du inte att sjunga? Nynna. Ingen lyssnar, och ditt spel kommer att andas på rätt ställen.",
        { figure: "verse" },
      ],
    },
    {
      heading: "Tystnaden",
      blocks: [
        "Här är en övning som svider lite: spela i en takt, var tyst i en takt, hela vägen igenom. Fyll inte. Lyssna på bandet, rummet eller din egen fot. Efter några varv märker du att folk väntar på din nästa ton. Det fick du till genom att inte spela.",
        "[Peter Green](artist:peter-green) var en mästare på det. Det var [Otis Rush](artist:otis-rush) också. Sätt på en av dem och räkna hur länge de väntar.",
      ],
    },
    {
      heading: "Turnaround: vägen tillbaka till början",
      blocks: [
        "De två sista takterna i en 12-bar kallas turnaround. De säger: vi är inte klara, sitt kvar. [Robert Johnson](artist:robert-johnson) gjorde små mästerverk av dem.",
        { figure: "turnaround" },
        "Spela den så långsamt att du kan räkna högt, och se till att B7 landar precis på ettan. Munspel: stanna på hål 2 på sug i takt 11, och gå till hål 1 på sug i takt 12. Ska låten sluta hoppar du över B7 och stannar hemma på E.",
      ],
    },
    {
      heading: "Spela det nu",
      blocks: [
        "Slow blues i E, 60 slag i minuten. Gitarr: använd de fem tonerna från [Dina första bluestoner](/learn/play/guitar). Munspel: A-munspel, och håll dig nära hål 2 på sug.",
        { tool: "backing" },
        "Första varvet: bara räkna. Andra varvet: en ton i varje takt. Tredje varvet: fråga och svara. Ta sedan en paus, och gör om det i morgon.",
      ],
    },
  ],
  faq: [
    {
      q: "Vilket tempo har slow blues?",
      a: "Oftast någonstans mellan 40 och 70 slag i minuten, räknat i fyra långsamma slag med tre små steg i varje. Hinner du säga ”ett-och-a” i lugn och ro på varje slag är du ungefär rätt.",
    },
    {
      q: "Vilken skala används i slow blues?",
      a: "Börja med mollpentatonik, fem toner. Lägg sedan till den sänkta kvinten, som kallas blue note, och senare durtersen, som gör det sötare. B.B. King blandade sött och surt hela tiden.",
    },
    {
      q: "Vilken slow blues ska jag lära mig först?",
      a: "Välj en du älskar, med tydlig 12-bar-form. ”Five Long Years”, ”Sweet Little Angel” och ”Stormy Monday” spelas på jam över hela världen. Låt de extra ackorden i ”Stormy Monday” vänta.",
    },
  ],
};

export default body;
