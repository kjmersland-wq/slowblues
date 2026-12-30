import type { ReactNode } from "react";
import type { ArtistLocale } from "@/lib/locale";

/**
 * Explanatory drawings for the learning pages, in the site's own colours. All words are real
 * text, so they follow the reader's language and can be read by a screen reader.
 */
export type FigureId = "verse" | "stage" | "slide" | "guitar-bend" | "harp-bend" | "amp" | "vibrato" | "hammer" | "shuffle" | "palm-mute" | "fingerpicking" | "turnaround" | "pentatonic"
  | "bass-walk" | "bass-setup" | "drum-kit" | "drum-shuffle" | "drum-slow" | "piano-shells" | "piano-boogie" | "drawbars" | "stage-plan" | "stage-wiring";

const GOLD = "var(--gold)";
const INK = "var(--foreground)";
const DIM = "var(--muted-foreground)";
const LINE = "var(--border)";
const PANEL = "var(--secondary)";
const WOOD = "oklch(0.27 0.04 50)";
const SHIRT = "oklch(0.52 0.08 45)";
const STEEL = "oklch(0.72 0.01 80)";

type Text = { [L in ArtistLocale]: string[] };

/** Per language: caption, then the words in the drawing in the order they are used. */
const TEXT: Record<FigureId, Text> = {
  verse: {
    no: ["Et bluesvers er tolv takter, delt i tre linjer. Du synger i to takter og svarer på instrumentet i to.", "Linje 1", "Samme linje", "Poenget", "syng", "svar"],
    en: ["A blues verse is twelve bars in three lines. Sing for two bars, answer on your instrument for two.", "Line 1", "Same line", "The point", "sing", "answer"],
    sv: ["En bluesvers är tolv takter i tre rader. Du sjunger i två takter och svarar på instrumentet i två.", "Rad 1", "Samma rad", "Poängen", "sjung", "svara"],
    de: ["Eine Bluesstrophe hat zwölf Takte in drei Zeilen. Zwei Takte singst du, zwei Takte antwortet dein Instrument.", "Zeile 1", "Noch einmal", "Die Pointe", "singen", "antworten"],
    pl: ["Bluesowa zwrotka to dwanaście taktów w trzech wersach. Dwa takty śpiewasz, dwa odpowiada instrument.", "Wers 1", "To samo", "Puenta", "śpiew", "odpowiedź"],
  },
  stage: {
    no: ["En liten scene sett ovenfra. Bass og trommer står tett, for det er de to som holder huset oppe. Alle skal kunne se trommeslageren.", "Trommer", "Bass", "Gitar", "Sang", "Munnspill", "Publikum", "forsterker", "høyttaler"],
    en: ["A small stage from above. Bass and drums stand close, because those two hold the house up. Everyone should be able to see the drummer.", "Drums", "Bass", "Guitar", "Vocals", "Harmonica", "Audience", "amp", "speaker"],
    sv: ["En liten scen sedd uppifrån. Bas och trummor står tätt, för det är de två som håller huset uppe. Alla ska kunna se trummisen.", "Trummor", "Bas", "Gitarr", "Sång", "Munspel", "Publik", "förstärkare", "högtalare"],
    de: ["Eine kleine Bühne von oben. Bass und Schlagzeug stehen eng zusammen, denn die beiden tragen das Haus. Alle sollten den Drummer sehen können.", "Schlagzeug", "Bass", "Gitarre", "Gesang", "Harp", "Publikum", "Verstärker", "Lautsprecher"],
    pl: ["Mała scena z góry. Bas i perkusja stoją blisko, bo to oni dwoje trzymają cały dom. Perkusistę powinni widzieć wszyscy.", "Perkusja", "Bas", "Gitara", "Wokal", "Harmonijka", "Publiczność", "wzmacniacz", "głośnik"],
  },
  slide: {
    no: ["Gitarhalsen sett forfra. Legg sliden rett over metallet i båndet, ikke mellom to bånd. La de andre fingrene hvile lett bak, så rasler det ikke.", "her: rent", "her: surt", "5. bånd", "hviler lett"],
    en: ["The neck from the front. Put the slide right above the metal of the fret, not between two frets. Let the other fingers rest lightly behind it to stop the rattle.", "here: in tune", "here: flat", "5th fret", "resting lightly"],
    sv: ["Gitarrhalsen framifrån. Lägg sliden rakt över metallen i bandet, inte mellan två band. Låt de andra fingrarna vila lätt bakom, så skramlar det inte.", "här: rent", "här: surt", "5:e bandet", "vilar lätt"],
    de: ["Der Hals von vorn. Leg den Slide genau über das Metall des Bundes, nicht zwischen zwei Bünde. Die anderen Finger ruhen leicht dahinter, dann scheppert nichts.", "hier: sauber", "hier: zu tief", "5. Bund", "ruhen leicht"],
    pl: ["Gryf z przodu. Połóż slide dokładnie nad metalem progu, nie między progami. Pozostałe palce niech lekko leżą za nim, wtedy nic nie brzęczy.", "tu: czysto", "tu: za nisko", "5. próg", "leżą lekko"],
  },
  "guitar-bend": {
    no: ["Gitarhalsen sett forfra. Tre fingre på samme streng, og hele hånda skyver mot taket. Stopp når tonen er framme, ikke når fingeren er sliten.", "skyv", "ringfinger", "langfinger", "pekefinger", "bånd"],
    en: ["The neck from the front. Three fingers on the same string, and the whole hand pushes toward the ceiling. Stop when the note has arrived, not when the finger is tired.", "push", "ring", "middle", "index", "fret"],
    sv: ["Gitarrhalsen framifrån. Tre fingrar på samma sträng, och hela handen skjuter mot taket. Sluta när tonen är framme, inte när fingret är trött.", "skjut", "ringfinger", "långfinger", "pekfinger", "band"],
    de: ["Der Hals von vorn. Drei Finger auf derselben Saite, und die ganze Hand schiebt Richtung Decke. Aufhören, wenn der Ton angekommen ist, nicht wenn der Finger müde ist.", "schieben", "Ringfinger", "Mittelfinger", "Zeigefinger", "Bund"],
    pl: ["Gryf z przodu. Trzy palce na tej samej strunie, a cała dłoń pcha w stronę sufitu. Skończ, gdy dźwięk dojdzie na miejsce, a nie gdy palec się zmęczy.", "pchaj", "serdeczny", "środkowy", "wskazujący", "próg"],
  },
  "harp-bend": {
    no: ["Hull 2, på sug. Leppene står stille. Det er tunga som flytter seg fra «i» til «å», og da synker tonen.", "«i»", "«å»", "tunga høyt og framme", "tunga lavt og bak", "vanlig tone", "tonen synker"],
    en: ["Hole 2, breathing in. The lips stay still. It is the tongue that moves from “ee” to “aw”, and the note sinks with it.", "“ee”", "“aw”", "tongue high, in front", "tongue low, at the back", "normal note", "the note sinks"],
    sv: ["Hål 2, på insug. Läpparna står stilla. Det är tungan som flyttar sig från ”i” till ”å”, och då sjunker tonen.", "”i”", "”å”", "tungan högt och fram", "tungan lågt och bak", "vanlig ton", "tonen sjunker"],
    de: ["Kanal 2, gezogen. Die Lippen bleiben ruhig. Nur die Zunge wandert von „i“ zu „o“, und der Ton sinkt mit.", "„i“", "„o“", "Zunge hoch und vorn", "Zunge tief und hinten", "normaler Ton", "der Ton sinkt"],
    pl: ["Kanał 2, na wdechu. Usta się nie ruszają. To język wędruje od „i” do „o”, a dźwięk opada razem z nim.", "„i”", "„o”", "język wysoko, z przodu", "język nisko, z tyłu", "zwykły dźwięk", "dźwięk opada"],
  },
  amp: {
    no: ["Et godt sted å begynne: litt gain, mye mellomtone og bare en dråpe klang. Rommet og naboen bestemmer volumet.", "Gain", "Bass", "Mellomtone", "Diskant", "Klang", "Volum"],
    en: ["A good place to start: a little gain, plenty of middle and just a drop of reverb. The room and the neighbour decide the volume.", "Gain", "Bass", "Middle", "Treble", "Reverb", "Volume"],
    sv: ["Ett bra ställe att börja: lite gain, mycket mellanregister och bara en droppe reverb. Rummet och grannen bestämmer volymen.", "Gain", "Bas", "Mellan", "Diskant", "Reverb", "Volym"],
    de: ["Ein guter Anfang: wenig Gain, viel Mitten und nur ein Tropfen Hall. Über die Lautstärke entscheiden der Raum und die Nachbarn.", "Gain", "Bass", "Mitten", "Höhen", "Hall", "Lautstärke"],
    pl: ["Dobry początek: trochę gainu, dużo środka i tylko kropla pogłosu. O głośności decydują pokój i sąsiad.", "Gain", "Bas", "Środek", "Góra", "Pogłos", "Głośność"],
  },
  vibrato: {
    no: ["Bend bittelitt og slipp, om og om igjen, med samme fart. Vibratoen kommer fra håndleddet. Tenk en skjelving, ikke en berg-og-dal-bane.", "smått og jevnt", "stort og vilt"],
    en: ["Bend a tiny bit and let go, over and over, at the same speed. Vibrato comes from the wrist. Think of a shiver, not a roller coaster.", "small and even", "big and wild"],
    sv: ["Benda en aning och släpp, om och om igen, i samma fart. Vibratot kommer från handleden. Tänk en rysning, inte en berg-och-dalbana.", "litet och jämnt", "stort och vilt"],
    de: ["Ein winziges bisschen ziehen und loslassen, immer wieder, im selben Tempo. Das Vibrato kommt aus dem Handgelenk. Denk an ein Zittern, nicht an eine Achterbahn.", "klein und gleichmäßig", "groß und wild"],
    pl: ["Podciągnij odrobinę i puść, raz za razem, w tym samym tempie. Vibrato bierze się z nadgarstka. Ma być jak dreszcz, nie jak kolejka górska.", "małe i równe", "duże i dzikie"],
  },
  hammer: {
    no: ["Strengen sett fra siden. Du slår den an bare én gang. Den andre tonen lager fingeren alene, når den smeller ned eller napper seg løs.", "Hammer-on", "Pull-off", "ned, hardt og kjapt", "napp litt sidelengs", "slå an"],
    en: ["The string from the side. You pick it only once. The finger makes the second note on its own, by snapping down or by plucking itself free.", "Hammer-on", "Pull-off", "down, hard and fast", "pluck a little sideways", "pick"],
    sv: ["Strängen från sidan. Du slår an den bara en gång. Den andra tonen gör fingret själv, när det smäller ner eller nyper sig loss.", "Hammer-on", "Pull-off", "ner, hårt och snabbt", "nyp lite åt sidan", "slå an"],
    de: ["Die Saite von der Seite. Du schlägst sie nur einmal an. Den zweiten Ton macht der Finger allein, wenn er aufschlägt oder sich loszupft.", "Hammer-on", "Pull-off", "runter, fest und schnell", "leicht seitlich zupfen", "anschlagen"],
    pl: ["Struna z boku. Uderzasz ją tylko raz. Drugi dźwięk robi sam palec, gdy spada na strunę albo z niej zrywa.", "Hammer-on", "Pull-off", "w dół, mocno i szybko", "zerwij lekko w bok", "uderz"],
  },
  shuffle: {
    no: ["Hvert slag er delt i tre små. Den første tonen tar to av dem, den andre får én. Lang, kort, lang, kort, som en som halter hjem fornøyd.", "lang", "kort", "slag"],
    en: ["Every beat is split in three. The first note takes two of them, the second gets one. Long, short, long, short, like someone limping home happy.", "long", "short", "beat"],
    sv: ["Varje slag är delat i tre. Den första tonen tar två av dem, den andra får en. Lång, kort, lång, kort, som någon som haltar hem nöjd.", "lång", "kort", "slag"],
    de: ["Jeder Schlag ist in drei Teile geteilt. Der erste Ton nimmt zwei davon, der zweite bekommt einen. Lang, kurz, lang, kurz, wie jemand, der zufrieden nach Hause humpelt.", "lang", "kurz", "Schlag"],
    pl: ["Każde uderzenie dzieli się na trzy. Pierwszy dźwięk bierze dwie części, drugi jedną. Długo, krótko, długo, krótko, jak ktoś, kto kuśtyka do domu zadowolony.", "długo", "krótko", "miara"],
  },
  "palm-mute": {
    no: ["Du kan dempe med slaghånda også. Legg kanten av hånda lett på strengene, helt inntil stolen. Da blir tonen kort og dunkende. Ligger hånda lenger inn, dør den helt.", "stolen", "kanten av hånda", "mot halsen"],
    en: ["You can mute with the picking hand too. Rest the edge of the hand lightly on the strings, right up against the bridge. The note turns short and thumping. Any further in and it dies.", "bridge", "edge of the hand", "to the neck"],
    sv: ["Du kan dämpa med anslagshanden också. Lägg kanten av handen lätt på strängarna, alldeles intill stallet. Då blir tonen kort och dunkande. Ligger handen längre in dör den helt.", "stallet", "kanten av handen", "mot halsen"],
    de: ["Dämpfen geht auch mit der Schlaghand. Leg die Handkante leicht auf die Saiten, direkt am Steg. Dann wird der Ton kurz und pochend. Liegt die Hand weiter innen, stirbt er ganz.", "Steg", "Handkante", "zum Hals"],
    pl: ["Tłumić można też prawą ręką. Połóż krawędź dłoni lekko na strunach, tuż przy mostku. Dźwięk robi się krótki i dudniący. Dalej od mostka zamiera zupełnie.", "mostek", "krawędź dłoni", "do gryfu"],
  },
  fingerpicking: {
    no: ["Hold en E-akkord. Tommelen slår den dypeste strengen på hvert slag og stopper aldri. Fingrene svarer imellom. 0 betyr åpen streng, og den dypeste strengen er nederst.", "tommel", "fingre"],
    en: ["Hold an E chord. The thumb plays the lowest string on every beat and never stops. The fingers answer in between. 0 means an open string, and the lowest string is at the bottom.", "thumb", "fingers"],
    sv: ["Håll ett E-ackord. Tummen slår den djupaste strängen på varje slag och slutar aldrig. Fingrarna svarar emellan. 0 betyder lös sträng, och den djupaste strängen är längst ner.", "tumme", "fingrar"],
    de: ["Greif einen E-Akkord. Der Daumen spielt auf jeden Schlag die tiefste Saite und hört nie auf. Die Finger antworten dazwischen. 0 heißt leere Saite, und die tiefste Saite liegt unten.", "Daumen", "Finger"],
    pl: ["Trzymaj akord E. Kciuk gra najniższą strunę na każdą miarę i nigdy nie przestaje. Palce odpowiadają pomiędzy. 0 to pusta struna, a najniższa struna jest na dole.", "kciuk", "palce"],
  },
  turnaround: {
    no: ["Én tone på hvert slag i takt 11, og så B7 i takt 12. Tallene er bånd, og de to dypeste strengene er nederst. Tonene klatrer, og så må du bare begynne på nytt.", "takt 11", "takt 12"],
    en: ["One note on each beat of bar 11, then B7 in bar 12. The numbers are frets, and the two lowest strings are at the bottom. The notes climb, and then you simply have to start again.", "bar 11", "bar 12"],
    sv: ["En ton på varje slag i takt 11, och sedan B7 i takt 12. Siffrorna är band, och de två djupaste strängarna är längst ner. Tonerna klättrar, och sedan måste du bara börja om.", "takt 11", "takt 12"],
    de: ["Ein Ton auf jeden Schlag in Takt 11, dann B7 in Takt 12. Die Zahlen sind Bünde, und die zwei tiefsten Saiten liegen unten. Die Töne klettern, und dann musst du einfach von vorn anfangen.", "Takt 11", "Takt 12"],
    pl: ["Jeden dźwięk na każdą miarę taktu 11, a potem B7 w takcie 12. Liczby to progi, a dwie najniższe struny są na dole. Dźwięki się wspinają i po prostu musisz zacząć od nowa.", "takt 11", "takt 12"],
  },
  pentatonic: {
    no: ["Boks 1 i A-moll, slik du ser halsen når gitaren ligger i fanget. Den dypeste strengen er nederst. Tallene er fingrene: 1 pekefinger, 2 langfinger, 3 ringfinger, 4 lillefinger.", "5. bånd", "A, hjemme", "de andre", "blue note", "Ess"],
    en: ["Box 1 in A minor, the way you see the neck when you look down at your own guitar. The lowest string is at the bottom. The numbers are fingers: 1 index, 2 middle, 3 ring, 4 little finger.", "5th fret", "A, home", "the others", "blue note", "E♭"],
    sv: ["Box 1 i A-moll, så som du ser halsen när gitarren ligger i knät. Den djupaste strängen är längst ner. Siffrorna är fingrarna: 1 pekfinger, 2 långfinger, 3 ringfinger, 4 lillfinger.", "5:e bandet", "A, hemma", "de andra", "blue note", "Ess"],
    de: ["Box 1 in a-Moll, so wie du den Hals siehst, wenn die Gitarre auf deinem Schoß liegt. Die tiefste Saite liegt unten. Die Zahlen sind die Finger: 1 Zeigefinger, 2 Mittelfinger, 3 Ringfinger, 4 kleiner Finger.", "5. Bund", "A, zu Hause", "die anderen", "Blue Note", "Es"],
    pl: ["Pudełko 1 w a-moll, tak jak widzisz gryf, gdy gitara leży ci na kolanach. Najniższa struna jest na dole. Liczby to palce: 1 wskazujący, 2 środkowy, 3 serdeczny, 4 mały.", "5. próg", "A, dom", "pozostałe", "blue note", "Es"],
  },
  "bass-walk": {
    no: ["Walking bass over E7 i to takter. Tallene på strengene er bånd, og den dypeste strengen er nederst. Under ser du hvilken tone i skalaen du spiller. Hele figuren kan flyttes en streng opp, og da har du A7.", "takt 1", "takt 2"],
    en: ["A walking line over E7, two bars. The numbers on the strings are frets, and the lowest string is at the bottom. Below you see which note of the scale you are playing. Move the whole shape up one string and you have A7.", "bar 1", "bar 2"],
    sv: ["Walking bass över E7 i två takter. Siffrorna på strängarna är band, och den djupaste strängen är längst ner. Under ser du vilken ton i skalan du spelar. Flytta hela figuren en sträng upp, så har du A7.", "takt 1", "takt 2"],
    de: ["Eine Walking-Linie über E7, zwei Takte. Die Zahlen auf den Saiten sind Bünde, die tiefste Saite liegt unten. Darunter siehst du, welche Stufe der Tonleiter du spielst. Schieb die ganze Figur eine Saite höher, und du hast A7.", "Takt 1", "Takt 2"],
    pl: ["Linia walking na E7, dwa takty. Liczby na strunach to progi, a najniższa struna jest na dole. Pod spodem widzisz, który stopień skali grasz. Przesuń całą figurę o strunę wyżej i masz A7.", "takt 1", "takt 2"],
  },
  "bass-setup": {
    no: ["Bassen fra siden, sterkt overdrevet. Mål i denne rekkefølgen: halskurven først, så strenghøyden, så mikrofonen. Tallene er Fenders utgangspunkt for en vanlig hals (radius 9,5 til 12 tommer).", "halskurve, 8. bånd", "0,3 mm", "strenghøyde, 17. bånd", "E 2,4 · G 2,0 mm", "mikrofon", "E 2,8 · G 2,0 mm"],
    en: ["The bass from the side, heavily exaggerated. Measure in this order: neck relief first, then string height, then the pickup. The figures are Fender's starting point for a common neck (9.5 to 12 inch radius).", "relief, 8th fret", "0.3 mm", "action, 17th fret", "E 2.4 · G 2.0 mm", "pickup", "E 2.8 · G 2.0 mm"],
    sv: ["Basen från sidan, kraftigt överdrivet. Mät i den här ordningen: halskurvan först, sedan stränghöjden, sedan micken. Siffrorna är Fenders utgångsläge för en vanlig hals (radie 9,5 till 12 tum).", "halskurva, 8:e bandet", "0,3 mm", "stränghöjd, 17:e bandet", "E 2,4 · G 2,0 mm", "mick", "E 2,8 · G 2,0 mm"],
    de: ["Der Bass von der Seite, stark übertrieben. Miss in dieser Reihenfolge: erst die Halskrümmung, dann die Saitenlage, dann den Tonabnehmer. Die Werte sind Fenders Ausgangspunkt für einen üblichen Hals (Radius 9,5 bis 12 Zoll).", "Halskrümmung, 8. Bund", "0,3 mm", "Saitenlage, 17. Bund", "E 2,4 · G 2,0 mm", "Tonabnehmer", "E 2,8 · G 2,0 mm"],
    pl: ["Bas z boku, mocno przesadzony. Mierz w tej kolejności: najpierw krzywizna gryfu, potem wysokość strun, na końcu przetwornik. Wartości to punkt wyjścia Fendera dla typowego gryfu (radius od 9,5 do 12 cali).", "krzywizna, 8. próg", "0,3 mm", "akcja strun, 17. próg", "E 2,4 · G 2,0 mm", "przetwornik", "E 2,8 · G 2,0 mm"],
  },
  "drum-kit": {
    no: ["Et lite bluessett sett ovenfra, for høyrehendte. Du sitter nederst. Er du venstrehendt, speiler du det hele.", "Basstromme", "Skarptromme", "Hi-hat", "Tam", "Gulvtam", "Ride", "Krakk"],
    en: ["A small blues kit from above, set up for a right-hander. You sit at the bottom. Left-handed? Mirror the whole thing.", "Bass drum", "Snare", "Hi-hat", "Tom", "Floor tom", "Ride", "Stool"],
    sv: ["Ett litet bluesset uppifrån, för högerhänta. Du sitter längst ner. Är du vänsterhänt speglar du alltihop.", "Bastrumma", "Virvel", "Hi-hat", "Puka", "Golvpuka", "Ride", "Pall"],
    de: ["Ein kleines Bluesset von oben, für Rechtshänder. Du sitzt unten. Linkshänder spiegeln das Ganze.", "Bassdrum", "Snare", "Hi-Hat", "Tom", "Standtom", "Ride", "Hocker"],
    pl: ["Mały zestaw bluesowy z góry, dla praworęcznych. Siedzisz na dole. Leworęczni odbijają wszystko jak w lustrze.", "Stopa", "Werbel", "Hi-hat", "Tom", "Floor tom", "Ride", "Stołek"],
  },
  "drum-shuffle": {
    no: ["Shuffle i én takt. Hvert slag er delt i tre, og cymbalen spiller den første og den tredje. Skarptromma svarer på 2 og 4. Store prikker er sterke slag.", "Ride", "Skarp", "Bass"],
    en: ["One bar of shuffle. Every beat is split in three, and the cymbal plays the first and the third. The snare answers on 2 and 4. Big dots are strong hits.", "Ride", "Snare", "Kick"],
    sv: ["Shuffle i en takt. Varje slag är delat i tre, och cymbalen spelar den första och den tredje. Virveln svarar på 2 och 4. Stora prickar är starka slag.", "Ride", "Virvel", "Bas"],
    de: ["Ein Takt Shuffle. Jeder Schlag ist in drei geteilt, das Becken spielt den ersten und den dritten Teil. Die Snare antwortet auf 2 und 4. Große Punkte sind kräftige Schläge.", "Ride", "Snare", "Bass"],
    pl: ["Jeden takt shuffle'a. Każda miara dzieli się na trzy, a talerz gra pierwszą i trzecią część. Werbel odpowiada na 2 i 4. Duże kropki to mocne uderzenia.", "Ride", "Werbel", "Stopa"],
  },
  "drum-slow": {
    no: ["Slow blues i 12/8. Hi-haten spiller alle tolv, rolig som en klokke på veggen. Basstromma kommer på 1, rett før 3, og på 3.", "Hi-hat", "Skarp", "Bass"],
    en: ["Slow blues in 12/8. The hi-hat plays all twelve, calm as a clock on the wall. The kick lands on 1, just before 3, and on 3.", "Hi-hat", "Snare", "Kick"],
    sv: ["Slow blues i 12/8. Hi-haten spelar alla tolv, lugnt som en klocka på väggen. Bastrumman kommer på 1, strax före 3, och på 3.", "Hi-hat", "Virvel", "Bas"],
    de: ["Slow Blues im 12/8. Die Hi-Hat spielt alle zwölf, ruhig wie eine Wanduhr. Die Bassdrum kommt auf 1, kurz vor der 3 und auf der 3.", "Hi-Hat", "Snare", "Bass"],
    pl: ["Slow blues w 12/8. Hi-hat gra wszystkie dwanaście, spokojnie jak zegar na ścianie. Stopa wchodzi na 1, tuż przed 3 i na 3.", "Hi-hat", "Werbel", "Stopa"],
  },
  "piano-shells": {
    no: ["Hele bluesen i C med to fingre i høyre hånd. Fra C7 til F7 glir begge tonene ned én tangent. Til G7 går de opp én fra C7."],
    en: ["The whole blues in C with two fingers of the right hand. From C7 to F7 both notes slide down one key. For G7 they go up one from C7."],
    sv: ["Hela bluesen i C med två fingrar i höger hand. Från C7 till F7 glider båda tonerna ner en tangent. Till G7 går de upp en från C7."],
    de: ["Der ganze Blues in C mit zwei Fingern der rechten Hand. Von C7 zu F7 rutschen beide Töne eine Taste nach unten. Für G7 gehen sie von C7 aus eine Taste nach oben."],
    pl: ["Cały blues w C dwoma palcami prawej ręki. Z C7 na F7 oba dźwięki zjeżdżają o jeden klawisz w dół. Na G7 idą o jeden w górę od C7."],
  },
  "piano-boogie": {
    no: ["Venstrehånd i boogie over C7. Følg tallene fra 1 til 8, én tone på hvert slag i to takter. For F7 og G7 flytter du hele figuren."],
    en: ["A boogie left hand over C7. Follow the numbers from 1 to 8, one note per beat for two bars. For F7 and G7, move the whole shape."],
    sv: ["Vänsterhand i boogie över C7. Följ siffrorna från 1 till 8, en ton per slag i två takter. För F7 och G7 flyttar du hela figuren."],
    de: ["Die linke Hand im Boogie über C7. Folge den Zahlen von 1 bis 8, ein Ton pro Schlag, zwei Takte lang. Für F7 und G7 verschiebst du die ganze Figur."],
    pl: ["Lewa ręka boogie na C7. Idź za liczbami od 1 do 8, jeden dźwięk na miarę przez dwa takty. Na F7 i G7 przesuń całą figurę."],
  },
  "drawbars": {
    no: ["De ni drawbarene på et Hammond, med innstillingen 888000000. Dra ut de tre første helt og la resten stå inne. Brune gir dybde, hvite er oktaver, svarte gir farge."],
    en: ["The nine drawbars of a Hammond, set to 888000000. Pull the first three all the way out and leave the rest in. Brown gives depth, white is octaves, black adds colour."],
    sv: ["De nio drawbars på en Hammond, inställda på 888000000. Dra ut de tre första helt och låt resten vara inne. Bruna ger djup, vita är oktaver, svarta ger färg."],
    de: ["Die neun Zugriegel einer Hammond, eingestellt auf 888000000. Zieh die ersten drei ganz heraus und lass den Rest drin. Braun gibt Tiefe, Weiß sind Oktaven, Schwarz bringt Farbe."],
    pl: ["Dziewięć drawbarów Hammonda w ustawieniu 888000000. Wyciągnij trzy pierwsze do końca, resztę zostaw schowaną. Brązowe dają głębię, białe to oktawy, czarne dodają barwy."],
  },
  "stage-plan": {
    no: ["Hele bandet sett ovenfra. Bassen står ved hi-haten, monitorene peker mot sangerne, og hovedhøyttalerne står foran alle mikrofonene.", "Trommer", "Bass", "Gitar", "Tangenter", "Sang", "Munnspill", "Publikum", "forsterker", "monitor", "høyttaler", "mikser"],
    en: ["The whole band from above. The bass stands by the hi-hat, the monitors point at the singers, and the main speakers stand in front of every microphone.", "Drums", "Bass", "Guitar", "Keys", "Vocals", "Harmonica", "Audience", "amp", "monitor", "speaker", "mixer"],
    sv: ["Hela bandet uppifrån. Basen står vid hi-haten, monitorerna pekar mot sångarna, och huvudhögtalarna står framför alla mikrofoner.", "Trummor", "Bas", "Gitarr", "Tangenter", "Sång", "Munspel", "Publik", "förstärkare", "monitor", "högtalare", "mixer"],
    de: ["Die ganze Band von oben. Der Bass steht an der Hi-Hat, die Monitore zeigen zum Gesang, und die Hauptlautsprecher stehen vor allen Mikrofonen.", "Schlagzeug", "Bass", "Gitarre", "Tasten", "Gesang", "Harp", "Publikum", "Verstärker", "Monitor", "Box", "Mischpult"],
    pl: ["Cały zespół z góry. Bas stoi przy hi-hacie, odsłuchy są skierowane do śpiewających, a główne głośniki stoją przed wszystkimi mikrofonami.", "Perkusja", "Bas", "Gitara", "Klawisze", "Wokal", "Harmonijka", "Publiczność", "wzmacniacz", "odsłuch", "głośnik", "mikser"],
  },
  "stage-wiring": {
    no: ["Fra instrument til høyttaler. Gull er mikrofonkabel (XLR), grått er jackkabel. Alt møtes i sceneboksen, og bassen får sin egen vei til forsterkeren.", "Sang", "Munnspill", "Gitar", "Trommer", "Tangenter", "Bass", "mikrofon", "DI-boks", "sceneboks", "mikser", "bassforsterker", "høyttalere", "monitorer"],
    en: ["From instrument to speaker. Gold is microphone cable (XLR), grey is jack cable. Everything meets in the stage box, and the bass has its own way to the amp.", "Vocals", "Harmonica", "Guitar", "Drums", "Keys", "Bass", "microphone", "DI box", "stage box", "mixer", "bass amp", "speakers", "monitors"],
    sv: ["Från instrument till högtalare. Guld är mikrofonkabel (XLR), grått är telekabel. Allt möts i scenboxen, och basen har en egen väg till förstärkaren.", "Sång", "Munspel", "Gitarr", "Trummor", "Tangenter", "Bas", "mikrofon", "DI-box", "scenbox", "mixer", "basförstärkare", "högtalare", "monitorer"],
    de: ["Vom Instrument zum Lautsprecher. Gold ist Mikrofonkabel (XLR), Grau ist Klinkenkabel. Alles trifft sich in der Stagebox, und der Bass hat seinen eigenen Weg zum Verstärker.", "Gesang", "Harp", "Gitarre", "Schlagzeug", "Tasten", "Bass", "Mikrofon", "DI-Box", "Stagebox", "Mischpult", "Bassverstärker", "Lautsprecher", "Monitore"],
    pl: ["Od instrumentu do głośnika. Złoty to kabel mikrofonowy (XLR), szary to jack. Wszystko spotyka się w stageboxie, a bas ma własną drogę do wzmacniacza.", "Wokal", "Harmonijka", "Gitara", "Perkusja", "Klawisze", "Bas", "mikrofon", "DI-box", "stagebox", "mikser", "wzm. basowy", "głośniki", "odsłuchy"],
  },
};

