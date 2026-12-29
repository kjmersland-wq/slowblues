import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Halvparten av bluestonen kommer fra gitaren og hendene. Resten kommer fra kassa bak deg. Her er seks forsterkere til blues, fra den lille på kjøkkenbenken til Fender Blues Junior.",
  sections: [
    {
      heading: "Rør, transistor eller modellering?",
      blocks: [
        "Rør gir etter når du tar i. Det er den myke knekken du hører på så mange gamle bluesplater. Men rør vil jobbe litt før de synger, og jobbing bråker.",
        {
          table: {
            columns: ["", "Rør", "Transistor og modellering"],
            rows: [
              ["Klang", "Varm, svarer på hånda", "Ren og jevn, mange lyder i samme kasse"],
              ["Lavt volum", "Våkner først når du skrur opp", "Låter bra også når huset sover"],
              ["Hodetelefoner", "Ofte ikke", "Som regel"],
              ["Vekt", "Tung", "Lett"],
              ["Stell", "Rør slites og må byttes", "Nesten ingenting"],
            ],
          },
        },
        "Det finnes ikke noe riktig svar her. Spiller du mest etter at andre har lagt seg, vinner modellering. Vil du kjenne at tonen svarer deg, vinner rør.",
      ],
    },
    {
      heading: "Hvor mange watt trenger du?",
      blocks: [
        "Færre enn du tror. Du trenger rundt ti ganger så mange watt for at det skal låte dobbelt så høyt. En rørforsterker låter også høyere enn en transistorforsterker med samme tall på esken.",
        {
          list: [
            "**Hjemme:** 1 til 5 watt rør, eller en modellerende forsterker du kan skru langt ned.",
            "**Øving med trommer:** rundt 15 watt rør, eller 50 watt transistor.",
            "**Konsert:** det samme. På større scener setter de en mikrofon foran høyttaleren.",
          ],
        },
        "Se etter en bryter som senker effekten. Da får du den gode tonen uten å miste naboene.",
      ],
    },
    {
      heading: "Hjemme: tre små",
      blocks: [
        {
          gear: [
            { id: "boss-katana-mini", text: "Går på batterier, har hodetelefonutgang og veier litt over en kilo. Den blir med på hytta." },
            { id: "harley-benton-tube5", text: "Ekte rør, to knotter og en bryter fra 5 ned til 1 watt. Enkel som en god låt. Den har verken klang eller hodetelefonutgang." },
            { id: "boss-katana-25", text: "Mange lyder, 8 tommers høyttaler og hodetelefonutgang. Et trygt valg når du ikke vet hva du liker ennå." },
          ],
        },
        "5-watteren er den som ligner mest på de gamle, små forsterkerne. Skru opp, og styr resten med volumknotten på gitaren.",
      ],
    },
    {
      heading: "Øving og scene: tre som holder følge med et band",
      blocks: [
        {
          gear: [
            { id: "harley-benton-tube15", text: "15 watt rør, 12 tommers høyttaler og fjærklang, og en bryter ned til 1 watt. Mye blues for pengene." },
            { id: "boss-katana-50", text: "50 watt som kan skrus ned til en halv. Hodetelefoner om natta, trommeslager på lørdag." },
            { id: "fender-blues-junior", text: "Den lille legenden. 15 watt rør, 12 tommers høyttaler, fjærklang og en FAT-bryter som gjør tonen tykkere." },
          ],
        },
      ],
    },
    {
      heading: "Fender Blues Junior: verdt pengene?",
      blocks: [
        "Fender lanserte den i 1995, og siden har den stått på utallige små scener. Den har én kanal, få knotter og en varm stemme. Du plugger i og spiller, og det er hele hemmeligheten.",
        {
          list: [
            "**For:** enkel, god fjærklang, høy nok for klubben, og lett å selge videre.",
            "**Mot:** ingen hodetelefonutgang, ingen bryter for lavere effekt, og 14 kilo å bære. Hjemme kan den bli i sterkeste laget.",
          ],
        },
        "Vårt råd: spiller du bare hjemme, kjøp en av de små og bruk resten på timer og plater. Har du et band, er Blues Junior en forsterker du kan bli gammel med.",
      ],
    },
    {
      id: "pedals",
      heading: "Romklang og overdrive: de to pedalene som betyr noe",
      blocks: [
        "Slow blues trenger ikke noe pedalbrett. Skal du først kjøpe noe, kjøp disse to, og i denne rekkefølgen.",
        {
          list: [
            "**Romklang** setter tonen inn i et rom. Skru opp til du hører den, og så litt tilbake. Fender Blues Junior, TUBE15 og Katana-forsterkerne har det innebygd. TUBE5 har det ikke, og der passer [TC Electronic Hall of Fame 2 Mini](gear:tc-hof2-mini) fint: tre knotter og ikke noe batteri, så du trenger strømforsyning.",
            "**Overdrive** gir tonen et dytt, så den sprekker litt uten at hele gata hører det. Hold gain lavt og nivået høyt, og la forsterkeren gjøre resten.",
          ],
        },
        {
          gear: [
            { id: "ibanez-ts-mini", text: "Den klassiske grønne i en liten boks. Stevie Ray Vaughan gjorde Tube Screameren berømt. Den løfter mellomtonen, og det er der gitaren synger. Den trenger strømforsyning." },
            { id: "boss-bd2", text: "Åpnere og litt røffere. Den følger hånda godt: spill mykt, så blir den ren. Går på 9-volts batteri eller strømforsyning." },
          ],
        },
        "Har du en modelleringsforsterker? Prøv lydene som alt ligger i den, før du bruker penger.",
      ],
    },
    {
      heading: "Munnspill gjennom forsterker",
      blocks: [
        "En liten rørforsterker er en gammel venn av munnspillet. Hold mikrofonen tett i hendene, begynn med lavt volum, og skru ned diskanten. Hyler det, gå et steg unna høyttaleren før du skrur på noe annet.",
      ],
    },
    {
      heading: "Fem minutters sjekk før du kjøper",
      blocks: [
        {
          steps: [
            { title: "Ta med din egen gitar", text: "En ny gitar og en ny forsterker samtidig forteller deg ingenting." },
            { title: "Spill mykt, så hardt", text: "Tonen skal endre seg med hånda, ikke bare bli høyere." },
            { title: "Prøv den på hjemmevolum", text: "I butikken låter alt flott på fem. Du skal bo med den på to." },
            { title: "Skru på alle knottene", text: "Spraking kan ofte kureres. Ta med en venn som kan det, hvis du kjøper brukt." },
            { title: "Løft den", text: "Trappa hjemme er lengre enn den i butikken." },
          ],
        },
        "Én ting til: skru aldri opp en rørforsterker selv. Det kan ligge farlig spenning inni den, også når støpselet er ute. La en reparatør gjøre jobben.",
      ],
    },
    {
      heading: "Når den står hjemme",
      blocks: [
        "Begynn med [innstillingene våre for bluestone](/learn/instruments/best-blues-guitar-for-beginners#amp-settings). Der ser du hvor knottene skal stå for single coil og humbucker. Mangler du gitaren, har vi en [guide til den også](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
  ],
  faq: [
    { q: "Hva er den beste billige forsterkeren til blues?", a: "Vil du ha ekte rør, er Harley Benton TUBE5 et ærlig sted å begynne. Trenger du hodetelefoner, ta en Boss Katana Mini eller en Katana 25." },
    { q: "Er Fender Blues Junior for høy til å ha hjemme?", a: "Den kan bli det. 15 watt rør fyller en liten klubb, og den har ingen bryter for lavere effekt. I leilighet er 1 til 5 watt et vennligere valg." },
    { q: "Må jeg ha rørforsterker for å spille blues?", a: "Nei. [B.B. King](artist:bb-king) spilte i årevis på en Lab Series L5, og den har ikke et eneste rør. Ingen ba om pengene tilbake." },
  ],
};

export default body;
