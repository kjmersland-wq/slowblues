import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Elbas eller ståbas, hur stor förstärkare, och hur får du halsen att sluta bråka? Här är det du behöver för att köpa rätt första gången, ställa in basen själv och få den att låta som blues.",
  sections: [
    {
      id: "choose",
      heading: "Elbas eller ståbas?",
      blocks: [
        {
          table: {
            columns: ["", "Elbas", "Ståbas"],
            rows: [
              ["Komma igång", "Samma kväll", "Några veckor innan tonen sitter"],
              ["Ljud", "Rund och tydlig, tål hög volym", "Varm och kort, trä och luft"],
              ["Plats", "Bakom en dörr", "Ett hörn av vardagsrummet, och en stor bil"],
              ["Utan förstärkare", "Nästan ljudlös", "Fyller ett rum"],
              ["Passar till", "Chicago, Texas, soulblues, bluesrock", "Tidig Chicago, jump, akustisk blues"],
            ],
          },
        },
        "Tvekar du, välj elbas. Du kan alltid gå över till ståbas senare, och då kan du tonerna redan.",
      ],
    },
    {
      id: "electric",
      heading: "Välj elbas",
      blocks: [
        { photo: "precision-bass", caption: "En Precision Bass i sitt fodral. Leo Fender började sälja modellen 1951, och den delade micken kom 1957." },
        {
          list: [
            "**P-bas:** en delad mick i mitten. Tjock, enkel och omöjlig att ställa in helt fel. Det här är ljudet på väldigt många bluesskivor.",
            "**J-bas:** två mickar och smalare hals. Mer morr och fler val.",
            "**PJ:** en P-mick och en J-mick på samma bas. Bra när du inte vet vad du gillar än.",
            "**Kort mensur (30 tum):** kortare väg mellan banden. Snällt mot barn, små händer och onda axlar. Vanlig längd är 34 tum.",
          ],
        },
        {
          gear: [
            { id: "la-select-bass", text: "En hel bas för lite pengar. Lägg det du sparar på förstärkare och en timmes justering." },
            { id: "squier-affinity-pj", text: "Två mickar, så du får både det tjocka och det morrande ljudet. Den tryggaste första basen på listan." },
            { id: "fender-player-ii-p", text: "Den klassiska P-basen. Håller i trettio år och är lätt att sälja igen." },
          ],
        },
        "Är halsen för lång, prova den här:",
        {
          gear: [
            { id: "ibanez-tmb30", text: "Kort hals, låg vikt och två mickar. Bra för ungdomar och för dig som sitter och spelar." },
          ],
        },
      ],
    },
    {
      id: "strings",
      heading: "Strängar: runda eller flata?",
      blocks: [
        "Strängarna ändrar ljudet mer än en ny bas gör.",
        {
          list: [
            "**Roundwound** har räfflor du kan känna. Klar ton med lite skrap. De sitter på de flesta nya basar.",
            "**Flatwound** är släta som en linjal. Mörk och kort ton, nära ståbasen. De håller länge och är snälla mot fingrarna.",
          ],
        },
        {
          gear: [
            { id: "daddario-exl170", text: "Vanliga roundwound i 45 till 100. Byt när basen låter som ett blött rep." },
            { id: "daddario-chromes-ecb81", text: "Flatwound för det gamla ljudet. Sätt på dem en gång, och du kanske aldrig byter tillbaka." },
          ],
        },
        "Byt en sträng i taget, så behåller halsen spänningen.",
      ],
    },
    {
      id: "setup",
      heading: "Ställ in elbasen själv",
      blocks: [
        "Du behöver insexnycklar, en liten skruvmejsel, stämapparat, capo och en linjal med halva millimeter. Sätt på nya strängar först, och gör allt i den här ordningen.",
        { figure: "bass-setup" },
        {
          steps: [
            { title: "Stäm basen", text: "Alla mått gäller när strängarna är stämda." },
            { title: "Mät halskurvan", text: "Capo på 1:a bandet. Tryck ner E-strängen på sista bandet. Vid 8:e bandet ska det vara runt 0,3 mm luft, ungefär som ett visitkort." },
            { title: "Justera dragstången försiktigt", text: "För mycket luft: vrid medurs. För lite: moturs. Ett kvarts varv, stäm om, mät igen. Är den hård och inte vill, sluta och gå till en gitarrverkstad." },
            { title: "Ställ stränghöjden", text: "Mät vid 17:e bandet, utan capo. Runt 2,4 mm för E och 2,0 mm för G är ett bra ställe att börja. Skallrar det överallt, gå upp lite." },
            { title: "Ställ micken", text: "Tryck ner strängen på sista bandet. Runt 2,8 mm under E och 2,0 mm under G. För nära ger ojämnt ljud och konstiga toner." },
            { title: "Ställ oktaven", text: "Jämför flageoletten över 12:e bandet med den nedtryckta tonen på samma ställe. Är den nedtryckta för hög flyttar du sadeln bakåt. Är den för låg flyttar du den framåt." },
          ],
        },
        "Siffrorna är Fenders utgångspunkt för en vanlig hals med radie 9,5 till 12 tum. Spelar du hårt vill du ha lite högre strängar. Vill du inte skruva själv, lämna in basen till en gitarrtekniker en gång. Det förändrar en billig bas mer än något annat.",
      ],
    },
    {
      id: "knobs",
      heading: "Rattarna på basen",
      blocks: [
        {
          list: [
            "**Volym:** börja på fullt, och gå ner lite om det blir hårt.",
            "**Ton:** skruva av hälften. För gammal blues, skruva ner nästan helt.",
            "**Två volymrattar (J eller PJ):** halsmicken på fullt, den bakre på hälften.",
            "**Var du slår an:** nära halsen ger värme, nära stallet ger morr. Det är den bästa tonkontroll du har, och den är gratis.",
          ],
        },
      ],
    },
    {
      id: "upright",
      heading: "Välj ståbas",
      blocks: [
        "De flesta vuxna spelar 3/4. Det låter litet, men det är den vanliga storleken. 4/4 är ovanligt.",
        {
          list: [
            "**Laminerat trä** tål torr luft, bilresor och källare. Det räcker gott för blues, och många föredrar den korta tonen.",
            "**Massivt lock** ger mer djup och liv, men spricker lättare i torr luft. Håll 40 till 60 procents fuktighet.",
            "**Elektrisk ståbas** har samma mensur och känsla, men får plats i en liten bil och tjuter inte på scenen.",
          ],
        },
        {
          gear: [
            { id: "electric-double-bass", text: "Smal ståbas med mick, förförstärkare och hörlursutgång. Du kan öva mitt i natten." },
            { id: "student-double-bass", text: "Akustisk 3/4 med laminerat lock, stråke och fodral. Tål ett liv på vägarna." },
            { id: "deluxe-double-bass", text: "Massivt skuret lock och varmare botten. För dig som vet att det blir ståbas." },
          ],
        },
        "Lägg undan pengar till en fiolbyggare eller basverkstad. En ny ståbas behöver nästan alltid ställas in innan den är skön att spela på.",
      ],
    },
    {
      id: "upright-setup",
      heading: "Ställ in ståbasen",
      blocks: [
        {
          list: [
            "**Stallet** är löst och hålls av strängarna. Det ska stå rakt, med fötterna platt mot locket, i linje med hacken i f-hålen. Lutar det mot halsen, lossa strängarna lite och räta upp det försiktigt med båda händerna.",
            "**Stränghöjden** mäts vid greppbrädans slut. En vanlig klassisk inställning är runt 10 mm för E och 5 mm för G. Många som spelar pizzicato ligger på hälften. Har stallet justerhjul kan du skruva själv, lika mycket på båda sidor.",
            "**Ljudpinnen** inne i basen ska du aldrig röra. Faller den, lossa strängarna och ring verkstaden.",
            "**Strängarna:** sena eller syntetsena ger duns och kort klang. Stål ger längre ton och är lättare att förstärka.",
          ],
        },
        { photo: "alex-dixon-basses", caption: "Alex Dixon med en P-bas och en ståbas. Samma jobb, två temperament." },
      ],
    },
    {
      id: "amps",
      heading: "Välj basförstärkare",
      blocks: [
        "Djupa toner kräver mer effekt än ljusa. En gitarrförstärkare på 20 watt är stark. En basförstärkare på 20 watt är för vardagsrummet. Spela inte bas högt genom en gitarrförstärkare, för högtalaren är inte byggd för det.",
        { photo: "bass-and-amp", caption: "En Precision Bass och en Fender Bassman. Den första Bassman gjordes för just den här sortens bas." },
        {
          table: {
            columns: ["Var", "Så mycket behöver du"],
            rows: [
              ["Hemma", "10 till 40 watt, 8 tums högtalare, eller hörlurar"],
              ["Rep utan trummor", "40 till 50 watt"],
              ["Band med trummor", "100 watt eller mer, 12 tum eller 2 x 10"],
              ["Större scen", "300 till 500 watt, eller en linje rakt till PA:t"],
            ],
          },
        },
        "Hemma:",
        {
          gear: [
            { id: "vox-amplug-3-bass", text: "Stor som en tändsticksask. Rakt i basen, hörlurar i, och ingen hör dig." },
            { id: "fender-rumble-25", text: "Lätt och enkel, med hörlursutgång. En hel generation har börjat på en sådan." },
            { id: "ampeg-rocket-bass-108", text: "30 watt och det runda Ampeg-ljudet många basister har vuxit upp med." },
          ],
        },
        "Med band:",
        {
          gear: [
            { id: "orange-crush-bass-50", text: "12 tum och inbyggd stämapparat. Bra till rep och små ställen." },
            { id: "fender-rumble-100", text: "Det minsta vi skulle ta med till en trummis. Lätt att bära." },
            { id: "fender-rumble-500", text: "2 x 10 tum och krafter över. Väger mindre än du tror." },
          ],
        },
      ],
    },
    {
      id: "settings",
      heading: "Ett bra bluesljud på fem minuter",
      blocks: [
        {
          table: {
            columns: ["", "Bas", "Lågt mellanregister", "Högt mellanregister", "Diskant"],
            rows: [
              ["Gammal Chicago", "5", "6", "4", "2"],
              ["Shuffle med band", "5", "7", "5", "4"],
              ["Slow blues", "6", "5", "4", "3"],
              ["Bluesrock", "5", "6", "7", "5"],
            ],
          },
        },
        "På den här skalan är 5 mitten. Börja där och flytta en ratt i taget. Försvinner du i bandet, höj mellanregistret, inte basen. Bullrar rummet, sänk basen och lyft upp förstärkaren från golvet.",
      ],
    },
    {
      id: "pickup",
      heading: "Ståbasen genom förstärkare",
      blocks: [
        "Ståbas och hög volym är ett gräl om rundgång. Så vinner du det:",
        {
          steps: [
            { title: "Sätt på en pickup", text: "Den fångar ljudet i träet i stället för i luften." },
            { title: "Stå framför och vid sidan av", text: "Låt inte förstärkaren peka rakt in i f-hålen." },
            { title: "Ta bort det allra lägsta", text: "Finns det ett filter märkt HPF eller low cut, använd det. Mullret försvinner, tonen blir kvar." },
            { title: "Vänd fasen", text: "Har du en fasknapp, prova båda lägena och välj det som tjuter minst." },
          ],
        },
        {
          gear: [
            { id: "kna-db-1", text: "Kläms in i stallet utan att basen ändras. Enkelt att börja med." },
            { id: "fishman-bp-100", text: "Två element vid stallet och en kraftig, tydlig ton som skär igenom." },
          ],
        },
      ],
    },
    {
      id: "used",
      heading: "Köper du begagnat?",
      blocks: [
        {
          list: [
            "Titta längs halsen. Den ska vara nästan rak, utan vridning.",
            "Spela varje band på varje sträng. Lyssna efter skaller och döda toner.",
            "Vrid på alla rattar. Knaster är billigt att laga, en skev hals är det inte.",
            "På ståbas: leta efter sprickor i locket, lösa kanter och en hals som släppt.",
            "Ta med någon som spelar. Det kostar en kaffe.",
          ],
        },
        "Sedan är det bara att börja. [Lär dig spela bluesbas](/learn/play/blues-bass) tar dig genom din första 12-bar.",
      ],
    },
  ],
  faq: [
    { q: "Hur många watt behöver jag till bas med trummor?", a: "Räkna med 100 watt som minimum med akustiska trummor. Har stället ett PA kan du ha en mindre förstärkare för dig själv och skicka en linje till mixern." },
    { q: "Kan jag använda min gitarrförstärkare till bas?", a: "Väldigt lågt går det bra. Högt kan du förstöra högtalaren. En liten basförstärkare eller en hörlursförstärkare är säkrare." },
    { q: "Vilken bas passar barn?", a: "En med kort mensur, 30 tum. Den är lättare att nå runt och väger mindre. Många vuxna behåller den också." },
    { q: "Hur ofta måste jag ställa in basen?", a: "Kolla den när årstiden skiftar. Halsen rör sig med fuktigheten. Ofta räcker ett kvarts varv på dragstången." },
  ],
};

export default body;
