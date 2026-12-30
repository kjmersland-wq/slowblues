import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Sex instrument byggde ljudet av blues. Du behöver ett av dem, och det måste inte vara dyrt. Här får du veta vad vart och ett gör, vad ett hyggligt första instrument kostar och vad du ska se upp med.",
  sections: [
    {
      heading: "Vilket är ditt?",
      blocks: [
        "Gå efter ljudet du alltid lyssnar efter. När en bluesskiva snurrar, följer du då sångarens gitarr, munspelet som gråter bakom rösten eller basen som känns i magen? Det svaret är värt mer än något test. Instrumentet du älskar blir spelat på. Det förnuftiga blir stående i ett hörn.",
        {
          table: {
            columns: ["Instrument", "En hygglig start kostar", "Första låten efter", "Grannarna"],
            rows: [
              ["[Munspel](#harmonica)", "väldigt lite", "några dagar", "Ganska snällt"],
              [
                "[Akustisk gitarr](#acoustic-guitar)",
                "en hel del mer",
                "några veckor",
                "Snällt",
              ],
              [
                "[Elgitarr](#electric-guitar)",
                "en hel del mer, med liten förstärkare",
                "några veckor",
                "Tyst med hörlurar",
              ],
              [
                "[Bas](#bass)",
                "en hel del mer, med liten förstärkare",
                "några veckor",
                "Tyst med hörlurar",
              ],
              [
                "[Piano](#piano-and-organ)",
                "en hel del mer, digitalt",
                "några veckor",
                "Tyst med hörlurar",
              ],
              ["[Trummor](#drums)", "en hel del mer", "några veckor", "Eltrummor, eller ta ett snack"],
            ],
          },
        },
        "Allt det här går när du är 12, och det går när du är 80. Det som skiljer är hur stort instrumentet är, hur tjocka strängarna är och hur länge du sitter åt gången. Mer om det i [Prisvärda bluesinstrument för alla åldrar](/learn/instruments/affordable-blues-instruments).",
      ],
    },
    {
      id: "acoustic-guitar",
      heading: "Akustisk gitarr och resonator",
      blocks: [
        "Här bor den inspelade deltabluesen: en röst, en gitarr och en tumme som aldrig stannar. [Charley Patton](artist:charley-patton) och [Robert Johnson](artist:robert-johnson) gjorde det på vanliga trägitarrer. I slutet av 1920-talet kom resonatorn, en gitarr med en metallkon inuti, byggd för att höras i ett stökigt rum innan det fanns förstärkare. [Son House](artist:son-house), [Bukka White](artist:bukka-white) och [Tampa Red](artist:tampa-red) gjorde det där metalliska skallet till en del av bluesen.",
        "Därför passar den bluesen: du är hela bandet själv. Tummen är bas och trummor, fingrarna svarar sångaren. Ingen sladd, ingen förstärkare.",
        {
          gear: [
            {
              id: "yamaha-f370",
              text: "En ärlig trägitarr som håller stämningen. Räcker till hela vår kurs.",
            },
            {
              id: "yamaha-fg800",
              text: "Lock i massiv gran, så den har mer klang att ge och blir bättre av att spelas på.",
            },
            {
              id: "gretsch-honey-dipper",
              text: "Resonator med metallkropp och rund hals. Stark, ljus och fräck, på bästa sätt.",
            },
          ],
        },
        {
          list: [
            "**Titta efter:** strängar som ligger så lågt att du kan trycka ner dem utan att det gör ont, särskilt vid första bandet.",
            "**Vanligt misstag:** att köpa en resonator med fyrkantig hals. Den är gjord för att ligga platt i knät och går inte att hålla som en vanlig gitarr.",
            "**Köptips:** betala en gitarrmakare för en justering innan du betalar mer för själva gitarren.",
          ],
        },
        "Läs mer: [Resonator eller elgitarr för deltablues?](/learn/instruments/resonator-vs-electric-guitar-for-delta-blues)",
      ],
    },
    {
      id: "electric-guitar",
      heading: "Elgitarr",
      blocks: [
        "När folk flyttade norrut från Mississippi till Chicago var klubbarna bullrigare än verandorna. [Muddy Waters](artist:muddy-waters) pluggade in, [T-Bone Walker](artist:t-bone-walker) hade redan visat vad ett solo på en enda sträng kunde säga, och [B.B. King](artist:bb-king) lät en bendad ton göra jobbet åt tio.",
        "Därför passar den bluesen: tunna strängar är lätta att benda, tonerna hänger kvar i luften, och du kan viska. Den är också snällare mot ömma fingertoppar än en akustisk.",
        {
          gear: [
            {
              id: "knoxville-electric",
              text: "En rak och enkel gitarr i Telecaster-stil med två single coil-mickar. Mycket gitarr för pengarna. Spara lite till en liten förstärkare.",
            },
            {
              id: "yamaha-pacifica-112",
              text: "Välbyggd, skön att hålla i, och klarar både de ljusa och de tjocka bluesljuden.",
            },
            {
              id: "epiphone-es335",
              text: "Den halvihåliga modellen som B.B. King och Freddie King är kända för. Stor kropp, varm röst.",
            },
          ],
        },
        {
          list: [
            "**Titta efter:** en hals som känns rätt i handen. Färgen kommer i andra hand, fast en gitarr du gillar att titta på blir spelad oftare.",
            "**Vanligt misstag:** en stor förstärkare i ett litet sovrum. Fem till tjugo watt räcker gott hemma.",
            "**Köptips:** en liten förstärkare som [Boss Katana Mini](gear:boss-katana-mini) hör till de billigaste och går på batteri.",
          ],
        },
        "Läs mer: [Bästa bluesgitarren för nybörjare](/learn/instruments/best-blues-guitar-for-beginners)",
      ],
    },
    {
      id: "harmonica",
      heading: "Munspel",
      blocks: [
        "Munspelet var billigt, tålde stryk och fick plats i fickan, så det följde med överallt dit bluesen gick. Det lilla diatoniska munspelet med tio hål var gjort för folkvisor. Bluesfolket kom på att om man spelar det i ”fel” tonart och drar ner tonerna med munnen, då gråter det. [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) pratade genom det, och [Little Walter](artist:little-walter) kupade händerna runt en mikrofon och fick det att vråla.",
        "Därför passar det bluesen: du andas genom det. Inget annat i bandet kommer så nära en röst.",
        {
          gear: [
            {
              id: "hohner-special-20-a",
              text: "Tätt, lättspelat och snällt mot läpparna. Köp det i A till vår kurs.",
            },
            {
              id: "seydel-session-steel",
              text: "Tungor av rostfritt stål, som håller länge även om du spelar hårt.",
            },
            {
              id: "hohner-crossover-a",
              text: "Ett Marine Band med lackerad kam av bambu. Svarar snabbt och är skönt att benda på.",
            },
          ],
        },
        {
          list: [
            "**Titta efter:** ett diatoniskt munspel med tio hål i den durtonart du behöver. Inte tremolo och inte kromatiskt.",
            "**Vanligt misstag:** ett set med tolv tonarter till samma pris som två bra munspel. Otäta munspel går knappt att benda på, och du kommer att tro att det är ditt fel.",
            "**Köptips:** ett bra munspel först. Nästa tonart kommer när du spelar med andra.",
          ],
        },
        "Läs mer: [Så väljer du munspel för blues](/learn/instruments/how-to-choose-a-blues-harmonica)",
      ],
    },
    {
      id: "bass",
      heading: "Bas",
      blocks: [
        "[Willie Dixon](artist:willie-dixon) stod bakom kontrabasen i Chicago och skrev halva sångboken medan han höll på. Elbasen tog över under 1950-talet, men jobbet är detsamma: gå från ackord till ackord så att alla andra vet var hemma är.",
        "Därför passar den bluesen: 12-bar-formen kommer tillbaka hela tiden, så en enda bra basgång bär en hel låt. Dessutom är det ont om basister. Lär dig tio låtar, så ringer telefonen.",
        {
          gear: [
            {
              id: "la-select-bass",
              text: "En enkel bas i Precision-stil. En mick, två rattar, svårt att göra fel.",
            },
            {
              id: "squier-affinity-pj",
              text: "En extra mick vid stallet ger dig ett ljusare ljud att välja på.",
            },
            {
              id: "fender-player-ii-p",
              text: "Äkta vara, för den som vet att basen har kommit för att stanna.",
            },
          ],
        },
        {
          list: [
            "**Titta efter:** en vikt du orkar bära i två timmar. Prova den stående, med axelband.",
            "**Vanligt misstag:** att spela bas på hög volym genom en gitarrförstärkare. Högtalaren kan gå sönder. Använd hörlurar eller en basförstärkare.",
            "**Köptips:** för mindre händer passar en short scale-bas bra, med en mensur på ungefär 76 cm i stället för 86.",
          ],
        },
        "Redo för mer? [Lär dig spela bluesbas](/learn/play/blues-bass) tar dig från första tonen, och [guiden till bas och basförstärkare](/learn/instruments/blues-bass-and-amp-guide) går igenom ståbas, justering och alla inställningar.",
      ],
    },
    {
      id: "drums",
      heading: "Trummor",
      blocks: [
        "Fred Below spelade trummor på många av de stora Chicagoskivorna från 1950-talet, och han svängde som en jazztrummis medan han gjorde det. Det är hemligheten med en blues-shuffle: den rullar, den marscherar inte.",
        "Därför passar de bluesen: du behöver få trummor och mycket öra. Bastrumma, virvel, hi-hat och en cymbal räcker till varenda låt på en jamkväll.",
        {
          gear: [
            {
              id: "visiondrum-kit",
              text: "Eltrummor med mesh-skinn. Du hör dem i lurarna, familjen hör ett knackande.",
            },
            {
              id: "bdk-20-drum-kit",
              text: "Ett komplett akustiskt set med cymbaler och pall. Fint i replokalen. Byt cymbalerna först.",
            },
            {
              id: "gretsch-catalina-jazz",
              text: "Små trummor med rund, gammaldags klang. Priset gäller bara trummorna: stativ och cymbaler tillkommer.",
            },
          ],
        },
        {
          list: [
            "**Titta efter:** en liten bastrumma, 18 eller 20 tum. Den passar blues, små scener och små bilar.",
            "**Vanligt misstag:** att glömma golvet. Pedalerna dunkar ner till grannen även på ett elset, så lägg en tjock matta under.",
            "**Köptips:** använd hörselskydd från första dagen, oavsett ålder. Hörseln växer inte ut igen.",
          ],
        },
        "Redo för mer? [Lär dig spela bluestrummor](/learn/play/blues-drums) börjar med första takten, och [guiden till trumset](/learn/instruments/blues-drum-kit-guide) visar storlekar, skinn och stämning.",
      ],
    },
    {
      id: "piano-and-organ",
      heading: "Piano och orgel",
      blocks: [
        "Innan gitarren tog platsen längst fram var pianot ofta hela orkestern på barrelhouse-krogen. [Otis Spann](artist:otis-spann) var ryggraden i Muddy Waters band, och [Dr. John](artist:dr-john) förde vidare New Orleans sätt att rulla tangenterna. Hammondorgeln kom från kyrkan och blev kvar till de långsamma låtarna.",
        "Därför passar det bluesen: vänster hand är bandet, höger hand är sångaren. Och tonerna är redan stämda när du sätter dig.",
        {
          gear: [
            {
              id: "casio-cdp-s110",
              text: "88 tangenter med hammarmekanik i ett smalt skal. Allt du behöver de första åren.",
            },
            { id: "roland-fp-10", text: "Ett steg upp i hur tangenterna känns under fingrarna." },
            {
              id: "roland-fp-40",
              text: "Bättre högtalare och fler ljud, för hemmet och små scener.",
            },
          ],
        },
        {
          list: [
            "**Titta efter:** 88 viktade tangenter. Lätta leksakstangenter lär fingrarna fel tyngd.",
            "**Vanligt misstag:** att betala för 500 ljud. Du behöver ett bra piano och en dag kanske en bra orgel.",
            "**Köptips:** gamla pianon skänks ofta bort. Betala en pianostämmare för att titta på det innan du betalar någon för att bära det.",
          ],
        },
        "Redo för mer? [Lär dig bluespiano och orgel](/learn/play/blues-piano-and-organ) börjar från noll, och [guiden till piano, orgel och keyboard](/learn/instruments/blues-piano-organ-keyboard-guide) hjälper dig att välja rätt.",
      ],
    },
    {
      heading: "Vart går du härnäst?",
      blocks: [
        "När instrumentet ligger i dina händer börjar våra gratiskurser i [gitarr](/learn/play/guitar) och [munspel](/learn/play/harmonica) från noll, och [Dina första 12 veckor](/learn/play/first-12-weeks) gör dem till en plan. Vill du hellre läsa om de gamla National-gitarrerna, Marine Band-munspelen och tweedförstärkarna först finns den historien i [bluesens utrustningshistoria](/instruments), och tillverkarna har en egen sida under [Utrustning & märken](/learn/gear).",
      ],
    },
  ],
  faq: [
    {
      q: "Vilket bluesinstrument är lättast att lära sig?",
      a: "Munspelet ger dig bluesljud snabbast och kostar minst, men att benda toner tar månader. Bas är kortaste vägen in i ett band. Gitarr är trögare i starten, men har flest lärare, lektioner och låtar.",
    },
    {
      q: "Vilka instrument finns i ett bluesband?",
      a: "Oftast sång, en eller två gitarrer, bas och trummor. Munspel, piano och orgel är vanliga, och blås dyker upp i de större banden. Två personer räcker för att börja.",
    },
    {
      q: "Hur mycket ska jag lägga på mitt första instrument?",
      a: "Inte mycket, om det blir ett munspel från ett känt märke. Till gitarr tar du den billigaste från ett märke med gott namn, och till elgitarr sparar du lite till en liten förstärkare. Under det blir instrumenten ofta svåra att stämma och svåra att spela på, och det är värre än dyrt.",
    },
  ],
};

export default body;
