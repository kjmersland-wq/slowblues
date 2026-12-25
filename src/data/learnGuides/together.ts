import type { LearnGuideContent } from "./types";

export const PLAY_TOGETHER: LearnGuideContent = {
  sources: [{ name: "The free SlowBlues courses in guitar and harmonica", url: "https://www.slow-blues.com/learn/play" }],
  text: {
    en: {
      lead: "Blues is made to be shared. The form is the same everywhere, so two strangers who both know a 12-bar can make music in five minutes. This is how you go from playing alone to playing with others without dreading it.",
      sections: [
        {
          heading: "Step one: a backing track",
          blocks: [
            "A backing track is a band that never gets tired of you. It also shows no mercy: if you hurry, it does not follow. That is just what you need.",
            {
              steps: [
                { title: "Listen through once", text: "Do not play. Count to twelve, and find out where the chords change." },
                { title: "Play only the first beat", text: "One chord stroke or one note at the start of each bar." },
                { title: "Play the rhythm", text: "Shuffle or slow, but keep it so simple that you can talk while you do it." },
                { title: "Solo one round, rest one round", text: "Rest means play quiet rhythm. That is how it will be with people." },
                { title: "Record the last round", text: "Listen once, choose one thing to improve, delete it." },
              ],
            },
            { tool: "backing" },
            "The track goes in E. Harmonica players need an A harp for it.",
          ],
        },
        {
          heading: "Step two: one other person",
          blocks: [
            "Two is the best number for learning. One plays rhythm for a whole round while the other plays or sings, and then you swap. No discussion, only change on bar one.",
            {
              list: [
                "**Agree on three things:** the key, the tempo, and who begins.",
                "**Sit so that you see each other's hands and feet.** Your foot is the drummer.",
                "**If you get lost,** stop playing and keep listening. The next bar one will come soon enough.",
                "**Never stop the song** because of a mistake. Nobody remembers a wrong note. Everybody remembers a stop.",
              ],
            },
            "Guitar and harmonica is a classic pair: guitar in E, A harp. You can both be beginners.",
          ],
        },
        {
          heading: "Step three: listen and answer",
          blocks: [
            "Good blues bands sound like people who like each other. Everyone leaves room for the one who is speaking.",
            {
              list: [
                "**When somebody sings, be quiet.** Answer in the gap after the line, not on top of it.",
                "**When somebody takes a solo, go down.** Half the volume, half the notes.",
                "**Stay out of each other's way.** If one guitar plays low, the other plays high. Two guitars doing the same thing is only one loud guitar.",
                "**Steal with your ears.** Take the last three notes the other one played, and begin your own solo with them. It works every time.",
              ],
            },
            "Put on [Muddy Waters](artist:muddy-waters) with [Little Walter](artist:little-walter) and [Otis Spann](artist:otis-spann), and listen only for who is *not* playing.",
          ],
        },
        {
          heading: "Your first blues jam",
          blocks: [
            "A jam is an open evening where a house band plays and others come up for two or three songs. Go once just to listen. Notice who runs it, and how people get on the list.",
            {
              steps: [
                { title: "Say hello to the leader", text: "Name, instrument, and \"this is my first jam\". That sentence opens doors. Good leaders look after beginners." },
                { title: "Bring little", text: "Instrument, cable, tuner. Harmonica players: A, C, D and G if you have them. Use the amp that is there." },
                { title: "Tune before you go up", text: "Silently, with a tuner, not through the speakers." },
                { title: "Listen to the call", text: "\"Shuffle in A, quick change, from the five\" means: bouncy feel, key of A, the second bar goes to the IV chord, and the intro begins on the V chord. Do not understand it? Ask. It takes two seconds." },
                { title: "Play less than you can", text: "Rhythm first. When the leader nods at you, one round of solo is enough. Then look at the next one and nod." },
                { title: "Watch for the ending", text: "A raised hand, a foot, or a guitar neck going down. Be ready to stop." },
                { title: "Say thank you", text: "To the house band and to the one who runs the evening. Stay and listen to the others." },
              ],
            },
          ],
        },
        {
          heading: "Jam safely",
          blocks: [
            {
              list: [
                "**Ears:** wear music earplugs near drums and amps, at 14 and at 74. If your ears ring afterwards, it was too loud.",
                "**Electricity:** no wet hands, no damaged cables, and use the sockets the venue tells you to.",
                "**Under 18:** check the age limit at the venue, since many jams are held in bars. Take an adult along, or ask the music school or blues club about a youth jam.",
                "**Meeting someone from the internet:** the first time in a public place or a rehearsal building, and tell somebody where you are. Young players bring a parent.",
                "**Kindness:** no one laughs at a beginner. If they do, it is the wrong jam.",
              ],
            },
          ],
        },
        {
          heading: "Ten words you will hear",
          blocks: [
            {
              table: {
                columns: ["Word", "Meaning"],
                rows: [
                  ["12-bar", "The form. Twelve bars, three chords, then round again."],
                  ["Shuffle", "The long-short bounce."],
                  ["Quick change", "The second chord comes already in bar two."],
                  ["Slow change", "You stay on the first chord for four bars."],
                  ["Turnaround", "The last two bars, which lead back to the start."],
                  ["From the five", "Start on the V chord, that is, bar nine."],
                  ["Stops", "The band hits the first beat and is silent while somebody sings."],
                  ["Head", "The tune itself, before and after the solos."],
                  ["Trade fours", "Take turns to solo, four bars each."],
                  ["Take it home", "Last time round."],
                ],
              },
            },
            "Do you want it to happen every week with the same people? Then it is time to read [How to start a blues band](/learn/play/start-a-blues-band).",
          ],
        },
      ],
      faq: [
        { q: "How good must I be to join a blues jam?", a: "You should manage a 12-bar in E and A at a steady tempo, and be able to stop when others do. You do not need to solo. If you can play good, quiet rhythm, you will be asked back." },
        { q: "Which keys are used most at blues jams?", a: "E, A and G, and after those C and D. With horns in the band you will meet Bb and F too." },
        { q: "How do we practise together if we live far apart?", a: "Live over the internet the delay gets in the way. Instead, send recordings to each other: one records rhythm, the other plays on top and sends it back." },
      ],
    },
    no: {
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
    },
  },
};
