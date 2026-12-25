import type { LearnGuideContent } from "./types";

export const ANY_AGE: LearnGuideContent = {
  sources: [
    { name: "A debut album at 81 years old, NPR (Leo Welch)", url: "https://www.npr.org/2014/01/05/259432600/a-debut-album-at-81-years-old" },
    { name: "RIP bluesman T-Model Ford, Exclaim!", url: "https://exclaim.ca/music/article/rip_bluesman_t-model_ford" },
    { name: "Elizabeth Cotten, National Endowment for the Arts", url: "https://www.arts.gov/honors/heritage/elizabeth-cotten" },
    { name: "Elizabeth Cotten, Wikipedia", url: "https://en.wikipedia.org/wiki/Elizabeth_Cotten" },
    { name: "Mississippi John Hurt, Wikipedia", url: "https://en.wikipedia.org/wiki/Mississippi_John_Hurt" },
    { name: "Christone \"Kingfish\" Ingram, Wikipedia", url: "https://en.wikipedia.org/wiki/Christone_%22Kingfish%22_Ingram" },
    { name: "Toby Lee, Wikipedia", url: "https://en.wikipedia.org/wiki/Toby_Lee_(guitarist)" },
    { name: "Little Steven's Blues School, European Blues Union", url: "https://europeanbluesunion.com/?p=1387" },
    { name: "Piano training and older adults, 2013 study", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3814522/" },
  ],
  text: {
    en: {
      lead: "You do not have to be a virtuoso. The blues is about feeling, and nobody has too little or too much life for that. It is never too late, and it is never too early. Here is what to expect, whatever year you were born.",
      sections: [
        {
          heading: "They started late",
          blocks: [
            "**T-Model Ford** from Mississippi was about 58 when he began to play the guitar. The story goes that his wife left him and gave him one as a goodbye present. His first album came out in 1997, and he toured and recorded for the rest of his life.",
            "**Leo \"Bud\" Welch** had played in church and at home for most of his life. He was 81 when his first album, *Sabougla Voices*, came out in 2014. He had rung the record company himself.",
            "**Elizabeth Cotten** wrote \"Freight Train\" as a girl, put the guitar away for decades, and picked it up again as an older woman while she worked as a housekeeper. She gave her first concerts in her sixties, and won a Grammy around the age of ninety.",
            "**[Mississippi John Hurt](artist:mississippi-john-hurt)** recorded in 1928 and went back to farm work. In 1963, when he was about seventy, a young fan came looking for him. The years that followed made him loved all over the world.",
          ],
        },
        {
          heading: "They started early",
          blocks: [
            "**[Christone \"Kingfish\" Ingram](artist:christone-kingfish-ingram)** was born in Clarksdale in 1999. He began on drums at six, went on to bass, and then to guitar. He learned at the Delta Blues Museum's own music programme, from grown-ups who took the time. In 2022 he won a Grammy.",
            "**[Toby Lee](artist:toby-lee)** from England was born in 2005 and started teaching himself guitar at eight. At ten he had played at B.B. King's club, and at fourteen he was on stage with [Joe Bonamassa](artist:joe-bonamassa) at the Royal Albert Hall.",
            "And they are not alone. At Notodden in Norway, Little Steven's Blues School gathers young players from many countries every summer, one camp for ages 13 to 18 and one for 19 to 26. The first camp was held in 1989.",
            "Do not measure yourself against any of them. Read it as proof that the door is open at both ends.",
          ],
        },
        {
          heading: "Honest time frames",
          blocks: [
            "With about fifteen minutes on most days, this is normal. Some are quicker, many are slower, and nobody at the jam will ask.",
            {
              table: {
                columns: ["After", "Guitar", "Harmonica"],
                rows: [
                  ["2 weeks", "Two chords, slowly", "A train rhythm people recognise"],
                  ["2 to 3 months", "A slow 12-bar with three chords", "A riff over 12 bars, perhaps a first bend"],
                  ["6 months", "A shuffle and a small solo", "Clean single notes, one bend you can trust"],
                  ["1 to 2 years", "Your first jam without shaking", "The same, and people smile when you bring the harp"],
                ],
              },
            },
            "The hard part is not the fingers. It is weeks three to six, when the new has worn off and it still does not sound like the record. Everyone goes through that. Know that it is coming, and play anyway.",
          ],
        },
        {
          heading: "If you are 12 to 19",
          blocks: [
            {
              list: [
                "Learn a riff before you learn a scale. A riff can be played for friends tomorrow.",
                "Slow the videos down to half speed. The players you admire did the same with records.",
                "Find one adult who plays. A teacher, an uncle, the man in the guitar shop. Ask them to show you one thing.",
                "Yes, blues is old. So is the ground under every rock, soul and hip-hop record you like. Start with [Blues for beginners](/guides/blues-for-beginners) and see what you recognise.",
                "Play with others as early as you dare. [Start a band](/learn/play/start-a-blues-band) before you are ready. That is how you get ready.",
              ],
            },
          ],
        },
        {
          heading: "If you are 30 to 60",
          blocks: [
            {
              list: [
                "Time is the problem, not talent. Leave the instrument out on a stand where you walk past it. An instrument in its case is not played.",
                "Put it in the calendar: a quarter of an hour after dinner, not \"when I have time\".",
                "Did you play in your youth? Your hands remember more than you do. Give them two weeks.",
                "You are allowed to be a beginner at something. It is good for a grown-up to sound bad now and then.",
              ],
            },
          ],
        },
        {
          heading: "If you are 60 to 80 and beyond",
          blocks: [
            {
              list: [
                "You have something the young do not have: you know what the songs are about.",
                "Choose an instrument that is kind to the body. Thin strings, slide, harmonica or piano. We have [a list for stiff hands](/learn/instruments/affordable-blues-instruments).",
                "Two short sessions a day beat one long one. Stop before it aches.",
                "Learning takes a little longer, and that is all right. In a small study from 2013, beginners between 60 and 84 took piano lessons for four months and did better on some tests of attention afterwards. The study is too small to promise you anything, except that people that age do learn to play.",
                "Find company. Many blues clubs have open evenings and are happy to see a new face, whatever year it is from.",
              ],
            },
          ],
        },
        {
          heading: "Start this evening",
          blocks: [
            "You do not need an instrument for the first step. Sit down, press play, and count to twelve while your foot taps.",
            { tool: "backing" },
            "Did you feel where the chords changed? Then you have begun. The next step is [choosing an instrument](/learn/instruments), and after that [your first 12 weeks](/learn/play/first-12-weeks).",
          ],
        },
      ],
      faq: [
        { q: "Am I too old to learn guitar?", a: "No. Expect it to take a little longer to build strength and to remember new things, and choose thin strings. T-Model Ford began at about 58 and made a living from it." },
        { q: "What is the right age for a child to start?", a: "Harmonica and singing work from about six. Guitar goes well from seven or eight on a small instrument. The best age is when the child asks." },
        { q: "Can you learn blues without talent?", a: "Yes. Talent decides how fast it goes, not whether you get there. In the blues, honest and simple often beats clever." },
        { q: "Can a grandparent and a grandchild learn together?", a: "That may be the best idea on this page. One takes guitar in E, the other an A harmonica, and our two courses fit together." },
      ],
    },
    no: {
      lead: "Du trenger ikke være virtuos. Blues handler om feeling, og ingen har for lite eller for mye liv til det. Det er aldri for sent, og det er aldri for tidlig. Dette kan du vente deg, uansett når du er født.",
      sections: [
        {
          heading: "De begynte sent",
          blocks: [
            "**T-Model Ford** fra Mississippi var rundt 58 da han begynte å spille gitar. Historien sier at kona gikk fra ham og ga ham en gitar i avskjedsgave. Den første plata kom i 1997, og han turnerte og spilte inn plater resten av livet.",
            "**Leo «Bud» Welch** hadde spilt i kirken og hjemme det meste av livet. Han var 81 da den første plata hans, *Sabougla Voices*, kom i 2014. Han hadde ringt plateselskapet selv.",
            "**Elizabeth Cotten** skrev «Freight Train» som jente, la bort gitaren i flere tiår og tok den opp igjen som eldre, mens hun arbeidet som hushjelp. Hun ga sine første konserter i 60-årene og vant en Grammy da hun var rundt nitti.",
            "**[Mississippi John Hurt](artist:mississippi-john-hurt)** spilte inn plater i 1928 og gikk tilbake til gårdsarbeidet. I 1963, da han var rundt sytti, kom en ung fan og lette etter ham. Årene som fulgte, gjorde ham elsket over hele verden.",
          ],
        },
        {
          heading: "De begynte tidlig",
          blocks: [
            "**[Christone «Kingfish» Ingram](artist:christone-kingfish-ingram)** ble født i Clarksdale i 1999. Han begynte på trommer som seksåring, gikk videre til bass og så til gitar. Han lærte i Delta Blues Museums eget musikkprogram, av voksne som tok seg tid. I 2022 vant han en Grammy.",
            "**[Toby Lee](artist:toby-lee)** fra England er født i 2005 og begynte å lære seg gitar på egen hånd som åtteåring. Som tiåring hadde han spilt på klubben til B.B. King, og som fjortenåring sto han på scenen med [Joe Bonamassa](artist:joe-bonamassa) i Royal Albert Hall.",
            "Og de er ikke alene. På Notodden samler Little Steven's Blues School unge musikere fra mange land hver sommer, én leir for dem mellom 13 og 18 og én for dem mellom 19 og 26. Den første leiren ble holdt i 1989.",
            "Ikke mål deg mot noen av dem. Les det som et bevis på at døra er åpen i begge ender.",
          ],
        },
        {
          heading: "Ærlige tidsrammer",
          blocks: [
            "Med rundt et kvarter de fleste dager er dette vanlig. Noen er raskere, mange er langsommere, og ingen på jammen kommer til å spørre.",
            {
              table: {
                columns: ["Etter", "Gitar", "Munnspill"],
                rows: [
                  ["2 uker", "To akkorder, sakte", "En togrytme folk kjenner igjen"],
                  ["2 til 3 måneder", "En langsom 12-bar med tre akkorder", "Et riff over 12 takter, kanskje en første bend"],
                  ["6 måneder", "En shuffle og en liten solo", "Rene enkelttoner, én bend du kan stole på"],
                  ["1 til 2 år", "Den første jammen uten å skjelve", "Det samme, og folk smiler når du tar med munnspillet"],
                ],
              },
            },
            "Det vanskelige er ikke fingrene. Det er uke tre til seks, når nyhetens glede er borte og det fortsatt ikke låter som på plata. Alle går gjennom det. Vit at det kommer, og spill likevel.",
          ],
        },
        {
          heading: "Er du 12 til 19",
          blocks: [
            {
              list: [
                "Lær et riff før du lærer en skala. Et riff kan du spille for vennene dine i morgen.",
                "Sett videoene på halv fart. De du ser opp til, gjorde det samme med plater.",
                "Finn én voksen som spiller. En lærer, en onkel, han i gitarbutikken. Be dem vise deg én ting.",
                "Ja, blues er gammelt. Det er også grunnen under hver rocke-, soul- og hiphop-plate du liker. Begynn med [Blues for nybegynnere](/guides/blues-for-beginners), og se hva du kjenner igjen.",
                "Spill med andre så tidlig du tør. [Start et band](/learn/play/start-a-blues-band) før du er klar. Det er slik du blir klar.",
              ],
            },
          ],
        },
        {
          heading: "Er du 30 til 60",
          blocks: [
            {
              list: [
                "Det er tida som er problemet, ikke talentet. La instrumentet stå framme på et stativ der du går forbi. Et instrument i kofferten blir ikke spilt på.",
                "Sett det i kalenderen: et kvarter etter middag, ikke «når jeg får tid».",
                "Spilte du i ungdommen? Hendene husker mer enn du gjør. Gi dem to uker.",
                "Du har lov til å være nybegynner i noe. Voksne har godt av å låte dårlig innimellom.",
              ],
            },
          ],
        },
        {
          heading: "Er du 60 til 80 og vel så det",
          blocks: [
            {
              list: [
                "Du har noe de unge ikke har: du vet hva låtene handler om.",
                "Velg et instrument som er snilt mot kroppen. Tynne strenger, slide, munnspill eller piano. Vi har [en liste for stive hender](/learn/instruments/affordable-blues-instruments).",
                "To korte økter om dagen er bedre enn én lang. Stopp før det verker.",
                "Det tar litt lengre tid å lære, og det er helt greit. I en liten studie fra 2013 tok nybegynnere mellom 60 og 84 år pianotimer i fire måneder, og gjorde det bedre på noen tester av oppmerksomhet etterpå. Studien er for liten til å love deg noe, annet enn at folk i den alderen faktisk lærer å spille.",
                "Finn selskap. Mange bluesklubber har åpne kvelder og blir glade for et nytt ansikt, uansett årgang.",
              ],
            },
          ],
        },
        {
          heading: "Begynn i kveld",
          blocks: [
            "Du trenger ikke noe instrument til det første steget. Sett deg ned, trykk på play, og tell til tolv mens foten tramper.",
            { tool: "backing" },
            "Kjente du hvor akkordene skiftet? Da er du i gang. Neste steg er å [velge instrument](/learn/instruments), og etter det kommer [dine første 12 uker](/learn/play/first-12-weeks).",
          ],
        },
      ],
      faq: [
        { q: "Er jeg for gammel til å lære gitar?", a: "Nei. Regn med at det tar litt lengre tid å bygge styrke og å huske nye ting, og velg tynne strenger. T-Model Ford begynte da han var rundt 58, og levde av det." },
        { q: "Hvor gammelt bør et barn være for å begynne?", a: "Munnspill og sang går fra seksårsalderen. Gitar går fint fra sju eller åtte på et lite instrument. Den beste alderen er når barnet spør." },
        { q: "Kan man lære blues uten talent?", a: "Ja. Talent avgjør hvor fort det går, ikke om du kommer fram. I bluesen slår ærlig og enkelt ofte flinkt." },
        { q: "Kan besteforeldre og barnebarn lære sammen?", a: "Det er kanskje den beste ideen på denne siden. Den ene tar gitar i E, den andre et A-munnspill, og de to kursene våre passer sammen." },
      ],
    },
  },
};
