import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Et kvarter om dagen, fem dager i uka, i tolv uker. Planen tar deg gjennom de gratis leksjonene våre i riktig rekkefølge og hjelper deg når det låter feil. Til slutt spiller du en 12-bar blues for et annet menneske.",
  sections: [
    {
      heading: "Slik fungerer planen",
      blocks: [
        {
          list: [
            "**Tre minutter:** varm opp med noe du allerede kan.",
            "**Åtte minutter:** ukas leksjon, sakte.",
            "**Fire minutter:** spill for moro skyld, over et backing track eller alene.",
          ],
        },
        "Er én uke for lite, så ta to. Planen har ingen eksamen. Mister du noen dager, begynner du på forrige ukes leksjon igjen og fortsetter derfra. Og ta opp deg selv på telefonen én gang i uka. Du kommer til å tro at ingenting skjer, helt til du hører uke én igjen i uke seks.",
        "Før du begynner, trenger du et instrument som er stemt. Har du ikke et ennå, så les [Velg ditt bluesinstrument](/learn/instruments).",
      ],
    },
    {
      id: "guitar",
      heading: "Gitar: uke for uke",
      blocks: [
        "Alle leksjonene ligger i [gitarkurset](/learn/play/guitar). Det går i E, med akkordene E, A og B7.",
        {
          unnumbered: true,
          steps: [
            { title: "Uke 1: Ørene først, Stemming og hold", text: "Tell tolv takter høyt sammen med låta før du spiller en tone. Så stemmer du, setter deg godt og slår an. Du er i mål når alle seks strengene klinger rent." },
            { title: "Uke 2: E og A", text: "Bytt mellom to akkorder. Du er i mål når du klarer E, A, E fire ganger uten å stoppe." },
            { title: "Uke 3 og 4: 12-takter, sakte", text: "Legg til B7 og spill hele formen. Dette er den store, så den får to uker. Du er i mål når du har telt og spilt alle tolv taktene uten å gå deg bort." },
            { title: "Uke 5: Shuffle", text: "Lang, kort, lang, kort. Si det høyt mens du spiller. Du er i mål når det fortsatt gynger etter et helt minutt." },
            { title: "Uke 6: Demping og aksenter", text: "Lær å stoppe en akkord. Stillheten er halve rytmen." },
            { title: "Uke 7: Hammer-on, og en smak av slide", text: "To toner på ett anslag. Har du en slide, tar du slide-leksjonen også. Har du ikke, spiller du shufflen fra uke 5 med det nye trikset i." },
            { title: "Uke 8: Bending og vibrato", text: "Skyv strengen til tonen virkelig er der. Syng den først, og bend opp til det du sang." },
            { title: "Uke 9: Dine første bluestoner", text: "Fem toner som hører sammen. Spill dem sakte opp og ned, og stopp på den du liker." },
            { title: "Uke 10: Kall, svar og rom", text: "Spør med fire toner, vent, svar med fire andre." },
            { title: "Uke 11: Din første bluesfrase", text: "Én frase som er din, over den langsomme 12-bar-en." },
            { title: "Uke 12: Spill for noen", text: "To runder 12-bar: én med akkorder, én med frasen din. En venn, et barnebarn, katten om det må være. Da har du hatt ditt første publikum." },
          ],
        },
        "Stem gitaren her. Strengene går fra lav til høy. B er den vi ofte kaller H på norsk.",
        { tool: "tuner" },
      ],
    },
    {
      id: "harmonica",
      heading: "Munnspill: uke for uke",
      blocks: [
        "Alle leksjonene ligger i [munnspillkurset](/learn/play/harmonica). Det bruker et A-munnspill og gir deg blues i E, så du kan spille sammen med en som følger gitarplanen.",
        {
          unnumbered: true,
          steps: [
            { title: "Uke 1: Ørene først, Hold og forsegling", text: "Tell tolv takter. Så holder du munnspillet, slapper av i leppene og puster gjennom hull 4. Du er i mål når én tone varer et helt pust." },
            { title: "Uke 2: Enkelttone vs. akkord", text: "Fra tre hull til ett, og tilbake. Du er i mål når du selv velger hva som kommer ut." },
            { title: "Uke 3: Andre posisjon", text: "Sug på hull 1 til 4. Det er hjemme i bluesen. Bli der til du liker det." },
            { title: "Uke 4 og 5: Ett riff på 12 takter", text: "Sug 4, sug 3, blås 2, sug 2. Sakte og jevnt, til det blir kjedelig." },
            { title: "Uke 6: Rytmisk repetisjon", text: "Samme riff ti ganger på nøyaktig samme måte, som et tog." },
            { title: "Uke 7 og 8: Første bend", text: "Hull 2, på sug. Fra «i» til «å» inne i munnen. Prøv fem minutter om dagen, ikke mer, og spill riffet resten av tida." },
            { title: "Uke 9: Bend-kontroll og vibrato", text: "Bli der nede i to sekunder. Er ikke benden der ennå, bruker du uka på den og tar kontrollen senere." },
            { title: "Uke 10: Klang, anslag og håndeffekter", text: "Åpne og lukk hendene. Det er der wah-wahen bor." },
            { title: "Uke 11: Kall og svar", text: "Spill riffet, vent, og la det neste slutte på en annen måte." },
            { title: "Uke 12: Bygge en bluesfrase, for noen", text: "Riffet ditt, én bend, én takts pause, over den langsomme 12-bar-en. Og én som lytter." },
          ],
        },
        "Trykk på hullene for å høre hvordan de skal låte. Dette er et A-munnspill, og hjemmebasen er markert.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Tell med: 12-bar i E",
      blocks: [
        "Trykk start og tell høyt sammen med klikkene. Først bare teller du. Så spiller du akkorden som lyser, ett slag i hver takt. Munnspillere kan suge på hull 1 til 4 når E lyser, og hvile på de andre.",
        { tool: "counter" },
        "Når det sitter, går du over til ordentlig musikk. Dette går sakte, i E, og har all verdens tid.",
        { tool: "backing" },
      ],
    },
    {
      heading: "Når det låter feil",
      blocks: [
        {
          list: [
            "**En streng surrer:** flytt fingeren helt inntil båndet, og sjekk at den ikke lener seg mot strengen ved siden av. Det hjelper sjelden å trykke hardere.",
            "**Akkordskiftet kommer for sent:** si taktnummeret høyt idet du bytter. Ordet drar hånda med seg.",
            "**Du går deg bort rundt takt 7 eller 8:** det gjør nesten alle. Klapp gjennom den delen tre ganger uten instrument.",
            "**Shufflen blir flat og jevn:** si «bom-ba, bom-ba» og la «ba» komme sent.",
            "**Soloen låter trangt:** spill halvparten så mange toner, halvparten så fort.",
            "**Munnspillet gir deg flere toner:** leppene er for åpne. Tenk på å plystre.",
            "**Munnspillet låter kvalt:** du trykker eller puster for hardt. Slipp ned kjeven og spill som om noen sover i rommet.",
          ],
        },
      ],
    },
    {
      heading: "Og så?",
      blocks: [
        "Ta runden en gang til. Andre gang hører du ting du gikk glipp av. Gå dypere med [Slik spiller du slow blues](/learn/play/how-to-play-slow-blues), eller finn en venn og les [Spille blues sammen](/learn/play/playing-blues-together).",
      ],
    },
  ],
  faq: [
    { q: "Hvor lang tid tar det å lære bluesgitar?", a: "Til en enkel 12-bar: to til tre måneder med et kvarter de fleste dager. Til du føler deg hjemme på en jam: gjerne et år eller to. Til du er ferdig: det har ingen klart ennå." },
    { q: "Må jeg kunne noter?", a: "Nei. Det meste av bluesen er gitt videre på øret. Det hjelper å kunne navnene på akkordene og å kunne telle til tolv." },
    { q: "Er et kvarter om dagen virkelig nok?", a: "Ja, i begynnelsen. Fingre og lepper lærer mellom øktene, mens du gjør noe annet. Et kvarter hver dag slår to timer på søndag." },
  ],
};

export default body;