export function GuideFigure({ id, locale }: { id: FigureId; locale: ArtistLocale }) {
  const [caption, ...words] = TEXT[id][locale];
  const Drawing = DRAWINGS[id];
  return (
    <figure className="max-w-2xl mx-auto rounded-xl border border-border bg-card/60 p-4 sm:p-6">
      <Drawing words={words} />
      <figcaption className="mt-4 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function Canvas({ height, children }: { height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 640 ${height}`} className="w-full h-auto" fontFamily="Inter, sans-serif" fontSize="21" fill={INK} textAnchor="middle">
      {children}
    </svg>
  );
}

type DrawingProps = { words: string[] };

function VerseDrawing({ words: [first, again, point, sing, answer] }: DrawingProps) {
  const rows = [
    { label: first, chords: ["E", "E", "E", "E"] },
    { label: again, chords: ["A", "A", "E", "E"] },
    { label: point, chords: ["B7", "A", "E", "B7"] },
  ];
  return (
    <Canvas height={420}>
      {rows.map(({ label, chords }, r) => {
        const y = 8 + r * 138;
        return (
          <g key={label}>
            <text x="2" y={y + 20} textAnchor="start" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="25">{label}</text>
            {chords.map((chord, c) => (
              <g key={c}>
                <rect x={2 + c * 160} y={y + 32} width="156" height="56" rx="6" fill={c < 2 ? "color-mix(in oklab, var(--gold) 16%, transparent)" : PANEL} stroke={LINE} />
                <text x={14 + c * 160} y={y + 50} textAnchor="start" fontSize="15" fill={DIM}>{r * 4 + c + 1}</text>
                <text x={80 + c * 160} y={y + 70} fontSize="27" fontWeight="600">{chord}</text>
              </g>
            ))}
            {/* a sung line, then notes from the instrument */}
            <path d={`M10 ${y + 108} q18 -14 36 0 t36 0 t36 0 t36 0`} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
            <text x="172" y={y + 115} textAnchor="start" fill={GOLD}>{sing}</text>
            {[338, 372, 406].map((x, i) => (
              <g key={x} stroke={INK} fill={INK}>
                <ellipse cx={x} cy={y + 113 - i * 3} rx="7" ry="5" transform={`rotate(-20 ${x} ${y + 113 - i * 3})`} />
                <path d={`M${x + 6} ${y + 112 - i * 3} v-21`} strokeWidth="2" />
              </g>
            ))}
            <text x="436" y={y + 115} textAnchor="start">{answer}</text>
          </g>
        );
      })}
    </Canvas>
  );
}

