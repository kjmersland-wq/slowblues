import type { LearnGuideContent } from "./types";

export const INSTRUMENTS: LearnGuideContent = {
  sources: [
    { name: "Resonator guitar, Wikipedia", url: "https://en.wikipedia.org/wiki/Resonator_guitar" },
    { name: "Blues tools: the Hohner Marine Band, American Blues Scene", url: "https://www.americanbluesscene.com/2012/02/blues-tools-the-hohner-marine-band-unintended-consequences/" },
  ],
  text: {
    en: {
      lead: "Six instruments built the sound of the blues. You need one of them, and it does not have to be expensive. Here is what each one does, what a decent first one costs, and what to look out for.",
      sections: [
        {
          heading: "Which one is yours?",
          blocks: [
            "Pick the sound you keep listening for. When a blues record plays, do you follow the singer's guitar, the harmonica that cries behind the voice, or the bass you feel in your stomach? That answer is worth more than any test. You will practise the instrument you love, and leave the sensible one in a corner.",
            {
              table: {
                columns: ["Instrument", "A decent start costs", "First tune within", "Neighbours"],
                rows: [
                  ["[Harmonica](#harmonica)", "about €35", "days", "Quite friendly"],
                  ["[Acoustic guitar](#acoustic-guitar)", "€180 to €330", "weeks", "Friendly"],
                  ["[Electric guitar](#electric-guitar)", "€280 with a small amp", "weeks", "Silent with headphones"],
                  ["[Bass](#bass)", "€250 with a small amp", "weeks", "Silent with headphones"],
                  ["[Piano](#piano-and-organ)", "about €300, digital", "weeks", "Silent with headphones"],
                  ["[Drums](#drums)", "about €300", "weeks", "Electronic kit, or talk to them"],
                ],
              },
            },
            "All of this works at 12 and at 80. What changes is the size of the instrument, the thickness of the strings and how long you sit at a time. We have written more about that in [Affordable blues instruments for all ages](/learn/instruments/affordable-blues-instruments).",
          ],
        },
        {
          id: "acoustic-guitar",
          heading: "Acoustic guitar and resonator",
          blocks: [
            "This is where the recorded Delta blues lives: one voice, one guitar, and a thumb that never stops. [Charley Patton](artist:charley-patton) and [Robert Johnson](artist:robert-johnson) did it on ordinary wooden guitars. In the late 1920s came the resonator, a guitar with a metal cone inside, built to be heard in a loud room before amplifiers. [Son House](artist:son-house), [Bukka White](artist:bukka-white) and [Tampa Red](artist:tampa-red) made that metallic bark a part of the blues.",
            "Why it suits the blues: you carry the whole band yourself. The thumb is the bass and drums, the fingers are the singer's answer. No cable, no amp.",
            {
              gear: [
                { id: "yamaha-f370", text: "An honest wooden guitar that holds its tuning. Enough for the whole of our course." },
                { id: "yamaha-fg800", text: "Solid spruce top, so it has more tone to give and keeps getting better with playing." },
                { id: "gretsch-honey-dipper", text: "A metal-bodied resonator with a round neck. Loud, bright and rude, in the best way." },
              ],
            },
            {
              list: [
                "**Look for:** strings that sit low enough to press down without pain, especially at the first fret.",
                "**Common mistake:** buying a resonator with a square neck. It is made for playing flat on your lap and cannot be held like a normal guitar.",
                "**Buying tip:** spend €50 on a setup by a guitar repairer before you spend €200 more on the guitar.",
              ],
            },
            "Read more: [Resonator or electric for Delta blues?](/learn/instruments/resonator-vs-electric-guitar-for-delta-blues)",
          ],
        },
        {
          id: "electric-guitar",
          heading: "Electric guitar",
          blocks: [
            "When people moved north from Mississippi to Chicago, the clubs were louder than the porches. [Muddy Waters](artist:muddy-waters) plugged in, [T-Bone Walker](artist:t-bone-walker) had already shown what a single-string solo could say, and [B.B. King](artist:bb-king) made one bent note do the work of ten.",
            "Why it suits the blues: thin strings bend easily, notes hang in the air, and you can whisper. It is also kinder to sore fingertips than an acoustic.",
            {
              gear: [
                { id: "harley-benton-te52", text: "A plain Telecaster-style guitar with two single coil pickups. Much guitar for the money. Leave room in the budget for a small amp." },
                { id: "yamaha-pacifica-112", text: "Well built, comfortable, and covers both the bright and the thick blues sounds." },
                { id: "epiphone-es335", text: "The semi-hollow shape that B.B. King and Freddie King are known for. Big body, warm voice." },
              ],
            },
            {
              list: [
                "**Look for:** a neck that feels good in your hand. Colour comes second, though a guitar you love to look at gets played more.",
                "**Common mistake:** a big amp for a small bedroom. Five to twenty watts is plenty at home.",
                "**Buying tip:** a small amp such as the [Boss Katana Mini](gear:boss-katana-mini) costs about €110 and runs on batteries.",
              ],
            },
            "Read more: [Best blues guitar for beginners](/learn/instruments/best-blues-guitar-for-beginners)",
          ],
        },
        {
          id: "harmonica",
          heading: "Blues harp",
          blocks: [
            "The harmonica was cheap, tough and fitted in a pocket, so it went wherever the blues went. The little ten-hole diatonic was made for folk tunes. Blues players found that if you play it in the \"wrong\" key and pull the notes down with your mouth, it cries. [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) talked through it, and [Little Walter](artist:little-walter) cupped it around a microphone and made it roar.",
            "Why it suits the blues: you breathe through it. Nothing else in the band is so close to a voice.",
            {
              gear: [
                { id: "hohner-special-20-a", text: "Airtight, easy to play and kind to the lips. Buy it in A for our course." },
                { id: "seydel-session-steel", text: "Reeds of stainless steel, which last long if you play hard." },
                { id: "hohner-crossover-a", text: "A Marine Band with a sealed bamboo comb. Quick to answer and good for bends." },
              ],
            },
            {
              list: [
                "**Look for:** a ten-hole diatonic in the major key you need. Not a tremolo and not a chromatic.",
                "**Common mistake:** a twelve-key set for the price of two good harps. Leaky harps make bending almost impossible, and you will think it is your fault.",
                "**Buying tip:** one good harp first. The second key comes when you play with others.",
              ],
            },
            "Read more: [How to choose a blues harmonica](/learn/instruments/how-to-choose-a-blues-harmonica)",
          ],
        },
        {
          id: "bass",
          heading: "Bass",
          blocks: [
            "[Willie Dixon](artist:willie-dixon) stood behind an upright bass in Chicago and wrote half the songbook while he was at it. The electric bass took over during the 1950s, but the job is the same: walk from chord to chord so everybody else knows where home is.",
            "Why it suits the blues: the 12-bar pattern repeats, so one good bass line carries a whole song. Bass players are also hard to find. Learn ten songs and people will ring you.",
            {
              gear: [
                { id: "harley-benton-pb50", text: "A simple Precision-style bass. One pickup, two knobs, hard to get wrong." },
                { id: "squier-affinity-pj", text: "An extra pickup by the bridge gives you a brighter sound to choose from." },
                { id: "fender-player-ii-p", text: "The real thing, for the one who knows the bass is staying." },
              ],
            },
            {
              list: [
                "**Look for:** a weight you can wear for two hours. Try it standing, with a strap.",
                "**Common mistake:** playing a bass loud through a guitar amp. The speaker can be damaged. Use headphones or a bass amp.",
                "**Buying tip:** smaller hands do well with a short-scale bass, about 76 cm instead of 86.",
              ],
            },
          ],
        },
        {
          id: "drums",
          heading: "Drums",
          blocks: [
            "Fred Below drummed on many of the great Chicago records of the 1950s, and he swung like a jazz drummer while he did it. That is the secret of a blues shuffle: it rolls, it does not march.",
            "Why it suits the blues: you need few drums and a lot of listening. Kick, snare, hi-hat and one cymbal will do for every song on a jam night.",
            {
              gear: [
                { id: "millenium-mps150x", text: "Electronic kit with mesh heads. You hear it in headphones, the family hears tapping." },
                { id: "millenium-focus-20", text: "A complete acoustic kit with cymbals and stool. Fine for the rehearsal room. Change the cymbals first." },
                { id: "gretsch-catalina-jazz", text: "Small drums with a round, old-fashioned tone. The price is for the drums only: stands and cymbals come on top." },
              ],
            },
            {
              list: [
                "**Look for:** a small bass drum, 18 or 20 inches. It suits blues, small stages and small cars.",
                "**Common mistake:** forgetting the floor. Pedals thump through to the flat below even on an electronic kit, so put a thick mat under it.",
                "**Buying tip:** wear ear protection from day one, whatever your age. Hearing does not grow back.",
              ],
            },
          ],
        },
        {
          id: "piano-and-organ",
          heading: "Piano and organ",
          blocks: [
            "Before the guitar took the front of the stage, the piano was often the whole orchestra in the barrelhouse. [Otis Spann](artist:otis-spann) was the backbone of Muddy Waters' band, and [Dr. John](artist:dr-john) carried the New Orleans way of rolling the keys. The Hammond organ came with the church and stayed for the slow songs.",
            "Why it suits the blues: left hand the band, right hand the singer. And the notes are already in tune when you sit down.",
            {
              gear: [
                { id: "casio-cdp-s110", text: "88 hammer-action keys in a slim case. Everything you need for the first years." },
                { id: "roland-fp-10", text: "A step up in how the keys feel under your fingers." },
                { id: "roland-fp-40", text: "Better speakers and more sounds, for home and small stages." },
              ],
            },
            {
              list: [
                "**Look for:** 88 weighted keys. Light toy keys teach your fingers the wrong strength.",
                "**Common mistake:** paying for 500 sounds. You need one good piano and, one day, one good organ.",
                "**Buying tip:** old upright pianos are often given away. Pay a tuner to look before you pay somebody to carry it.",
              ],
            },
          ],
        },
        {
          heading: "Where do you go from here?",
          blocks: [
            "When the instrument is in your hands, our free courses in [guitar](/learn/play/guitar) and [harmonica](/learn/play/harmonica) start at zero, and [Your first 12 weeks](/learn/play/first-12-weeks) turns them into a plan. If you would rather read about the old Nationals, Marine Bands and tweed amps first, that story is in [the gear history of the blues](/instruments), and the makers have their own page under [Gear & Brands](/learn/gear).",
          ],
        },
      ],
      faq: [
        { q: "What is the easiest blues instrument to learn?", a: "The harmonica gives you a blues sound fastest and costs least. Bending notes takes months, though. Bass is the quickest way into a band. Guitar takes longer to start and has the most teachers, lessons and songs." },
        { q: "What instruments are in a blues band?", a: "Usually vocals, one or two guitars, bass and drums. Harmonica, piano and organ are common, and horns turn up in the bigger bands. Two people are enough to begin." },
        { q: "How much should I spend on my first instrument?", a: "About €35 for a harmonica, €180 to €330 for an acoustic guitar, and about €280 for an electric guitar with a small amp. Below that, instruments are often hard to tune and hard to play, which is worse than expensive." },
      ],
    },
    no: {
      lead: "Seks instrumenter bygde lyden av blues. Du trenger ett av dem, og det behøver ikke være dyrt. Her får du vite hva hvert av dem gjør, hva et brukbart førsteinstrument koster, og hva du bør se etter.",
      sections: [
        {
          heading: "Hvilket er ditt?",
          blocks: [
            "Velg lyden du alltid lytter etter. Når en bluesplate spiller, følger du gitaren til sangeren, munnspillet som gråter bak stemmen, eller bassen du kjenner i magen? Det svaret er verdt mer enn noen test. Instrumentet du er glad i, blir spilt på. Det fornuftige blir stående i et hjørne.",
            {
              table: {
                columns: ["Instrument", "Brukbar start koster", "Første låt etter", "Naboene"],
                rows: [
                  ["[Munnspill](#harmonica)", "ca. 35 euro", "noen dager", "Ganske greit"],
                  ["[Akustisk gitar](#acoustic-guitar)", "180 til 330 euro", "noen uker", "Greit"],
                  ["[Elektrisk gitar](#electric-guitar)", "280 euro med liten forsterker", "noen uker", "Lydløst med hodetelefoner"],
                  ["[Bass](#bass)", "250 euro med liten forsterker", "noen uker", "Lydløst med hodetelefoner"],
                  ["[Piano](#piano-and-organ)", "ca. 300 euro, digitalt", "noen uker", "Lydløst med hodetelefoner"],
                  ["[Trommer](#drums)", "ca. 300 euro", "noen uker", "Elektronisk sett, eller ta en prat"],
                ],
              },
            },
            "Alt dette går når du er 12, og det går når du er 80. Det som endrer seg, er størrelsen på instrumentet, tykkelsen på strengene og hvor lenge du sitter om gangen. Det har vi skrevet mer om i [Rimelige bluesinstrumenter for alle aldre](/learn/instruments/affordable-blues-instruments).",
          ],
        },
        {
          id: "acoustic-guitar",
          heading: "Akustisk gitar og resonator",
          blocks: [
            "Det er her den innspilte delta bluesen bor: én stemme, én gitar og en tommel som aldri stopper. [Charley Patton](artist:charley-patton) og [Robert Johnson](artist:robert-johnson) gjorde det på vanlige tregitarer. Mot slutten av 1920-årene kom resonatoren, en gitar med en metallkjegle inni, bygd for å høres i et bråkete rom før forsterkerne kom. [Son House](artist:son-house), [Bukka White](artist:bukka-white) og [Tampa Red](artist:tampa-red) gjorde det metalliske bjeffet til en del av bluesen.",
            "Derfor passer den til blues: Du er hele bandet selv. Tommelen er bass og trommer, og fingrene svarer sangeren. Ingen ledning, ingen forsterker.",
            {
              gear: [
                { id: "yamaha-f370", text: "En ærlig tregitar som holder stemmingen. Den rekker til hele kurset vårt." },
                { id: "yamaha-fg800", text: "Heltre lokk i gran, så den har mer klang å gi og blir bedre av å bli spilt på." },
                { id: "gretsch-honey-dipper", text: "Resonator med metallkropp og rund hals. Høy, lys og frekk, på den beste måten." },
              ],
            },
            {
              list: [
                "**Se etter:** strenger som ligger lavt nok til at du kan trykke dem ned uten smerte, særlig ved første bånd.",
                "**Vanlig feil:** å kjøpe en resonator med firkantet hals. Den er laget for å ligge flatt i fanget og kan ikke holdes som en vanlig gitar.",
                "**Kjøpstips:** bruk 500 kroner på justering hos en gitarreparatør før du bruker 2000 kroner mer på gitaren.",
              ],
            },
            "Les mer: [Resonator eller elektrisk til delta blues?](/learn/instruments/resonator-vs-electric-guitar-for-delta-blues)",
          ],
        },
        {
          id: "electric-guitar",
          heading: "Elektrisk gitar",
          blocks: [
            "Da folk flyttet nordover fra Mississippi til Chicago, var klubbene mer høylytte enn verandaene. [Muddy Waters](artist:muddy-waters) plugget i, [T-Bone Walker](artist:t-bone-walker) hadde alt vist hva en solo på én streng kunne si, og [B.B. King](artist:bb-king) lot én bendet tone gjøre jobben til ti.",
            "Derfor passer den til blues: Tynne strenger er lette å bende, tonene blir hengende i lufta, og du kan hviske. Den er også snillere mot såre fingertupper enn en akustisk.",
            {
              gear: [
                { id: "harley-benton-te52", text: "En enkel gitar i Telecaster-stil med to single coil-mikrofoner. Mye gitar for pengene. Husk å sette av til en liten forsterker." },
                { id: "yamaha-pacifica-112", text: "Godt bygd, behagelig å holde, og dekker både de lyse og de tykke blueslydene." },
                { id: "epiphone-es335", text: "Den halvhule formen som B.B. King og Freddie King er kjent for. Stor kropp, varm stemme." },
              ],
            },
            {
              list: [
                "**Se etter:** en hals som ligger godt i hånda. Fargen kommer som nummer to, men en gitar du liker å se på, blir spilt mer på.",
                "**Vanlig feil:** en stor forsterker til et lite soverom. Fem til tjue watt er mer enn nok hjemme.",
                "**Kjøpstips:** en liten forsterker som [Boss Katana Mini](gear:boss-katana-mini) koster rundt 110 euro og går på batterier.",
              ],
            },
            "Les mer: [Beste bluesgitar for nybegynnere](/learn/instruments/best-blues-guitar-for-beginners)",
          ],
        },
        {
          id: "harmonica",
          heading: "Munnspill",
          blocks: [
            "Munnspillet var billig, tålte juling og fikk plass i lomma, så det ble med overalt der bluesen dro. Det lille diatoniske munnspillet med ti hull var laget for folkeviser. Bluesfolk fant ut at spiller du det i «feil» toneart og drar tonene ned med munnen, så gråter det. [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) snakket gjennom det, og [Little Walter](artist:little-walter) holdt det tett mot en mikrofon og fikk det til å brøle.",
            "Derfor passer det til blues: Du puster gjennom det. Ingenting annet i bandet er så nær en stemme.",
            {
              gear: [
                { id: "hohner-special-20-a", text: "Tett, lettspilt og snilt mot leppene. Kjøp det i A til kurset vårt." },
                { id: "seydel-session-steel", text: "Stemmetunger av rustfritt stål, som varer lenge selv om du spiller hardt." },
                { id: "hohner-crossover-a", text: "Et Marine Band med lakkert kam av bambus. Svarer raskt og er godt å bende på." },
              ],
            },
            {
              list: [
                "**Se etter:** et diatonisk munnspill med ti hull i den dur-tonearten du trenger. Ikke tremolo og ikke kromatisk.",
                "**Vanlig feil:** et sett med tolv tonearter til samme pris som to gode. Utette munnspill er nesten umulige å bende på, og du kommer til å tro at det er din feil.",
                "**Kjøpstips:** kjøp ett godt først. Den neste tonearten kommer når du spiller med andre.",
              ],
            },
            "Les mer: [Slik velger du munnspill til blues](/learn/instruments/how-to-choose-a-blues-harmonica)",
          ],
        },
        {
          id: "bass",
          heading: "Bass",
          blocks: [
            "[Willie Dixon](artist:willie-dixon) sto bak kontrabassen i Chicago og skrev halve sangboka mens han holdt på. Den elektriske bassen tok over utover 1950-tallet, men jobben er den samme: gå fra akkord til akkord, så alle andre vet hvor hjemme er.",
            "Derfor passer den til blues: 12-bar-formen gjentar seg, så én god basslinje bærer en hel låt. Bassister er dessuten vanskelige å finne. Lær deg ti låter, så ringer folk.",
            {
              gear: [
                { id: "harley-benton-pb50", text: "En enkel bass i Precision-stil. Én mikrofon, to knotter, vanskelig å gjøre feil." },
                { id: "squier-affinity-pj", text: "En ekstra mikrofon ved stolen gir deg en lysere lyd å velge i." },
                { id: "fender-player-ii-p", text: "Den ekte varen, for den som vet at bassen skal bli." },
              ],
            },
            {
              list: [
                "**Se etter:** en vekt du klarer å bære i to timer. Prøv den stående, med reim.",
                "**Vanlig feil:** å spille høyt på bass gjennom en gitarforsterker. Høyttaleren kan bli ødelagt. Bruk hodetelefoner eller bassforsterker.",
                "**Kjøpstips:** til mindre hender passer en short scale-bass godt, med mensur på rundt 76 cm i stedet for 86.",
              ],
            },
          ],
        },
        {
          id: "drums",
          heading: "Trommer",
          blocks: [
            "Fred Below spilte trommer på mange av de store Chicago-platene fra 1950-tallet, og han svingte som en jazztrommis mens han gjorde det. Det er hemmeligheten med en blues shuffle: den ruller, den marsjerer ikke.",
            "Derfor passer de til blues: Du trenger få trommer og mye lytting. Basstromme, skarptromme, hi-hat og én cymbal holder til alle låtene på en jamkveld.",
            {
              gear: [
                { id: "millenium-mps150x", text: "Elektronisk sett med mesh-skinn. Du hører det i hodetelefonene, familien hører tapping." },
                { id: "millenium-focus-20", text: "Et komplett akustisk sett med cymbaler og krakk. Fint i øvelokalet. Bytt cymbalene først." },
                { id: "gretsch-catalina-jazz", text: "Små trommer med rund, gammeldags klang. Prisen gjelder bare trommene: stativer og cymbaler kommer i tillegg." },
              ],
            },
            {
              list: [
                "**Se etter:** en liten basstromme, 18 eller 20 tommer. Den passer til blues, små scener og små biler.",
                "**Vanlig feil:** å glemme gulvet. Pedalene dunker ned til naboen under selv på et elektronisk sett, så legg en tykk matte under.",
                "**Kjøpstips:** bruk hørselvern fra første dag, uansett alder. Hørselen vokser ikke ut igjen.",
              ],
            },
          ],
        },
        {
          id: "piano-and-organ",
          heading: "Piano og orgel",
          blocks: [
            "Før gitaren tok plassen fremst på scenen, var pianoet ofte hele orkesteret i barrelhousen. [Otis Spann](artist:otis-spann) var ryggraden i bandet til Muddy Waters, og [Dr. John](artist:dr-john) bar videre måten de ruller tangentene på i New Orleans. Hammondorgelet kom fra kirken og ble igjen til de langsomme låtene.",
            "Derfor passer det til blues: Venstre hånd er bandet, høyre hånd er sangeren. Og tonene er allerede stemt når du setter deg.",
            {
              gear: [
                { id: "casio-cdp-s110", text: "88 tangenter med hammermekanikk i et slankt kabinett. Alt du trenger de første årene." },
                { id: "roland-fp-10", text: "Et trinn opp i hvordan tangentene kjennes under fingrene." },
                { id: "roland-fp-40", text: "Bedre høyttalere og flere lyder, til hjemmet og små scener." },
              ],
            },
            {
              list: [
                "**Se etter:** 88 vektede tangenter. Lette leketangenter lærer fingrene feil styrke.",
                "**Vanlig feil:** å betale for 500 lyder. Du trenger ett godt piano og en dag kanskje ett godt orgel.",
                "**Kjøpstips:** gamle pianoer blir ofte gitt bort. Betal en pianostemmer for å se på det før du betaler noen for å bære det.",
              ],
            },
          ],
        },
        {
          heading: "Hvor går du videre?",
          blocks: [
            "Når instrumentet er i hendene dine, begynner de gratis kursene våre i [gitar](/learn/play/guitar) og [munnspill](/learn/play/harmonica) helt fra null, og [Dine første 12 uker](/learn/play/first-12-weeks) gjør dem om til en plan. Vil du heller lese om de gamle National-gitarene, Marine Band-munnspillene og tweed-forsterkerne først, ligger den historien i [bluesens gear-historie](/instruments), og produsentene har sin egen side under [Utstyr & Merker](/learn/gear).",
          ],
        },
      ],
      faq: [
        { q: "Hvilket bluesinstrument er lettest å lære?", a: "Munnspillet gir deg blueslyd raskest og koster minst, men å bende toner tar måneder. Bass er den korteste veien inn i et band. Gitar tar lengre tid i starten, og har flest lærere, leksjoner og låter." },
        { q: "Hvilke instrumenter er det i et bluesband?", a: "Som regel sang, én eller to gitarer, bass og trommer. Munnspill, piano og orgel er vanlig, og blåsere dukker opp i de større bandene. To personer er nok til å begynne." },
        { q: "Hvor mye bør jeg bruke på mitt første instrument?", a: "Rundt 35 euro for et munnspill, 180 til 330 euro for en akustisk gitar og rundt 280 euro for en elektrisk gitar med liten forsterker. Under det er instrumentene ofte vanskelige å stemme og vanskelige å spille på, og det er verre enn dyrt." },
      ],
    },
  },
};
