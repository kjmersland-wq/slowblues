import { IMG } from "@/data/images";
import { dict } from "@/i18n/dict";
import { BOOK_LABELS } from "@/components/books/bookLabels";
import { BORN_LABEL } from "@/lib/birthdaySeo";
import { COURSE_LABEL, GEAR_LABEL, GUIDES_LABEL, PLAY_LABEL } from "@/lib/guidesLabel";
import { OG_LOCALE, SUPPORTED_LOCALES, homePath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { fitDescription, fitTitle } from "@/lib/seoText";

const SITE = "https://www.slow-blues.com";

type PageText = { title: string; description: string };

// Pages with the same content in all five languages: English at the unprefixed
// URL, the others at /no, /sv, /de and /pl.
export const PAGE_SEO = {
  "/history": {
    image: IMG.cottonField,
    text: {
      en: { title: "The Story of the Blues — SlowBlues", description: "From Mississippi cotton fields to Chicago's electric clubs — the real story of the blues, one chapter at a time." },
      no: { title: "Bluesens historie, fra 1865 til i dag — SlowBlues", description: "Fra bomullsmarkene i Mississippi til de elektriske klubbene i Chicago: historien om bluesen, kapittel for kapittel, med tidslinje år for år." },
      sv: { title: "Bluesens historia, från 1865 till i dag — SlowBlues", description: "Från bomullsfälten i Mississippi till de elektriska klubbarna i Chicago: berättelsen om bluesen, kapitel för kapitel, med tidslinje år för år." },
      de: { title: "Die Geschichte des Blues, von 1865 bis heute — SlowBlues", description: "Von den Baumwollfeldern in Mississippi bis zu den elektrischen Clubs in Chicago: die Geschichte des Blues, Kapitel für Kapitel, mit Zeitleiste Jahr für Jahr." },
      pl: { title: "Historia bluesa od 1865 roku do dziś — SlowBlues", description: "Od pól bawełny w Missisipi po elektryczne kluby Chicago: historia bluesa, rozdział po rozdziale, z osią czasu rok po roku." },
    },
  },
  "/styles": {
    image: IMG.guitar,
    text: {
      en: { title: "Blues Styles Explained: Delta, Chicago, Texas & More — SlowBlues", description: "Delta, Chicago, Texas, British, Piedmont, Jump, Soul, Modern — the dialects of the blues, and what makes each one sing." },
      no: { title: "Bluesstiler forklart: Delta, Chicago, Texas og flere — SlowBlues", description: "Delta, Chicago, Texas, britisk, Piedmont, jump, soul og moderne: bluesens dialekter, hvordan de låter, og hvem du bør høre på." },
      sv: { title: "Bluesstilar förklarade: Delta, Chicago, Texas och fler — SlowBlues", description: "Delta, Chicago, Texas, brittisk, Piedmont, jump, soul och modern: bluesens dialekter, hur de låter och vem du bör lyssna på." },
      de: { title: "Blues-Stile erklärt: Delta, Chicago, Texas und mehr — SlowBlues", description: "Delta, Chicago, Texas, British, Piedmont, Jump, Soul und Modern: die Dialekte des Blues, wie sie klingen und wen man hören sollte." },
      pl: { title: "Style bluesa: Delta, Chicago, Teksas i inne — SlowBlues", description: "Delta, Chicago, Teksas, brytyjski, Piedmont, jump, soul i współczesny: dialekty bluesa, jak brzmią i kogo warto posłuchać." },
    },
  },
  "/festivals": {
    image: IMG.crowd,
    text: {
      en: { title: "Blues Festivals in Europe and the USA — SlowBlues", description: "The blues festivals worth packing a bag for — from Notodden, Mandal and Skånevik to Chicago, Memphis and Helena, Arkansas." },
      no: { title: "Bluesfestivaler i Norge, Europa og USA — SlowBlues", description: "Bluesfestivalene det er verdt å pakke kofferten for, fra Notodden, Mandal og Skånevik til Chicago, Memphis og Helena i Arkansas." },
      sv: { title: "Bluesfestivaler i Europa och USA — SlowBlues", description: "Bluesfestivalerna som är värda att packa väskan för, från Notodden, Mandal och Skånevik till Chicago, Memphis och Helena i Arkansas." },
      de: { title: "Bluesfestivals in Europa und den USA — SlowBlues", description: "Bluesfestivals, für die sich das Kofferpacken lohnt: von Notodden, Mandal und Skånevik bis Chicago, Memphis und Helena in Arkansas." },
      pl: { title: "Festiwale bluesowe w Europie i USA — SlowBlues", description: "Festiwale bluesowe, dla których warto spakować walizkę: od Notodden, Mandal i Skånevik po Chicago, Memphis i Helenę w Arkansas." },
    },
  },
  "/reviews": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Album Reviews — SlowBlues", description: "In-depth blues album reviews, written and rated by editor Kjell Mersland." },
      no: { title: "Anmeldelser av bluesplater — SlowBlues", description: "Grundige anmeldelser av bluesalbum, skrevet og vurdert av redaktør Kjell Mersland." },
      sv: { title: "Recensioner av bluesskivor — SlowBlues", description: "Grundliga recensioner av bluesalbum, skrivna och betygsatta av redaktör Kjell Mersland." },
      de: { title: "Rezensionen von Bluesalben — SlowBlues", description: "Ausführliche Rezensionen von Bluesalben, geschrieben und bewertet von Redakteur Kjell Mersland." },
      pl: { title: "Recenzje płyt bluesowych — SlowBlues", description: "Szczegółowe recenzje płyt bluesowych, napisane i ocenione przez redaktora Kjella Merslanda." },
    },
  },
  "/guides": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Guides: Styles, Songs and the 12-Bar Form — SlowBlues", description: "What is the blues, where do you start, and how does Delta blues differ from Chicago blues? Short guides with recordings to listen to." },
      no: { title: "Bluesguider: stiler, låter og 12-bar — SlowBlues", description: "Hva er blues, hvor begynner du, og hva skiller delta blues fra Chicago blues? Korte guider med opptak du kan høre på." },
      sv: { title: "Bluesguider: stilar, låtar och 12-bar — SlowBlues", description: "Vad är blues, var börjar du, och vad skiljer delta blues från Chicago blues? Korta guider med inspelningar att lyssna på." },
      de: { title: "Blues-Ratgeber: Stile, Songs und 12-bar — SlowBlues", description: "Was ist Blues, wo fängt man an, und was unterscheidet Delta Blues von Chicago Blues? Kurze Ratgeber mit Aufnahmen zum Hören." },
      pl: { title: "Przewodniki bluesowe: style, utwory i 12-bar — SlowBlues", description: "Czym jest blues, od czego zacząć i czym różni się delta blues od Chicago bluesa? Krótkie przewodniki z nagraniami do posłuchania." },
    },
  },
  "/born-this-week": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Birthdays This Week — SlowBlues", description: "Which blues artists have a birthday this week? A new list every Monday, plus every month of the year." },
      no: { title: "Bursdager i bluesen denne uka — SlowBlues", description: "Hvilke bluesartister har bursdag denne uka? Ny liste hver mandag, og alle månedene i året." },
      sv: { title: "Födelsedagar i bluesen den här veckan — SlowBlues", description: "Vilka bluesartister fyller år den här veckan? Ny lista varje måndag, och årets alla månader." },
      de: { title: "Geburtstage im Blues diese Woche — SlowBlues", description: "Welche Bluesmusiker haben diese Woche Geburtstag? Jeden Montag eine neue Liste, dazu alle Monate des Jahres." },
      pl: { title: "Bluesowe urodziny w tym tygodniu — SlowBlues", description: "Którzy artyści bluesowi mają urodziny w tym tygodniu? Nowa lista w każdy poniedziałek i wszystkie miesiące roku." },
    },
  },
  "/instruments": {
    image: IMG.guitar,
    text: {
      en: { title: "Blues Instruments: The Gear That Built the Sound — SlowBlues", description: "The guitars, harmonicas and amps that gave the blues its voice, from the National resonator to the Fender Bassman, and who played them." },
      no: { title: "Bluesinstrumenter: utstyret som skapte lyden — SlowBlues", description: "Gitarene, munnspillene og forsterkerne som ga bluesen stemme, fra National-resonatoren til Fender Bassman, og hvem som spilte på dem." },
      sv: { title: "Bluesinstrument: utrustningen som skapade ljudet — SlowBlues", description: "Gitarrerna, munspelen och förstärkarna som gav bluesen sin röst, från National-resonatorn till Fender Bassman, och vilka som spelade på dem." },
      de: { title: "Bluesinstrumente: das Equipment hinter dem Sound — SlowBlues", description: "Die Gitarren, Harps und Verstärker, die dem Blues seine Stimme gaben, von der National-Resonator bis zum Fender Bassman, und wer sie spielte." },
      pl: { title: "Instrumenty bluesowe: sprzęt, który stworzył brzmienie — SlowBlues", description: "Gitary, harmonijki i wzmacniacze, które dały bluesowi głos: od rezofonicznego Nationala po Fendera Bassmana. I kto na nich grał." },
    },
  },
  "/learn/gear": {
    image: IMG.guitar,
    text: {
      en: { title: "Blues Gear and Brands: Fender, Gibson, Hohner & More — SlowBlues", description: "The guitars, amps, harmonicas, drums and mics behind the blues sound. The people who built them, and what to look for if you want one yourself." },
      no: { title: "Bluesutstyr og merker: Fender, Gibson, Hohner og flere — SlowBlues", description: "Gitarene, forsterkerne, munnspillene, trommene og mikrofonene bak bluesen. Folkene som bygde dem, og hva du ser etter hvis du vil ha en selv." },
      sv: { title: "Bluesutrustning och märken: Fender, Gibson, Hohner — SlowBlues", description: "Gitarrerna, förstärkarna, munspelen, trummorna och mikrofonerna bakom bluesen. Människorna som byggde dem, och vad du ska titta efter om du vill ha en." },
      de: { title: "Blues-Equipment und Marken: Fender, Gibson, Hohner — SlowBlues", description: "Gitarren, Verstärker, Harps, Drums und Mikrofone hinter dem Blues. Die Menschen, die sie bauten, und worauf du achtest, wenn du selbst eins willst." },
      pl: { title: "Sprzęt bluesowy i marki: Fender, Gibson, Hohner — SlowBlues", description: "Gitary, wzmacniacze, harmonijki, bębny i mikrofony, które stoją za bluesem. Ludzie, którzy je zbudowali, i na co patrzeć, gdy chcesz mieć własne." },
    },
  },
  "/concerts": {
    image: IMG.crowd,
    text: {
      en: { title: "Concerts & Festivals — Live Blues | SlowBlues", description: "Upcoming blues concerts, tours and festivals from clubs, theatres and festival fields around the world — curated by SlowBlues." },
      no: { title: "Blueskonserter i Norge og Europa — SlowBlues", description: "Kommende blueskonserter, bluesjammer og festivaler på klubber, puber og konserthus, med dato, sted og kart. Finn neste konsert nær deg." },
      sv: { title: "Blueskonserter i Sverige och Europa — SlowBlues", description: "Kommande blueskonserter, bluesjam och festivaler på klubbar, pubar och konserthus, med datum, plats och karta. Hitta nästa konsert nära dig." },
      de: { title: "Blueskonzerte in Deutschland und Europa — SlowBlues", description: "Kommende Blueskonzerte, Bluesjams und Festivals in Clubs, Kneipen und Konzerthäusern, mit Datum, Ort und Karte. Finde das nächste Konzert in deiner Nähe." },
      pl: { title: "Koncerty bluesowe w Polsce i Europie — SlowBlues", description: "Nadchodzące koncerty bluesowe, jam session i festiwale w klubach, pubach i salach koncertowych, z datą, miejscem i mapą. Znajdź koncert blisko siebie." },
    },
  },
  "/concerts/submit": {
    image: IMG.crowd,
    text: {
      en: { title: "Submit a Blues Concert or Festival — SlowBlues", description: "Bands, clubs and festivals can list their blues concerts on SlowBlues for free. Fill in the date and place, confirm by email, and it goes on the site." },
      no: { title: "Send inn blueskonsert eller festival — SlowBlues", description: "Band, klubber og festivaler kan legge ut blueskonsertene sine gratis på SlowBlues. Fyll inn dato og sted, bekreft på e-post, så er den på siden." },
      sv: { title: "Skicka in blueskonsert eller festival — SlowBlues", description: "Band, klubbar och festivaler kan lägga ut sina blueskonserter gratis på SlowBlues. Fyll i datum och plats, bekräfta via e-post, så är den på sidan." },
      de: { title: "Blueskonzert oder Festival eintragen — SlowBlues", description: "Bands, Clubs und Festivals können ihre Blueskonzerte kostenlos bei SlowBlues eintragen. Datum und Ort ausfüllen, per E-Mail bestätigen, fertig." },
      pl: { title: "Zgłoś koncert lub festiwal bluesowy — SlowBlues", description: "Zespoły, kluby i festiwale mogą bezpłatnie dodać swoje koncerty bluesowe na SlowBlues. Podaj datę i miejsce, potwierdź e-mailem i gotowe." },
    },
  },
  "/radio": {
    image: IMG.microphone,
    text: {
      en: { title: "Blues Radio — Stations & Shows | SlowBlues", description: "Blues radio and shows from Norway, the Nordics and the rest of the world — live streams, weekly programmes and playlists." },
      no: { title: "Bluesradio: stasjoner og programmer — SlowBlues", description: "Bluesradio fra Norge, Norden og resten av verden: direktestrømmer, ukentlige programmer og spillelister, med lenke rett til lytting." },
      sv: { title: "Bluesradio: stationer och program — SlowBlues", description: "Bluesradio från Norge, Norden och resten av världen: direktströmmar, veckoprogram och spellistor, med länk direkt till lyssning." },
      de: { title: "Blues-Radio: Sender und Sendungen — SlowBlues", description: "Blues-Radio aus Norwegen, Nordeuropa und aller Welt: Livestreams, wöchentliche Sendungen und Playlists, mit direktem Link zum Hören." },
      pl: { title: "Radio bluesowe: stacje i audycje — SlowBlues", description: "Radio bluesowe z Norwegii, krajów nordyckich i całego świata: transmisje na żywo, cotygodniowe audycje i playlisty z linkiem do słuchania." },
    },
  },
  "/books": {
    image: `${SITE}/images/books/from-first-note-to-encore/share-en.jpg`,
    text: {
      en: { title: "Blues Books to Download: Learn, Write, Play Live — SlowBlues", description: "Blues books as PDFs to download and print. Learn guitar and harmonica, write your own blues songs, find a band and grow after the first gig." },
      no: { title: "Bluesbøker på norsk: lær, skriv og spill — SlowBlues", description: "Bluesbøker på norsk, som PDF og trykt med spiral. Lær å spille gitar og munnspill, skriv egne blueslåter, finn bandet og kom videre etter første konsert." },
      sv: { title: "Bluesböcker att ladda ner: lär, skriv, spela — SlowBlues", description: "Bluesböcker på svenska som PDF att ladda ner. Lär dig spela gitarr och munspel, skriv egna blueslåtar, hitta bandet och väx efter första spelningen." },
      de: { title: "Bluesbücher zum Herunterladen: lernen, spielen — SlowBlues", description: "Bluesbücher auf Deutsch als PDF zum Download. Lern Gitarre und Harp, schreib eigene Bluessongs, finde die Band und komm nach dem ersten Gig weiter." },
      pl: { title: "Książki o bluesie do pobrania: ucz się i graj — SlowBlues", description: "Książki o bluesie po polsku, w PDF do pobrania. Naucz się grać na gitarze i harmonijce, pisz własne utwory, znajdź zespół i idź dalej po koncercie." },
    },
  },
  "/quiz": {
    image: IMG.vinyl,
    text: {
      en: { title: "Blues Quiz: How Well Do You Know the Blues? — SlowBlues", description: "A new blues quiz every 10 days, with multiple-choice and audio rounds, straight from the SlowBlues archive." },
      no: { title: "Bluesquiz: hvor godt kan du bluesen? — SlowBlues", description: "Ny bluesquiz hver tiende dag, med flervalg og lydspørsmål rett fra SlowBlues-arkivet. Test deg selv." },
      sv: { title: "Bluesquiz: hur bra kan du bluesen? — SlowBlues", description: "Nytt bluesquiz var tionde dag, med flervalsfrågor och ljudfrågor direkt från SlowBlues-arkivet. Testa dig själv." },
      de: { title: "Blues-Quiz: Wie gut kennst du den Blues? — SlowBlues", description: "Alle zehn Tage ein neues Blues-Quiz, mit Multiple-Choice- und Hörfragen direkt aus dem SlowBlues-Archiv. Teste dich selbst." },
      pl: { title: "Quiz bluesowy: jak dobrze znasz bluesa? — SlowBlues", description: "Co dziesięć dni nowy quiz bluesowy: pytania wielokrotnego wyboru i zagadki dźwiękowe prosto z archiwum SlowBlues. Sprawdź się." },
    },
  },
  "/about": {
    image: IMG.vinyl,
    text: {
      en: { title: "About SlowBlues — An Independent Blues Archive", description: "Slow-Blues.com is an editorial archive of the blues: artist profiles, reviews and history. Published and edited by Kjell Mersland." },
      no: { title: "Om SlowBlues — et uavhengig bluesarkiv", description: "Slow-Blues.com er et redaksjonelt bluesarkiv med artistprofiler, anmeldelser og historie. Utgitt og redigert av Kjell Mersland." },
      sv: { title: "Om SlowBlues — ett oberoende bluesarkiv", description: "Slow-Blues.com är ett redaktionellt bluesarkiv med artistprofiler, recensioner och historia. Utgivet och redigerat av Kjell Mersland." },
      de: { title: "Über SlowBlues — ein unabhängiges Bluesarchiv", description: "Slow-Blues.com ist ein redaktionelles Bluesarchiv mit Künstlerporträts, Rezensionen und Geschichte. Herausgegeben und redigiert von Kjell Mersland." },
      pl: { title: "O SlowBlues — niezależne archiwum bluesa", description: "Slow-Blues.com to redakcyjne archiwum bluesa: sylwetki artystów, recenzje i historia. Wydawca i redaktor: Kjell Mersland." },
    },
  },
  "/learn/play": {
    image: IMG.guitar,
    text: {
      en: { title: "Learn to Play Blues: Free Beginner Lessons — SlowBlues", description: "Free beginner lessons in blues guitar, harmonica, bass, drums, piano and organ. From your first sound to a shuffle and a slow blues of your own." },
      no: { title: "Lær å spille blues: gratis leksjoner — SlowBlues", description: "Gratis leksjoner i bluesgitar, munnspill, bass, trommer, piano og orgel for nybegynnere. Fra første lyd til din egen shuffle og slow blues." },
      sv: { title: "Lär dig spela blues: gratis lektioner — SlowBlues", description: "Gratis lektioner i bluesgitarr, munspel, bas, trummor, piano och orgel för nybörjare. Från första ljudet till din egen shuffle och slow blues." },
      de: { title: "Blues spielen lernen: kostenlose Lektionen — SlowBlues", description: "Kostenlose Lektionen für Bluesgitarre, Harp, Bass, Schlagzeug, Klavier und Orgel. Vom ersten Ton bis zum eigenen Shuffle und Slow Blues." },
      pl: { title: "Nauka gry bluesa: darmowe lekcje — SlowBlues", description: "Darmowe lekcje gitary bluesowej, harmonijki, basu, perkusji, pianina i organów. Od pierwszego dźwięku do własnego shuffle i slow bluesa." },
    },
  },
  "/learn/play/guitar": {
    image: IMG.guitar,
    text: {
      en: { title: "Learn Blues Guitar: Free Beginner Course — SlowBlues", description: "Play blues guitar from zero: chords, the 12-bar, shuffle rhythm, bending, vibrato and slide. Short, honest lessons, up to your first blues phrase." },
      no: { title: "Lær bluesgitar: gratis kurs for nybegynnere — SlowBlues", description: "Spill bluesgitar helt fra null: grep, 12-bar, shuffle, bending, vibrato og slide. Korte, ærlige leksjoner fram til din første bluesfrase." },
      sv: { title: "Lär dig bluesgitarr: gratis nybörjarkurs — SlowBlues", description: "Spela bluesgitarr från noll: ackord, 12-bar, shuffle, bending, vibrato och slide. Korta, ärliga lektioner fram till din första bluesfras." },
      de: { title: "Bluesgitarre lernen: kostenloser Kurs — SlowBlues", description: "Bluesgitarre von null an: Akkorde, 12-Bar, Shuffle, Bending, Vibrato und Slide. Kurze, ehrliche Lektionen bis zu deiner ersten Bluesphrase." },
      pl: { title: "Gitara bluesowa od zera: darmowy kurs — SlowBlues", description: "Gitara bluesowa od zera: akordy, 12-bar, shuffle, bending, vibrato i slide. Krótkie, szczere lekcje aż do twojej pierwszej bluesowej frazy." },
    },
  },
  "/learn/play/harmonica": {
    image: IMG.harmonica,
    text: {
      en: { title: "Learn Blues Harmonica: Free Beginner Course — SlowBlues", description: "Play blues harmonica from zero on an A harp: single notes, cross harp, riffs, bending, vibrato and tone. Short lessons, up to your first phrase." },
      no: { title: "Lær bluesmunnspill: gratis kurs for nybegynnere — SlowBlues", description: "Spill blues på munnspill helt fra null, på en A-harpe: enkelttoner, cross harp, riff, bending, vibrato og tone. Korte leksjoner til første frase." },
      sv: { title: "Lär dig bluesmunspel: gratis nybörjarkurs — SlowBlues", description: "Spela blues på munspel från noll, på ett A-munspel: enkeltoner, cross harp, riff, bending, vibrato och ton. Korta lektioner till din första fras." },
      de: { title: "Blues-Harp lernen: kostenloser Kurs — SlowBlues", description: "Blues-Harp von null an, auf einer Harp in A: Einzeltöne, Cross Harp, Riffs, Bending, Vibrato und Ton. Kurze Lektionen bis zur ersten Phrase." },
      pl: { title: "Harmonijka bluesowa od zera: darmowy kurs — SlowBlues", description: "Harmonijka bluesowa od zera, na harmonijce w A: pojedyncze dźwięki, cross harp, riffy, bending, vibrato i ton. Krótkie lekcje do pierwszej frazy." },
    },
  },
  "/listen": {
    image: IMG.vinyl,
    text: {
      en: { title: "Essential Blues Albums and Playlists — SlowBlues", description: "Where do you start with the blues? Playlists for every mood and six albums to know, from Robert Johnson and Muddy Waters to Stevie Ray Vaughan." },
      no: { title: "Bluesplater du bør høre, og spillelister — SlowBlues", description: "Hvor begynner du med bluesen? Spillelister for enhver stemning og seks plater du bør kjenne, fra Robert Johnson og Muddy Waters til Stevie Ray Vaughan." },
      sv: { title: "Bluesskivor du bör höra, och spellistor — SlowBlues", description: "Var börjar man med bluesen? Spellistor för varje stämning och sex skivor du bör känna till, från Robert Johnson och Muddy Waters till Stevie Ray Vaughan." },
      de: { title: "Die besten Bluesalben und Playlists — SlowBlues", description: "Wo fängt man mit dem Blues an? Playlists für jede Stimmung und sechs Alben, die man kennen sollte, von Robert Johnson bis Stevie Ray Vaughan." },
      pl: { title: "Najważniejsze płyty bluesowe i playlisty — SlowBlues", description: "Od czego zacząć słuchanie bluesa? Playlisty na każdy nastrój i sześć płyt, które warto znać: od Roberta Johnsona i Muddy'ego Watersa po Steviego Raya Vaughana." },
    },
  },
  "/watch": {
    image: IMG.microphone,
    text: {
      en: { title: "Blues Videos: Live Concerts and Rare Footage — SlowBlues", description: "Live performances, jam sessions, interviews and rare footage: the blues on film. Pick a mood or search for the artist you want to see." },
      no: { title: "Bluesvideoer: konserter og sjeldne opptak — SlowBlues", description: "Konsertopptak, jammer, intervjuer og sjeldne klipp: bluesen på film. Velg en stemning, eller søk opp artisten du vil se." },
      sv: { title: "Bluesvideor: konserter och sällsynta klipp — SlowBlues", description: "Konsertinspelningar, jam, intervjuer och sällsynta klipp: bluesen på film. Välj en stämning eller sök upp artisten du vill se." },
      de: { title: "Blues-Videos: Konzerte und seltene Aufnahmen — SlowBlues", description: "Live-Auftritte, Jamsessions, Interviews und seltene Aufnahmen: der Blues im Film. Wähl eine Stimmung oder such den Künstler, den du sehen willst." },
      pl: { title: "Blues na wideo: koncerty i rzadkie nagrania — SlowBlues", description: "Koncerty, jam session, wywiady i rzadkie nagrania: blues na filmie. Wybierz nastrój albo wyszukaj artystę, którego chcesz zobaczyć." },
    },
  },
  "/worldmap": {
    image: IMG.clarksdale,
    text: {
      en: { title: "Blues World Map: Clubs, Museums and Landmarks — SlowBlues", description: "Blues clubs, festivals, museums, gravesites and pilgrimages on one map, from Clarksdale to Tokyo, Warsaw to Cape Town. Plan your own blues trip." },
      no: { title: "Blueskart: klubber, museer og historiske steder — SlowBlues", description: "Bluesklubber, festivaler, museer, gravsteder og pilegrimsmål på ett kart, fra Clarksdale til Tokyo og Warszawa til Cape Town. Planlegg din egen bluesreise." },
      sv: { title: "Blueskarta: klubbar, museer och platser — SlowBlues", description: "Bluesklubbar, festivaler, museer, gravplatser och vallfartsorter på en karta, från Clarksdale till Tokyo och Warszawa till Kapstaden. Planera din bluesresa." },
      de: { title: "Blues-Weltkarte: Clubs, Museen und Orte — SlowBlues", description: "Bluesclubs, Festivals, Museen, Grabstätten und Pilgerorte auf einer Karte, von Clarksdale bis Tokio, von Warschau bis Kapstadt. Plan deine Bluesreise." },
      pl: { title: "Mapa bluesa: kluby, muzea i miejsca — SlowBlues", description: "Kluby bluesowe, festiwale, muzea, groby i miejsca pielgrzymek na jednej mapie: od Clarksdale po Tokio, od Warszawy po Kapsztad. Zaplanuj bluesową podróż." },
    },
  },
  "/gallery": {
    image: IMG.jukeJoint,
    text: {
      en: { title: "Historic Blues Photos: Juke Joints and Legends — SlowBlues", description: "Juke joints, crossroads and legends: historic blues photographs from the Library of Congress and Wikimedia Commons, with captions and full credits." },
      no: { title: "Historiske bluesbilder: juke joints og legender — SlowBlues", description: "Juke joints, veikryss og legender: historiske bluesbilder fra Library of Congress og Wikimedia Commons, med bildetekster og full kreditering." },
      sv: { title: "Historiska bluesbilder: juke joints och legender — SlowBlues", description: "Juke joints, vägkorsningar och legender: historiska bluesbilder från Library of Congress och Wikimedia Commons, med bildtexter och källor." },
      de: { title: "Historische Bluesfotos: Juke Joints und Legenden — SlowBlues", description: "Juke Joints, Kreuzungen und Legenden: historische Bluesfotos aus der Library of Congress und von Wikimedia Commons, mit Bildtexten und Quellen." },
      pl: { title: "Historyczne zdjęcia bluesowe: legendy i miejsca — SlowBlues", description: "Juke jointy, rozstaje i legendy: historyczne zdjęcia bluesowe z Library of Congress i Wikimedia Commons, z podpisami i źródłami." },
    },
  },
  "/compare": {
    image: IMG.amp,
    text: {
      en: { title: "Compare Blues Styles: Delta, Chicago, Texas — SlowBlues", description: "Put two blues styles side by side: instruments, tempo, origin and feel. Hear how Delta differs from Chicago, and Texas from British blues." },
      no: { title: "Sammenlign bluesstiler: Delta, Chicago, Texas — SlowBlues", description: "Sett to bluesstiler side om side: instrumenter, tempo, opphav og uttrykk. Hør hva som skiller Delta fra Chicago, og Texas fra britisk blues." },
      sv: { title: "Jämför bluesstilar: Delta, Chicago, Texas — SlowBlues", description: "Ställ två bluesstilar sida vid sida: instrument, tempo, ursprung och uttryck. Hör vad som skiljer Delta från Chicago, och Texas från brittisk blues." },
      de: { title: "Blues-Stile vergleichen: Delta, Chicago, Texas — SlowBlues", description: "Zwei Blues-Stile nebeneinander: Instrumente, Tempo, Herkunft und Gefühl. Hör, was Delta von Chicago trennt und Texas vom British Blues." },
      pl: { title: "Porównaj style bluesa: Delta, Chicago, Teksas — SlowBlues", description: "Zestaw dwa style bluesa obok siebie: instrumenty, tempo, pochodzenie i nastrój. Usłysz, czym Delta różni się od Chicago, a Teksas od brytyjskiego bluesa." },
    },
  },
  "/about/blues-organisations": {
    image: IMG.crowd,
    text: {
      en: { title: "Blues Organisations: The Clubs and Unions — SlowBlues", description: "The people who keep the blues running: Norsk Bluesunion, the Swedish Blues Association, BluesDanmark, the European Blues Union and The Blues Foundation." },
      no: { title: "Bluesorganisasjoner: klubbene og unionene — SlowBlues", description: "Folkene som holder bluesen i gang: Norsk Bluesunion, svenske og danske bluesforbund, European Blues Union og The Blues Foundation, og hva de gjør." },
      sv: { title: "Bluesorganisationer: klubbarna och förbunden — SlowBlues", description: "Folket som håller bluesen vid liv: de svenska, norska och danska bluesförbunden, European Blues Union och The Blues Foundation, och vad de gör." },
      de: { title: "Blues-Organisationen: Clubs und Verbände — SlowBlues", description: "Die Menschen, die den Blues am Laufen halten: die Verbände in Norwegen, Schweden und Dänemark, die European Blues Union und die Blues Foundation." },
      pl: { title: "Organizacje bluesowe: kluby i stowarzyszenia — SlowBlues", description: "Ludzie, dzięki którym blues żyje: związki z Norwegii, Szwecji i Danii, European Blues Union i The Blues Foundation. Kim są i co robią." },
    },
  },
} satisfies Record<string, { image: string; text: Record<ArtistLocale, PageText> }>;