function Player({ x, y, label, children }: { x: number; y: number; label: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="30" ry="14" fill={SHIRT} />
      <circle r="13" fill={INK} />
      {children}
      <text y="58" fontWeight="600">{label}</text>
    </g>
  );
}

function StageDrawing({ words: [drums, bass, guitar, vocals, harmonica, audience, amp, speaker] }: DrawingProps) {
  const box = (x: number, label: string) => (
    <g>
      <rect x={x - 48} y="42" width="96" height="30" rx="4" fill={PANEL} stroke={STEEL} strokeWidth="2" />
      <text x={x} y="33" fontSize="18" fill={DIM}>{label}</text>
    </g>
  );
  const guitarShape = (
    <g transform="translate(4 22) rotate(-14)" fill={GOLD} stroke={GOLD}>
      <ellipse cx="-10" rx="13" ry="7" stroke="none" />
      <path d="M0 0 H42" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
  const mic = (
    <g>
      <path d="M0 30 V24 M-11 34 Q0 26 11 34" stroke={STEEL} strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cy="22" r="5" fill={GOLD} />
    </g>
  );
  return (
    <Canvas height={470}>
      <path d="M44 6 H596 L630 372 H10 Z" fill={WOOD} opacity="0.55" stroke={LINE} strokeWidth="2" />
      {[82, 158, 234, 310].map((y) => <path key={y} d={`M${44 - (y - 6) * 0.093} ${y} H${596 + (y - 6) * 0.093}`} stroke={LINE} />)}
      {/* who needs to see whom */}
      <g stroke={GOLD} strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" opacity="0.8">
        <path d="M300 118 L190 134 M345 134 L475 140 M296 174 L210 262 M344 174 L412 262" />
      </g>
      {box(140, amp)}
      {box(510, amp)}
      {/* drum kit: bass drum, toms, snare, hi-hat, ride */}
      <g fill={PANEL} stroke={INK} strokeWidth="2">
        <circle cx="320" cy="112" r="25" />
        <circle cx="298" cy="84" r="13" />
        <circle cx="330" cy="80" r="13" />
        <circle cx="358" cy="98" r="16" />
        <circle cx="282" cy="108" r="13" />
        <circle cx="262" cy="88" r="16" fill={GOLD} fillOpacity="0.5" stroke={GOLD} />
        <circle cx="370" cy="68" r="19" fill={GOLD} fillOpacity="0.5" stroke={GOLD} />
      </g>
      <g transform="translate(320 52)">
        <ellipse rx="30" ry="14" fill={SHIRT} />
        <circle r="13" fill={INK} />
      </g>
      <text x="320" y="164" fontWeight="600">{drums}</text>
      <Player x={150} y={132} label={bass}>{guitarShape}</Player>
      <Player x={510} y={140} label={guitar}>{guitarShape}</Player>
      <Player x={200} y={272} label={vocals}>{mic}</Player>
      <Player x={430} y={272} label={harmonica}>{mic}</Player>
      {[74, 566].map((x) => (
        <g key={x}>
          <rect x={x - 24} y="306" width="48" height="40" rx="4" fill={PANEL} stroke={STEEL} strokeWidth="2" />
          <circle cx={x} cy="327" r="12" fill="none" stroke={STEEL} strokeWidth="2" />
          <text x={x} y="296" fontSize="18" fill={DIM}>{speaker}</text>
        </g>
      ))}
      {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={44 + i * 46} cy={i % 2 ? 402 : 410} r="10" fill={DIM} opacity="0.45" />)}
      <text x="320" y="452" fill={DIM}>{audience}</text>
    </Canvas>
  );
}

