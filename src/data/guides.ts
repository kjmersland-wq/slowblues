import type { ArtistLocale } from "@/lib/locale";
import { IMG } from "./images";

export type GuideText = {
  title: string;
  /** Shorter title for search results, where the heading is too long. */
  seoTitle?: string;
  description: string;
  lead: string;
  sections: { heading: string; body: string }[];
};

export type GuideExample = { artist: string; slug: string; song: string; id: string; why?: Record<ArtistLocale, string> };

export type GuideCell = string | Record<ArtistLocale, string>;

export type Guide = {
  slug: string;
  image: string;
  text: Record<ArtistLocale, GuideText>;
  /** Slugs from STYLES, compared side by side. */
  styles?: string[];
  table?: { columns: string[]; rows: { label: Record<ArtistLocale, string>; cells: GuideCell[] }[] };
  /** Show the 12-bar chart. */
  bars?: boolean;
  /** Recordings already verified for the artist profiles (see styleExamples.ts). */
  examples: GuideExample[];
  /** Artists to link to who have no recording in `examples`. */
  artists?: { name: string; slug: string }[];
  sources: { name: string; url: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "what-is-the-blues",
    image: IMG.cottonField,
    text: {
      en: {
        title: "What Is the Blues?",
        description: "What the blues is, where it came from and how to recognise it: blue notes, call and response, the three-line verse and the 12-bar form, in plain words.",
        lead: "The blues is music African Americans made in the Deep South towards the end of the 1800s. It says hard things in plain words, and it says them over a beat you can move to.",
        sections: [
          {
            heading: "Where it came from",
            body: "By the 1890s the blues could be recognised as a music of its own in the Deep South. It grew out of work songs, field hollers, spirituals and ballads, and its deepest roots lie in songs enslaved Africans brought with them. The Mississippi Delta is the place most often named, but the music was heard in Texas and along the East Coast too. Nobody can point to the first blues song.",
          },
          {
            heading: "How to recognise it",
            body: "Listen for three things. The first is the blue notes: the third and the seventh of the scale are sung or bent a little flat, so they ache. The second is the answer: the voice sings a line, and the guitar or harmonica replies. The third is the verse, which often sings a line, repeats it, and then turns it around in a third.",
          },
          {
            heading: "Is it always sad?",
            body: "No. The blues is about getting through trouble, and that includes laughing at it. It was dance music in the juke joints long before it was something to sit and study. The first recording by a Black blues singer came in 1920, and from there the line runs on to rhythm and blues, soul and rock.",
          },
        ],
      },
      no: {
        title: "Hva er blues?",
        description: "Hva blues er, hvor den kommer fra og hvordan du kjenner den igjen: blue notes, rop og svar, vers på tre linjer og 12-bar, forklart med enkle ord.",
        lead: "Bluesen er musikk afroamerikanere skapte i det dype Sør mot slutten av 1800-tallet. Den sier vonde ting med enkle ord, og den sier dem over en rytme du kan bevege deg til.",
        sections: [
          {
            heading: "Hvor den kommer fra",
            body: "På 1890-tallet var bluesen til å kjenne igjen som egen musikk i det dype Sør. Den vokste ut av arbeidssanger, field hollers, spirituals og ballader, og de dypeste røttene ligger i sangene slavegjorte afrikanere hadde med seg. Mississippi-deltaet er stedet som oftest nevnes, men musikken fantes også i Texas og langs østkysten. Ingen kan peke på den første blueslåta.",
          },
          {
            heading: "Slik kjenner du den igjen",
            body: "Lytt etter tre ting. Det første er blue notes: den tredje og den sjuende tonen i skalaen synges eller bendes litt lavt, så det verker i dem. Det andre er svaret: stemmen synger en linje, og gitaren eller munnspillet svarer. Det tredje er verset, som ofte synger en linje, gjentar den og snur den i en tredje.",
          },
          {
            heading: "Er den alltid trist?",
            body: "Nei. Bluesen handler om å komme seg gjennom det vonde, og da hører det med å le av det. Den var dansemusikk i juke jointene lenge før noen satt stille og studerte den. Den første plata med en svart bluessanger kom i 1920, og derfra går linja videre til rhythm and blues, soul og rock.",
          },
        ],
      },
      sv: {
        title: "Vad är blues?",
        description: "Vad blues är, var den kommer ifrån och hur du känner igen den: blue notes, rop och svar, verser på tre rader och 12-bar, förklarat med enkla ord.",
        lead: "Bluesen är musik som afroamerikaner skapade i den djupa Södern mot slutet av 1800-talet. Den säger svåra saker med enkla ord, och den säger dem över en rytm du kan röra dig till.",
        sections: [
          {
            heading: "Var den kommer ifrån",
            body: "På 1890-talet gick bluesen att känna igen som en egen musik i den djupa Södern. Den växte fram ur arbetssånger, field hollers, spirituals och ballader, och de djupaste rötterna finns i sångerna som förslavade afrikaner hade med sig. Mississippideltat är platsen som oftast nämns, men musiken fanns också i Texas och längs östkusten. Ingen kan peka ut den första blueslåten.",
          },
          {
            heading: "Så känner du igen den",
            body: "Lyssna efter tre saker. Den första är blue notes: skalans tredje och sjunde ton sjungs eller bänds en aning lågt, så att det värker i dem. Den andra är svaret: rösten sjunger en rad, och gitarren eller munspelet svarar. Den tredje är versen, som ofta sjunger en rad, upprepar den och vänder på den i en tredje.",
          },
          {
            heading: "Är den alltid sorgsen?",
            body: "Nej. Bluesen handlar om att ta sig igenom det svåra, och då hör det till att skratta åt det. Den var dansmusik på juke joints långt innan någon satt stilla och studerade den. Den första skivan med en svart bluessångare kom 1920, och därifrån går linjen vidare till rhythm and blues, soul och rock.",
          },
        ],
      },
      de: {
        title: "Was ist Blues?",
        description: "Was Blues ist, woher er kommt und woran man ihn erkennt: Blue Notes, Ruf und Antwort, Strophen aus drei Zeilen und die 12-bar-Form, einfach erklärt.",
        lead: "Der Blues ist Musik, die Afroamerikaner gegen Ende des 19. Jahrhunderts im tiefen Süden der USA geschaffen haben. Er sagt schwere Dinge in einfachen Worten, und er sagt sie über einem Rhythmus, zu dem man sich bewegen kann.",
        sections: [
          {
            heading: "Woher er kommt",
            body: "In den 1890er-Jahren war der Blues im tiefen Süden als eigene Musik erkennbar. Er wuchs aus Arbeitsliedern, Field Hollers, Spirituals und Balladen, und seine tiefsten Wurzeln liegen in den Liedern, die versklavte Afrikaner mitbrachten. Meist wird das Mississippi-Delta genannt, doch die Musik war auch in Texas und an der Ostküste zu hören. Den ersten Bluessong kann niemand benennen.",
          },
          {
            heading: "Woran man ihn erkennt",
            body: "Achte auf drei Dinge. Erstens die Blue Notes: Der dritte und der siebte Ton der Tonleiter werden etwas zu tief gesungen oder gezogen, sodass sie schmerzen. Zweitens die Antwort: Die Stimme singt eine Zeile, die Gitarre oder die Mundharmonika erwidert. Drittens die Strophe: Sie singt oft eine Zeile, wiederholt sie und gibt ihr in der dritten eine Wendung.",
          },
          {
            heading: "Ist er immer traurig?",
            body: "Nein. Im Blues geht es darum, durch schwere Zeiten zu kommen, und dazu gehört, über sie zu lachen. In den Juke Joints war er Tanzmusik, lange bevor jemand still dasaß und ihn studierte. Die erste Platte einer schwarzen Bluessängerin erschien 1920, und von dort führt die Linie weiter zu Rhythm and Blues, Soul und Rock.",
          },
        ],
      },
      pl: {
        title: "Czym jest blues?",
        description: "Czym jest blues, skąd się wziął i jak go rozpoznać: blue notes, zawołanie i odpowiedź, trzywersowa zwrotka i forma 12-bar, wyjaśnione prostymi słowami.",
        lead: "Blues to muzyka, którą Afroamerykanie stworzyli na głębokim Południu USA pod koniec XIX wieku. Mówi o trudnych rzeczach prostymi słowami, a robi to w rytmie, przy którym można się ruszać.",
        sections: [
          {
            heading: "Skąd się wziął",
            body: "W latach 90. XIX wieku blues dało się już rozpoznać na głębokim Południu jako osobną muzykę. Wyrósł z pieśni pracy, field hollers, spirituals i ballad, a jego najgłębsze korzenie tkwią w pieśniach, które przywieźli ze sobą zniewoleni Afrykanie. Najczęściej wskazuje się Deltę Missisipi, ale tę muzykę słychać było także w Teksasie i na wschodnim wybrzeżu. Pierwszego bluesa nikt nie potrafi wskazać.",
          },
          {
            heading: "Jak go rozpoznać",
            body: "Posłuchaj trzech rzeczy. Pierwsza to blue notes: trzeci i siódmy dźwięk skali śpiewa się lub podciąga odrobinę za nisko, tak że aż boli. Druga to odpowiedź: głos śpiewa wers, a gitara lub harmonijka odpowiada. Trzecia to zwrotka, która często śpiewa wers, powtarza go, a w trzecim odwraca.",
          },
          {
            heading: "Czy zawsze jest smutny?",
            body: "Nie. Blues opowiada o tym, jak przetrwać kłopoty, a do tego należy też śmiech. W juke jointach był muzyką do tańca na długo przed tym, jak ktoś usiadł, by go studiować. Pierwsza płyta czarnej śpiewaczki bluesowej ukazała się w 1920 roku, a stamtąd droga prowadzi do rhythm and bluesa, soulu i rocka.",
          },
        ],
      },
    },
    examples: [
      { artist: "Son House", slug: "son-house", song: "Death Letter Blues", id: "NdgrQoZHnNY" },
      { artist: "Muddy Waters", slug: "muddy-waters", song: "Hoochie Coochie Man (1954)", id: "TIxFr2HMx6Y" },
      { artist: "B.B. King", slug: "bb-king", song: "The Thrill Is Gone (1969)", id: "oica5jG7FpU" },
    ],
    sources: [
      { name: "Carnegie Hall, Rural/Folk Blues", url: "https://timeline.carnegiehall.org/genres/rural-folk-blues" },
      { name: "PBS The Blues, 12-bar", url: "https://www.pbs.org/theblues/classroom/essays12bar.html" },
      { name: "Wikipedia, Blues", url: "https://en.wikipedia.org/wiki/Blues" },
    ],
  },
  {
    slug: "blues-for-beginners",
    image: IMG.vinyl,
    text: {
      en: {
        title: "Blues for Beginners: 8 Recordings to Start With",
        description: "New to the blues? Eight recordings, in the order we would play them for you, with a word on what to listen for in each.",
        lead: "You do not need to know anything to begin. Put these eight on, one at a time, and give each of them your full attention for three minutes.",
        sections: [
          {
            heading: "How to listen",
            body: "Start with the voice and leave the technique for later. Then listen to what answers it. In the oldest recordings it is a single guitar, in Chicago it is a whole band. When one of the songs stops you, stay there: open the artist's profile, and follow the names under influences backwards.",
          },
        ],
      },
      no: {
        title: "Blues for nybegynnere: åtte opptak å starte med",
        description: "Ny i bluesen? Åtte opptak, i den rekkefølgen vi ville spilt dem for deg, med et ord om hva du skal lytte etter.",
        lead: "Du trenger ikke kunne noe for å begynne. Sett på disse åtte, ett om gangen, og gi hvert av dem hele oppmerksomheten i tre minutter.",
        sections: [
          {
            heading: "Slik lytter du",
            body: "Begynn med stemmen, og la teknikken vente. Lytt så etter det som svarer den. På de eldste opptakene er det én gitar, i Chicago er det et helt band. Når en av låtene stopper deg, så bli der: Åpne profilen til artisten, og følg navnene under påvirkninger bakover.",
          },
        ],
      },
      sv: {
        title: "Blues för nybörjare: åtta inspelningar att börja med",
        description: "Ny i bluesen? Åtta inspelningar, i den ordning vi skulle spela dem för dig, med ett ord om vad du ska lyssna efter.",
        lead: "Du behöver inte kunna något för att börja. Sätt på de här åtta, en i taget, och ge var och en av dem hela din uppmärksamhet i tre minuter.",
        sections: [
          {
            heading: "Så lyssnar du",
            body: "Börja med rösten och låt tekniken vänta. Lyssna sedan efter det som svarar den. På de äldsta inspelningarna är det en ensam gitarr, i Chicago är det ett helt band. När någon av låtarna får dig att stanna, stanna kvar: öppna artistens profil och följ namnen under influenser bakåt.",
          },
        ],
      },
      de: {
        title: "Blues für Einsteiger: acht Aufnahmen zum Anfangen",
        description: "Neu im Blues? Acht Aufnahmen in der Reihenfolge, in der wir sie dir vorspielen würden, mit einem Hinweis, worauf du hören kannst.",
        lead: "Du musst nichts wissen, um anzufangen. Leg diese acht auf, eine nach der anderen, und schenk jeder drei Minuten lang deine ganze Aufmerksamkeit.",
        sections: [
          {
            heading: "So hörst du zu",
            body: "Fang mit der Stimme an und lass die Technik warten. Hör dann auf das, was ihr antwortet. Auf den ältesten Aufnahmen ist das eine einzelne Gitarre, in Chicago eine ganze Band. Wenn dich ein Song festhält, bleib dort: Öffne das Profil und folge den Namen unter den Einflüssen zurück.",
          },
        ],
      },
      pl: {
        title: "Blues dla początkujących: osiem nagrań na start",
        description: "Dopiero zaczynasz? Osiem nagrań w kolejności, w jakiej sami byśmy Ci je puścili, i wskazówka, czego w każdym słuchać.",
        lead: "Żeby zacząć, nie musisz nic wiedzieć. Włącz te osiem nagrań, jedno po drugim, i każdemu poświęć trzy minuty pełnej uwagi.",
        sections: [
          {
            heading: "Jak słuchać",
            body: "Zacznij od głosu, technika może poczekać. Potem posłuchaj, co mu odpowiada. Na najstarszych nagraniach to jedna gitara, w Chicago cały zespół. Gdy któryś utwór Cię zatrzyma, zostań przy nim: otwórz profil artysty i idź wstecz śladem nazwisk, które na niego wpłynęły.",
          },
        ],
      },
    },
    examples: [
      { artist: "Robert Johnson", slug: "robert-johnson", song: "Hellhound on My Trail", id: "mLOhPKf8IsU", why: { en: "One voice, one guitar, and something close behind him.", no: "Én stemme, én gitar, og noe som er like bak ham.", sv: "En röst, en gitarr, och något som är tätt bakom honom.", de: "Eine Stimme, eine Gitarre und etwas, das dicht hinter ihm ist.", pl: "Jeden głos, jedna gitara i coś, co jest tuż za nim." } },
      { artist: "Son House", slug: "son-house", song: "Death Letter Blues", id: "NdgrQoZHnNY", why: { en: "A preacher's voice against steel strings.", no: "En predikantstemme mot stålstrenger.", sv: "En predikants röst mot stålsträngar.", de: "Die Stimme eines Predigers gegen Stahlsaiten.", pl: "Głos kaznodziei przeciw stalowym strunom." } },
      { artist: "Muddy Waters", slug: "muddy-waters", song: "Hoochie Coochie Man (1954)", id: "TIxFr2HMx6Y", why: { en: "The band stops, he speaks, the band answers.", no: "Bandet stopper, han taler, bandet svarer.", sv: "Bandet stannar, han talar, bandet svarar.", de: "Die Band stoppt, er spricht, die Band antwortet.", pl: "Zespół staje, on mówi, zespół odpowiada." } },
      { artist: "Howlin' Wolf", slug: "howlin-wolf", song: "Smokestack Lightning", id: "RZS5OoKFdME", why: { en: "Hardly any chord changes, only the voice and the pull.", no: "Nesten ingen akkordskifter, bare stemmen og draget.", sv: "Nästan inga ackordbyten, bara rösten och suget.", de: "Kaum ein Akkordwechsel, nur die Stimme und der Sog.", pl: "Prawie bez zmian akordów, tylko głos i to, co ciągnie." } },
      { artist: "Little Walter", slug: "little-walter", song: "Juke (1952)", id: "kWLQSplVP3Y", why: { en: "A harmonica through an amplifier, and no words needed.", no: "Et munnspill gjennom en forsterker, og ingen ord trengs.", sv: "Ett munspel genom en förstärkare, och inga ord behövs.", de: "Eine Mundharmonika durch einen Verstärker, und es braucht keine Worte.", pl: "Harmonijka przez wzmacniacz, słowa niepotrzebne." } },
      { artist: "T-Bone Walker", slug: "t-bone-walker", song: "Call It Stormy Monday (1947)", id: "HvgJgsacoQ8", why: { en: "The electric guitar learns to talk softly.", no: "Den elektriske gitaren lærer å snakke lavt.", sv: "Elgitarren lär sig att tala lågt.", de: "Die E-Gitarre lernt, leise zu sprechen.", pl: "Gitara elektryczna uczy się mówić cicho." } },
      { artist: "B.B. King", slug: "bb-king", song: "The Thrill Is Gone (1969)", id: "oica5jG7FpU", why: { en: "Listen to everything he leaves out.", no: "Lytt til alt han lar være å spille.", sv: "Lyssna på allt han låter bli att spela.", de: "Hör auf alles, was er weglässt.", pl: "Posłuchaj wszystkiego, czego nie gra." } },
      { artist: "Etta James", slug: "etta-james", song: "I'd Rather Go Blind (Montreux 1977)", id: "5CCeVwbyB5E", why: { en: "Where the blues and the church stand in the same room.", no: "Her står bluesen og kirken i samme rom.", sv: "Här står bluesen och kyrkan i samma rum.", de: "Hier stehen Blues und Kirche im selben Raum.", pl: "Tu blues i kościół stoją w jednym pokoju." } },
    ],
    sources: [
      { name: "Carnegie Hall, Rural/Folk Blues", url: "https://timeline.carnegiehall.org/genres/rural-folk-blues" },
      { name: "Carnegie Hall, Urban Blues", url: "https://timeline.carnegiehall.org/genres/urban-blues" },
    ],
  },
  {
    slug: "12-bar-blues",
    image: IMG.guitar,
    text: {
      en: {
        title: "The 12-Bar Blues Explained",
        description: "How the 12-bar blues works: three chords, twelve bars, the turnaround and the quick change, with the pattern in E and songs to hear it in.",
        lead: "Three chords and twelve bars. Learn to hear this one pattern, and you can follow most of the blues, and a good deal of rock and jazz with it.",
        sections: [
          {
            heading: "The pattern",
            body: "Count to four, twelve times. That is one round. The first four bars stay at home on the I chord. The next two go up to the IV and come home again for two. Then comes the V, the chord that pulls, before the IV lets it down and the I takes it home. In E the three chords are E, A and B7.",
          },
          {
            heading: "The words follow along",
            body: "The verse is often three lines, one for every four bars. You sing a line, you sing it again over the IV chord so that it sounds different, and then you answer it. The singing seldom fills the whole four bars. The space that is left belongs to the guitar or the harmonica.",
          },
          {
            heading: "Turnaround and quick change",
            body: "The last two bars are the turnaround. End on the V, and the song goes round again. End on the I, and you are done. In a quick change the IV chord comes in for a moment as early as bar two. And not every blues has twelve bars: there are 8-bar and 16-bar blues, and John Lee Hooker could stay on one chord for as long as it suited him.",
          },
        ],
      },
      no: {
        title: "12-bar blues forklart",
        description: "Slik virker 12-bar blues: tre akkorder, tolv takter, turnaround og quick change, med skjemaet i E og låter du kan høre det i.",
        lead: "Tre akkorder og tolv takter. Lærer du å høre dette ene mønsteret, kan du følge det meste av bluesen, og en god del rock og jazz på kjøpet.",
        sections: [
          {
            heading: "Mønsteret",
            body: "Tell til fire, tolv ganger. Det er én runde. De fire første taktene blir hjemme på I-akkorden. De to neste går opp til IV og kommer hjem igjen i to. Så kommer V, akkorden som drar, før IV slipper den ned og I tar den hjem. I E er de tre akkordene E, A og B7, det vi på norsk ofte kaller H7.",
          },
          {
            heading: "Teksten følger med",
            body: "Verset er ofte tre linjer, én for hver fjerde takt. Du synger en linje, du synger den igjen over IV-akkorden så den låter annerledes, og så svarer du på den. Sangen fyller sjelden alle fire taktene. Plassen som er igjen, tilhører gitaren eller munnspillet.",
          },
          {
            heading: "Turnaround og quick change",
            body: "De to siste taktene er turnarounden. Ender du på V, går låta en runde til. Ender du på I, er du ferdig. Ved quick change stikker IV-akkorden innom allerede i takt to. Og ikke all blues har tolv takter: Det finnes blues på åtte og seksten, og John Lee Hooker kunne bli på én akkord så lenge det passet ham.",
          },
        ],
      },
      sv: {
        title: "12-bar blues förklarad",
        description: "Så fungerar 12-bar blues: tre ackord, tolv takter, turnaround och quick change, med schemat i E och låtar du kan höra det i.",
        lead: "Tre ackord och tolv takter. Lär du dig höra det här enda mönstret kan du följa det mesta av bluesen, och en hel del rock och jazz på köpet.",
        sections: [
          {
            heading: "Mönstret",
            body: "Räkna till fyra, tolv gånger. Det är ett varv. De fyra första takterna stannar hemma på I-ackordet. De två nästa går upp till IV och kommer hem igen i två. Sedan kommer V, ackordet som drar, innan IV släpper ner det och I tar det hem. I E är de tre ackorden E, A och B7, som på svenska ofta kallas H7.",
          },
          {
            heading: "Texten följer med",
            body: "Versen är ofta tre rader, en för var fjärde takt. Du sjunger en rad, du sjunger den igen över IV-ackordet så att den låter annorlunda, och sedan svarar du på den. Sången fyller sällan alla fyra takterna. Utrymmet som blir över tillhör gitarren eller munspelet.",
          },
          {
            heading: "Turnaround och quick change",
            body: "De två sista takterna är turnarounden. Slutar du på V går låten ett varv till. Slutar du på I är du klar. Vid quick change tittar IV-ackordet in redan i takt två. Och all blues har inte tolv takter: det finns blues på åtta och sexton, och John Lee Hooker kunde stanna på ett ackord så länge det passade honom.",
          },
        ],
      },
      de: {
        title: "Der 12-bar Blues erklärt",
        description: "So funktioniert der 12-bar Blues: drei Akkorde, zwölf Takte, Turnaround und Quick Change, mit dem Schema in E und Songs zum Mithören.",
        lead: "Drei Akkorde und zwölf Takte. Wer dieses eine Muster hören lernt, kann dem größten Teil des Blues folgen und einem guten Stück Rock und Jazz gleich mit.",
        sections: [
          {
            heading: "Das Muster",
            body: "Zähl zwölfmal bis vier. Das ist eine Runde. Die ersten vier Takte bleiben zu Hause auf dem I-Akkord. Die nächsten zwei gehen hinauf zum IV und kommen für zwei wieder heim. Dann kommt der V, der Akkord, der zieht, bevor der IV ihn herunterlässt und der I ihn nach Hause bringt. In E heißen die drei Akkorde E, A und B7, auf Deutsch meist H7 genannt.",
          },
          {
            heading: "Der Text geht mit",
            body: "Die Strophe hat oft drei Zeilen, eine für je vier Takte. Du singst eine Zeile, du singst sie noch einmal über dem IV-Akkord, sodass sie anders klingt, und dann antwortest du darauf. Der Gesang füllt selten alle vier Takte. Der Platz, der bleibt, gehört der Gitarre oder der Mundharmonika.",
          },
          {
            heading: "Turnaround und Quick Change",
            body: "Die letzten zwei Takte sind der Turnaround. Endest du auf dem V, geht der Song in die nächste Runde. Endest du auf dem I, bist du fertig. Beim Quick Change schaut der IV-Akkord schon in Takt zwei vorbei. Und nicht jeder Blues hat zwölf Takte: Es gibt welche mit acht und mit sechzehn, und John Lee Hooker konnte auf einem Akkord bleiben, solange es ihm passte.",
          },
        ],
      },
      pl: {
        title: "12-bar blues krok po kroku",
        description: "Jak działa 12-bar blues: trzy akordy, dwanaście taktów, turnaround i quick change, ze schematem w E i utworami, w których go słychać.",
        lead: "Trzy akordy i dwanaście taktów. Naucz się słyszeć ten jeden schemat, a nadążysz za większością bluesa i sporą częścią rocka i jazzu.",
        sections: [
          {
            heading: "Schemat",
            body: "Policz do czterech dwanaście razy. To jedno okrążenie. Pierwsze cztery takty zostają w domu, na akordzie I. Dwa następne idą w górę do IV i na dwa wracają. Potem przychodzi V, akord, który ciągnie, po nim IV go opuszcza, a I odprowadza do domu. W tonacji E te trzy akordy to E, A i B7, w Polsce zapisywany zwykle jako H7.",
          },
          {
            heading: "Słowa idą razem z nim",
            body: "Zwrotka ma często trzy wersy, po jednym na cztery takty. Śpiewasz wers, śpiewasz go jeszcze raz nad akordem IV, więc brzmi inaczej, a potem na niego odpowiadasz. Śpiew rzadko wypełnia całe cztery takty. Miejsce, które zostaje, należy do gitary albo harmonijki.",
          },
          {
            heading: "Turnaround i quick change",
            body: "Dwa ostatnie takty to turnaround. Kończysz na V, utwór rusza od nowa. Kończysz na I, to koniec. Przy quick change akord IV zagląda już w drugim takcie. I nie każdy blues ma dwanaście taktów: bywają ośmio- i szesnastotaktowe, a John Lee Hooker potrafił zostać na jednym akordzie tak długo, jak mu pasowało.",
          },
        ],
      },
    },
    bars: true,
    examples: [
      { artist: "T-Bone Walker", slug: "t-bone-walker", song: "Call It Stormy Monday (1947)", id: "HvgJgsacoQ8" },
      { artist: "Little Walter", slug: "little-walter", song: "Juke (1952)", id: "kWLQSplVP3Y" },
      { artist: "Freddie King", slug: "freddie-king", song: "Hide Away", id: "-6JOEx44ZvI" },
    ],
    sources: [
      { name: "PBS The Blues, 12-bar", url: "https://www.pbs.org/theblues/classroom/essays12bar.html" },
      { name: "Justin Guitar, 12-bar blues progressions", url: "https://justinguitar.com/guitar-lessons/12-bar-blues-progressions-bg-1303" },
      { name: "Dummies, How to Play a 12-Bar Blues", url: "https://www.dummies.com/article/how-to-play-a-12-bar-blues-on-the-guitar-198164" },
    ],
  },
  {
    slug: "delta-blues-vs-chicago-blues",
    image: IMG.delta,
    text: {
      en: {
        title: "Delta Blues vs Chicago Blues: What Is the Difference?",
        description: "Delta blues is one voice and one acoustic guitar. Chicago blues is the same music with a band and electricity. The differences, side by side, with recordings.",
        lead: "The short answer: Delta blues is one person with an acoustic guitar, and Chicago blues is what became of it when it moved north, found a band and was plugged in.",
        sections: [
          {
            heading: "The same people, a new city",
            body: "In the first half of the 1900s, hundreds of thousands of African Americans left the South for work in the northern cities. Muddy Waters came to Chicago from Mississippi in 1943. He brought the songs and the slide with him, but in a loud bar an acoustic guitar is not heard. So he played electric.",
          },
          {
            heading: "Hear the difference",
            body: "In Delta blues the timing belongs to the singer. The guitar is both bass, rhythm and answer, and a bar can be longer if the line needs it. In Chicago blues, bass and drums hold the time, the piano fills in, and the harmonica is played through an amplifier until it sounds almost like a saxophone. There is less room for one person's whims, and far more force.",
          },
          {
            heading: "Try this",
            body: "Play Robert Johnson first and Muddy Waters straight after. Listen to the guitar figures. Much of it is the same music.",
          },
        ],
      },
      no: {
        title: "Delta blues og Chicago blues: Hva er forskjellen?",
        description: "Delta blues er én stemme og én akustisk gitar. Chicago blues er den samme musikken med band og strøm. Forskjellene side om side, med opptak.",
        lead: "Kort svar: Delta blues er ett menneske med en akustisk gitar, og Chicago blues er det den ble til da den flyttet nordover, fant seg et band og fikk strøm.",
        sections: [
          {
            heading: "De samme folkene, en ny by",
            body: "I første halvdel av 1900-tallet forlot hundretusener av afroamerikanere Sørstatene for å få arbeid i byene i nord. Muddy Waters kom til Chicago fra Mississippi i 1943. Han hadde med seg låtene og sliden, men i en bråkete bar hører ingen en akustisk gitar. Så han spilte elektrisk.",
          },
          {
            heading: "Hør forskjellen",
            body: "I delta blues er det sangeren som eier tiden. Gitaren er både bass, rytme og svar, og en takt kan vare litt lenger hvis linja trenger det. I Chicago blues holder bass og trommer takten, pianoet fyller på, og munnspillet går gjennom en forsterker til det nesten låter som en saksofon. Det er mindre plass til ett menneskes innfall, og mye mer kraft.",
          },
          {
            heading: "Prøv dette",
            body: "Spill Robert Johnson først og Muddy Waters rett etterpå. Lytt til gitarfigurene. Mye av det er den samme musikken.",
          },
        ],
      },
      sv: {
        title: "Delta blues och Chicago blues: Vad är skillnaden?",
        description: "Delta blues är en röst och en akustisk gitarr. Chicago blues är samma musik med band och ström. Skillnaderna sida vid sida, med inspelningar.",
        lead: "Kort svar: Delta blues är en människa med en akustisk gitarr, och Chicago blues är vad den blev när den flyttade norrut, hittade ett band och fick ström.",
        sections: [
          {
            heading: "Samma människor, en ny stad",
            body: "Under första hälften av 1900-talet lämnade hundratusentals afroamerikaner Södern för att få arbete i städerna i norr. Muddy Waters kom till Chicago från Mississippi 1943. Han hade låtarna och sliden med sig, men i en högljudd bar hör ingen en akustisk gitarr. Så han spelade elektriskt.",
          },
          {
            heading: "Hör skillnaden",
            body: "I delta blues är det sångaren som äger tiden. Gitarren är både bas, rytm och svar, och en takt kan vara lite längre om raden behöver det. I Chicago blues håller bas och trummor takten, pianot fyller på, och munspelet går genom en förstärkare tills det nästan låter som en saxofon. Det finns mindre plats för en ensam människas infall, och mycket mer kraft.",
          },
          {
            heading: "Prova det här",
            body: "Spela Robert Johnson först och Muddy Waters direkt efter. Lyssna på gitarrfigurerna. Mycket av det är samma musik.",
          },
        ],
      },
      de: {
        title: "Delta Blues und Chicago Blues: Was ist der Unterschied?",
        description: "Delta Blues ist eine Stimme und eine akustische Gitarre. Chicago Blues ist dieselbe Musik mit Band und Strom. Die Unterschiede im Vergleich, mit Aufnahmen.",
        lead: "Kurz gesagt: Delta Blues ist ein Mensch mit einer akustischen Gitarre, und Chicago Blues ist das, was daraus wurde, als er nach Norden zog, eine Band fand und Strom bekam.",
        sections: [
          {
            heading: "Dieselben Menschen, eine neue Stadt",
            body: "In der ersten Hälfte des 20. Jahrhunderts verließen Hunderttausende Afroamerikaner den Süden, um in den Städten des Nordens Arbeit zu finden. Muddy Waters kam 1943 aus Mississippi nach Chicago. Die Songs und den Slide brachte er mit, aber in einer lauten Bar hört niemand eine akustische Gitarre. Also spielte er elektrisch.",
          },
          {
            heading: "Den Unterschied hören",
            body: "Im Delta Blues gehört die Zeit dem Sänger. Die Gitarre ist Bass, Rhythmus und Antwort zugleich, und ein Takt darf länger dauern, wenn die Zeile es braucht. Im Chicago Blues halten Bass und Schlagzeug das Tempo, das Klavier füllt auf, und die Mundharmonika läuft durch einen Verstärker, bis sie fast wie ein Saxofon klingt. Da ist weniger Platz für die Einfälle eines Einzelnen und viel mehr Wucht.",
          },
          {
            heading: "Probier das",
            body: "Spiel zuerst Robert Johnson und direkt danach Muddy Waters. Achte auf die Gitarrenfiguren. Vieles davon ist dieselbe Musik.",
          },
        ],
      },
      pl: {
        title: "Delta blues i Chicago blues: czym się różnią?",
        description: "Delta blues to jeden głos i jedna gitara akustyczna. Chicago blues to ta sama muzyka z zespołem i prądem. Różnice obok siebie, z nagraniami.",
        lead: "W skrócie: delta blues to jeden człowiek z gitarą akustyczną, a Chicago blues to to, czym się stał, gdy przeniósł się na północ, znalazł zespół i dostał prąd.",
        sections: [
          {
            heading: "Ci sami ludzie, nowe miasto",
            body: "W pierwszej połowie XX wieku setki tysięcy Afroamerykanów opuściły Południe, by znaleźć pracę w miastach Północy. Muddy Waters przyjechał z Missisipi do Chicago w 1943 roku. Przywiózł ze sobą utwory i slide, ale w głośnym barze gitary akustycznej nikt nie słyszy. Zagrał więc na elektrycznej.",
          },
          {
            heading: "Usłysz różnicę",
            body: "W delta bluesie czas należy do śpiewaka. Gitara jest naraz basem, rytmem i odpowiedzią, a takt może potrwać dłużej, jeśli wers tego potrzebuje. W Chicago bluesie tempo trzymają bas i perkusja, fortepian dopełnia, a harmonijka idzie przez wzmacniacz, aż brzmi prawie jak saksofon. Mniej tu miejsca na kaprysy jednego człowieka, a dużo więcej siły.",
          },
          {
            heading: "Spróbuj",
            body: "Włącz najpierw Roberta Johnsona, a zaraz po nim Muddy'ego Watersa. Posłuchaj figur gitarowych. W dużej części to ta sama muzyka.",
          },
        ],
      },
    },
    styles: ["delta", "chicago"],
    examples: [
      { artist: "Robert Johnson", slug: "robert-johnson", song: "Hellhound on My Trail", id: "mLOhPKf8IsU" },
      { artist: "Muddy Waters", slug: "muddy-waters", song: "Hoochie Coochie Man (1954)", id: "TIxFr2HMx6Y" },
      { artist: "Little Walter", slug: "little-walter", song: "Juke (1952)", id: "kWLQSplVP3Y" },
    ],
    sources: [
      { name: "Carnegie Hall, Rural/Folk Blues", url: "https://timeline.carnegiehall.org/genres/rural-folk-blues" },
      { name: "Carnegie Hall, Urban Blues", url: "https://timeline.carnegiehall.org/genres/urban-blues" },
      { name: "National Park Service, Muddy Waters", url: "https://www.nps.gov/locations/lowermsdeltaregion/muddy-waters.htm" },
      { name: "Wikipedia, Chicago blues", url: "https://en.wikipedia.org/wiki/Chicago_blues" },
    ],
  },
  {
    slug: "chicago-blues-vs-texas-blues",
    image: IMG.amp,
    text: {
      en: {
        title: "Chicago Blues vs Texas Blues: What Is the Difference?",
        description: "Chicago blues is a band pushing together. Texas blues puts the guitar out front and swings. The differences, side by side, with recordings.",
        lead: "The short answer: in Chicago the whole band pushes, with the harmonica in the thick of it. In Texas the band swings and the guitar steps forward and tells the story.",
        sections: [
          {
            heading: "Two different roots",
            body: "Chicago blues came up from the Mississippi Delta and got louder. Texas blues had Blind Lemon Jefferson, who played on the streets of Dallas in the 1920s with a loose, inventive guitar. T-Bone Walker carried that into the electric age, with jazz and swing in his fingers, and recorded his best-known music in Los Angeles in the 1940s.",
          },
          {
            heading: "Hear the difference",
            body: "In a Chicago recording, listen to how riffs, piano and harmonica lie close together. In a Texas recording, listen to the air around the guitar: long lines, one note at a time, often with horns behind. The Chicago shuffle digs in, the Texas shuffle rolls.",
          },
          {
            heading: "The man in between",
            body: "Freddie King was born in Texas and moved to Chicago as a teenager. He took in both, and you can hear it in Hide Away. Later Stevie Ray Vaughan did the same from the other end.",
          },
        ],
      },
      no: {
        title: "Chicago blues og Texas blues: Hva er forskjellen?",
        description: "Chicago blues er et band som skyver sammen. Texas blues setter gitaren fremst og svinger. Forskjellene side om side, med opptak.",
        lead: "Kort svar: I Chicago skyver hele bandet, med munnspillet midt i trengselen. I Texas svinger bandet, og gitaren går et skritt fram og forteller.",
        sections: [
          {
            heading: "To ulike røtter",
            body: "Chicago blues kom opp fra Mississippi-deltaet og ble høyere. Texas blues hadde Blind Lemon Jefferson, som spilte på gatene i Dallas på 1920-tallet med en løs og oppfinnsom gitar. T-Bone Walker tok det med seg inn i den elektriske tiden, med jazz og swing i fingrene, og spilte inn sin mest kjente musikk i Los Angeles på 1940-tallet.",
          },
          {
            heading: "Hør forskjellen",
            body: "På et opptak fra Chicago: Hør hvordan riff, piano og munnspill ligger tett sammen. På et opptak fra Texas: Hør lufta rundt gitaren, lange linjer, én tone om gangen, ofte med blåsere bak. Shuffelen i Chicago graver seg ned, shuffelen i Texas ruller.",
          },
          {
            heading: "Han midt imellom",
            body: "Freddie King ble født i Texas og flyttet til Chicago som tenåring. Han tok med seg begge deler, og det hører du i Hide Away. Senere gjorde Stevie Ray Vaughan det samme fra den andre kanten.",
          },
        ],
      },
      sv: {
        title: "Chicago blues och Texas blues: Vad är skillnaden?",
        description: "Chicago blues är ett band som trycker på tillsammans. Texas blues sätter gitarren längst fram och svänger. Skillnaderna sida vid sida, med inspelningar.",
        lead: "Kort svar: I Chicago trycker hela bandet på, med munspelet mitt i trängseln. I Texas svänger bandet, och gitarren tar ett steg fram och berättar.",
        sections: [
          {
            heading: "Två olika rötter",
            body: "Chicago blues kom upp från Mississippideltat och blev högre. Texas blues hade Blind Lemon Jefferson, som spelade på gatorna i Dallas på 1920-talet med en lös och uppfinningsrik gitarr. T-Bone Walker tog det med sig in i den elektriska tiden, med jazz och swing i fingrarna, och spelade in sin mest kända musik i Los Angeles på 1940-talet.",
          },
          {
            heading: "Hör skillnaden",
            body: "På en inspelning från Chicago: hör hur riff, piano och munspel ligger tätt ihop. På en inspelning från Texas: hör luften runt gitarren, långa linjer, en ton i taget, ofta med blås bakom. Shufflen i Chicago gräver ner sig, shufflen i Texas rullar.",
          },
          {
            heading: "Han mitt emellan",
            body: "Freddie King föddes i Texas och flyttade till Chicago som tonåring. Han tog med sig båda delarna, och det hör du i Hide Away. Senare gjorde Stevie Ray Vaughan samma sak från andra hållet.",
          },
        ],
      },
      de: {
        title: "Chicago Blues und Texas Blues: Was ist der Unterschied?",
        description: "Chicago Blues ist eine Band, die gemeinsam schiebt. Texas Blues stellt die Gitarre nach vorn und swingt. Die Unterschiede im Vergleich, mit Aufnahmen.",
        lead: "Kurz gesagt: In Chicago schiebt die ganze Band, mit der Mundharmonika mitten im Gedränge. In Texas swingt die Band, und die Gitarre tritt vor und erzählt.",
        sections: [
          {
            heading: "Zwei verschiedene Wurzeln",
            body: "Der Chicago Blues kam aus dem Mississippi-Delta und wurde lauter. Der Texas Blues hatte Blind Lemon Jefferson, der in den 1920er-Jahren mit freiem, einfallsreichem Gitarrenspiel auf den Straßen von Dallas auftrat. T-Bone Walker nahm das mit ins elektrische Zeitalter, Jazz und Swing in den Fingern, und spielte seine bekannteste Musik in den 1940er-Jahren in Los Angeles ein.",
          },
          {
            heading: "Den Unterschied hören",
            body: "Bei einer Aufnahme aus Chicago: Hör, wie dicht Riffs, Klavier und Mundharmonika beieinanderliegen. Bei einer Aufnahme aus Texas: Hör die Luft um die Gitarre, lange Linien, Ton für Ton, oft mit Bläsern dahinter. Der Shuffle aus Chicago gräbt sich ein, der aus Texas rollt.",
          },
          {
            heading: "Der Mann dazwischen",
            body: "Freddie King wurde in Texas geboren und zog als Teenager nach Chicago. Er nahm beides auf, und das hört man in Hide Away. Später tat Stevie Ray Vaughan dasselbe von der anderen Seite her.",
          },
        ],
      },
      pl: {
        title: "Chicago blues i Texas blues: czym się różnią?",
        description: "Chicago blues to zespół, który prze naprzód razem. Texas blues wysuwa gitarę na przód i swinguje. Różnice obok siebie, z nagraniami.",
        lead: "W skrócie: w Chicago prze cały zespół, z harmonijką w samym środku tłoku. W Teksasie zespół swinguje, a gitara robi krok do przodu i opowiada.",
        sections: [
          {
            heading: "Dwa różne korzenie",
            body: "Chicago blues przyszedł z Delty Missisipi i zrobił się głośniejszy. Texas blues miał Blind Lemona Jeffersona, który w latach 20. XX wieku grał na ulicach Dallas swobodnie i pomysłowo. T-Bone Walker przeniósł to w epokę elektryczną, z jazzem i swingiem w palcach, a swoją najbardziej znaną muzykę nagrał w Los Angeles w latach 40.",
          },
          {
            heading: "Usłysz różnicę",
            body: "W nagraniu z Chicago posłuchaj, jak ciasno leżą obok siebie riffy, fortepian i harmonijka. W nagraniu z Teksasu posłuchaj powietrza wokół gitary: długie linie, dźwięk po dźwięku, często z dęciakami w tle. Shuffle z Chicago wgryza się w ziemię, shuffle z Teksasu się toczy.",
          },
          {
            heading: "Człowiek pośrodku",
            body: "Freddie King urodził się w Teksasie, a jako nastolatek przeniósł się do Chicago. Wziął jedno i drugie, co słychać w Hide Away. Później Stevie Ray Vaughan zrobił to samo z drugiej strony.",
          },
        ],
      },
    },
    styles: ["chicago", "texas"],
    examples: [
      { artist: "Howlin' Wolf", slug: "howlin-wolf", song: "Smokestack Lightning", id: "RZS5OoKFdME" },
      { artist: "T-Bone Walker", slug: "t-bone-walker", song: "Call It Stormy Monday (1947)", id: "HvgJgsacoQ8" },
      { artist: "Freddie King", slug: "freddie-king", song: "Hide Away", id: "-6JOEx44ZvI" },
      { artist: "Stevie Ray Vaughan", slug: "stevie-ray-vaughan", song: "Texas Flood (live, Austin)", id: "evjMjpd4PNM" },
    ],
    sources: [
      { name: "Carnegie Hall, Urban Blues", url: "https://timeline.carnegiehall.org/genres/urban-blues" },
      { name: "PBS The Blues, Texas", url: "https://www.pbs.org/theblues/roadtrip/loui-texsongs.html" },
      { name: "Wikipedia, Texas blues", url: "https://en.wikipedia.org/wiki/Texas_blues" },
      { name: "Wikipedia, Chicago blues", url: "https://en.wikipedia.org/wiki/Chicago_blues" },
    ],
  },
  {
    slug: "bb-king-vs-albert-king-vs-freddie-king",
    image: IMG.bbKing,
    text: {
      en: {
        title: "B.B. King vs Albert King vs Freddie King: The Three Kings Compared",
        seoTitle: "B.B. King vs Albert King vs Freddie King Compared",
        description: "Three Kings, no relation. How B.B., Albert and Freddie King differ in guitar, touch and sound, and which recording to begin with.",
        lead: "They shared a surname and nothing else by blood. But between them, B.B., Albert and Freddie King laid down most of what an electric blues guitarist still practises.",
        sections: [
          {
            heading: "B.B. King: the one who sings",
            body: "B.B. leaves room. He sings a line, lets Lucille answer, and never does both at once. His vibrato comes from a hand that flutters like a butterfly, and he often says more with one note than others do with ten.",
          },
          {
            heading: "Albert King: the one who bends",
            body: "Albert was left-handed and played a right-handed guitar upside down, a Flying V tuned low. He pulled the strings down towards the floor and plucked them with his thumb. That is why his bends are so wide, and so hard to copy. Born Under a Bad Sign, from 1967, is the place to begin.",
          },
          {
            heading: "Freddie King: the one who attacks",
            body: "Freddie had a plastic pick on his thumb and a metal one on his index finger, and you hear it: every note has an edge. Born in Texas and raised partly in Chicago, he had the swing of the one and the push of the other. His instrumental Hide Away was a hit in 1961.",
          },
        ],
      },
      no: {
        title: "B.B. King, Albert King og Freddie King: de tre kongene sammenlignet",
        seoTitle: "B.B. King, Albert King og Freddie King sammenlignet",
        description: "Tre konger som ikke var i slekt. Slik skiller B.B., Albert og Freddie King seg i gitar, anslag og lyd, og her er opptakene å begynne med.",
        lead: "De delte etternavn, men ikke blod. Til sammen la B.B., Albert og Freddie King likevel grunnen for det meste en elektrisk bluesgitarist fortsatt øver på.",
        sections: [
          {
            heading: "B.B. King: han som synger",
            body: "B.B. gir plass. Han synger en linje, lar Lucille svare, og gjør aldri begge deler samtidig. Vibratoen kommer fra en hånd som flagrer som en sommerfugl, og han sier ofte mer med én tone enn andre gjør med ti.",
          },
          {
            heading: "Albert King: han som bender",
            body: "Albert var venstrehendt og spilte en høyregitar opp ned, en Flying V stemt lavt. Han dro strengene ned mot gulvet og spilte med tommelen. Derfor er bendene hans så store, og så vanskelige å herme. Born Under a Bad Sign fra 1967 er stedet å begynne.",
          },
          {
            heading: "Freddie King: han som går på",
            body: "Freddie hadde plastplekter på tommelen og et av metall på pekefingeren, og det hører du: Hver tone har en kant. Han var født i Texas og vokste delvis opp i Chicago, og hadde svingen fra det ene stedet og trøkket fra det andre. Instrumentallåta Hide Away ble en hit i 1961.",
          },
        ],
      },
      sv: {
        title: "B.B. King, Albert King och Freddie King: de tre kungarna jämförda",
        seoTitle: "B.B. King, Albert King och Freddie King jämförda",
        description: "Tre kungar som inte var släkt. Så skiljer sig B.B., Albert och Freddie King åt i gitarr, anslag och ljud, och här är inspelningarna att börja med.",
        lead: "De delade efternamn men inte blod. Tillsammans lade B.B., Albert och Freddie King ändå grunden för det mesta som en elektrisk bluesgitarrist fortfarande övar på.",
        sections: [
          {
            heading: "B.B. King: han som sjunger",
            body: "B.B. ger plats. Han sjunger en rad, låter Lucille svara och gör aldrig båda sakerna samtidigt. Vibratot kommer från en hand som fladdrar som en fjäril, och han säger ofta mer med en ton än andra gör med tio.",
          },
          {
            heading: "Albert King: han som bänder",
            body: "Albert var vänsterhänt och spelade en högergitarr upp och ner, en Flying V stämd lågt. Han drog strängarna ner mot golvet och spelade med tummen. Därför är hans bends så stora, och så svåra att härma. Born Under a Bad Sign från 1967 är stället att börja på.",
          },
          {
            heading: "Freddie King: han som går på",
            body: "Freddie hade ett plektrum av plast på tummen och ett av metall på pekfingret, och det hörs: varje ton har en kant. Han föddes i Texas och växte delvis upp i Chicago, och hade svänget från det ena stället och trycket från det andra. Instrumentallåten Hide Away blev en hit 1961.",
          },
        ],
      },
      de: {
        title: "B.B. King, Albert King und Freddie King: die drei Kings im Vergleich",
        seoTitle: "B.B. King, Albert King und Freddie King im Vergleich",
        description: "Drei Kings, nicht verwandt. Wie sich B.B., Albert und Freddie King in Gitarre, Anschlag und Klang unterscheiden und womit man anfängt.",
        lead: "Sie teilten den Nachnamen, aber kein Blut. Und doch haben B.B., Albert und Freddie King gemeinsam das meiste von dem gelegt, was elektrische Bluesgitarristen bis heute üben.",
        sections: [
          {
            heading: "B.B. King: der, der singt",
            body: "B.B. lässt Raum. Er singt eine Zeile, lässt Lucille antworten und tut nie beides zugleich. Sein Vibrato kommt aus einer Hand, die flattert wie ein Schmetterling, und oft sagt er mit einem Ton mehr als andere mit zehn.",
          },
          {
            heading: "Albert King: der, der zieht",
            body: "Albert war Linkshänder und spielte eine Rechtshändergitarre verkehrt herum, eine tief gestimmte Flying V. Er zog die Saiten nach unten zum Boden und schlug sie mit dem Daumen an. Deshalb sind seine Bendings so weit und so schwer nachzuahmen. Born Under a Bad Sign von 1967 ist der richtige Anfang.",
          },
          {
            heading: "Freddie King: der, der angreift",
            body: "Freddie trug ein Plektrum aus Plastik am Daumen und eines aus Metall am Zeigefinger, und das hört man: Jeder Ton hat eine Kante. In Texas geboren und teils in Chicago aufgewachsen, hatte er den Swing des einen Ortes und den Druck des anderen. Sein Instrumental Hide Away wurde 1961 ein Hit.",
          },
        ],
      },
      pl: {
        title: "B.B. King, Albert King i Freddie King: porównanie trzech królów",
        seoTitle: "B.B. King, Albert King i Freddie King: porównanie",
        description: "Trzech Kingów, którzy nie byli rodziną. Czym różnią się B.B., Albert i Freddie King: gitara, atak, brzmienie i nagrania na początek.",
        lead: "Łączyło ich nazwisko, nie krew. A jednak to B.B., Albert i Freddie King wspólnie stworzyli większość tego, co gitarzysta elektrycznego bluesa ćwiczy do dziś.",
        sections: [
          {
            heading: "B.B. King: ten, który śpiewa",
            body: "B.B. zostawia miejsce. Śpiewa wers, pozwala odpowiedzieć Lucille i nigdy nie robi obu rzeczy naraz. Jego vibrato bierze się z dłoni, która trzepocze jak motyl, a jednym dźwiękiem mówi często więcej niż inni dziesięcioma.",
          },
          {
            heading: "Albert King: ten, który podciąga",
            body: "Albert był leworęczny i grał na odwróconej gitarze dla praworęcznych, nisko nastrojonym Flying V. Ciągnął struny w dół, ku podłodze, i szarpał je kciukiem. Dlatego jego podciągnięcia są tak szerokie i tak trudno je naśladować. Zacznij od Born Under a Bad Sign z 1967 roku.",
          },
          {
            heading: "Freddie King: ten, który atakuje",
            body: "Freddie nosił plastikowy pazurek na kciuku i metalowy na palcu wskazującym, i to słychać: każdy dźwięk ma krawędź. Urodzony w Teksasie, dorastał częściowo w Chicago i miał swing jednego miejsca, a siłę drugiego. Jego instrumentalny Hide Away był przebojem w 1961 roku.",
          },
        ],
      },
    },
    table: {
      columns: ["B.B. King", "Albert King", "Freddie King"],
      rows: [
        { label: { en: "Lived", no: "Levde", sv: "Levde", de: "Lebte", pl: "Życie" }, cells: ["1925–2015", "1923–1992", "1934–1976"] },
        { label: { en: "Guitar", no: "Gitar", sv: "Gitarr", de: "Gitarre", pl: "Gitara" }, cells: ["Gibson ES-355 «Lucille»", "Gibson Flying V", "Gibson ES-345"] },
        { label: { en: "Right hand", no: "Anslag", sv: "Anslag", de: "Anschlag", pl: "Atak" }, cells: [{ en: "Plectrum", no: "Plekter", sv: "Plektrum", de: "Plektrum", pl: "Kostka" }, { en: "Thumb", no: "Tommel", sv: "Tumme", de: "Daumen", pl: "Kciuk" }, { en: "Thumb pick and metal finger pick", no: "Tommelplekter og fingerplekter i metall", sv: "Tumplektrum och fingerplektrum av metall", de: "Daumenplektrum und Fingerplektrum aus Metall", pl: "Pazurek na kciuk i metalowy na palec" }] },
        { label: { en: "Known by", no: "Kjennes på", sv: "Känns igen på", de: "Erkennbar an", pl: "Poznasz po" }, cells: [{ en: "Few notes, fluttering vibrato", no: "Få toner, flagrende vibrato", sv: "Få toner, fladdrande vibrato", de: "Wenige Töne, flatterndes Vibrato", pl: "Mało dźwięków, trzepoczące vibrato" }, { en: "Huge bends, low tuning", no: "Enorme bends, lav stemming", sv: "Enorma bends, låg stämning", de: "Riesige Bendings, tiefe Stimmung", pl: "Ogromne podciągnięcia, niski strój" }, { en: "Hard attack, drive", no: "Hardt anslag, driv", sv: "Hårt anslag, driv", de: "Harter Anschlag, Druck", pl: "Mocny atak, napęd" }] },
        { label: { en: "Begin with", no: "Begynn med", sv: "Börja med", de: "Fang an mit", pl: "Zacznij od" }, cells: ["The Thrill Is Gone (1969)", "Born Under a Bad Sign (1967)", "Hide Away (1961)"] },
      ],
    },
    examples: [
      { artist: "B.B. King", slug: "bb-king", song: "The Thrill Is Gone (1969)", id: "oica5jG7FpU" },
      { artist: "Freddie King", slug: "freddie-king", song: "Hide Away", id: "-6JOEx44ZvI" },
    ],
    artists: [{ name: "Albert King", slug: "albert-king" }],
    sources: [
      { name: "Premier Guitar, The Three Kings of the Blues", url: "https://www.premierguitar.com/lessons/blues/the-three-kings-of-the-blues" },
      { name: "All About Blues Music, The Three Kings", url: "https://www.allaboutbluesmusic.com/the-three-kings" },
      { name: "Wikipedia, Albert King", url: "https://en.wikipedia.org/wiki/Albert_King" },
      { name: "Wikipedia, Freddie King", url: "https://en.wikipedia.org/wiki/Freddie_King" },
    ],
  },
];
