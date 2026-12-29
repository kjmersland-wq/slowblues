import type { GearId } from "./gearLinks";
import type { LearnGuideId } from "./learnGuides";
import type { LangText } from "./learnPlay";

/** What helps with one lesson of /learn/play: at most two products, and the guide to read first. */
export type LessonGear = { text: LangText; gear: GearId[]; guide: LearnGuideId };

const CHECKLIST = "beginner-blues-gear-checklist";
const GUITARS = "best-guitars-for-slow-blues-under-500";
const AMPS = "blues-amp-buying-guide";
const HARPS = "how-to-choose-a-blues-harmonica";
const HOHNERS = "hohner-special-20-vs-marine-band";

/** Lessons that need nothing new, such as "Ears First", are left out, and no box is shown. */
export const LESSON_GEAR: Record<string, LessonGear> = {
  "guitar-1": {
    text: {
      en: "A clip-on tuner feels the note through the wood, so it works even with the television on.",
      no: "En stemmeklype kjenner tonen gjennom treverket, så den virker selv om TV-en står på.",
      sv: "En stämklämma känner tonen genom träet, så den funkar även när tv:n är på.",
      de: "Ein Clip-Stimmgerät spürt den Ton durchs Holz. Es funktioniert also auch, wenn der Fernseher läuft.",
      pl: "Stroik na klips czuje dźwięk przez drewno, więc działa nawet przy włączonym telewizorze.",
    },
    gear: ["korg-pitchclip-2"],
    guide: CHECKLIST,
  },
  "guitar-2": {
    text: {
      en: "Buzzing chords and sore fingers? Old, stiff strings make both worse. A fresh set of 10s is a kind start.",
      no: "Surrer grepene, og er fingrene såre? Gamle, stive strenger gjør begge deler verre. Et nytt 10-sett er en snill start.",
      sv: "Skallrar ackorden, och ömmar fingrarna? Gamla, stela strängar gör båda värre. Ett nytt 10-set är en snäll start.",
      de: "Schnarrende Akkorde und wunde Finger? Alte, steife Saiten machen beides schlimmer. Ein frischer 10er-Satz ist ein freundlicher Anfang.",
      pl: "Akordy brzęczą, a palce bolą? Stare, sztywne struny pogarszają jedno i drugie. Świeży komplet 10 to łagodny początek.",
    },
    gear: ["daddario-exl110"],
    guide: CHECKLIST,
  },
  "guitar-3": {
    text: {
      en: "On an electric, a small amp with a headphone output lets you go round the twelve bars after bedtime.",
      no: "Spiller du elektrisk, lar en liten forsterker med hodetelefonutgang deg gå runden etter leggetid.",
      sv: "Spelar du elgitarr låter en liten förstärkare med hörlursuttag dig gå rundan efter läggdags.",
      de: "Mit einem kleinen Verstärker mit Kopfhörerausgang drehst du auf der E-Gitarre deine zwölf Takte auch nach der Schlafenszeit.",
      pl: "Na gitarze elektrycznej mały wzmacniacz z wyjściem na słuchawki pozwala grać dwanaście taktów nawet po dobranocce.",
    },
    gear: ["boss-katana-mini"],
    guide: AMPS,
  },
  "guitar-4": {
    text: {
      en: "A shuffle lives in the picking hand. A pick around 0.88 mm is stiff enough to steer and soft enough to swing.",
      no: "Shuffelen bor i plekterhånda. Et plekter på rundt 0,88 mm er stivt nok til å styre og mykt nok til å svinge.",
      sv: "Shufflen bor i plektrumhanden. Ett plektrum runt 0,88 mm är styvt nog att styra och mjukt nog att svänga.",
      de: "Der Shuffle wohnt in der Schlaghand. Ein Plektrum um 0,88 mm ist steif genug zum Führen und weich genug zum Swingen.",
      pl: "Shuffle mieszka w prawej ręce. Kostka około 0,88 mm jest dość sztywna, by prowadzić, i dość miękka, by bujać.",
    },
    gear: ["dunlop-tortex-088"],
    guide: CHECKLIST,
  },
  "guitar-muting": {
    text: {
      en: "Muting is easiest to hear on a dry, direct guitar. The Tele shape tells you the truth.",
      no: "Demping høres best på en tørr og direkte gitar. Tele-formen sier deg sannheten.",
      sv: "Dämpning hörs bäst på en torr och direkt gitarr. Tele-formen säger dig sanningen.",
      de: "Dämpfen hörst du am besten auf einer trockenen, direkten Gitarre. Die Tele-Form sagt dir die Wahrheit.",
      pl: "Tłumienie najlepiej słychać na suchej, bezpośredniej gitarze. Kształt Tele mówi prawdę.",
    },
    gear: ["harley-benton-te52"],
    guide: "telecaster-vs-stratocaster-for-blues",
  },
  "guitar-5": {
    text: {
      en: "Glass sings softly, metal bites a little more. Pick one that sits snugly without getting stuck.",
      no: "Glass synger mykt, metall biter litt mer. Velg et rør som sitter godt uten å sette seg fast.",
      sv: "Glas sjunger mjukt, metall biter lite mer. Välj ett rör som sitter bra utan att fastna.",
      de: "Glas singt weich, Metall beißt etwas mehr. Nimm ein Röhrchen, das gut sitzt, ohne festzustecken.",
      pl: "Szkło śpiewa miękko, metal trochę bardziej gryzie. Wybierz slide, który dobrze siedzi na palcu, ale się nie klinuje.",
    },
    gear: ["dunlop-202-slide", "dunlop-222-slide"],
    guide: "resonator-vs-electric-guitar-for-delta-blues",
  },
  "guitar-hammerpull": {
    text: {
      en: "The second note has no pick behind it, so low strings and an easy neck help. Here are guitars that do not fight back.",
      no: "Den andre tonen får ingen hjelp av plekteret, så lave strenger og en lettspilt hals hjelper. Her er gitarer som ikke slår tilbake.",
      sv: "Den andra tonen får ingen hjälp av plektrumet, så låga strängar och en lättspelad hals hjälper. Här är gitarrer som inte bråkar.",
      de: "Beim zweiten Ton hilft kein Plektrum. Eine flache Saitenlage und ein angenehmer Hals helfen schon. Hier sind Gitarren, die sich nicht wehren.",
      pl: "Drugiemu dźwiękowi kostka nie pomaga, więc przydają się nisko ułożone struny i wygodny gryf. Oto gitary, które nie stawiają oporu.",
    },
    gear: ["yamaha-pacifica-112"],
    guide: GUITARS,
  },
  "guitar-bendvibrato": {
    text: {
      en: "Too stiff to reach the note? Try thinner strings before you blame your fingers. A set of 10s bends without a wrestling match.",
      no: "For stivt til å nå tonen? Prøv tynnere strenger før du skylder på fingrene. Et 10-sett lar seg bende uten brytekamp.",
      sv: "För styvt för att nå tonen? Prova tunnare strängar innan du skyller på fingrarna. Ett 10-set går att benda utan brottningsmatch.",
      de: "Zu steif, um den Ton zu erreichen? Probier dünnere Saiten, bevor du den Fingern die Schuld gibst. Ein 10er-Satz lässt sich ohne Ringkampf ziehen.",
      pl: "Za sztywno, żeby dojść do dźwięku? Spróbuj cieńszych strun, zanim obwinisz palce. Komplet 10 da się podciągać bez zapasów.",
    },
    gear: ["daddario-exl110"],
    guide: CHECKLIST,
  },
  "guitar-pentatonic": {
    text: {
      en: "Use the pickup by the neck for these notes. On a semi-hollow guitar they come out round and warm.",
      no: "Bruk mikrofonen ved halsen til disse tonene. På en halvhul gitar kommer de ut runde og varme.",
      sv: "Använd micken vid halsen till de här tonerna. På en halvihålig gitarr kommer de ut runda och varma.",
      de: "Nimm für diese Töne den Tonabnehmer am Hals. Auf einer halbhohlen Gitarre kommen sie rund und warm heraus.",
      pl: "Do tych dźwięków użyj przetwornika przy gryfie. Na gitarze semi-hollow wychodzą okrągłe i ciepłe.",
    },
    gear: ["harley-benton-hb35plus"],
    guide: GUITARS,
  },
  "guitar-space": {
    text: {
      en: "A little reverb keeps the silence warm. Many amps have it built in, so check yours first.",
      no: "Litt romklang holder stillheten varm. Mange forsterkere har det innebygd, så sjekk din egen først.",
      sv: "Lite reverb håller tystnaden varm. Många förstärkare har det inbyggt, så kolla din egen först.",
      de: "Etwas Hall hält die Stille warm. Viele Verstärker haben ihn eingebaut, schau also zuerst bei deinem nach.",
      pl: "Odrobina pogłosu ociepla ciszę. Wiele wzmacniaczy ma go w środku, więc najpierw sprawdź swój.",
    },
    gear: ["tc-hof2-mini"],
    guide: AMPS,
  },
  "guitar-firstphrase": {
    text: {
      en: "Want your phrase to crack a little when you dig in? An overdrive with low gain does that, even at home.",
      no: "Vil du at frasen skal sprekke litt når du tar i? En overdrive med lav gain gjør det, også hjemme.",
      sv: "Vill du att frasen ska spricka upp lite när du tar i? En overdrive med låg gain gör det, även hemma.",
      de: "Soll deine Phrase etwas aufbrechen, wenn du zupackst? Ein Overdrive mit wenig Gain schafft das, auch zu Hause.",
      pl: "Chcesz, żeby fraza lekko pękała, gdy zagrasz mocniej? Overdrive z niskim gainem to potrafi, także w domu.",
    },
    gear: ["boss-bd2", "ibanez-ts-mini"],
    guide: AMPS,
  },
  "harmonica-1": {
    text: {
      en: "The whole course uses one harmonica: a ten-hole diatonic in A. The Special 20 has a plastic comb that is kind to the lips.",
      no: "Hele kurset bruker ett munnspill: et diatonisk med ti hull i A. Special 20 har kam av plast og er snilt mot leppene.",
      sv: "Hela kursen använder ett munspel: ett diatoniskt med tio hål i A. Special 20 har kam av plast och är snällt mot läpparna.",
      de: "Der ganze Kurs braucht eine einzige Harp: eine diatonische mit zehn Löchern in A. Die Special 20 hat einen Kunststoffkamm und ist nett zu den Lippen.",
      pl: "Cały kurs gra się na jednej harmonijce: diatonicznej, dziesięciokanałowej, w A. Special 20 ma plastikowy korpus, łagodny dla ust.",
    },
    gear: ["hohner-special-20-a"],
    guide: HARPS,
  },
  "harmonica-3": {
    text: {
      en: "Check the letter on the cover before you blame your breath. For the blues in E you want an A harp.",
      no: "Sjekk bokstaven på dekselet før du skylder på pusten. Til blues i E skal du ha et munnspill i A.",
      sv: "Kolla bokstaven på locket innan du skyller på andningen. För blues i E ska du ha ett munspel i A.",
      de: "Schau auf den Buchstaben auf dem Deckel, bevor du deinem Atem die Schuld gibst. Für Blues in E brauchst du eine Harp in A.",
      pl: "Sprawdź literę na pokrywie, zanim obwinisz oddech. Do bluesa w E potrzebna jest harmonijka w A.",
    },
    gear: ["hohner-special-20-a", "hohner-marine-band-classic-a"],
    guide: HOHNERS,
  },
  "harmonica-5": {
    text: {
      en: "A leaky harmonica makes the first bend much harder. If yours cost next to nothing, this is the lesson to replace it.",
      no: "Et munnspill som lekker, gjør den første benden mye tyngre. Kostet ditt nesten ingenting, er dette leksjonen å bytte det på.",
      sv: "Ett munspel som läcker gör den första benden mycket tyngre. Kostade ditt nästan ingenting är det här lektionen att byta det.",
      de: "Eine undichte Harp macht das erste Bending viel schwerer. Hat deine fast nichts gekostet, ist das die Lektion, sie zu ersetzen.",
      pl: "Nieszczelna harmonijka bardzo utrudnia pierwszy bend. Jeśli twoja kosztowała grosze, to dobra lekcja, żeby ją wymienić.",
    },
    gear: ["hohner-special-20-a", "hohner-crossover-a"],
    guide: HARPS,
  },
  "harmonica-tone": {
    text: {
      en: "Your hands are the first effect you own. When you want the Chicago sound as well, a bullet microphone goes inside that same cup.",
      no: "Hendene er den første effekten du eier. Vil du ha Chicago-lyden også, skal en bullet-mikrofon inn i den samme skåla.",
      sv: "Händerna är den första effekten du äger. Vill du ha Chicagoljudet också ska en bullet-mikrofon in i samma skål.",
      de: "Deine Hände sind dein erster Effekt. Willst du auch den Chicago-Sound, kommt ein Bullet-Mikrofon in dieselbe Höhle.",
      pl: "Dłonie to twój pierwszy efekt. Jeśli chcesz też brzmienia z Chicago, w tę samą muszlę wkładasz mikrofon typu bullet.",
    },
    gear: ["shure-520dx"],
    guide: AMPS,
  },
};