const STRINGS = [0, 1, 2, 3, 4, 5].map((i) => ({ y: 78 + i * 24, width: 4.2 - i * 0.55 }));

/** The neck seen from the front: low E on top, the headstock to the right. */
function Neck({ frets, bent }: { frets: { x: number; label: string }[]; bent?: number }) {
  return (
    <>
      <rect x="0" y="62" width="640" height="152" fill={WOOD} />
      {frets.map(({ x, label }) => (
        <g key={x}>
          <rect x={x - 3} y="62" width="6" height="152" rx="2" fill={STEEL} />
          <text x={x} y="50" fill={DIM}>{label}</text>
        </g>
      ))}
      {STRINGS.map(({ y, width }, i) => i !== bent && <path key={y} d={`M0 ${y} H640`} stroke={STEEL} strokeWidth={width} />)}
    </>
  );
}

function Finger({ x, tip, number, faint }: { x: number; tip: number; number?: number; faint?: boolean }) {
  return (
    <g opacity={faint ? 0.75 : 1}>
      <rect x={x - 21} y={tip - 20} width="42" height={262 - tip} rx="21" fill="oklch(0.55 0.06 55)" stroke={INK} strokeWidth="2" />
      <path d={`M${x - 11} ${tip - 5} a11 12 0 0 1 22 0 v5 h-22 z`} fill="oklch(0.74 0.05 60)" />
      {number && <text x={x} y={tip + 40} fontWeight="600">{number}</text>}
    </g>
  );
}

