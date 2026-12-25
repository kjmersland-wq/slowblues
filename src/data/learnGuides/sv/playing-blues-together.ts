import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Blues är gjord för att delas. Formen är densamma överallt, så två främlingar som båda kan en 12-bar kan göra musik på fem minuter. Så går du från att spela ensam till att spela med andra utan att gruva dig.",
  sections: [
    {
      heading: "Steg ett: ett backing track",
      blocks: [
        "Ett backing track är ett band som aldrig tröttnar på dig. Det visar heller ingen nåd: skyndar du dig följer det inte efter. Det är precis vad du behöver.",
        {
          steps: [
            {
              title: "Lyssna igenom en gång",
              text: "Spela inte. Räkna till tolv och hitta var ackorden byter.",
            },
            {
              title: "Spela bara första slaget",
              text: "Ett ackord eller en ton i början av varje takt.",
            },
            {
              title: "Spela rytmen",
              text: "Shuffle eller slow, men så enkelt att du kan prata medan du gör det.",
            },
            {
              title: "Solo ett varv, vila ett varv",
              text: "Att vila betyder att spela tyst komp. Så blir det med människor också.",
            },
            {
              title: "Spela in sista varvet",
              text: "Lyssna en gång, välj en sak att göra bättre, och radera.",
            },
          ],
        },
        { tool: "backing" },
        "Låten går i E. Munspelare behöver ett A-munspel till den.",
      ],
    },
    {
      heading: "Steg två: en person till",
      blocks: [
        "Två är det bästa antalet att lära sig i. Den ena spelar komp ett helt varv medan den andra spelar eller sjunger, och sedan byter ni. Ingen diskussion, bara byte på första takten.",
        {
          list: [
            "**Kom överens om tre saker:** tonart, tempo och vem som börjar.",
            "**Sitt så att ni ser varandras händer och fötter.** Foten är trummisen.",
            "**Tappar du bort dig,** sluta spela och fortsätt lyssna. Nästa etta kommer snart nog.",
            "**Stanna aldrig låten** för ett misstags skull. Ingen minns en fel ton. Alla minns ett stopp.",
          ],
        },
        "Gitarr och munspel är ett klassiskt par: gitarr i E, A-munspel. Ni får gärna vara nybörjare båda två.",
      ],
    },
    {
      heading: "Steg tre: lyssna och svara",
      blocks: [
        "Bra bluesband låter som folk som tycker om varandra. Alla lämnar plats åt den som har ordet.",
        {
          list: [
            "**När någon sjunger är du tyst.** Svara i luckan efter raden, inte ovanpå den.",
            "**När någon tar solo går du ner.** Halva volymen, hälften så många toner.",
            "**Håll er ur vägen för varandra.** Spelar den ena gitarren lågt på halsen, spelar den andra högt. Två gitarrer som gör samma sak är bara en högljudd gitarr.",
            "**Sno med öronen.** Ta de tre sista tonerna den andra spelade och börja ditt eget solo med dem. Det funkar varje gång.",
          ],
        },
        "Sätt på [Muddy Waters](artist:muddy-waters) med [Little Walter](artist:little-walter) och [Otis Spann](artist:otis-spann), och lyssna bara efter vem som *inte* spelar.",
      ],
    },
    {
      heading: "Ditt första bluesjam",
      blocks: [
        "Ett jam är en öppen kväll där ett husband spelar och andra kommer upp på två eller tre låtar. Gå dit en gång bara för att lyssna. Lägg märke till vem som styr och hur man kommer med på listan.",
        {
          steps: [
            {
              title: "Hälsa på den som leder",
              text: "Namn, instrument och ”det här är mitt första jam”. Den meningen öppnar dörrar. Bra ledare tar hand om nybörjare.",
            },
            {
              title: "Ta med lite",
              text: "Instrument, sladd, stämapparat. Munspelare: A, C, D och G om du har dem. Använd förstärkaren som står där.",
            },
            {
              title: "Stäm innan du går upp",
              text: "Ljudlöst, med stämapparat, inte genom högtalarna.",
            },
            {
              title: "Lyssna på beskedet",
              text: "”Shuffle i A, quick change, from the five” betyder: gungande rytm, tonart A, IV-ackordet kommer redan i takt två, och introt börjar på V-ackordet. Hänger du inte med? Fråga. Det tar två sekunder.",
            },
            {
              title: "Spela mindre än du kan",
              text: "Kompa först. När ledaren nickar åt dig räcker det med ett varv solo. Titta sedan på nästa och nicka.",
            },
            {
              title: "Håll koll på slutet",
              text: "En lyft hand, en fot eller en gitarrhals som går ner. Var beredd att stanna.",
            },
            {
              title: "Tacka",
              text: "Husbandet och den som håller i kvällen. Stanna kvar och lyssna på de andra.",
            },
          ],
        },
      ],
    },
    {
      heading: "Jamma tryggt",
      blocks: [
        {
          list: [
            "**Öron:** ha musikproppar nära trummor och förstärkare, både när du är 14 och när du är 74. Ringer det i öronen efteråt var det för starkt.",
            "**El:** inga blöta händer, inga trasiga sladdar, och använd de uttag stället säger åt dig.",
            "**Under 18:** kolla åldersgränsen, för många jam hålls på krogar. Ta med en vuxen, eller fråga musikskolan eller bluesföreningen om ett ungdomsjam.",
            "**Träffar du någon från nätet:** första gången på en offentlig plats eller i ett replokalshus, och berätta för någon var du är. Unga tar med en förälder.",
            "**Vänlighet:** ingen skrattar åt en nybörjare. Gör de det är det fel jam.",
          ],
        },
      ],
    },
    {
      heading: "Tio ord du kommer att höra",
      blocks: [
        {
          table: {
            columns: ["Ord", "Betyder"],
            rows: [
              ["12-bar", "Formen. Tolv takter, tre ackord, och så runt igen."],
              ["Shuffle", "Den gungande rytmen, lång och kort."],
              ["Quick change", "Andra ackordet kommer redan i takt två."],
              ["Slow change", "Du stannar på första ackordet i fyra takter."],
              ["Turnaround", "De två sista takterna, som leder tillbaka till början."],
              ["From the five", "Börja på V-ackordet, alltså i takt nio."],
              ["Stops", "Bandet slår första slaget och är tyst medan någon sjunger."],
              ["Head", "Själva temat, före och efter solona."],
              ["Trade fours", "Ni turas om att spela solo, fyra takter var."],
              ["Take it home", "Sista varvet."],
            ],
          },
        },
        "Vill du att det ska hända varje vecka med samma folk? Då är det dags att läsa [Så startar du ett bluesband](/learn/play/start-a-blues-band).",
      ],
    },
  ],
  faq: [
    {
      q: "Hur bra måste jag vara för att vara med på ett bluesjam?",
      a: "Du bör klara en 12-bar i E och A i jämnt tempo, och kunna stanna när de andra gör det. Du behöver inte spela solo. Kan du lägga ett skönt, tyst komp blir du bjuden igen.",
    },
    {
      q: "Vilka tonarter är vanligast på bluesjam?",
      a: "E, A och G, och efter dem C och D. Finns det blås i bandet möter du Bb och F också.",
    },
    {
      q: "Hur övar vi ihop om vi bor långt ifrån varandra?",
      a: "Spelar man direkt över nätet kommer fördröjningen i vägen. Skicka inspelningar till varandra i stället: den ena spelar in kompet, den andra spelar ovanpå och skickar tillbaka.",
    },
  ],
};

export default body;