type PagePath = keyof typeof PAGE_SEO;

/** Short name of a page, as in the menus. */
export function pageName(path: PagePath, locale: ArtistLocale): string {
  const { nav, footer } = dict[locale];
  const names: Record<PagePath, string> = {
    "/history": nav.history,
    "/styles": nav.styles,
    "/festivals": nav.festivals,
    "/reviews": nav.reviews,
    "/guides": GUIDES_LABEL[locale],
    "/born-this-week": BORN_LABEL[locale],
    "/instruments": nav.instruments,
    "/learn/gear": GEAR_LABEL[locale],
    "/concerts": nav.concerts,
    "/concerts/submit": { no: "Send inn en konsert", en: "Submit a concert", sv: "Skicka in en konsert", de: "Konzert eintragen", pl: "Zgłoś koncert" }[locale],
    "/radio": nav.radio,
    "/quiz": nav.quiz,
    "/about": footer.aboutLink,
    "/learn/play": PLAY_LABEL[locale],
    "/learn/play/guitar": COURSE_LABEL[locale].guitar,
    "/learn/play/harmonica": COURSE_LABEL[locale].harmonica,
    "/listen": nav.listen,
    "/watch": { no: "Bluesvideoer", en: "Blues videos", sv: "Bluesvideor", de: "Blues-Videos", pl: "Blues na wideo" }[locale],
    "/worldmap": nav.worldmap,
    "/gallery": nav.gallery,
    "/compare": nav.compareStyles,
    "/books": BOOK_LABELS[locale].menu,
    "/about/blues-organisations": nav.bluesOrganisations,
  };
  return names[path];
}

