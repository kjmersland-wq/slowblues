import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Blues er laget for å deles. Formen er den samme overalt, så to fremmede som begge kan en 12-bar, kan lage musikk på fem minutter. Slik går du fra å spille alene til å spille med andre uten å grue deg.",
  sections: [
    {
      heading: "Steg én: et backing track",
      blocks: [
        "Et backing track er et band som aldri blir lei av deg. Det viser heller ingen nåde: skynder du deg, følger det ikke etter. Det er akkurat det du trenger.",
        {
          steps: [
            { title: "Hør gjennom én gang", text: "Ikke spill. Tell til tolv, og finn ut hvor akkordene skifter." },
            { title: "Spill bare det første slaget", text: "Ett akkordslag eller én tone i starten av hver takt." },
            { title: "Spill rytmen", text: "Shuffle eller slow, men så enkelt at du kan snakke mens du gjør det." },
            { title: "Solo én runde, hvil én runde", text: "Å hvile betyr å spille stille rytme. Slik blir det med folk også." },
            { title: "Ta opp den siste runden", text: "Hør én gang, velg én ting å gjøre bedre, og slett." },
          ],
        },
        { tool: "backing" },
        "Låta går i E. Munnspillere trenger et A-munnspill til den.",
      ],
    },
    {
      heading: "Steg to: én til",
      blocks: [
        "To er det beste tallet å lære i. Den ene spiller rytme en hel runde mens den andre spiller eller synger, og så bytter dere. Ingen diskusjon, bare bytt på takt én.",
        {
          list: [
            "**Bli enige om tre ting:** toneart, tempo og hvem som begynner.",
            "**Sitt slik at dere ser hendene og føttene til hverandre.** Foten er trommisen.",
            "**Går du deg bort,** slutt å spille og fortsett å lytte. Neste takt én kommer tidsnok.",
            "**Stopp aldri låta** på grunn av en feil. Ingen husker en gal tone. Alle husker en stopp.",
          ],
        },
        "Gitar og munnspill er et klassisk par: gitar i E, A-munnspill. Dere kan godt være nybegynnere begge to.",
      ],
    },
    {
      heading: "Steg tre: lytt og svar",
      blocks: [
        "Gode bluesband låter som folk som liker hverandre. Alle gir plass til den som har ordet.",
        {
          list: [
            "**Når noen synger, er du stille.** Svar i rommet etter linja, ikke oppå den.",
            "**Når noen tar solo, går du ned.** Halvt volum, halvparten av tonene.",
            "**Hold dere unna hverandres plass.** Spiller den ene gitaren lavt på halsen, spiller den andre høyt. To gitarer som gjør det samme, er bare én bråkete gitar.",
            "**Stjel med ørene.** Ta de siste tre tonene den andre spilte, og begynn din egen solo med dem. Det virker hver gang.",
          ],
        },
        "Sett på [Muddy Waters](artist:muddy-waters) med [Little Walter](artist:little-walter) og [Otis Spann](artist:otis-spann), og lytt bare etter hvem som *ikke* spiller.",
      ],
    },
    {
      heading: "Din første bluesjam",
      blocks: [
        "En jam er en åpen kveld der et husband spiller og andre kommer opp på to eller tre låter. Gå dit én gang bare for å lytte. Legg merke til hvem som styrer, og hvordan folk kommer på lista.",
        {
          steps: [
            { title: "Hils på den som leder", text: "Navn, instrument og «dette er min første jam». Den setningen åpner dører. Gode ledere tar vare på nybegynnere." },
            { title: "Ta med lite", text: "Instrument, kabel, stemmeapparat. Munnspillere: A, C, D og G hvis du har dem. Bruk forsterkeren som står der." },
            { title: "Stem før du går opp", text: "Lydløst, med stemmeapparat, ikke gjennom høyttalerne." },
            { title: "Hør etter beskjeden", text: "«Shuffle i A, quick change, fra femmeren» betyr: gyngende rytme, toneart A, IV-akkorden kommer alt i takt to, og introen begynner på V-akkorden. Forstår du det ikke? Spør. Det tar to sekunder." },
            { title: "Spill mindre enn du kan", text: "Rytme først. Når lederen nikker til deg, holder det med én runde solo. Så ser du på nestemann og nikker." },
            { title: "Følg med på slutten", text: "En løftet hånd, en fot eller en gitarhals som går ned. Vær klar til å stoppe." },
            { title: "Si takk", text: "Til husbandet og til den som styrer kvelden. Bli igjen og hør på de andre." },
          ],
        },
      ],
    },
    {
      heading: "Jam trygt",
      blocks: [
        {
          list: [
            "**Ører:** bruk musikkpropper nær trommer og forsterkere, både når du er 14 og når du er 74. Piper det i ørene etterpå, var det for høyt.",
            "**Strøm:** ingen våte hender, ingen ødelagte kabler, og bruk de kontaktene stedet sier du skal bruke.",
            "**Under 18:** sjekk aldersgrensen, for mange jammer holdes på utesteder. Ta med en voksen, eller spør kulturskolen eller bluesklubben om en ungdomsjam.",
            "**Møter du noen fra nettet:** første gang på et offentlig sted eller i et øvingshus, og si fra til noen hvor du er. Unge tar med en forelder.",
            "**Vennlighet:** ingen ler av en nybegynner. Gjør de det, er det feil jam.",
          ],
        },
      ],
    },
    {
      heading: "Ti ord du kommer til å høre",
      blocks: [
        {
          table: {
            columns: ["Ord", "Betyr"],
            rows: [
              ["12-bar", "Formen. Tolv takter, tre akkorder, og så rundt igjen."],
              ["Shuffle", "Den gyngende rytmen, lang og kort."],
              ["Quick change", "Den andre akkorden kommer alt i takt to."],
              ["Slow change", "Du blir på den første akkorden i fire takter."],
              ["Turnaround", "De siste to taktene, som leder tilbake til start."],
              ["From the five", "Begynn på V-akkorden, altså i takt ni."],
              ["Stops", "Bandet slår det første slaget og er stille mens noen synger."],
              ["Head", "Selve temaet, før og etter soloene."],
              ["Trade fours", "Dere bytter på å spille solo, fire takter hver."],
              ["Take it home", "Siste runde."],
            ],
          },
        },
        "Vil du at det skal skje hver uke med de samme folkene? Da er det på tide å lese [Slik starter du et bluesband](/learn/play/start-a-blues-band).",
      ],
    },
  ],
  faq: [
    { q: "Hvor god må jeg være for å bli med på en bluesjam?", a: "Du bør klare en 12-bar i E og A i jevnt tempo, og klare å stoppe når de andre gjør det. Du trenger ikke spille solo. Kan du spille god, stille rytme, blir du spurt igjen." },
    { q: "Hvilke tonearter brukes mest på bluesjam?", a: "E, A og G, og etter dem C og D. Er det blåsere i bandet, møter du Bb og F også." },
    { q: "Hvordan øver vi sammen hvis vi bor langt fra hverandre?", a: "Direkte over nettet kommer forsinkelsen i veien. Send heller opptak til hverandre: den ene spiller inn rytme, den andre spiller oppå og sender tilbake." },
  ],
};

export default body;
