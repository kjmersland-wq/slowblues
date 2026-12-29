import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Gitarren är bara halva inköpslistan. Den andra halvan är liten, billig och lätt att glömma tills butiken har stängt. Här är det du behöver för blues, det som kan vänta och det du kan låna.",
  sections: [
    {
      heading: "Hela listan",
      blocks: [
        {
          table: {
            columns: ["Vad", "Behöver du det?", "Varför"],
            rows: [
              [
                "Gitarr",
                "Ja",
                "Se [sex gitarrer under 500 euro](/learn/instruments/best-guitars-for-slow-blues-under-500)",
              ],
              ["Stämapparat", "Ja", "En gratisapp räcker. En klämma funkar när det är stökigt i rummet."],
              ["Kabel", "Bara till elgitarr", "Tre meter räcker gott hemma"],
              ["Övningsförstärkare", "Bara till elgitarr", "Liten, med hörlursuttag"],
              ["Plektrum", "Ja", "Köp en näve. De försvinner."],
              ["Extra strängar", "Ja", "Det går alltid av en på en söndag"],
              ["Axelband", "Ja, om du står", "Och det håller gitarren stilla när du sitter"],
              ["Slide", "Från lektion sex", "Glas är mjukare, metall är ljusare"],
              ["Capo", "Kan vänta", "Bra att ha när du sjunger"],
            ],
          },
        },
      ],
    },
    {
      heading: "Småsakerna vi skulle köpa",
      blocks: [
        {
          gear: [
            { id: "korg-pitchclip-2", text: "Kläms på huvudet och känner tonen genom träet, så den struntar i att tv:n är på." },
            { id: "daddario-exl110", text: "Nickelsträngar från 10 till 46. Ett vanligt set, tunt nog att benda och tjockt nog att ge något tillbaka." },
            { id: "dunlop-tortex-088", text: "Tolv plektrum på 0,88 mm. Styva nog för enstaka toner, mjuka nog för en shuffle." },
            { id: "boss-cable-3m", text: "Tre meter med rak plugg i båda ändar. Inget spännande, och det är hela poängen." },
          ],
        },
      ],
    },
    {
      heading: "Den första förstärkaren",
      blocks: [
        "Hemma behöver du lite effekt och ett hörlursuttag. [Boss Katana Mini](gear:boss-katana-mini) går på batteri och har båda delarna. Vill du hellre ha ett äkta rör, titta på [Marshall DSL5CR](gear:marshall-dsl5cr). Den kostar mer, går att skruva ner till en halv watt och har hörlursuttag den också. Resten står i [guiden till bluesförstärkare](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Strängar: vilka för blues?",
      blocks: [
        {
          list: [
            "**Elgitarr:** ett 9-set är lättast att benda, 10 ger lite mer att ta i. Båda funkar fint för blues.",
            "**Akustisk:** be om tunna strängar. De är snällare medan fingertopparna får ett nytt lager.",
            "**Slide:** gå ett steg grövre, så att glaset inte trycker ner strängen på banden.",
            "**Byt dem** när de känns sträva eller inte vill hålla stämningen. Spelar du varje dag blir det varannan månad eller så.",
          ],
        },
      ],
    },
    {
      heading: "Behöver du ett capo?",
      blocks: [
        "Inte till att börja med. Vår kurs går i E, med lösa strängar, och behöver ingenting på halsen. Capot kommer in när du sjunger och tonarten inte passar rösten: du behåller de lätta greppen och flyttar upp allt. [Albert Collins](artist:albert-collins) använde ett högt upp på halsen, och ingen kallade det fusk. [Dunlop Trigger Fly](gear:dunlop-trigger-fly) passar både elgitarr och akustisk.",
      ],
    },
    {
      heading: "Det här kan vänta",
      blocks: [
        {
          list: [
            "**Pedaler.** Spela några månader först. Läs sedan om [reverb och overdrive](/learn/instruments/blues-amp-buying-guide#pedals).",
            "**Gitarr nummer två.** Du kommer att vilja ha en. Vänta ändå.",
            "**Hårt fodral.** En vadderad väska räcker tills du börjar resa.",
            "**Looper.** Riktigt kul när du kan hålla takten, och en spegel som aldrig ljuger.",
          ],
        },
      ],
    },
    {
      heading: "Spelar du hellre munspel?",
      blocks: [
        "Då är listan en rad lång: ett diatoniskt munspel i A. Det passar hela vår [munspelskurs](/learn/play/harmonica). [Hohner Special 20](gear:hohner-special-20-a) är ett tryggt ställe att börja.",
      ],
    },
    {
      heading: "Före den första kvällen",
      blocks: [
        {
          steps: [
            { title: "Stäm gitarren", text: "Använd klämman, eller tonerna på [vår gitarrsida](/learn/instruments/best-blues-guitar-for-beginners)." },
            { title: "Vrid ner förstärkaren innan du pluggar in", text: "Öronen och grannen tackar dig." },
            { title: "Låt gitarren stå framme", text: "På ett stativ eller en krok, inte i väskan under sängen. En gitarr du ser blir spelad på." },
            { title: "Öppna lektion ett", text: "[Gitarrkursen](/learn/play/guitar) är gratis och börjar från noll." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Vad behöver en nybörjare för att spela bluesgitarr?", a: "En gitarr som håller stämningen, stämapparat, några plektrum och extra strängar. Till elgitarr behöver du också en liten förstärkare och en kabel. Allt annat kan vänta." },
    { q: "Är startpaket en bra idé?", a: "Några är det. Titta först på vilken gitarr som ligger i. Står det inte på kartongen väljer du delarna själv. Med listan ovan tar det tio minuter." },
    { q: "Kan jag spela elgitarr utan förstärkare?", a: "Några kvällar, ja, i ett tyst rum. Men då hör du inte vad handen gör med tonen, och i blues är det halva lektionen." },
  ],
};

export default body;
