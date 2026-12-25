import type { LearnGuideContent } from "./types";

export const PLAY_SLOW_BLUES: LearnGuideContent = {
  sources: [{ name: "Recordings and artist profiles in the SlowBlues archive", url: "https://www.slow-blues.com/en/artists" }],
  text: {
    en: {
      lead: "Slow blues has few notes and nowhere to hide. That is why it is hard, and why a beginner can say something true with it on the first evening. Five things matter: time, touch, bends, answers and silence.",
      sections: [
        {
          heading: "Count it right: the slow triplet",
          blocks: [
            "A fast shuffle bounces. A slow blues sways. Each beat has three small steps inside it, and musicians write it as 12/8. Say this slowly, and tap your foot on the numbers:",
            "**ONE**-and-a, **TWO**-and-a, **THREE**-and-a, **FOUR**-and-a.",
            "That is one bar. At 60 beats a minute it lasts four seconds, and you will be surprised by how long four seconds are. The most common mistake in slow blues is to get nervous and hurry. Practise with only your foot and your voice before you pick up the instrument.",
            { tool: "counter" },
            "The [12-bar guide](/guides/12-bar-blues) explains where the chords come from, if you want the map as well as the road.",
          ],
        },
        {
          heading: "Play late, but not slow",
          blocks: [
            "Listen to how [Jimmy Reed](artist:jimmy-reed) or [Muddy Waters](artist:muddy-waters) sit just behind the beat, as if they were leaning back in a chair. The beat goes on. They are simply in no hurry to meet it.",
            "Try this: let the track play, and place one note exactly on the ONE for eight bars. Then place the same note a hair after the ONE for eight bars. The second one is feeling. It is not magic, it is a few hundredths of a second and a relaxed shoulder.",
          ],
        },
        {
          heading: "Touch: one note, five ways",
          blocks: [
            "Take one note and stay on it for a minute. Play it soft, play it hard, let it ring, cut it off, make it shake. [B.B. King](artist:bb-king) could walk on stage and win the room with exactly that.",
            {
              list: [
                "**Guitar:** pick close to the neck for warmth and close to the bridge for bite. Try your thumb instead of a pick. Vibrato comes from the wrist, not from the fingertip.",
                "**Harmonica:** start the note with a soft \"ha\", then with a hard \"ka\". Open and close your hands. The tone is made in your throat and chest, not in the harp.",
              ],
            },
          ],
        },
        {
          heading: "Bends: aim before you push",
          blocks: [
            "A bend needs a destination. If it stops halfway by accident, it sounds sour. If it stops there because you wanted it to, it is blues. The difference is that you heard it in your head first.",
            {
              steps: [
                { title: "Play the note you are going to", text: "On guitar, two frets up. On harmonica, sing it." },
                { title: "Go back and bend up to it, or down to it", text: "Guitar strings go up in pitch, harp reeds usually go down." },
                { title: "Compare", text: "Play the target again. Were you there? Nearly is fine this week." },
                { title: "Hold it for two beats", text: "A bend you can hold is a bend you own." },
              ],
            },
            "Use three fingers together on the guitar: the ring finger on the string, two behind it to help. The [bending lesson](/learn/play/guitar) and the [first bend on harmonica](/learn/play/harmonica) take it from the beginning.",
          ],
        },
        {
          heading: "Call and response",
          blocks: [
            "The blues is a conversation. The singer says a line, the guitar answers. This comes from work songs and from church, where one voice called and everybody replied.",
            {
              steps: [
                { title: "Sing or hum a line over two bars", text: "Anything. \"I woke up this morning\" has worked before." },
                { title: "Answer on the instrument for two bars", text: "Use the rhythm of what you just sang. Three or four notes." },
                { title: "Sing the line again", text: "The same words. That is how the verse is built." },
                { title: "Answer in a different way", text: "Change only the last note." },
                { title: "Sing the punchline, and answer for the last time", text: "End on the home note, and let it ring." },
              ],
            },
            "Do not like singing? Hum. Nobody is listening, and your playing will breathe in the right places.",
          ],
        },
        {
          heading: "The silence",
          blocks: [
            "Here is an exercise that hurts a little: play for one bar, then be silent for one bar, all the way through. Do not fill it. Listen to the band, the room or your own foot. After a few rounds you notice that people wait for your next note. You did that by not playing.",
            "[Peter Green](artist:peter-green) was a master of it. So was [Otis Rush](artist:otis-rush). Put on one of them, and count how long they wait.",
          ],
        },
        {
          heading: "Play it now",
          blocks: [
            "Slow blues in E, 60 beats a minute. Guitar: use the five notes from [Your First Blues Notes](/learn/play/guitar). Harmonica: an A harp, and stay near hole 2 draw.",
            { tool: "backing" },
            "First round: only count. Second round: one note in each bar. Third round: ask and answer. Then take a break and do it again tomorrow.",
          ],
        },
      ],
      faq: [
        { q: "What tempo is a slow blues?", a: "Usually somewhere between 40 and 70 beats a minute, counted in four slow beats with three small steps in each. If you can say \"one-and-a\" calmly on each beat, you are about right." },
        { q: "What scale is used in slow blues?", a: "Begin with the minor pentatonic, five notes. Then add the flat fifth, called the blue note, and later the major third, which makes it sweeter. B.B. King mixed sweet and sour all the time." },
        { q: "Which slow blues should I learn first?", a: "Pick one you love with a clear 12-bar form. \"Five Long Years\", \"Sweet Little Angel\" and \"Stormy Monday\" are played at jams all over the world. Leave the extra chords in \"Stormy Monday\" for later." },
      ],
    },
    no: {
      lead: "Slow blues har få toner og ingen steder å gjemme seg. Derfor er det vanskelig, og derfor kan en nybegynner si noe sant med det den første kvelden. Fem ting teller: tid, anslag, bends, svar og stillhet.",
      sections: [
        {
          heading: "Tell riktig: den langsomme triolen",
          blocks: [
            "En rask shuffle hopper. En slow blues gynger. Hvert slag har tre små steg inni seg, og musikere skriver det som 12/8. Si dette sakte, og tramp på tallene:",
            "**EN**-og-a, **TO**-og-a, **TRE**-og-a, **FIRE**-og-a.",
            "Det er én takt. Ved 60 slag i minuttet varer den i fire sekunder, og du blir overrasket over hvor lenge fire sekunder er. Den vanligste feilen i slow blues er å bli nervøs og skynde seg. Øv med bare foten og stemmen før du tar opp instrumentet.",
            { tool: "counter" },
            "[Guiden om 12-bar](/guides/12-bar-blues) forklarer hvor akkordene kommer fra, hvis du vil ha kartet i tillegg til veien.",
          ],
        },
        {
          heading: "Spill sent, men ikke sakte",
          blocks: [
            "Hør hvordan [Jimmy Reed](artist:jimmy-reed) eller [Muddy Waters](artist:muddy-waters) ligger rett bak slaget, som om de lener seg tilbake i en stol. Takten går videre. De har bare ikke noe hastverk med å møte den.",
            "Prøv dette: la låta gå, og legg én tone nøyaktig på ENEREN i åtte takter. Legg så den samme tonen et hårstrå etter ENEREN i åtte takter. Den andre er feeling. Det er ikke magi, det er noen hundredels sekunder og en avslappet skulder.",
          ],
        },
        {
          heading: "Anslag: én tone, fem måter",
          blocks: [
            "Ta én tone og bli på den i et minutt. Spill den mykt, spill den hardt, la den stå, kutt den, få den til å skjelve. [B.B. King](artist:bb-king) kunne gå på scenen og vinne rommet med akkurat det.",
            {
              list: [
                "**Gitar:** slå nær halsen for varme og nær stolen for bitt. Prøv tommelen i stedet for plekter. Vibratoen kommer fra håndleddet, ikke fra fingertuppen.",
                "**Munnspill:** start tonen med et mykt «ha», så med et hardt «ka». Åpne og lukk hendene. Klangen lages i halsen og brystet, ikke i munnspillet.",
              ],
            },
          ],
        },
        {
          heading: "Bends: sikt før du skyver",
          blocks: [
            "En bend trenger et mål. Stopper den halvveis ved et uhell, låter det surt. Stopper den der fordi du ville det, er det blues. Forskjellen er at du hørte det inni deg først.",
            {
              steps: [
                { title: "Spill tonen du skal til", text: "På gitar: to bånd opp. På munnspill: syng den." },
                { title: "Gå tilbake og bend opp til den, eller ned til den", text: "Gitarstrenger går opp i tone, munnspilltunger går som regel ned." },
                { title: "Sammenlign", text: "Spill måltonen igjen. Var du der? Nesten er fint denne uka." },
                { title: "Hold den i to slag", text: "En bend du kan holde, er en bend du eier." },
              ],
            },
            "Bruk tre fingre sammen på gitaren: ringfingeren på strengen, to bak som hjelper til. [Bending-leksjonen](/learn/play/guitar) og [første bend på munnspill](/learn/play/harmonica) tar det helt fra begynnelsen.",
          ],
        },
        {
          heading: "Rop og svar",
          blocks: [
            "Bluesen er en samtale. Sangeren sier en linje, gitaren svarer. Det kommer fra arbeidssangene og fra kirken, der én stemme ropte og alle svarte.",
            {
              steps: [
                { title: "Syng eller nynn en linje over to takter", text: "Hva som helst. «I woke up this morning» har fungert før." },
                { title: "Svar på instrumentet i to takter", text: "Bruk rytmen i det du nettopp sang. Tre eller fire toner." },
                { title: "Syng linja en gang til", text: "Samme ord. Det er slik verset er bygd." },
                { title: "Svar på en annen måte", text: "Endre bare den siste tonen." },
                { title: "Syng poenget, og svar for siste gang", text: "Slutt på hjemmetonen, og la den stå." },
              ],
            },
            "Liker du ikke å synge? Nynn. Ingen hører på, og spillet ditt kommer til å puste på de riktige stedene.",
          ],
        },
        {
          heading: "Stillheten",
          blocks: [
            "Her er en øvelse som gjør litt vondt: spill i én takt, vær stille i én takt, hele veien gjennom. Ikke fyll den. Lytt til bandet, rommet eller din egen fot. Etter noen runder merker du at folk venter på den neste tonen din. Det fikk du til ved å ikke spille.",
            "[Peter Green](artist:peter-green) var en mester i det. Det var [Otis Rush](artist:otis-rush) også. Sett på en av dem, og tell hvor lenge de venter.",
          ],
        },
        {
          heading: "Spill det nå",
          blocks: [
            "Slow blues i E, 60 slag i minuttet. Gitar: bruk de fem tonene fra [Dine første bluestoner](/learn/play/guitar). Munnspill: A-munnspill, og hold deg nær hull 2 på sug.",
            { tool: "backing" },
            "Første runde: bare tell. Andre runde: én tone i hver takt. Tredje runde: spør og svar. Ta så en pause, og gjør det igjen i morgen.",
          ],
        },
      ],
      faq: [
        { q: "Hvilket tempo har slow blues?", a: "Vanligvis et sted mellom 40 og 70 slag i minuttet, telt i fire langsomme slag med tre små steg i hvert. Klarer du å si «en-og-a» rolig på hvert slag, er du omtrent riktig." },
        { q: "Hvilken skala brukes i slow blues?", a: "Begynn med mollpentaton, fem toner. Legg så til den senkede kvinten, som kalles blue note, og senere durtersen, som gjør det søtere. B.B. King blandet søtt og surt hele tida." },
        { q: "Hvilken slow blues bør jeg lære først?", a: "Velg en du er glad i, med tydelig 12-bar-form. «Five Long Years», «Sweet Little Angel» og «Stormy Monday» spilles på jammer over hele verden. La de ekstra akkordene i «Stormy Monday» vente." },
      ],
    },
  },
};
