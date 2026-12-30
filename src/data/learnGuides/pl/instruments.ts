import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Sześć instrumentów zbudowało brzmienie bluesa. Potrzebujesz jednego i wcale nie musi być drogi. Tu sprawdzisz, co który robi, ile kosztuje przyzwoity pierwszy egzemplarz i na co uważać.",
  sections: [
    {
      heading: "Który jest twój?",
      blocks: [
        "Idź za dźwiękiem, którego ciągle szukasz uchem. Kiedy gra bluesowa płyta, śledzisz gitarę wokalisty, harmonijkę, która płacze za głosem, czy bas, który czujesz w brzuchu? Ta odpowiedź jest warta więcej niż każdy test. Na instrumencie, który kochasz, będziesz grać. Ten rozsądny będzie stał w kącie.",
        {
          table: {
            columns: ["Instrument", "Przyzwoity start kosztuje", "Pierwsza melodia po", "Sąsiedzi"],
            rows: [
              ["[Harmonijka](#harmonica)", "bardzo mało", "kilku dniach", "Raczej zadowoleni"],
              [
                "[Gitara akustyczna](#acoustic-guitar)",
                "sporo więcej",
                "kilku tygodniach",
                "Zadowoleni",
              ],
              [
                "[Gitara elektryczna](#electric-guitar)",
                "sporo więcej, z małym wzmacniaczem",
                "kilku tygodniach",
                "Cisza, bo słuchawki",
              ],
              [
                "[Bas](#bass)",
                "sporo więcej, z małym wzmacniaczem",
                "kilku tygodniach",
                "Cisza, bo słuchawki",
              ],
              [
                "[Pianino](#piano-and-organ)",
                "sporo więcej, cyfrowe",
                "kilku tygodniach",
                "Cisza, bo słuchawki",
              ],
              [
                "[Perkusja](#drums)",
                "sporo więcej",
                "kilku tygodniach",
                "Zestaw elektroniczny albo szczera rozmowa",
              ],
            ],
          },
        },
        "To wszystko działa, kiedy masz 12 lat, i działa, kiedy masz 80. Zmienia się rozmiar instrumentu, grubość strun i to, ile siedzisz za jednym razem. Więcej o tym piszemy w poradniku [Niedrogie instrumenty bluesowe w każdym wieku](/learn/instruments/affordable-blues-instruments).",
      ],
    },
    {
      id: "acoustic-guitar",
      heading: "Gitara akustyczna i rezonator",
      blocks: [
        "Tu mieszka blues z Delty, ten ze starych płyt: jeden głos, jedna gitara i kciuk, który nigdy nie staje. [Charley Patton](artist:charley-patton) i [Robert Johnson](artist:robert-johnson) robili to na zwykłych drewnianych gitarach. Pod koniec lat 20. pojawił się rezonator, gitara z metalowym stożkiem w środku, zbudowana po to, żeby było ją słychać w głośnej sali, zanim ktokolwiek miał wzmacniacz. [Son House](artist:son-house), [Bukka White](artist:bukka-white) i [Tampa Red](artist:tampa-red) sprawili, że to metaliczne szczekanie stało się częścią bluesa.",
        "Dlaczego pasuje do bluesa: cały zespół to ty. Kciuk jest basem i perkusją, palce odpowiadają wokaliście. Żadnego kabla, żadnego wzmacniacza.",
        {
          gear: [
            {
              id: "yamaha-f370",
              text: "Uczciwa drewniana gitara, która trzyma strój. Wystarczy na cały nasz kurs.",
            },
            {
              id: "yamaha-fg800",
              text: "Lity świerkowy wierzch, więc ma więcej tonu do oddania i z każdym rokiem grania brzmi lepiej.",
            },
            {
              id: "gretsch-honey-dipper",
              text: "Rezonator z metalowym korpusem i okrągłym gryfem. Głośny, jasny i bezczelny, w najlepszym sensie.",
            },
          ],
        },
        {
          list: [
            "**Zwróć uwagę na:** struny na tyle nisko, żeby dało się je docisnąć bez bólu, zwłaszcza na pierwszym progu.",
            "**Częsty błąd:** zakup rezonatora z kwadratowym gryfem. Taki leży płasko na kolanach i nie da się go trzymać jak zwykłej gitary.",
            "**Rada przy zakupie:** najpierw zapłać lutnikowi za regulację, a dopiero potem dopłacaj do gitary.",
          ],
        },
        "Czytaj dalej: [Rezonator czy gitara elektryczna do bluesa z Delty?](/learn/instruments/resonator-vs-electric-guitar-for-delta-blues)",
      ],
    },
    {
      id: "electric-guitar",
      heading: "Gitara elektryczna",
      blocks: [
        "Kiedy ludzie ruszyli z Missisipi na północ, kluby w Chicago okazały się głośniejsze niż ganki w domu. [Muddy Waters](artist:muddy-waters) wpiął kabel, [T-Bone Walker](artist:t-bone-walker) już wcześniej pokazał, ile może powiedzieć solo na jednej strunie, a u [B.B. Kinga](artist:bb-king) jedna podciągnięta nuta robiła za dziesięć.",
        "Dlaczego pasuje do bluesa: cienkie struny łatwo podciągnąć, dźwięki wiszą w powietrzu, a ty możesz szeptać. Dla obolałych opuszków jest też łaskawsza niż akustyk.",
        {
          gear: [
            {
              id: "knoxville-electric",
              text: "Prosta gitara w stylu Telecastera z dwoma singlami. Dużo gitary za te pieniądze. Zostaw trochę na mały wzmacniacz.",
            },
            {
              id: "yamaha-pacifica-112",
              text: "Dobrze zrobiona, wygodna, daje i jasne, i tłuste bluesowe brzmienia.",
            },
            {
              id: "epiphone-es335",
              text: "Kształt semi-hollow, z którego znamy B.B. Kinga i Freddiego Kinga. Duży korpus, ciepły głos.",
            },
          ],
        },
        {
          list: [
            "**Zwróć uwagę na:** gryf, który dobrze leży w dłoni. Kolor jest na drugim miejscu, choć na gitarze, na którą lubisz patrzeć, gra się częściej.",
            "**Częsty błąd:** duży wzmacniacz w małej sypialni. W domu od pięciu do dwudziestu watów wystarczy aż nadto.",
            "**Rada przy zakupie:** mały wzmacniacz, na przykład [Boss Katana Mini](gear:boss-katana-mini), należy do najtańszych i działa na baterie.",
          ],
        },
        "Czytaj dalej: [Najlepsza gitara bluesowa dla początkujących](/learn/instruments/best-blues-guitar-for-beginners)",
      ],
    },
    {
      id: "harmonica",
      heading: "Harmonijka",
      blocks: [
        "Harmonijka była tania, twarda i mieściła się w kieszeni, więc szła wszędzie tam, gdzie szedł blues. Ta mała, diatoniczna, z dziesięcioma kanałami, powstała do ludowych melodii. Bluesmani odkryli, że jeśli zagrać na niej w „złej” tonacji i ściągać dźwięki w dół ustami, to ona płacze. [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) przez nią gadał, a [Little Walter](artist:little-walter) obejmował ją dłońmi razem z mikrofonem i kazał jej ryczeć.",
        "Dlaczego pasuje do bluesa: ty przez nią oddychasz. Nic w zespole nie jest tak blisko głosu.",
        {
          gear: [
            {
              id: "hohner-special-20-a",
              text: "Szczelna, łatwa w graniu i miła dla ust. Do naszego kursu kup ją w tonacji A.",
            },
            {
              id: "seydel-session-steel",
              text: "Stroiki ze stali nierdzewnej, które długo wytrzymują nawet mocne granie.",
            },
            {
              id: "hohner-crossover-a",
              text: "Marine Band z lakierowanym grzebieniem z bambusa. Szybko odpowiada i lubi bendy.",
            },
          ],
        },
        {
          list: [
            "**Zwróć uwagę na:** harmonijkę diatoniczną z dziesięcioma kanałami, w tej tonacji durowej, której potrzebujesz. Nie tremolo i nie chromatyczną.",
            "**Częsty błąd:** zestaw dwunastu tonacji w cenie dwóch dobrych harmonijek. Na nieszczelnej bending jest prawie niemożliwy, a ty pomyślisz, że to twoja wina.",
            "**Rada przy zakupie:** najpierw jedna dobra. Druga tonacja przyjdzie, kiedy zagrasz z innymi.",
          ],
        },
        "Czytaj dalej: [Jak wybrać harmonijkę do bluesa](/learn/instruments/how-to-choose-a-blues-harmonica)",
      ],
    },
    {
      id: "bass",
      heading: "Bas",
      blocks: [
        "[Willie Dixon](artist:willie-dixon) stał w Chicago za kontrabasem i przy okazji napisał pół bluesowego śpiewnika. W latach 50. pałeczkę przejął bas elektryczny, ale robota została ta sama: iść od akordu do akordu tak, żeby wszyscy inni wiedzieli, gdzie jest dom.",
        "Dlaczego pasuje do bluesa: forma 12-bar wciąż wraca, więc jedna dobra linia basu niesie cały utwór. A basistów wiecznie brakuje. Naucz się dziesięciu numerów, a telefon sam zadzwoni.",
        {
          gear: [
            {
              id: "la-select-bass",
              text: "Prosty bas w stylu Precision. Jeden przetwornik, dwie gałki, trudno coś zepsuć.",
            },
            {
              id: "squier-affinity-pj",
              text: "Drugi przetwornik przy mostku daje ci jaśniejsze brzmienie do wyboru.",
            },
            {
              id: "fender-player-ii-p",
              text: "Oryginał, dla tych, którzy wiedzą, że bas zostaje na dobre.",
            },
          ],
        },
        {
          list: [
            "**Zwróć uwagę na:** wagę, którą zniesiesz przez dwie godziny. Przymierz na stojąco, z paskiem.",
            "**Częsty błąd:** głośne granie na basie przez wzmacniacz gitarowy. Głośnik może tego nie przeżyć. Użyj słuchawek albo wzmacniacza basowego.",
            "**Rada przy zakupie:** mniejszym dłoniom służy bas short scale, z menzurą około 76 cm zamiast 86.",
          ],
        },
        "Chcesz więcej? [Naucz się bluesowego basu](/learn/play/blues-bass) prowadzi od pierwszego dźwięku, a [przewodnik po basach i wzmacniaczach](/learn/instruments/blues-bass-and-amp-guide) omawia kontrabas, regulację i wszystkie ustawienia.",
      ],
    },
    {
      id: "drums",
      heading: "Perkusja",
      blocks: [
        "Fred Below grał na bębnach na wielu wielkich płytach z Chicago z lat 50. i swingował przy tym jak perkusista jazzowy. Na tym polega sekret bluesowego shuffle: on się toczy, nie maszeruje.",
        "Dlaczego pasuje do bluesa: potrzebujesz niewielu bębnów i dużo słuchania. Stopa, werbel, hi-hat i jeden talerz wystarczą na każdy numer podczas jamu.",
        {
          gear: [
            {
              id: "visiondrum-kit",
              text: "Zestaw elektroniczny z siatkowymi naciągami. Ty słyszysz bębny w słuchawkach, rodzina słyszy pukanie.",
            },
            {
              id: "bdk-20-drum-kit",
              text: "Kompletny zestaw akustyczny z talerzami i stołkiem. Dobry do sali prób. Najpierw wymień talerze.",
            },
            {
              id: "gretsch-catalina-jazz",
              text: "Małe bębny o okrągłym, dawnym brzmieniu. Cena dotyczy samych bębnów: statywy i talerze dokupujesz.",
            },
          ],
        },
        {
          list: [
            "**Zwróć uwagę na:** małą stopę, 18 albo 20 cali. Pasuje do bluesa, do małych scen i do małych samochodów.",
            "**Częsty błąd:** zapomnieć o podłodze. Pedały dudnią do sąsiada z dołu nawet przy zestawie elektronicznym, więc połóż pod spód grubą matę.",
            "**Rada przy zakupie:** noś ochronę słuchu od pierwszego dnia, bez względu na wiek. Słuch nie odrasta.",
          ],
        },
        "Chcesz więcej? [Naucz się bluesowej perkusji](/learn/play/blues-drums) zaczyna od pierwszego taktu, a [przewodnik po perkusji](/learn/instruments/blues-drum-kit-guide) pokazuje rozmiary, naciągi i strojenie.",
      ],
    },
    {
      id: "piano-and-organ",
      heading: "Pianino i organy",
      blocks: [
        "Zanim gitara wyszła na przód sceny, w knajpach barrelhouse pianino było często całą orkiestrą. [Otis Spann](artist:otis-spann) był kręgosłupem zespołu Muddy'ego Watersa, a [Dr. John](artist:dr-john) niósł dalej nowoorleański sposób toczenia palców po klawiszach. Organy Hammonda przyszły z kościoła i zostały na wolne numery.",
        "Dlaczego pasuje do bluesa: lewa ręka to zespół, prawa to wokalista. A dźwięki stroją, zanim usiądziesz.",
        {
          gear: [
            {
              id: "casio-cdp-s110",
              text: "88 klawiszy z mechaniką młoteczkową w smukłej obudowie. Wszystko, czego trzeba na pierwsze lata.",
            },
            { id: "roland-fp-10", text: "Krok wyżej, jeśli chodzi o to, co czujesz pod palcami." },
            {
              id: "roland-fp-40",
              text: "Lepsze głośniki i więcej brzmień, do domu i na małe sceny.",
            },
          ],
        },
        {
          list: [
            "**Zwróć uwagę na:** 88 ważonych klawiszy. Lekkie, zabawkowe klawisze uczą palce złej siły.",
            "**Częsty błąd:** płacenie za 500 brzmień. Potrzebujesz jednego dobrego pianina i może kiedyś jednych dobrych organów.",
            "**Rada przy zakupie:** stare pianina ludzie często oddają za darmo. Zapłać stroicielowi, żeby zajrzał do środka, zanim zapłacisz komuś za wniesienie.",
          ],
        },
        "Chcesz więcej? [Naucz się bluesowego pianina i organów](/learn/play/blues-piano-and-organ) zaczyna od zera, a [przewodnik po pianinach, organach i keyboardach](/learn/instruments/blues-piano-organ-keyboard-guide) pomoże ci wybrać.",
      ],
    },
    {
      heading: "Dokąd teraz?",
      blocks: [
        "Kiedy instrument jest już w twoich rękach, nasze darmowe kursy [gitary](/learn/play/guitar) i [harmonijki](/learn/play/harmonica) zaczynają od zera, a [Twoje pierwsze 12 tygodni](/learn/play/first-12-weeks) układa je w plan. Jeśli wolisz najpierw poczytać o starych Nationalach, Marine Bandach i tweedowych wzmacniaczach, ta opowieść czeka w [historii bluesowego sprzętu](/instruments), a producenci mają własną stronę w dziale [Sprzęt i marki](/learn/gear).",
      ],
    },
  ],
  faq: [
    {
      q: "Na którym bluesowym instrumencie najłatwiej się nauczyć?",
      a: "Harmonijka najszybciej brzmi jak blues i kosztuje najmniej, ale bending zajmuje miesiące. Bas to najkrótsza droga do zespołu. Gitara startuje wolniej, za to ma najwięcej nauczycieli, lekcji i piosenek.",
    },
    {
      q: "Jakie instrumenty są w zespole bluesowym?",
      a: "Zwykle śpiew, jedna lub dwie gitary, bas i perkusja. Harmonijka, pianino i organy też są częste, a w większych składach pojawiają się dęciaki. Na początek wystarczą dwie osoby.",
    },
    {
      q: "Ile wydać na pierwszy instrument?",
      a: "Niewiele, jeśli będzie to harmonijka znanej marki. Z gitar weź najtańszą od marki z dobrym nazwiskiem, a przy elektrycznej zostaw trochę na mały wzmacniacz. Poniżej tego instrumenty często trudno nastroić i trudno na nich grać, a to gorsze niż wysoka cena.",
    },
  ],
};

export default body;