function SlideDrawing({ words: [right, wrong, fret, resting] }: DrawingProps) {
  return (
    <Canvas height={300}>
      <Neck frets={[{ x: 60, label: "" }, { x: 210, label: fret }, { x: 370, label: "" }, { x: 540, label: "" }]} />
      <Finger x={455} tip={150} faint />
      <Finger x={400} tip={158} faint />
      {/* glass slide, exactly over the fifth fret */}
      <rect x="186" y="54" width="48" height="190" rx="16" fill="oklch(0.85 0.04 220 / 0.42)" stroke={GOLD} strokeWidth="3" />
      <path d="M198 74 V222" stroke="oklch(0.97 0.01 220 / 0.8)" strokeWidth="5" strokeLinecap="round" />
      <rect x="266" y="62" width="48" height="172" rx="16" fill="none" stroke={DIM} strokeWidth="2.5" strokeDasharray="8 7" />
      <text x="196" y="278" fill={GOLD} fontWeight="600">✓ {right}</text>
      <text x="300" y="28" fill={DIM}>✗ {wrong}</text>
      <path d="M290 34 V58" stroke={DIM} strokeWidth="2" />
      <text x="428" y="290" fill={DIM}>{resting}</text>
    </Canvas>
  );
}

function GuitarBendDrawing({ words: [push, ring, middle, index, fret] }: DrawingProps) {
  const { y, width } = STRINGS[3];
  const top = y - 34;
  return (
    <Canvas height={318}>
      <Neck frets={[{ x: 50, label: "" }, { x: 180, label: `4. ${fret}` }, { x: 320, label: "3." }, { x: 468, label: "2." }, { x: 610, label: "" }]} bent={3} />
      <path d={`M0 ${y} H640`} stroke={GOLD} strokeWidth="2" strokeDasharray="5 8" opacity="0.7" />
      <path d={`M0 ${y - 9} L205 ${top} L495 ${top} L640 ${y - 21}`} fill="none" stroke={GOLD} strokeWidth={width + 1.5} strokeLinejoin="round" />
      <Finger x={212} tip={top} />
      <Finger x={350} tip={top} />
      <Finger x={492} tip={top} />
      {[212, 350, 492].map((x, i) => (
        <text key={x} x={x} y="284">{[ring, middle, index][i]}</text>
      ))}
      <path d="M92 204 V112 M74 132 L92 110 L110 132" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="92" y="244" fill={GOLD} fontWeight="600">{push}</text>
    </Canvas>
  );
}

function HarpBendDrawing({ words: [ee, aw, high, low, normal, sinks] }: DrawingProps) {
  const mouth = (tongue: string, vowel: string, place: string) => (
    <>
      <text x="150" y="28" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="30">{vowel}</text>
      {/* mouth from the side: palate, throat, jaw */}
      <path d="M92 92 C120 52 236 44 262 104 C274 140 268 176 262 214 L214 214 C190 206 120 196 92 150 Z" fill="oklch(0.30 0.07 25)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d={tongue} fill="oklch(0.62 0.13 20)" />
      <g stroke={INK} strokeWidth="2" fill="oklch(0.55 0.06 55)">
        <ellipse cx="88" cy="90" rx="13" ry="16" />
        <ellipse cx="88" cy="152" rx="13" ry="16" />
      </g>
      {/* harmonica end-on, air drawn in through the hole */}
      <rect x="8" y="100" width="76" height="42" rx="5" fill={PANEL} stroke={STEEL} strokeWidth="3" />
      <path d="M12 121 H84" stroke={LINE} strokeWidth="9" />
      <path d="M26 121 H116 M104 112 L117 121 L104 130" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="150" y="250" fontSize="20">{place}</text>
    </>
  );
  return (
    <Canvas height={350}>
      <g>{mouth("M232 212 C246 170 226 100 172 82 C142 74 122 92 132 112 C150 140 160 178 214 212 Z", ee, high)}</g>
      <g transform="translate(340 0)">{mouth("M238 212 C262 160 250 128 222 126 C196 126 186 158 150 164 C124 166 122 176 140 184 C160 194 190 206 214 212 Z", aw, low)}</g>
      <path d="M20 290 H280 C360 290 380 326 450 326 H606" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <path d="M594 316 L608 326 L594 336" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="150" y="318" fill={DIM} fontSize="19">{normal}</text>
      <text x="520" y="308" fill={DIM} fontSize="19">{sinks}</text>
    </Canvas>
  );
}

/** One pitch line: small even shiver or big wobble. */
function wave(x: number, y: number, step: number, heights: number[]) {
  return `M${x} ${y} ${heights.map((h) => `q${step / 2} ${-h} ${step} 0`).join(" ")}`;
}

function VibratoDrawing({ words: [even, wild] }: DrawingProps) {
  const { y } = STRINGS[3];
  return (
    <Canvas height={364}>
      <Neck frets={[{ x: 60, label: "" }, { x: 230, label: "" }, { x: 390, label: "" }, { x: 540, label: "" }]} bent={3} />
      {[-9, 0, 9].map((offset) => (
        <path key={offset} d={`M0 ${y} L262 ${y + offset} L640 ${y}`} fill="none" stroke={GOLD} strokeWidth="3" opacity={offset ? 0.5 : 1} />
      ))}
      <Finger x={262} tip={y} />
      <path d="M320 118 V188 M308 131 L320 117 L332 131 M308 175 L320 189 L332 175" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={wave(40, 306, 17, Array.from({ length: 14 }, (_, i) => (i % 2 ? -18 : 18)))} fill="none" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
      <path d={wave(362, 300, 30, [26, -34, 18, -40, 44, -20, 36, -28])} fill="none" stroke={DIM} strokeWidth="4" strokeLinecap="round" />
      <text x="158" y="356" fill={GOLD} fontWeight="600">✓ {even}</text>
      <text x="482" y="356" fill={DIM}>✗ {wild}</text>
    </Canvas>
  );
}

