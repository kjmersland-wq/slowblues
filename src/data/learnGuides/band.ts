import type { LearnGuideContent } from "./types";

export const START_BAND: LearnGuideContent = {
  sources: [
    { name: "Little Steven's Blues School, European Blues Union", url: "https://europeanbluesunion.com/?p=1387" },
    { name: "Recordings and artist profiles in the SlowBlues archive", url: "https://www.slow-blues.com/en/artists" },
  ],
  text: {
    en: {
      lead: "Three people, three chords and a room where you may make noise. You need no more than that to be a blues band. Here is the road from the first message to the first gig, for a school band and for a band where everybody has grandchildren.",
      sections: [
        {
          heading: "Who do you need?",
          blocks: [
            "The smallest band that works is guitar, bass and drums, and one of you sings. The next to ask is somebody with a harmonica or a keyboard. No drummer? Begin as a duo or trio with guitar, harp and a foot on the floor. The blues did that for decades.",
            "Choose people you like over people who are clever. You will spend more time carrying things and drinking coffee than playing solos. The most important question to ask is not \"how good are you?\" but \"can you do Tuesdays?\".",
          ],
        },
        {
          heading: "Where do you find them?",
          blocks: [
            {
              list: [
                "**School or college:** ask the music teacher, hang up a note, play in a break. Someone will come over.",
                "**Work:** one line in the lunch room. \"Does anybody play bass?\" Every workplace has a hidden guitarist.",
                "**Local:** music school, blues club, church, community centre, music shop. Go to [a jam](/learn/play/playing-blues-together) three times, and you will know who you want to play with.",
                "**Online:** local music groups and musician-wanted sites. Write what you like, how old you are roughly, how often you want to play and that beginners are welcome.",
              ],
            },
            "An ad that works: *\"Guitar and harp looking for bass and drums. Slow blues and shuffles, Muddy to Kingfish. We are 45 and 61, practise on Tuesdays and laugh when it goes wrong. All ages welcome.\"*",
          ],
        },
        {
          heading: "The first rehearsal",
          blocks: [
            {
              steps: [
                { title: "Decide on two songs beforehand", text: "Send the links and the keys to everyone. Not ten. Two." },
                { title: "Set up in a ring", text: "So that everyone sees everyone. The drums decide the volume, and the rest stay below them." },
                { title: "Begin with a slow 12-bar in A", text: "Ten minutes without stopping. Find each other." },
                { title: "Play song one, badly, to the end", text: "Then talk about one thing to improve. Then once more." },
                { title: "Practise the start and the end", text: "The audience remembers those two. The middle takes care of itself." },
                { title: "Set the next date before you pack up", text: "Bands do not break up from quarrels. They break up because nobody booked next week." },
              ],
            },
          ],
        },
        {
          heading: "Ten songs for a new blues band",
          blocks: [
            "All of these can be played with two or three chords, and they are standards at jams all over the world. The keys are suggestions. Let the singer decide.",
            {
              table: {
                columns: ["Song", "Listen to", "Feel", "Try it in"],
                rows: [
                  ["Bright Lights, Big City", "[Jimmy Reed](artist:jimmy-reed)", "Easy shuffle", "A"],
                  ["Baby What You Want Me to Do", "[Jimmy Reed](artist:jimmy-reed)", "Lazy shuffle", "E"],
                  ["Got My Mojo Working", "[Muddy Waters](artist:muddy-waters)", "Fast, everybody sings", "E"],
                  ["Hoochie Coochie Man", "[Muddy Waters](artist:muddy-waters)", "Stops, 16 bars", "A"],
                  ["Dust My Broom", "[Elmore James](artist:elmore-james)", "Slide shuffle", "E"],
                  ["Everyday I Have the Blues", "[B.B. King](artist:bb-king)", "Swinging shuffle", "A"],
                  ["The Thrill Is Gone", "[B.B. King](artist:bb-king)", "Minor, straight", "Am"],
                  ["Hound Dog", "[Big Mama Thornton](artist:big-mama-thornton)", "Growling, with a grin", "E"],
                  ["Born Under a Bad Sign", "[Albert King](artist:albert-king)", "One heavy riff", "A"],
                  ["Sweet Home Chicago", "[Robert Johnson](artist:robert-johnson)", "The one everyone knows", "E"],
                ],
              },
            },
            "Finish with one slow blues where everyone gets a round. [How to play slow blues](/learn/play/how-to-play-slow-blues) helps you there.",
          ],
        },
        {
          heading: "Somewhere to practise",
          blocks: [
            {
              list: [
                "**Free or cheap:** school after hours, youth club, community centre, church hall, workplace canteen in the evening.",
                "**Hire by the hour:** rehearsal rooms with drums and amps ready. Split between four, it is often the price of a cinema ticket.",
                "**Garage or basement:** talk to the neighbours before the first evening, agree on when you stop, and invite them to the first concert.",
                "**At somebody's home, quietly:** electronic drums, small amps, and singing without a microphone. Good training in listening.",
              ],
            },
          ],
        },
        {
          heading: "Gear for a small blues band",
          blocks: [
            "Share and borrow what you can. This is the whole list for a band of four.",
            {
              list: [
                "**Guitar** with an amp of 15 to 30 watts. See [the guitar guide](/learn/instruments/best-blues-guitar-for-beginners).",
                "**Bass** with a proper bass amp, 100 watts or more if you have acoustic drums.",
                "**Drums:** bass drum, snare, one or two toms, hi-hat and a ride cymbal.",
                "**Singing:** one microphone per singer, stand, cable, a small mixer and two speakers. Many rehearsal rooms and venues have this.",
                "**Harmonica:** [harps in A, C, D and G](/learn/instruments/how-to-choose-a-blues-harmonica), and the singer's microphone.",
                "**The bag that saves the evening:** spare strings, two extra cables, batteries, gaffer tape, an extension lead, a torch, earplugs and a pen.",
              ],
            },
            "Buying for the band? [Choose your blues instrument](/learn/instruments) has three price levels for each.",
          ],
        },
        {
          heading: "The first gig",
          blocks: [
            "Do not wait until you are good. Book something small in three months, and you will be good enough by then.",
            {
              list: [
                "**Choose a friendly stage:** a birthday, the school hall, a care home, the works party, the open stage at the blues club.",
                "**Play for 30 minutes.** Seven songs. The best one last, the next best first.",
                "**Write out the set list** in big letters with the keys. One for each of you, on the floor.",
                "**Agree on the practical things in writing:** when to set up, how long you play, what is on site, what you are paid, and who takes care of the music rights. Usually it is the venue, but ask.",
                "**Say your names, and say thank you.** Look up at least once per song.",
                "**Record it.** Listen after a week, when the nerves have gone.",
              ],
            },
          ],
        },
        {
          heading: "If you are a teenage band",
          blocks: [
            {
              list: [
                "Ask an adult to be your roadie: driving, contracts, and a word with the neighbours. Not to choose the songs.",
                "Agree on a volume and a time with the house, and keep to it. It buys you a lot of freedom.",
                "Mix in songs your friends know. A shuffle under a song from this year is still a shuffle.",
                "Look for youth stages, school shows and band competitions. If you are between 13 and 26 and hungry, read about Little Steven's Blues School at Notodden. It has been going since 1989.",
                "Homework first. Dull advice, but a band whose members are grounded does not play.",
              ],
            },
          ],
        },
        {
          heading: "If you are a grown-up band",
          blocks: [
            {
              list: [
                "Fix a day. Every other Tuesday beats \"when it suits everybody\", which is never.",
                "Say openly what you want. Some dream of festivals, some want a good evening out. Both are fine, but not without knowing it.",
                "Use lighter gear. Your back is part of the band, and modern amps weigh little.",
                "Be generous with the one who has not played for thirty years, or never has. In a year that will be your most loyal member.",
                "Let the generations mix. A 17-year-old drummer and a 70-year-old singer is not a problem. It is a good band.",
              ],
            },
          ],
        },
        {
          heading: "What usually goes wrong",
          blocks: [
            {
              list: [
                "**Too loud.** Turn down until everyone hears the singer. Then turn down a little more.",
                "**Too many songs.** Five that sit are better than twenty that wobble.",
                "**Everybody plays all the time.** Let one rest in each verse.",
                "**The tempo runs away.** Record it, and practise with a metronome on beats two and four.",
                "**One person does everything.** Divide it up: one books, one keeps the money, one carries the coffee.",
                "**The name takes three months.** Choose one. You can change it after the first gig. Everybody does.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: "How many people do you need for a blues band?", a: "Two is enough to begin, and three is a full small band: guitar, bass and drums with one of you singing. Four or five gives room for harmonica, piano or a second guitar." },
        { q: "What does it cost to start a blues band?", a: "If everyone has an instrument, it can be done for almost nothing: a borrowed room and a borrowed microphone. If you buy everything, expect a few hundred euros each, and buy the singer's microphone together." },
        { q: "How long before a new band can play a gig?", a: "With one rehearsal a week, about three months for a short set of six or seven songs. Book the date first." },
        { q: "Do we need to write our own songs?", a: "No. Blues bands have always played each other's songs. When you are ready, change the words of a 12-bar so they are about your own town. Then you have written one." },
      ],
    },
    no: {
      lead: "Tre folk, tre akkorder og et rom der dere får lov til å bråke. Mer trengs ikke for å være et bluesband. Her er veien fra den første meldingen til den første konserten, for et skoleband og for et band der alle har barnebarn.",
      sections: [
        {
          heading: "Hvem trenger dere?",
          blocks: [
            "Det minste bandet som fungerer, er gitar, bass og trommer, og en av dere synger. Neste å spørre er en med munnspill eller tangenter. Ingen trommis? Begynn som duo eller trio med gitar, munnspill og en fot mot gulvet. Det gjorde bluesen i flere tiår.",
            "Velg folk dere liker framfor folk som er flinke. Dere kommer til å bruke mer tid på å bære ting og drikke kaffe enn på å spille solo. Det viktigste spørsmålet er ikke «hvor god er du?», men «kan du på tirsdager?».",
          ],
        },
        {
          heading: "Hvor finner dere dem?",
          blocks: [
            {
              list: [
                "**Skolen:** spør musikklæreren, heng opp en lapp, spill i et friminutt. Noen kommer bort.",
                "**Jobben:** én setning i lunsjen. «Er det noen her som spiller bass?» Hver arbeidsplass har en hemmelig gitarist.",
                "**Nærmiljøet:** kulturskolen, bluesklubben, kirken, grendehuset, musikkbutikken. Gå på [jam](/learn/play/playing-blues-together) tre ganger, så vet du hvem du vil spille med.",
                "**Nettet:** lokale musikkgrupper og sider der musikere søker hverandre. Skriv hva dere liker, omtrent hvor gamle dere er, hvor ofte dere vil spille, og at nybegynnere er velkomne.",
              ],
            },
            "En annonse som virker: *«Gitar og munnspill søker bass og trommer. Slow blues og shuffle, fra Muddy til Kingfish. Vi er 45 og 61, øver på tirsdager og ler når det går galt. Alle aldre er velkomne.»*",
          ],
        },
        {
          heading: "Den første øvingen",
          blocks: [
            {
              steps: [
                { title: "Bestem to låter på forhånd", text: "Send lenker og tonearter til alle. Ikke ti. To." },
                { title: "Still opp i ring", text: "Så alle ser alle. Trommene bestemmer volumet, og resten holder seg under dem." },
                { title: "Begynn med en langsom 12-bar i A", text: "Ti minutter uten stopp. Finn hverandre." },
                { title: "Spill låt én, dårlig, til siste slutt", text: "Snakk så om én ting å gjøre bedre. Så en gang til." },
                { title: "Øv på starten og slutten", text: "Det er de to publikum husker. Midten ordner seg." },
                { title: "Avtal neste gang før dere pakker", text: "Band går ikke i oppløsning av krangel. De går i oppløsning fordi ingen avtalte neste uke." },
              ],
            },
          ],
        },
        {
          heading: "Ti låter for et nytt bluesband",
          blocks: [
            "Alle disse kan spilles med to eller tre akkorder, og de er standardlåter på jammer over hele verden. Toneartene er forslag. La den som synger, bestemme.",
            {
              table: {
                columns: ["Låt", "Hør på", "Følelse", "Prøv i"],
                rows: [
                  ["Bright Lights, Big City", "[Jimmy Reed](artist:jimmy-reed)", "Rolig shuffle", "A"],
                  ["Baby What You Want Me to Do", "[Jimmy Reed](artist:jimmy-reed)", "Doven shuffle", "E"],
                  ["Got My Mojo Working", "[Muddy Waters](artist:muddy-waters)", "Rask, alle synger", "E"],
                  ["Hoochie Coochie Man", "[Muddy Waters](artist:muddy-waters)", "Stops, 16 takter", "A"],
                  ["Dust My Broom", "[Elmore James](artist:elmore-james)", "Slide-shuffle", "E"],
                  ["Everyday I Have the Blues", "[B.B. King](artist:bb-king)", "Svingende shuffle", "A"],
                  ["The Thrill Is Gone", "[B.B. King](artist:bb-king)", "Moll, rett rytme", "Am"],
                  ["Hound Dog", "[Big Mama Thornton](artist:big-mama-thornton)", "Knurrende, med et glis", "E"],
                  ["Born Under a Bad Sign", "[Albert King](artist:albert-king)", "Ett tungt riff", "A"],
                  ["Sweet Home Chicago", "[Robert Johnson](artist:robert-johnson)", "Den alle kan", "E"],
                ],
              },
            },
            "Avslutt med én slow blues der alle får en runde. [Slik spiller du slow blues](/learn/play/how-to-play-slow-blues) hjelper dere med den.",
          ],
        },
        {
          heading: "Et sted å øve",
          blocks: [
            {
              list: [
                "**Gratis eller billig:** skolen etter skoletid, fritidsklubben, grendehuset, menighetshuset, kantina på jobben om kvelden.",
                "**Leie per time:** øvingsrom med trommer og forsterkere klare. Delt på fire er det ofte prisen på en kinobillett.",
                "**Garasje eller kjeller:** snakk med naboene før den første kvelden, avtal når dere slutter, og inviter dem på den første konserten.",
                "**Hjemme hos noen, stille:** elektroniske trommer, små forsterkere og sang uten mikrofon. God trening i å lytte.",
              ],
            },
          ],
        },
        {
          heading: "Utstyr til et lite bluesband",
          blocks: [
            "Del og lån det dere kan. Dette er hele lista for et band på fire.",
            {
              list: [
                "**Gitar** med forsterker på 15 til 30 watt. Se [gitarguiden](/learn/instruments/best-blues-guitar-for-beginners).",
                "**Bass** med ordentlig bassforsterker, 100 watt eller mer hvis dere har akustiske trommer.",
                "**Trommer:** basstromme, skarptromme, én eller to tammer, hi-hat og en ride-cymbal.",
                "**Sang:** én mikrofon per sanger, stativ, kabel, en liten mikser og to høyttalere. Mange øvingsrom og scener har dette.",
                "**Munnspill:** [munnspill i A, C, D og G](/learn/instruments/how-to-choose-a-blues-harmonica), og mikrofonen til sangeren.",
                "**Bagen som redder kvelden:** ekstra strenger, to ekstra kabler, batterier, gaffa, skjøteledning, lommelykt, ørepropper og en penn.",
              ],
            },
            "Skal dere kjøpe inn? [Velg ditt bluesinstrument](/learn/instruments) har tre prisklasser for hvert instrument.",
          ],
        },
        {
          heading: "Den første konserten",
          blocks: [
            "Ikke vent til dere er gode. Avtal noe lite om tre måneder, så er dere gode nok da.",
            {
              list: [
                "**Velg en vennlig scene:** en bursdag, gymsalen, sykehjemmet, sommerfesten på jobben, åpen scene på bluesklubben.",
                "**Spill i 30 minutter.** Sju låter. Den beste sist, den nest beste først.",
                "**Skriv settlista** med store bokstaver og tonearter. Én til hver, på gulvet.",
                "**Avtal det praktiske skriftlig:** når dere rigger, hvor lenge dere spiller, hva som er på stedet, hva dere får betalt, og hvem som ordner med TONO. Som regel er det arrangøren, men spør.",
                "**Si hva dere heter, og si takk.** Se opp minst én gang per låt.",
                "**Ta opptak.** Hør på det etter en uke, når nervene har lagt seg.",
              ],
            },
          ],
        },
        {
          heading: "Er dere et ungdomsband",
          blocks: [
            {
              list: [
                "Be en voksen være roadie: kjøring, avtaler og en prat med naboene. Ikke for å velge låter.",
                "Avtal volum og klokkeslett hjemme, og hold det. Det gir dere mye frihet.",
                "Bland inn låter vennene deres kan. En shuffle under en låt fra i år er fortsatt en shuffle.",
                "Se etter ungdomsscener, skoleforestillinger, UKM og bandkonkurranser. Er dere mellom 13 og 26 og sultne på mer, så les om Little Steven's Blues School på Notodden. Den har holdt på siden 1989.",
                "Lekser først. Kjedelig råd, men et band der medlemmene har husarrest, spiller ikke.",
              ],
            },
          ],
        },
        {
          heading: "Er dere et voksenband",
          blocks: [
            {
              list: [
                "Bestem en fast dag. Annenhver tirsdag slår «når det passer for alle», som er aldri.",
                "Si åpent hva dere vil. Noen drømmer om festivaler, andre vil ha en god kveld ute. Begge deler er fint, men ikke uten at dere vet om det.",
                "Bruk lett utstyr. Ryggen er med i bandet, og moderne forsterkere veier lite.",
                "Vær rause med den som ikke har spilt på tretti år, eller aldri har gjort det. Om et år er det bandets mest trofaste medlem.",
                "Bland generasjonene. En 17 år gammel trommis og en 70 år gammel sanger er ikke et problem. Det er et godt band.",
              ],
            },
          ],
        },
        {
          heading: "Dette går vanligvis galt",
          blocks: [
            {
              list: [
                "**For høyt.** Skru ned til alle hører sangeren. Skru så ned litt til.",
                "**For mange låter.** Fem som sitter, er bedre enn tjue som vakler.",
                "**Alle spiller hele tida.** La én hvile i hvert vers.",
                "**Tempoet løper.** Ta opptak, og øv med metronom på slag to og fire.",
                "**Én gjør alt.** Fordel det: én booker, én har kassa, én har kaffen.",
                "**Navnet tar tre måneder.** Velg ett. Dere kan bytte det etter den første konserten. Det gjør alle.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: "Hvor mange må man være i et bluesband?", a: "To er nok til å begynne, og tre er et fullt lite band: gitar, bass og trommer der en av dere synger. Fire eller fem gir plass til munnspill, piano eller en gitar til." },
        { q: "Hva koster det å starte et bluesband?", a: "Har alle et instrument, går det nesten gratis: et lånt rom og en lånt mikrofon. Kjøper dere alt, må dere regne med noen hundre euro hver, og spleise på mikrofonen til sangeren." },
        { q: "Hvor lang tid tar det før et nytt band kan spille konsert?", a: "Med én øving i uka tar det rundt tre måneder å få til et kort sett på seks eller sju låter. Avtal datoen først." },
        { q: "Må vi skrive egne låter?", a: "Nei. Bluesband har alltid spilt hverandres låter. Når dere er klare, bytter dere ut teksten på en 12-bar så den handler om hjemstedet deres. Da har dere skrevet en." },
      ],
    },
  },
};
