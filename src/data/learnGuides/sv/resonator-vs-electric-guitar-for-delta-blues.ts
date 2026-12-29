import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Vill du spela deltablues hemma räcker den akustiska gitarr du kanske redan har. En resonator ger dig skallet från de gamla skivorna. En elgitarr ger dig vägen från Clarksdale till Chicago. Så väljer du utan att ångra dig.",
  sections: [
    {
      heading: "Vad är en resonator?",
      blocks: [
        "Det är en gitarr med en tunn metallkon inuti, ungefär som en högtalare. Strängarna skakar konen, och konen kastar ut ljudet. John Dopyera byggde de första på 1920-talet för att gitarristerna drunknade i resten av orkestern. Bluesfolket hörde något annat i den: en gitarr som kunde fylla ett rum på egen hand, långt innan det satt ett eluttag i väggen.",
        "[Son House](artist:son-house), [Bukka White](artist:bukka-white) och [Tampa Red](artist:tampa-red) spelade alla på National. Sätt på Son House, så hör du varför. Det är hälften gitarr, hälften smedja.",
      ],
    },
    {
      heading: "Sida vid sida",
      blocks: [
        {
          table: {
            columns: ["", "Resonator", "Akustisk i trä", "Elgitarr"],
            rows: [
              [
                "Ljud",
                "Metalliskt, starkt, korta toner",
                "Varmt, runt, jämnt",
                "Långa toner, från rent till smutsigt",
              ],
              ["Slide", "Hemmaplan", "Fint", "Mycket bra, sjunger längst"],
              ["Fingerspel", "Bra, med bett", "Bäst", "Bra"],
              ["Bending", "Tungt", "Tungt", "Lätt"],
              ["Vikt", "Metallkropp är tung", "Lätt", "Mitt emellan"],
              ["För att komma igång", "Mitt emellan", "Billigast", "Dyrast, eftersom du behöver förstärkare"],
              [
                "Lyssna på",
                "[Son House](artist:son-house)",
                "[Mississippi John Hurt](artist:mississippi-john-hurt)",
                "[Muddy Waters](artist:muddy-waters)",
              ],
            ],
          },
        },
      ],
    },
    {
      heading: "Välj den här om",
      blocks: [
        {
          list: [
            "**Du är helt ny:** en akustisk i trä. Den klarar allt, och du kan stämma om den och spela slide redan i kväll.",
            "**Du spelar redan och drömmer om slide:** en resonator med rund hals.",
            "**Du vill spela i band:** en elgitarr. En resonator är svår att förstärka bredvid trummor utan att det tjuter.",
            "**Du bor i lägenhet med tunna väggar:** en elgitarr med hörlurar. En metallresonator är byggd för att höras, och det gör den.",
            "**Du har stela eller onda händer:** en elgitarr med tunna strängar, eller slide i öppen stämning, där ett finger gör jobbet åt tre.",
          ],
        },
      ],
    },
    {
      heading: "Fällan: rund eller fyrkantig hals",
      blocks: [
        "Det finns två sorters resonator, och butikerna säger det inte alltid tydligt. **Rund hals** (round neck) hålls och spelas som en vanlig gitarr. Det är den för blues. **Fyrkantig hals** (square neck) ligger platt i knät med strängarna högt över halsen och används mest i bluegrass och country.",
        "Lita inte på namnet. När det här skrivs säljs det en gitarr med ”Delta Blues” i namnet och fyrkantig hals. Läs raden om halsprofil innan du betalar.",
        "Sedan är det konen. **Biscuit** (en kon, National-stil) ger det hårda deltaskallet. **Spider** (Dobro-stil) är sötare och mer nasal. **Tricone** har tre små konor och en längre, silkeslen ton. För deltablues är biscuit det vanliga valet.",
      ],
    },
    {
      heading: "Våra val i tre prisklasser",
      blocks: [
        {
          gear: [
            {
              id: "yamaha-f370",
              text: "Inte alls en resonator, och det är hela poängen. Med en slide och öppen stämning märker du om det här är något för dig.",
            },
            {
              id: "hartwood-electro-resonator",
              text: "En prisvärd resonator som du kan hålla som en gitarr, med mick för små spelningar. Låt någon justera den.",
            },
            {
              id: "gretsch-honey-dipper",
              text: "Metallkropp, rund hals, en kon. Den är ofta slutsåld, så fråga innan du åker.",
            },
          ],
        },
        "Nya National-gitarrer kostar många gånger så mycket. De är underbara, och du behöver ingen.",
        "Den billigaste uppgraderingen av alla är en slide. En [slide av glas](gear:dunlop-202-slide) kostar inte mycket mer än en uppsättning strängar. Glas är halt och mjukt i klangen, stål är ljusare och hårdare. Den ska sitta skönt på ringfingret eller lillfingret utan att ramla av när du skakar på handen.",
      ],
    },
    {
      heading: "Prova öppen G i kväll",
      blocks: [
        {
          steps: [
            {
              title: "Stäm ner tre strängar",
              text: "Den lägsta E-strängen till D, A till G och den högsta E-strängen till D. Från låg till hög har du nu D G D G B D. (B är samma ton som många svenskar kallar H.)",
            },
            {
              title: "Slå an utan att röra något",
              text: "Det är ett G-ackord. Gitarren kan redan blues.",
            },
            {
              title: "Lägg sliden över band 5",
              text: "Rakt över metallen, inte bakom den, och nästan utan att trycka. Det är det andra ackordet, C. På band 7 ligger det tredje, D.",
            },
            {
              title: "Låt de andra fingrarna vila bakom sliden",
              text: "De håller skramlet borta.",
            },
            {
              title: "Glid långsamt upp till band 12",
              text: "Stanna när örat säger till, inte ögat. Skaka lite på handen. Där är den.",
            },
          ],
        },
        "Gitarren tar ingen skada av att stämmas ner. I [gitarrkursen](/learn/play/guitar) finns en slidelektion som är nästa steg, och [Deltablues mot Chicagoblues](/guides/delta-blues-vs-chicago-blues) berättar vart ljudet tog vägen sedan.",
        { figure: "slide" },
      ],
    },
  ],
  faq: [
    {
      q: "Måste jag ha en resonator för att spela deltablues?",
      a: "Nej. Charley Patton och Robert Johnson spelade in på trägitarrer. En resonator ger volym och en metallisk kant, men stilen sitter i högerhanden.",
    },
    {
      q: "Kan jag spela slide på en vanlig gitarr?",
      a: "Ja. Slår sliden i banden, tryck mindre eller låt höja strängarna lite. En billig extragitarr som bara är inställd för slide är ett bra liv för ett gammalt instrument.",
    },
    {
      q: "Passar en resonator för nybörjare?",
      a: "Den kan göra det, om den har rund hals och är väl justerad. Men den är starkare, tyngre och mindre förlåtande än en akustisk i trä, så de flesta har mer glädje av den som gitarr nummer två.",
    },
  ],
};

export default body;