function HammerDrawing({ words: [on, off, down, sideways, pick] }: DrawingProps) {
  const side = (title: string, hint: string, frets: [string, string], landing: boolean) => (
    <>
      <text x="150" y="30" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="27">{title}</text>
      <rect x="0" y="212" width="300" height="34" rx="3" fill={WOOD} />
      {[40, 150, 260].map((x) => <path key={x} d={`M${x - 7} 212 a7 8 0 0 1 14 0 z`} fill={STEEL} />)}
      <path d={landing ? "M0 190 H300" : "M0 190 L104 206 L150 203 L300 190"} fill="none" stroke={GOLD} strokeWidth="3.5" />
      <g transform={landing ? "translate(104 96)" : "translate(104 112) rotate(10)"}>
        <rect x="-21" y="-46" width="42" height={landing ? 104 : 138} rx="21" fill="oklch(0.55 0.06 55)" stroke={INK} strokeWidth="2" opacity={landing ? 1 : 0.95} />
      </g>
      {landing ? (
        <path d="M152 76 V160 M139 146 L152 161 L165 146" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M112 186 C150 186 172 160 172 112 M158 126 L172 110 L186 126" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      <path d="M262 150 h26 l-13 30 z" fill={GOLD} stroke={GOLD} strokeWidth="4" strokeLinejoin="round" />
      <text x="300" y="136" textAnchor="end" fontSize="19" fill={DIM}>{pick}</text>
      <text x="150" y="284">{hint}</text>
      <text x="150" y="322" fontSize="26" fontWeight="600">{frets[0]} → {frets[1]}</text>
    </>
  );
  return (
    <Canvas height={334}>
      <g>{side(on, down, ["0", "2"], true)}</g>
      <g transform="translate(340 0)">{side(off, sideways, ["2", "0"], false)}</g>
    </Canvas>
  );
}

function ShuffleDrawing({ words: [long, short, beat] }: DrawingProps) {
  return (
    <Canvas height={206}>
      {[0, 1, 2, 3].map((b) => {
        const x = 2 + b * 160;
        return (
          <g key={b}>
            <text x={x + 14} y="26" fill={GOLD} fontSize="27" fontWeight="600">{b + 1}</text>
            {b === 0 && <text x={x + 34} y="26" textAnchor="start" fill={DIM} fontSize="19">{beat}</text>}
            <rect x={x} y="44" width="98" height="64" rx="8" fill={GOLD} />
            <rect x={x + 104} y="44" width="46" height="64" rx="8" fill={PANEL} stroke={GOLD} strokeWidth="2" />
            {[0, 1, 2].map((n) => <circle key={n} cx={x + 24 + n * 52} cy="132" r="5" fill={n === 1 ? "none" : INK} stroke={INK} strokeWidth="2" />)}
            <text x={x + 49} y="172">{long}</text>
            <text x={x + 127} y="198" fill={DIM}>{short}</text>
          </g>
        );
      })}
    </Canvas>
  );
}

function PalmMuteDrawing({ words: [bridge, edge, neck] }: DrawingProps) {
  return (
    <Canvas height={318}>
      <rect x="0" y="52" width="640" height="190" rx="10" fill={WOOD} />
      <rect x="64" y="66" width="26" height="162" rx="5" fill={STEEL} />
      {STRINGS.map(({ y, width }) => <path key={y} d={`M77 ${y + 9} H640`} stroke={STEEL} strokeWidth={width} />)}
      {/* the side of the hand, resting along the bridge: the arm comes in from above */}
      <path d="M96 236 C92 258 116 270 146 262 C182 252 196 214 200 172 C204 128 200 60 190 0 H112 C100 70 100 170 96 236 Z" fill="oklch(0.55 0.06 55)" stroke={INK} strokeWidth="2" />
      <path d="M104 224 C107 178 106 120 112 66" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
      <path d="M470 34 H596 M582 22 L597 34 L582 46" fill="none" stroke={DIM} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="456" y="41" textAnchor="end" fill={DIM}>{neck}</text>
      <text x="4" y="34" textAnchor="start" fill={DIM}>{bridge}</text>
      <path d="M60 42 L74 62" stroke={DIM} strokeWidth="2" />
      <text x="152" y="300" fill={GOLD} fontWeight="600">{edge}</text>
    </Canvas>
  );
}

const TAB_LINES = [0, 1, 2, 3, 4, 5].map((i) => 44 + i * 32);

function TabNote({ x, line, fret, thumb }: { x: number; line: number; fret: string; thumb?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={TAB_LINES[line]} r="17" fill={thumb ? GOLD : INK} />
      <text x={x} y={TAB_LINES[line] + 8} fill="var(--background)" fontSize="23" fontWeight="600">{fret}</text>
    </g>
  );
}

function FingerpickingDrawing({ words: [thumb, fingers] }: DrawingProps) {
  return (
    <Canvas height={318}>
      {TAB_LINES.map((y) => <path key={y} d={`M8 ${y} H632`} stroke={STEEL} strokeWidth="1.5" />)}
      {[0, 1, 2, 3].map((b) => (
        <g key={b}>
          <TabNote x={64 + b * 152} line={5} fret="0" thumb />
          <text x={64 + b * 152} y="254" fill={GOLD} fontWeight="600">{b + 1}</text>
        </g>
      ))}
      {[1, 0, 1, 0].map((line, b) => <TabNote key={b} x={140 + b * 152} line={line} fret="0" />)}
      <circle cx="178" cy="296" r="9" fill={GOLD} />
      <text x="196" y="303" textAnchor="start">{thumb}</text>
      <circle cx="368" cy="296" r="9" fill={INK} />
      <text x="386" y="303" textAnchor="start">{fingers}</text>
    </Canvas>
  );
}

function TurnaroundDrawing({ words: [first, last] }: DrawingProps) {
  const notes: [line: number, fret: string][] = [[5, "0"], [5, "4"], [4, "0"], [4, "1"]];
  return (
    <Canvas height={300}>
      {TAB_LINES.map((y) => <path key={y} d={`M8 ${y + 28} H632`} stroke={STEEL} strokeWidth="1.5" />)}
      {[8, 432, 632].map((x) => <path key={x} d={`M${x} 72 V232`} stroke={STEEL} strokeWidth="3" />)}
      <text x="220" y="34" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="25">{first}</text>
      <text x="532" y="34" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="25">{last}</text>
      <g transform="translate(0 28)">
        {notes.map(([line, fret], i) => <TabNote key={i} x={62 + i * 104} line={line} fret={fret} thumb />)}
        <TabNote x={486} line={4} fret="2" thumb />
      </g>
      {[1, 2, 3, 4].map((n, i) => <text key={n} x={62 + i * 104} y="282" fill={DIM}>{n}</text>)}
      <text x="486" y="282" fill={DIM}>1</text>
      <text x="574" y="164" fontSize="34" fontWeight="600">B7</text>
    </Canvas>
  );
}

const BLUE = "oklch(0.72 0.13 235)";

/** Box 1 from the highest string to the lowest: fret, finger, note. */
const PENTATONIC_BOX: [fret: number, finger: number, note: string][][] = [
  [[5, 1, "A"], [8, 4, "C"]],
  [[5, 1, "E"], [8, 4, "G"]],
  [[5, 1, "C"], [7, 3, "D"], [8, 4, ""]],
  [[5, 1, "G"], [7, 3, "A"]],
  [[5, 1, "D"], [6, 2, ""], [7, 3, "E"]],
  [[5, 1, "A"], [8, 4, "C"]],
];

function PentatonicDrawing({ words: [fifth, home, others, blue, blueName] }: DrawingProps) {
  const color = (note: string) => (note === "A" ? GOLD : note ? INK : BLUE);
  return (
    <Canvas height={352}>
      <rect x="0" y="44" width="640" height="252" fill={WOOD} />
      {[14, 168, 322, 476, 630].map((x) => <rect key={x} x={x - 3} y="44" width="6" height="252" rx="2" fill={STEEL} />)}
      {[fifth, "6", "7", "8"].map((label, i) => <text key={label} x={91 + i * 154} y="30" fill={DIM}>{label}</text>)}
      {PENTATONIC_BOX.map((notes, i) => {
        const y = 65 + i * 42;
        return (
          <g key={i}>
            <path d={`M0 ${y} H640`} stroke={STEEL} strokeWidth={1.4 + i * 0.55} />
            {notes.map(([fret, finger, note]) => {
              const x = 81 + (fret - 5) * 154;
              return (
                <g key={fret}>
                  <circle cx={x} cy={y} r="17" fill={color(note)} />
                  <text x={x} y={y + 8} fill="var(--background)" fontSize="23" fontWeight="600">{finger}</text>
                  <text x={x + 24} y={y - 5} textAnchor="start" fill={color(note)} fontSize="20" fontWeight="600">{note || blueName}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      {[[home, GOLD], [others, INK], [blue, BLUE]].map(([label, fill], i) => (
        <g key={label}>
          <circle cx={40 + i * 216} cy="331" r="9" fill={fill} />
          <text x={58 + i * 216} y="338" textAnchor="start">{label}</text>
        </g>
      ))}
    </Canvas>
  );
}

/** Two rows of three, so that the names stay readable on a phone. The scale runs from 0 to 10. */
const AMP_SETTINGS = [4, 5, 7, 5, 2, 4];

function AmpDrawing({ words }: DrawingProps) {
  return (
    <Canvas height={400}>
      <rect x="4" y="4" width="632" height="392" rx="16" fill={WOOD} stroke={STEEL} strokeWidth="2" />
      {words.map((name, i) => {
        const value = AMP_SETTINGS[i];
        const at = (n: number, r: number) => {
          const a = ((n * 30 - 150) * Math.PI) / 180;
          return { x: +(Math.sin(a) * r).toFixed(1), y: +(-Math.cos(a) * r).toFixed(1) };
        };
        const tip = at(value, 37);
        return (
          <g key={name} transform={`translate(${112 + (i % 3) * 208} ${88 + Math.floor(i / 3) * 192})`}>
            {Array.from({ length: 11 }, (_, n) => {
              const [a, b] = [at(n, 50), at(n, n % 5 ? 56 : 61)];
              return <path key={n} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={n <= value ? GOLD : DIM} strokeWidth="3" strokeLinecap="round" />;
            })}
            <circle r="41" fill="oklch(0.14 0.01 60)" stroke={STEEL} strokeWidth="2.5" />
            <path d={`M0 0 L${tip.x} ${tip.y}`} stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
            <text y="92" fontSize="23" fontWeight="600">{name}</text>
          </g>
        );
      })}
    </Canvas>
  );
}

const BASS_WALK: { line: number; fret: string; step: string; note: string }[] = [
  { line: 3, fret: "0", step: "1", note: "E" },
  { line: 3, fret: "4", step: "3", note: "G♯" },
  { line: 2, fret: "2", step: "5", note: "B" },
  { line: 2, fret: "4", step: "6", note: "C♯" },
  { line: 2, fret: "5", step: "♭7", note: "D" },
  { line: 2, fret: "4", step: "6", note: "C♯" },
  { line: 2, fret: "2", step: "5", note: "B" },
  { line: 3, fret: "4", step: "3", note: "G♯" },
];

function BassWalkDrawing({ words: [first, second] }: DrawingProps) {
  const y = (line: number) => 66 + line * 38;
  return (
    <Canvas height={300}>
      <text x="184" y="30" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="25">{first}</text>
      <text x="488" y="30" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="25">{second}</text>
      {["G", "D", "A", "E"].map((name, line) => (
        <g key={name}>
          <text x="14" y={y(line) + 7} fill={DIM}>{name}</text>
          <path d={`M34 ${y(line)} H634`} stroke={STEEL} strokeWidth={1.6 + line * 0.9} />
        </g>
      ))}
      {[34, 336, 634].map((x) => <path key={x} d={`M${x} 66 V180`} stroke={STEEL} strokeWidth="3" />)}
      {BASS_WALK.map(({ line, fret, step, note }, i) => {
        const x = 72 + i * 75;
        return (
          <g key={i}>
            <circle cx={x} cy={y(line)} r="17" fill={step === "1" ? GOLD : INK} />
            <text x={x} y={y(line) + 8} fill="var(--background)" fontSize="23" fontWeight="600">{fret}</text>
            <text x={x} y="222" fill={DIM} fontSize="18">{(i % 4) + 1}</text>
            <text x={x} y="254" fontWeight="600">{note}</text>
            <text x={x} y="284" fill={GOLD}>{step}</text>
          </g>
        );
      })}
    </Canvas>
  );
}

function BassSetupDrawing({ words: [relief, reliefMm, action, actionMm, pickup, pickupMm] }: DrawingProps) {
  const arrow = (x: number, from: number, to: number) => <path d={`M${x} ${from} V${to}`} stroke={GOLD} strokeWidth="5" strokeLinecap="round" />;
  return (
    <Canvas height={340}>
      {/* neck with a bow in it, body, nut, bridge, string */}
      <path d="M24 176 Q220 214 420 170 L420 206 Q220 246 24 204 Z" fill={WOOD} stroke={LINE} strokeWidth="2" />
      <path d="M400 184 H618 Q632 184 632 200 V250 Q632 262 618 262 H424 Q400 262 400 238 Z" fill={SHIRT} opacity="0.6" stroke={LINE} strokeWidth="2" />
      {Array.from({ length: 15 }, (_, i) => {
        const t = (i + 1) / 16;
        const at = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
        return <rect key={i} x={at(24, 220, 420) - 2} y={at(176, 214, 170) - 7} width="4" height="8" rx="1" fill={STEEL} />;
      })}
      <rect x="18" y="150" width="10" height="28" fill={INK} />
      <rect x="592" y="138" width="22" height="46" rx="3" fill={STEEL} />
      <path d="M22 152 L600 138" stroke={STEEL} strokeWidth="4" />
      <rect x="470" y="162" width="56" height="24" rx="4" fill="oklch(0.14 0.01 60)" stroke={STEEL} strokeWidth="2" />
      {arrow(196, 150, 188)}
      {arrow(372, 146, 172)}
      {arrow(498, 143, 160)}
      <g fontSize="20">
        <path d="M196 140 V62 M372 136 V276 M498 134 V62" stroke={GOLD} strokeWidth="1.5" strokeDasharray="4 6" />
        <text x="176" y="24">{relief}</text>
        <text x="176" y="50" fill={GOLD} fontWeight="600">{reliefMm}</text>
        <text x="510" y="24">{pickup}</text>
        <text x="510" y="50" fill={GOLD} fontWeight="600">{pickupMm}</text>
        <text x="330" y="300">{action}</text>
        <text x="330" y="326" fill={GOLD} fontWeight="600">{actionMm}</text>
      </g>
    </Canvas>
  );
}

function DrumKitDrawing({ words: [kick, snare, hihat, tom, floor, ride, stool] }: DrawingProps) {
  const drum = (x: number, y: number, r: number, name: string) => (
    <g>
      <circle cx={x} cy={y} r={r} fill={SHIRT} stroke={INK} strokeWidth="3" />
      <circle cx={x} cy={y} r={r - 8} fill="oklch(0.88 0.02 85)" />
      <text x={x} y={y + 7} fill="oklch(0.2 0.01 60)" fontSize="18" fontWeight="600">{name}</text>
    </g>
  );
  const cymbal = (x: number, y: number, r: number, name: string) => (
    <g>
      <circle cx={x} cy={y} r={r} fill="oklch(0.74 0.12 85)" stroke={GOLD} strokeWidth="2" />
      {[0.8, 0.6, 0.4].map((k) => <circle key={k} cx={x} cy={y} r={r * k} fill="none" stroke="oklch(0.6 0.11 80)" strokeWidth="1.5" />)}
      <text x={x} y={y + 7} fill="oklch(0.2 0.01 60)" fontSize="19" fontWeight="600">{name}</text>
    </g>
  );
  return (
    <Canvas height={450}>
      <rect x="56" y="8" width="528" height="434" rx="18" fill={WOOD} opacity="0.5" stroke={LINE} strokeWidth="2" />
      <rect x="244" y="34" width="152" height="142" rx="16" fill={SHIRT} stroke={INK} strokeWidth="3" />
      <text x="320" y="70" fontSize="19" fontWeight="600">{kick}</text>
      <path d="M320 176 V226" stroke={STEEL} strokeWidth="10" strokeLinecap="round" />
      {drum(270, 140, 50, tom)}
      {drum(222, 268, 58, snare)}
      {drum(452, 276, 70, floor)}
      {cymbal(124, 196, 56, hihat)}
      {cymbal(470, 126, 82, ride)}
      <circle cx="322" cy="378" r="46" fill="oklch(0.2 0.01 60)" stroke={STEEL} strokeWidth="3" />
      <text x="322" y="385" fontSize="19">{stool}</text>
    </Canvas>
  );
}

/** One bar with every beat split in three. 1 is a light hit, 2 a strong one. */
function DrumGrid({ rows }: { rows: { name: string; hits: Record<number, 1 | 2> }[] }) {
  const x = (i: number) => 134 + i * 43;
  return (
    <Canvas height={270}>
      {[0, 1, 2, 3].map((b) => (
        <g key={b}>
          <rect x={x(b * 3) - 22} y="40" width="126" height="218" rx="8" fill={b % 2 ? PANEL : "color-mix(in oklab, var(--gold) 9%, transparent)"} />
          <text x={x(b * 3)} y="28" fill={GOLD} fontSize="25" fontWeight="600">{b + 1}</text>
          <text x={x(b * 3 + 1)} y="28" fill={DIM} fontSize="18">·</text>
          <text x={x(b * 3 + 2)} y="28" fill={DIM} fontSize="18">·</text>
        </g>
      ))}
      {rows.map(({ name, hits }, r) => {
        const y = 78 + r * 72;
        return (
          <g key={name}>
            <text x="2" y={y + 7} textAnchor="start" fontWeight="600">{name}</text>
            <path d={`M112 ${y} H630`} stroke={LINE} strokeWidth="2" />
            {Object.entries(hits).map(([i, force]) => <circle key={i} cx={x(+i)} cy={y} r={force === 2 ? 15 : 9} fill={r === 0 ? GOLD : INK} />)}
          </g>
        );
      })}
    </Canvas>
  );
}

const DrumShuffleDrawing = ({ words: [ride, snare, kick] }: DrawingProps) => (
  <DrumGrid
    rows={[
      { name: ride, hits: { 0: 2, 2: 1, 3: 2, 5: 1, 6: 2, 8: 1, 9: 2, 11: 1 } },
      { name: snare, hits: { 3: 2, 9: 2 } },
      { name: kick, hits: { 0: 2, 6: 2 } },
    ]}
  />
);

const DrumSlowDrawing = ({ words: [hihat, snare, kick] }: DrawingProps) => (
  <DrumGrid
    rows={[
      { name: hihat, hits: { 0: 2, 1: 1, 2: 1, 3: 2, 4: 1, 5: 1, 6: 2, 7: 1, 8: 1, 9: 2, 10: 1, 11: 1 } },
      { name: snare, hits: { 3: 2, 9: 2 } },
      { name: kick, hits: { 0: 2, 5: 1, 6: 2 } },
    ]}
  />
);

const WHITE_KEYS = ["C", "D", "E", "F", "G", "A", "B", "C2"];
const BLACK_KEYS: [name: string, after: number][] = [["D♭", 0], ["E♭", 1], ["G♭", 3], ["A♭", 4], ["B♭", 5]];

/** One octave from C to C. `marks` gives the text on each key that is played. */
function Keys({ x, y, width, height, marks, fontSize }: { x: number; y: number; width: number; height: number; marks: Record<string, string>; fontSize: number }) {
  const w = width / WHITE_KEYS.length;
  return (
    <g transform={`translate(${x} ${y})`} fontSize={fontSize} fontWeight="600">
      {WHITE_KEYS.map((name, i) => (
        <g key={name}>
          <rect x={i * w} width={w} height={height} rx="3" fill={marks[name] ? GOLD : "oklch(0.95 0.01 85)"} stroke="oklch(0.2 0.01 60)" strokeWidth="2" />
          {marks[name] && <text x={(i + 0.5) * w} y={height - fontSize * 0.6} fill="oklch(0.15 0.01 60)">{marks[name]}</text>}
        </g>
      ))}
      {BLACK_KEYS.map(([name, after]) => (
        <g key={name}>
          <rect x={(after + 1) * w - w * 0.33} width={w * 0.66} height={height * 0.6} rx="2" fill={marks[name] ? GOLD : "oklch(0.18 0.01 60)"} stroke="oklch(0.12 0.01 60)" strokeWidth="2" />
          {marks[name] && <text x={(after + 1) * w} y={height * 0.6 - fontSize * 0.6} fill="oklch(0.15 0.01 60)">{marks[name]}</text>}
        </g>
      ))}
    </g>
  );
}

function PianoShellsDrawing() {
  const chords: [string, string[]][] = [["C7", ["E", "B♭"]], ["F7", ["E♭", "A"]], ["G7", ["F", "B"]]];
  return (
    <Canvas height={236}>
      {chords.map(([chord, notes], i) => (
        <g key={chord}>
          <text x={106 + i * 214} y="32" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="30">{chord}</text>
          <Keys x={8 + i * 214} y={48} width={196} height={136} fontSize={18} marks={Object.fromEntries(notes.map((n) => [n, "●"]))} />
          <text x={106 + i * 214} y="222" fontSize="25" fontWeight="600">{notes.join(" + ")}</text>
        </g>
      ))}
    </Canvas>
  );
}

const PianoBoogieDrawing = () => (
  <Canvas height={290}>
    <Keys x={4} y={4} width={632} height={236} fontSize={26} marks={{ C: "1", E: "2 8", G: "3 7", A: "4 6", "B♭": "5" }} />
    {["C", "D", "E", "F", "G", "A", "B", "C"].map((name, i) => <text key={i} x={43.5 + i * 79} y="274" fill={DIM}>{name}</text>)}
  </Canvas>
);

const DRAWBARS: [feet: string, color: string, pulled: number][] = [
  ["16′", "oklch(0.42 0.08 45)", 8], ["5⅓′", "oklch(0.42 0.08 45)", 8], ["8′", "oklch(0.95 0.01 85)", 8],
  ["4′", "oklch(0.95 0.01 85)", 0], ["2⅔′", "oklch(0.2 0.01 60)", 0], ["2′", "oklch(0.95 0.01 85)", 0],
  ["1⅗′", "oklch(0.2 0.01 60)", 0], ["1⅓′", "oklch(0.2 0.01 60)", 0], ["1′", "oklch(0.95 0.01 85)", 0],
];

const DrawbarsDrawing = () => (
  <Canvas height={330}>
    <rect x="4" y="4" width="632" height="66" rx="8" fill={WOOD} stroke={STEEL} strokeWidth="2" />
    {DRAWBARS.map(([feet, color, pulled], i) => {
      const x = 48 + i * 68;
      const end = 78 + pulled * 19;
      return (
        <g key={feet}>
          <text x={x} y="46" fontSize="22" fontWeight="600">{feet}</text>
          <rect x={x - 11} y="70" width="22" height={end - 70 + 6} fill={STEEL} />
          {Array.from({ length: pulled }, (_, n) => <text key={n} x={x} y={90 + n * 19} fill="oklch(0.15 0.01 60)" fontSize="14">{n + 1}</text>)}
          <rect x={x - 25} y={end} width="50" height="36" rx="7" fill={color} stroke={INK} strokeWidth="2" />
          <text x={x} y="312" fill={pulled ? GOLD : DIM} fontSize="28" fontWeight="600">{pulled}</text>
        </g>
      );
    })}
  </Canvas>
);

/** The whole band from above. The drummer faces the audience, so the hi-hat is on the right here. */
function StagePlanDrawing({ words: [drums, bass, guitar, keys, vocals, harmonica, audience, amp, monitor, speaker, mixer] }: DrawingProps) {
  const ampBox = (x: number) => (
    <g>
      <rect x={x - 42} y="42" width="84" height="28" rx="4" fill={PANEL} stroke={STEEL} strokeWidth="2" />
      <text x={x} y="33" fontSize="18" fill={DIM}>{amp}</text>
    </g>
  );
  const guitarShape = (
    <g transform="translate(4 22) rotate(-14)" fill={GOLD} stroke={GOLD}>
      <ellipse cx="-10" rx="13" ry="7" stroke="none" />
      <path d="M0 0 H42" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
  const mic = <path d="M0 18 V32 M-11 36 Q0 28 11 36" stroke={GOLD} strokeWidth="4" strokeLinecap="round" fill="none" />;
  const wedge = (x: number) => (
    <g>
      <path d={`M${x - 24} 362 H${x + 24} L${x + 17} 342 H${x - 17} Z`} fill={PANEL} stroke={STEEL} strokeWidth="2" />
      <path d={`M${x} 336 V326 M${x - 5} 331 L${x} 325 L${x + 5} 331`} stroke={GOLD} strokeWidth="2" fill="none" />
      <text x={x} y="384" fontSize="18" fill={DIM}>{monitor}</text>
    </g>
  );
  return (
    <Canvas height={540}>
      <path d="M34 6 H606 L632 398 H8 Z" fill={WOOD} opacity="0.55" stroke={LINE} strokeWidth="2" />
      {ampBox(196)}
      {ampBox(478)}
      <g fill={PANEL} stroke={INK} strokeWidth="2">
        <circle cx="330" cy="112" r="25" />
        <circle cx="342" cy="82" r="13" />
        <circle cx="312" cy="80" r="13" />
        <circle cx="284" cy="98" r="16" />
        <circle cx="366" cy="106" r="13" />
        <circle cx="388" cy="86" r="16" fill={GOLD} fillOpacity="0.5" stroke={GOLD} />
        <circle cx="276" cy="64" r="19" fill={GOLD} fillOpacity="0.5" stroke={GOLD} />
      </g>
      <g transform="translate(330 50)">
        <ellipse rx="30" ry="14" fill={SHIRT} />
        <circle r="13" fill={INK} />
      </g>
      <text x="330" y="164" fontWeight="600">{drums}</text>
      <Player x={206} y={130} label={guitar}>{guitarShape}</Player>
      <Player x={478} y={130} label={bass}>{guitarShape}</Player>
      <g transform="translate(88 212)">
        <g transform="rotate(-50)">
          <ellipse rx="30" ry="14" fill={SHIRT} />
          <circle r="13" fill={INK} />
          <rect x="-46" y="20" width="92" height="20" rx="3" fill={INK} stroke={GOLD} strokeWidth="2" />
          <path d="M-30 20 V32 M-15 20 V32 M0 20 V32 M15 20 V32 M30 20 V32" stroke="oklch(0.15 0.01 60)" strokeWidth="4" />
        </g>
        <text y="86" fontWeight="600">{keys}</text>
      </g>
      {([[320, vocals], [476, harmonica]] as const).map(([x, label]) => (
        <g key={label}>
          <text x={x} y="236" fontWeight="600">{label}</text>
          <g transform={`translate(${x} 264)`}>
            <ellipse rx="30" ry="14" fill={SHIRT} />
            <circle r="13" fill={INK} />
            {mic}
          </g>
        </g>
      ))}
      {wedge(320)}
      {wedge(476)}
      {[58, 582].map((x) => (
        <g key={x}>
          <rect x={x - 24} y="404" width="48" height="40" rx="4" fill={PANEL} stroke={GOLD} strokeWidth="2" />
          <circle cx={x} cy="425" r="12" fill="none" stroke={STEEL} strokeWidth="2" />
          <text x={x} y="466" fontSize="18" fill={DIM}>{speaker}</text>
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={136 + i * 46} cy={i % 2 ? 426 : 434} r="10" fill={DIM} opacity="0.45" />)}
      <text x="320" y="472" fill={DIM}>{audience}</text>
      <rect x="262" y="488" width="116" height="38" rx="6" fill={PANEL} stroke={GOLD} strokeWidth="2" />
      <text x="320" y="514" fontSize="20">{mixer}</text>
    </Canvas>
  );
}

function StageWiringDrawing({ words: [vocals, harmonica, guitar, drums, keys, bass, mic, di, stageBox, mixer, bassAmp, speakers, monitors] }: DrawingProps) {
  const rows = [vocals, harmonica, guitar, drums, keys, bass];
  const box = (x: number, y: number, width: number, label: string, gold = false, height = 42) => (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="6" fill={PANEL} stroke={gold ? GOLD : STEEL} strokeWidth="2" />
      <text x={x + width / 2} y={y + height / 2 + 7} fontSize="20" fontWeight={gold ? 600 : undefined}>{label}</text>
    </g>
  );
  return (
    <Canvas height={478}>
      <g fill="none" strokeWidth="4" strokeLinecap="round">
        {rows.map((name, i) => (
          <g key={name}>
            {i > 3 && <path d={`M138 ${25 + i * 54} H172`} stroke={STEEL} />}
            <path d={`M296 ${25 + i * 54} H336`} stroke={GOLD} />
          </g>
        ))}
        <path d="M234 316 V404" stroke={STEEL} />
        <path d="M456 160 H494" stroke={GOLD} strokeWidth="9" />
        <path d="M598 184 V404 M534 184 V340 H416 V404" stroke={GOLD} />
      </g>
      {rows.map((name, i) => (
        <g key={name}>
          {box(4, 4 + i * 54, 134, name)}
          {box(172, 4 + i * 54, 124, i > 3 ? di : mic)}
          {i < 4 && <path d={`M138 ${25 + i * 54} H172`} stroke={DIM} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />}
        </g>
      ))}
      {box(336, 4, 120, stageBox, true, 312)}
      {box(494, 136, 142, mixer, true, 48)}
      <text x="588" y="376" fontSize="18" fill={DIM} textAnchor="end">MAIN</text>
      <text x="406" y="376" fontSize="18" fill={DIM} textAnchor="end">AUX</text>
      {box(150, 404, 168, bassAmp, false, 48)}
      {box(346, 404, 134, monitors, true, 48)}
      {box(496, 404, 140, speakers, true, 48)}
    </Canvas>
  );
}

const DRAWINGS: Record<FigureId, (props: DrawingProps) => ReactNode> = {
  verse: VerseDrawing,
  stage: StageDrawing,
  slide: SlideDrawing,
  "guitar-bend": GuitarBendDrawing,
  "harp-bend": HarpBendDrawing,
  amp: AmpDrawing,
  vibrato: VibratoDrawing,
  hammer: HammerDrawing,
  shuffle: ShuffleDrawing,
  "palm-mute": PalmMuteDrawing,
  fingerpicking: FingerpickingDrawing,
  turnaround: TurnaroundDrawing,
  pentatonic: PentatonicDrawing,
  "bass-walk": BassWalkDrawing,
  "bass-setup": BassSetupDrawing,
  "drum-kit": DrumKitDrawing,
  "drum-shuffle": DrumShuffleDrawing,
  "drum-slow": DrumSlowDrawing,
  "piano-shells": PianoShellsDrawing,
  "piano-boogie": PianoBoogieDrawing,
  drawbars: DrawbarsDrawing,
  "stage-plan": StagePlanDrawing,
  "stage-wiring": StageWiringDrawing,
};
