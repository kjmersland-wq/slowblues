import type { LearnGuideContent } from "./types";

// Follows the lessons in src/data/learnPlay.ts by name. The checks and fixes
// come from the unpublished step lessons in learnPlayV2.ts, moved to the
// course's keys (guitar in E, A harp).
export const TWELVE_WEEKS: LearnGuideContent = {
  sources: [{ name: "The free SlowBlues courses in guitar and harmonica", url: "https://www.slow-blues.com/learn/play" }],
  text: {
    en: {
      lead: "Fifteen minutes a day, five days a week, for twelve weeks. This plan takes you through our free lessons in the right order and helps you when it sounds wrong. At the end you play a 12-bar blues for another human being.",
      sections: [
        {
          heading: "How the plan works",
          blocks: [
            {
              list: [
                "**Three minutes:** warm up with something you already can.",
                "**Eight minutes:** the lesson of the week, slowly.",
                "**Four minutes:** play for fun, over a backing track or alone.",
              ],
            },
            "If a week is not long enough, take two. The plan has no exam. If you miss a few days, begin with last week's lesson again and carry on. And record yourself once a week on your phone. You will think nothing is happening until you hear week one again in week six.",
            "Before you start you need an instrument that is in tune. If you do not have one yet, read [Choose your blues instrument](/learn/instruments).",
          ],
        },
        {
          id: "guitar",
          heading: "Guitar: week by week",
          blocks: [
            "All lessons are in the [guitar course](/learn/play/guitar). It is played in E, with the chords E, A and B7.",
            {
              unnumbered: true,
              steps: [
                { title: "Week 1: Ears First, Tuning & Hold", text: "Count twelve bars out loud with the track before you play a note. Then tune, sit well, and strum. You are done when all six strings ring clean." },
                { title: "Week 2: E and A", text: "Change between two chords. You are done when you can go E, A, E four times without stopping." },
                { title: "Weeks 3 and 4: 12-Bar, Slow", text: "Add B7 and play the whole form. This is the big one, so it gets two weeks. You are done when you have counted and played all twelve bars without getting lost." },
                { title: "Week 5: Shuffle", text: "Long, short, long, short. Say it out loud while you play. You are done when it still bounces after a full minute." },
                { title: "Week 6: Muting & Accents", text: "Learn to stop a chord. Silence is half the rhythm." },
                { title: "Week 7: Hammer-ons, and a taste of slide", text: "Two notes from one stroke. If you own a slide, take the slide lesson too. If not, play the shuffle from week 5 with the new trick in it." },
                { title: "Week 8: Bending & Vibrato", text: "Push the string until the note is really there. Sing it first, then bend up to what you sang." },
                { title: "Week 9: Your First Blues Notes", text: "Five notes that belong together. Play them slowly, up and down, and stop on the one you like." },
                { title: "Week 10: Call, Response & Space", text: "Ask with four notes, wait, answer with four others." },
                { title: "Week 11: Your First Blues Phrase", text: "One phrase that is yours, over the slow 12-bar." },
                { title: "Week 12: Play for somebody", text: "Two rounds of 12-bar: one with chords, one with your phrase. A friend, a grandchild, the cat if you must. Then you have had your first audience." },
              ],
            },
            "Tune up here. The strings go from low to high.",
            { tool: "tuner" },
          ],
        },
        {
          id: "harmonica",
          heading: "Harmonica: week by week",
          blocks: [
            "All lessons are in the [harmonica course](/learn/play/harmonica). It uses an A harp and gives you the blues in E, so you can play with somebody who follows the guitar plan.",
            {
              unnumbered: true,
              steps: [
                { title: "Week 1: Ears First, Hold & Seal", text: "Count twelve bars. Then hold the harp, relax your lips and breathe through hole 4. You are done when one note lasts a whole breath." },
                { title: "Week 2: Single Note vs. Chord", text: "From three holes to one, and back. You are done when you choose which one comes out." },
                { title: "Week 3: Second Position", text: "Draw on holes 1 to 4. That is home in the blues. Stay there until you like it." },
                { title: "Weeks 4 and 5: One 12-Bar Riff", text: "Draw 4, draw 3, blow 2, draw 2. Slowly, evenly, until it is boring." },
                { title: "Week 6: Rhythmic Repetition", text: "The same riff ten times in exactly the same way, like a train." },
                { title: "Weeks 7 and 8: First Bend", text: "Hole 2, draw. From \"eee\" to \"aww\" inside your mouth. Try five minutes a day, no more, and play the riff for the rest." },
                { title: "Week 9: Bend Control & Vibrato", text: "Stay down there for two seconds. If the bend is not there yet, use this week for it and take control later." },
                { title: "Week 10: Tone, Attack & Hand Effects", text: "Open and close your hands. The wah-wah lives there." },
                { title: "Week 11: Call & Response", text: "Play the riff, wait, and let the next one end in a different way." },
                { title: "Week 12: Building a Blues Phrase, for somebody", text: "Your riff, one bend, one bar of rest, over the slow 12-bar. And one listener." },
              ],
            },
            "Tap the holes to hear what they should sound like. This is an A harp, with home base marked.",
            { tool: "harp" },
          ],
        },
        {
          heading: "Count along: the 12-bar in E",
          blocks: [
            "Press start and count out loud with the clicks. First only count. Then play the chord that lights up, one stroke in each bar. Harmonica players can draw on holes 1 to 4 when E lights up, and rest on the others.",
            { tool: "counter" },
            "When that sits, go to a real track. This one is slow, in E, and has all the time in the world.",
            { tool: "backing" },
          ],
        },
        {
          heading: "When it sounds wrong",
          blocks: [
            {
              list: [
                "**A string buzzes:** move the finger right up to the metal fret, and check that it is not leaning on the string beside it. Pressing harder seldom helps.",
                "**The chord change comes too late:** say the bar number out loud as you change. The word drags the hand along.",
                "**You get lost around bar 7 or 8:** almost everyone does. Clap through that part three times without the instrument.",
                "**The shuffle goes flat and even:** say \"boom-ba, boom-ba\" and let the \"ba\" come late.",
                "**The solo sounds cramped:** play half as many notes at half the speed.",
                "**The harp gives you several notes:** the lips are too wide. Think of whistling.",
                "**The harp sounds choked:** you are pressing or breathing too hard. Drop your jaw and play as if somebody is asleep in the room.",
              ],
            },
          ],
        },
        {
          heading: "And then?",
          blocks: [
            "Go round again. The second time you will hear things you missed. Go deeper with [How to play slow blues](/learn/play/how-to-play-slow-blues), or find a friend and read [Playing blues together](/learn/play/playing-blues-together).",
          ],
        },
      ],
      faq: [
        { q: "How long does it take to learn blues guitar?", a: "To play a simple 12-bar: two to three months with fifteen minutes most days. To feel at home at a jam: often a year or two. To be finished: nobody has managed that yet." },
        { q: "Do I have to read music?", a: "No. Most blues was passed on by ear. It helps to know the names of the chords and to be able to count to twelve." },
        { q: "Is 15 minutes a day really enough?", a: "Yes, in the beginning. Fingers and lips learn between the sessions, while you do something else. Fifteen minutes a day beats two hours on Sunday." },
      ],
    },
    no: {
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
                { title: "Uke 4 og 5: Én 12-takters riff", text: "Sug 4, sug 3, blås 2, sug 2. Sakte og jevnt, til det blir kjedelig." },
                { title: "Uke 6: Rytmisk repetisjon", text: "Samme riff ti ganger på nøyaktig samme måte, som et tog." },
                { title: "Uke 7 og 8: Første bend", text: "Hull 2, på sug. Fra «i» til «å» inne i munnen. Prøv fem minutter om dagen, ikke mer, og spill riffet resten av tida." },
                { title: "Uke 9: Bend-kontroll og vibrato", text: "Bli der nede i to sekunder. Er ikke benden der ennå, bruker du uka på den og tar kontrollen senere." },
                { title: "Uke 10: Klang, angrep og håndeffekter", text: "Åpne og lukk hendene. Det er der wah-wahen bor." },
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
    },
  },
};