const PARENT: Partial<Record<PagePath, PagePath>> = {
  "/concerts/submit": "/concerts",
  "/learn/play/guitar": "/learn/play",
  "/learn/play/harmonica": "/learn/play",
  "/about/blues-organisations": "/about",
};

/** Title, description, canonical, hreflang and breadcrumbs. A page that sets its own `scripts` replaces the breadcrumbs. */
export function pageHead(path: PagePath, locale: ArtistLocale) {
  const { image, text } = PAGE_SEO[path];
  const parent = PARENT[path];
  const trail = [...(parent ? [parent] : []), path].map((p) => ({ name: pageName(p, locale), path: localizedPath(p, locale)! }));
  return {
    ...localizedHead({ path, locale, image, ...text[locale] }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbs(locale, ...trail)) }],
  };
}

/** Title, description, canonical and hreflang. */
export function localizedHead({ path, locale, title: fullTitle, description: fullDescription, image, type = "website" }: PageText & {
  path: string;
  locale: ArtistLocale;
  image: string;
  type?: "website" | "article";
}) {
  const url = `${SITE}${localizedPath(path, locale)}`;
  const title = fitTitle(fullTitle);
  const description = fitDescription(fullDescription);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:locale", content: OG_LOCALE[locale] },
    ],
    links: [
      { rel: "canonical", href: url },
      ...SUPPORTED_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: `${SITE}${localizedPath(path, l)}` })),
      { rel: "alternate", hreflang: "x-default", href: `${SITE}${localizedPath(path, "en")}` },
    ],
  };
}

/** BreadcrumbList from the home page down to the last item. */
export function breadcrumbs(locale: ArtistLocale, ...items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "SlowBlues", path: homePath(locale) }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
  };
}
