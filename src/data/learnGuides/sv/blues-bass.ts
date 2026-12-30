import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Ingen lägger märke till basen förrän den försvinner. Här lär du dig hålla den, dämpa den och gå med den genom en hel 12-bar, på elbas och på ståbas. Du behöver inte kunna noter.",
  sections: [
    {
      heading: "Ditt jobb i ett bluesband",
      blocks: [
        "Gitarristen berättar historien. Du bygger huset den utspelar sig i. Basen talar om vilket ackord vi är på och var slaget ligger, och den gör det så lugnt att de andra vågar släppa loss.",
        { photo: "alex-dixon-basses", caption: "Alex Dixon, barnbarn till Willie Dixon, med båda verktygen: ståbas och Fender-bas." },
        "[Willie Dixon](artist:willie-dixon) spelade ståbas på många av skivorna från Chess i Chicago. Under 1950-talet tog elbasen över på allt fler scener. Jobbet förblev detsamma, så allt på den här sidan gäller båda.",
        {
          list: [
            "**Elbas** är snabbast att komma igång med. Banden hjälper dig att träffa tonen.",
            "**Ståbas** har inga band, tar mer plats och ger dig en varm, kort ton som inget annat liknar.",
            "**Osäker?** Börja på elbas. Fingrarna lär sig ordningen, och den tar du med dig. [Utrustningsguiden](/learn/instruments/blues-bass-and-amp-guide) hjälper dig att välja.",
          ],
        },
      ],
    },
    {
      id: "electric",
      heading: "Lektion 1: Stäm och håll elbasen",
      blocks: [
        {
          steps: [
            { title: "Stäm från den tjockaste", text: "Strängarna heter E, A, D och G. Det är samma som de fyra djupaste på gitarren, fast en oktav lägre." },
            { title: "Häng den rätt", text: "Använd rem även när du sitter. Basen ska ligga likadant när du reser dig. Halsen pekar lite uppåt." },
            { title: "Ankra tummen", text: "Vila höger tumme på micken eller på E-strängen. Det är ditt räcke." },
            { title: "Slå an med två fingrar", text: "Pekfinger och långfinger turas om. Dra fingret genom strängen så att det landar på strängen ovanför." },
            { title: "Tryck precis bakom bandet", text: "Vänster finger ska ligga tätt intill metallen. Mitt emellan två band får du klämma dubbelt så hårt, och det skallrar ändå." },
          ],
        },
        { tool: "bass-tuner" },
        { photo: "bass-headstock", caption: "Stäm alltid uppåt till tonen. Har du hamnat för högt går du under och kommer upp igen, annars sjunker strängen." },
        "Du är redo när du kan spela fyra jämna toner på varje sträng utan att titta på högerhanden.",
      ],
    },
    {
      id: "upright",
      heading: "Lektion 2: Stå med ståbasen",
      blocks: [
        "En ståbas ska luta sig mot dig, inte tvärtom. Håller du upp den med vänsterhanden är du slut efter tio minuter.",
        {
          steps: [
            { title: "Ställ in höjden", text: "Dra ut stackeln längst ner tills översadeln på greppbrädan är ungefär i höjd med ögonbrynen. Skruva åt ordentligt." },
            { title: "Hitta balansen", text: "Stå lite snett bakom basen. Låt bakkanten vila mot höften och insidan av vänster knä. Släpp med båda händerna ett ögonblick. Står den kvar står du rätt." },
            { title: "Gör ett C med vänsterhanden", text: "Tummen bakom halsen, mitt emot långfingret. Tryck med armens tyngd, inte med tummen." },
            { title: "Greppa med 1, 2 och 4", text: "Längst ner på halsen använder du pekfinger, långfinger och lillfinger. Ringfingret hjälper lillfingret. Från pek- till lillfinger är det två halvtoner, inte tre som på elbas." },
            { title: "Dra med sidan av fingret", text: "Lägg höger tumme mot kanten av greppbrädan, nära slutet. Dra strängen åt sidan med hela sidan av pekfingret. Ljudet kommer av kött och tyngd, inte av fart." },
          ],
        },
        "Utan band är det örat som bestämmer. Spela den lösa A-strängen, leta upp A på E-strängen och flytta fingret tills de två slutar skava mot varandra. Fem minuter av det om dagen slår alla klistermärken på halsen.",
        "Får du blåsor, sluta. Hård hud kommer av korta pass, inte av tapperhet.",
      ],
    },
    {
      id: "roots",
      heading: "Lektion 3: Grundtonerna genom 12-bar",
      blocks: [
        "Nu ska du spela en hel blues med tre toner. Fyra lika slag i varje takt, och bara grundtonen.",
        {
          table: {
            columns: ["Takt", "Ackord", "Så hittar du den på basen"],
            rows: [
              ["1 till 4", "E7", "Lös E-sträng"],
              ["5 och 6", "A7", "Lös A-sträng"],
              ["7 och 8", "E7", "Lös E-sträng"],
              ["9", "B7", "2:a bandet på A-strängen"],
              ["10", "A7", "Lös A-sträng"],
              ["11", "E7", "Lös E-sträng"],
              ["12", "B7", "2:a bandet på A-strängen, och så börjar allt om"],
            ],
          },
        },
        "Räkna högt. Basisten är den enda som aldrig får gå vilse.",
        { tool: "counter" },
        { tool: "backing" },
        "Du är redo när du kan spela tre rundor i rad och prata med någon efteråt utan att vara svettig.",
      ],
    },
    {
      id: "muting",
      heading: "Lektion 4: Tystnaden mellan tonerna",
      blocks: [
        "Skillnaden mellan en nybörjare och en basist är inte tonerna. Det är vad som händer när tonen ska sluta.",
        {
          list: [
            "**Vänster hand:** släpp trycket men låt fingret ligga kvar. Tonen dör direkt.",
            "**Höger hand:** fingret som ska spela nästa ton landar lite före och stoppar den gamla.",
            "**Strängarna du inte använder:** tummen följer med uppåt och vilar på dem.",
            "**Gammal klang:** lägg handflatans kant lätt på strängarna vid stallet och spela med tummen. Kort, rund och dunkande, nästan som en ståbas.",
          ],
        },
        "Öva så här: en ton på 1, tyst på 2, en ton på 3, tyst på 4. Tystnaden ska vara lika exakt som tonen.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lektion 5: Shuffle",
      blocks: [
        "I en shuffle är varje slag delat i tre, och du spelar det första och det sista. Lång, kort, lång, kort.",
        { figure: "shuffle" },
        {
          list: [
            "**Enklast:** håll dig på fyra lugna slag och låt trummorna svänga runt dig. Många stora skivor gör precis så.",
            "**Ett steg upp:** lägg in den korta tonen bara före 1 och 3. Den knuffar bandet framåt.",
            "**Vanligt misstag:** att göra alla åttondelar lika långa. Då marscherar det. Säg ”hum-pa, hum-pa” högt medan du spelar.",
          ],
        },
      ],
    },
    {
      id: "walking",
      heading: "Lektion 6: Walking bass",
      blocks: [
        "Att walka är att ta en promenad genom ackordet, med en ny ton på varje slag. Du behöver bara en figur.",
        { figure: "bass-walk" },
        {
          table: {
            columns: ["Ackord", "Första takten", "Andra takten"],
            rows: [
              ["E7", "E-sträng 0, 4 · A-sträng 2, 4", "A-sträng 5, 4, 2 · E-sträng 4"],
              ["A7", "A-sträng 0, 4 · D-sträng 2, 4", "D-sträng 5, 4, 2 · A-sträng 4"],
              ["B7 (en takt)", "A-sträng 2 · D-sträng 1, 4 · G-sträng 1", "gå vidare till A7"],
            ],
          },
        },
        "När figuren sitter kommer hemligheten: Den sista tonen i takten ska peka på nästa ackord. Ska du till A kan du spela G♯ precis före. Det kallas ledton, och det är den som får folk att nicka.",
        "Börja på 60 BPM. Tempot kommer när du slutar tänka på det.",
      ],
    },
    {
      id: "slow",
      heading: "Lektion 7: Slow blues",
      blocks: [
        "I slow blues är det långt mellan slagen, och det är frestande att fylla hålen. Låt bli.",
        {
          steps: [
            { title: "Spela grundtonen på 1", text: "Låt den ligga ända till 3." },
            { title: "Lägg kvinten på 3", text: "Över E7 är det 2:a bandet på A-strängen." },
            { title: "Svara bara en gång per rad", text: "Gå upp till nästa ackord i den fjärde takten, och håll dig annars hemma." },
          ],
        },
        "[Så spelar du slow blues](/learn/play/how-to-play-slow-blues) förklarar 12/8 för alla instrument.",
      ],
    },
    {
      id: "drummer",
      heading: "Lektion 8: Bli vän med bastrumman",
      blocks: [
        "Bas och bastrumma ska låta som ett enda instrument. Ställ dig så att du ser trummisens fot.",
        {
          list: [
            "Spela bara ihop med bastrumman en hel runda. Inte en ton till.",
            "Ligg ett hårstrå bakom slaget i slow blues, och mitt på i shuffle. Aldrig före.",
            "Hör du inte vad trummisen gör spelar du för mycket.",
          ],
        },
        "Har du ingen trummis än kan du använda [trumsidan](/learn/play/blues-drums) för att lära dig vad du ska lyssna efter.",
      ],
    },
    {
      id: "turnaround",
      heading: "Lektion 9: Turnaround och slut",
      blocks: [
        "De två sista takterna är skylten som säger ”en gång till”. Den här klättrar rakt upp i B7:",
        {
          table: {
            columns: ["Slag", "1", "2", "3", "4"],
            rows: [
              ["Takt 11", "E-sträng 0", "E-sträng 4", "A-sträng 0", "A-sträng 1"],
              ["Takt 12", "A-sträng 2, låt den klinga", "·", "·", "·"],
            ],
          },
        },
        "När låten ska sluta spelar du takt 11 likadant och landar på E i stället för B7. Titta på den som sjunger. Slutet kommer med en nick.",
      ],
    },
    {
      id: "plan",
      heading: "En plan för fyra veckor",
      blocks: [
        "Femton minuter om dagen slår två timmar på söndagen.",
        {
          table: {
            columns: ["Vecka", "De första fem minuterna", "Resten"],
            rows: [
              ["1", "Stämma, hålla, två fingrar", "Grundtoner till backing track"],
              ["2", "Ton och tystnad", "Hel 12-bar utan att räkna högt"],
              ["3", "Shuffle på ett ackord", "Walking över E7 och A7"],
              ["4", "Walking med ledtoner", "Tre rundor med turnaround, och spela in det"],
            ],
          },
        },
        "Efter fyra veckor är du redo för [ditt första jam](/learn/play/playing-blues-together). Basister får alltid vara med.",
      ],
    },
    {
      id: "listen",
      heading: "Lyssna på de här",
      blocks: [
        "Spela dem på något med ordentlig botten. I telefonen finns inte basen.",
        {
          list: [
            "**Muddy Waters, ”Hoochie Coochie Man”:** Willie Dixon på ståbas. Hör hur mycket pausen betyder.",
            "**Howlin' Wolf, ”The Red Rooster”:** Dixon igen, så sent och så tungt att det nästan stannar.",
            "**Albert King, ”Born Under a Bad Sign”:** Donald ”Duck” Dunn. Basriffet är låten.",
            "**B.B. King, ”The Thrill Is Gone”:** Jerry Jemmott visar hur lite du behöver spela.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Är bas lättare än gitarr?", a: "Det går fortare att bli till nytta på bas. Du kan spela en hel blues med tre toner efter några dagar. Att bli riktigt bra tar lika lång tid som på allt annat." },
    { q: "Kan jag lära mig bas utan att kunna gitarr?", a: "Ja. Basen är ett eget instrument, och många av de bästa började direkt på den. Kan du gitarr sedan tidigare känner du igen strängarna, men du måste lära dig att spela mindre." },
    { q: "Hur lång tid tar det att lära sig ståbas?", a: "Räkna med några veckor innan tonen blir rund, och några månader innan du träffar rent utan att leta. En lärare de första gångerna är väl använda pengar, för fel handställning kan ge ont i handen." },
    { q: "Ska jag spela med fingrarna eller plektrum?", a: "Båda är tillåtna. Fingrarna ger den runda blueston de flesta är ute efter. Plektrum ger mer klick och passar hårdare bluesrock." },
  ],
};

export default body;
