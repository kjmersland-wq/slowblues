import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "En kvart om dagen, fem dagar i veckan, i tolv veckor. Planen tar dig genom våra gratislektioner i rätt ordning och hjälper dig när det låter fel. På slutet spelar du en 12-bar blues för en annan människa.",
  sections: [
    {
      heading: "Så funkar planen",
      blocks: [
        {
          list: [
            "**Tre minuter:** värm upp med något du redan kan.",
            "**Åtta minuter:** veckans lektion, långsamt.",
            "**Fyra minuter:** spela för nöjes skull, till ett backing track eller ensam.",
          ],
        },
        "Räcker inte en vecka, ta två. Planen har ingen examen. Missar du några dagar börjar du om på förra veckans lektion och fortsätter därifrån. Och spela in dig själv med mobilen en gång i veckan. Du kommer att tro att ingenting händer, ända tills du hör vecka ett igen i vecka sex.",
        "Innan du börjar behöver du ett instrument som är stämt. Har du inget än, läs [Välj ditt bluesinstrument](/learn/instruments).",
      ],
    },
    {
      id: "guitar",
      heading: "Gitarr: vecka för vecka",
      blocks: [
        "Alla lektioner finns i [gitarrkursen](/learn/play/guitar). Den går i E, med ackorden E, A och B7.",
        {
          unnumbered: true,
          steps: [
            {
              title: "Vecka 1: Öronen först, Stämning och hållning",
              text: "Räkna tolv takter högt till låten innan du spelar en enda ton. Stäm sedan, sätt dig bra och slå an. Du är klar när alla sex strängarna ringer rent.",
            },
            {
              title: "Vecka 2: E och A",
              text: "Växla mellan två ackord. Du är klar när du klarar E, A, E fyra gånger utan att stanna.",
            },
            {
              title: "Vecka 3 och 4: 12-takter, långsamt",
              text: "Lägg till B7 och spela hela formen. Det här är den stora, så den får två veckor. Du är klar när du har räknat och spelat alla tolv takterna utan att tappa bort dig.",
            },
            {
              title: "Vecka 5: Shuffle",
              text: "Lång, kort, lång, kort. Säg det högt medan du spelar. Du är klar när det fortfarande gungar efter en hel minut.",
            },
            {
              title: "Vecka 6: Dämpning och accenter",
              text: "Lär dig stoppa ett ackord. Tystnaden är halva rytmen.",
            },
            {
              title: "Vecka 7: Hammer-on, och en smak av slide",
              text: "Två toner på ett anslag. Har du en slide tar du slidelektionen också. Annars spelar du shufflen från vecka 5 med det nya tricket i.",
            },
            {
              title: "Vecka 8: Bending och vibrato",
              text: "Tryck strängen tills tonen verkligen är framme. Sjung den först, och benda upp till det du sjöng.",
            },
            {
              title: "Vecka 9: Dina första bluestoner",
              text: "Fem toner som hör ihop. Spela dem långsamt upp och ner, och stanna på den du gillar.",
            },
            {
              title: "Vecka 10: Kall, svar och rum",
              text: "Fråga med fyra toner, vänta, svara med fyra andra.",
            },
            {
              title: "Vecka 11: Din första bluesfras",
              text: "En fras som är din, över den långsamma 12-bar-formen.",
            },
            {
              title: "Vecka 12: Spela för någon",
              text: "Två varv 12-bar: ett med ackord, ett med din fras. En vän, ett barnbarn, katten om det kniper. Sedan har du haft din första publik.",
            },
          ],
        },
        "Stäm gitarren här. Strängarna går från låg till hög.",
        { tool: "tuner" },
      ],
    },
    {
      id: "harmonica",
      heading: "Munspel: vecka för vecka",
      blocks: [
        "Alla lektioner finns i [munspelskursen](/learn/play/harmonica). Den använder ett A-munspel och ger dig blues i E, så du kan spela ihop med någon som följer gitarrplanen.",
        {
          unnumbered: true,
          steps: [
            {
              title: "Vecka 1: Öronen först, Hållning och försegling",
              text: "Räkna tolv takter. Håll sedan munspelet, slappna av i läpparna och andas genom hål 4. Du är klar när en ton räcker ett helt andetag.",
            },
            {
              title: "Vecka 2: Entoner vs. ackord",
              text: "Från tre hål till ett, och tillbaka. Du är klar när du själv väljer vad som kommer ut.",
            },
            {
              title: "Vecka 3: Andra positionen",
              text: "Sug på hål 1 till 4. Det är hemma i bluesen. Stanna där tills du trivs.",
            },
            {
              title: "Vecka 4 och 5: Ett 12-takters riff",
              text: "Sug 4, sug 3, blås 2, sug 2. Långsamt och jämnt, tills det blir tråkigt.",
            },
            {
              title: "Vecka 6: Rytmisk repetition",
              text: "Samma riff tio gånger på exakt samma sätt, som ett tåg.",
            },
            {
              title: "Vecka 7 och 8: Första bend",
              text: "Hål 2, på sug. Från ”i” till ”å” inne i munnen. Prova fem minuter om dagen, inte mer, och spela riffet resten av tiden.",
            },
            {
              title: "Vecka 9: Bend-kontroll och vibrato",
              text: "Stanna där nere i två sekunder. Sitter inte benden än lägger du veckan på den och tar kontrollen senare.",
            },
            {
              title: "Vecka 10: Klang, anslag och handeffekter",
              text: "Öppna och stäng händerna. Det är där wah-wah-ljudet bor.",
            },
            {
              title: "Vecka 11: Kall och svar",
              text: "Spela riffet, vänta, och låt nästa sluta på ett annat sätt.",
            },
            {
              title: "Vecka 12: Bygga en bluesfras, för någon",
              text: "Ditt riff, en bend, en takts paus, över den långsamma 12-bar-formen. Och en som lyssnar.",
            },
          ],
        },
        "Tryck på hålen för att höra hur de ska låta. Det här är ett A-munspel, och hemmabasen är markerad.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Räkna med: 12-bar i E",
      blocks: [
        "Tryck på start och räkna högt till klicken. Först räknar du bara. Sedan spelar du ackordet som lyser, ett slag i varje takt. Munspelare kan suga på hål 1 till 4 när E lyser och vila på de andra.",
        { tool: "counter" },
        "När det sitter går du över till riktig musik. Den här går långsamt, i E, och har all tid i världen.",
        { tool: "backing" },
      ],
    },
    {
      heading: "När det låter fel",
      blocks: [
        {
          list: [
            "**En sträng skallrar:** flytta fingret ända fram till bandet, och kolla att det inte lutar sig mot strängen bredvid. Att trycka hårdare hjälper sällan.",
            "**Ackordbytet kommer för sent:** säg taktnumret högt när du byter. Ordet drar handen med sig.",
            "**Du tappar bort dig runt takt 7 eller 8:** det gör nästan alla. Klappa igenom den biten tre gånger utan instrument.",
            "**Shufflen blir platt och jämn:** säg ”bom-ba, bom-ba” och låt ”ba” komma sent.",
            "**Solot låter trångt:** spela hälften så många toner, hälften så fort.",
            "**Munspelet ger dig flera toner:** läpparna är för öppna. Tänk på att vissla.",
            "**Munspelet låter strypt:** du trycker eller andas för hårt. Släpp ner käken och spela som om någon sover i rummet.",
          ],
        },
      ],
    },
    {
      heading: "Och sedan?",
      blocks: [
        "Ta ett varv till. Andra gången hör du sådant du missade. Gå djupare med [Så spelar du slow blues](/learn/play/how-to-play-slow-blues), eller leta upp en vän och läs [Spela blues tillsammans](/learn/play/playing-blues-together).",
      ],
    },
  ],
  faq: [
    {
      q: "Hur lång tid tar det att lära sig bluesgitarr?",
      a: "Till en enkel 12-bar: två till tre månader med en kvart de flesta dagar. Tills du känner dig hemma på ett jam: ofta ett år eller två. Tills du är färdig: det har ingen lyckats med än.",
    },
    {
      q: "Måste jag kunna noter?",
      a: "Nej. Det mesta av bluesen har gått från öra till öra. Det hjälper att kunna ackordens namn och att kunna räkna till tolv.",
    },
    {
      q: "Räcker verkligen en kvart om dagen?",
      a: "Ja, i början. Fingrar och läppar lär sig mellan passen, medan du gör något annat. En kvart varje dag slår två timmar på söndag.",
    },
  ],
};

export default body;
