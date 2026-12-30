import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Pianino, organy czy jedno i drugie naraz? Ile klawiszy, jaki wzmacniacz i do czego służą te wszystkie suwaki? Tu znajdziesz wszystko, żeby dobrze kupić i ustawić prawdziwe bluesowe brzmienie.",
  sections: [
    {
      id: "choose",
      heading: "Na czym chcesz grać?",
      blocks: [
        {
          table: {
            columns: ["", "Pianino cyfrowe", "Organy lub „klon”", "Keyboard sceniczny"],
            rows: [
              ["Klawisze", "88, ciężkie, młoteczkowe", "61, lekkie, szybkie", "61 do 88, coś pośrodku"],
              ["Zalety", "Czucie pianina, ćwiczenie w domu", "Brzmienie Hammonda i Leslie", "Wszystko w jednym pudle na koncercie"],
              ["Wada", "Organowe sztuczki idą opornie", "Słabe do utworów fortepianowych", "Droższy, więcej menu"],
              ["Dla kogo", "Chcesz grać na pianinie", "Marzysz o B-3", "Grasz w zespole"],
            ],
          },
        },
        "Jeśli się wahasz, weź pianino cyfrowe. Palce przyzwyczajone do ciężkich klawiszy poradzą sobie z lekkimi. Odwrotnie boli.",
      ],
    },
    {
      id: "piano",
      heading: "Pianino do domu",
      blocks: [
        "Szukaj 88 ważonych klawiszy, wejścia na pedał i wyjścia na słuchawki. Liczba brzmień nie znaczy prawie nic. Będziesz używać trzech.",
        {
          gear: [
            { id: "casio-cdp-s110", text: "88 klawiszy młoteczkowych w smukłej obudowie. Wszystko, czego trzeba przez pierwsze lata." },
            { id: "roland-fp-10", text: "Krok wyżej, jeśli chodzi o czucie klawiszy pod palcami." },
            { id: "roland-fp-40", text: "Lepsze głośniki i więcej brzmień, do domu i na małe sceny." },
          ],
        },
        "**Masz stare pianino akustyczne?** Daj je stroić raz lub dwa razy w roku i trzymaj z dala od kaloryfera, zewnętrznej ściany i słońca. Lekko zużyte brzmienie nie jest w bluesie wadą. To cecha.",
      ],
    },
    {
      id: "organ",
      heading: "Brzmienie organów",
      blocks: [
        { photo: "hammond-b3", caption: "Hammond B-3 z 1958 roku w muzeum instrumentów w Phoenix. Taki waży dobrze ponad sto kilogramów. Dlatego istnieją „klony”." },
        "Hammond budował B-3 od 1955 do 1974 roku. W środku 96 małych metalowych kółek kręci się przed magnesami, a drawbary je mieszają. Obok stoi Leslie, kolumna, w której dźwięk dosłownie chodzi w kółko. Dziś dostaniesz to w czymś, co weźmiesz pod pachę.",
        {
          gear: [
            { id: "yamaha-reface-yc", text: "37 małych klawiszy, dziewięć drawbarów, efekt obrotowego głośnika i wbudowane głośniki. Działa na baterie. Zabawka, która nie jest zabawką." },
            { id: "nord-electro-7-61", text: "Organy z prawdziwymi drawbarami, pianino i inne brzmienia w jednej lekkiej skrzynce. Dla tych, którzy grają koncerty." },
            { id: "crumar-mojo", text: "Zbudowany jak prawdziwe organy z kołami tonowymi, z organowymi klawiszami i drawbarami. Tylko dziewięć kilogramów." },
          ],
        },
      ],
    },
    {
      id: "drawbars",
      heading: "Ustaw organy",
      blocks: [
        { figure: "drawbars" },
        {
          steps: [
            { title: "Zacznij od 888000000", text: "Trzy pierwsze drawbary wyciągnięte do końca, reszta schowana." },
            { title: "Włącz percussion", text: "Trzecia harmoniczna, krótko i cicho. To ten „plop” przed każdym dźwiękiem." },
            { title: "Vibrato/chorus", text: "Wyłączone do czystego brzmienia, C-3 do dużego i ciepłego." },
            { title: "Leslie", text: "Najpierw wolno. Szybko tylko wtedy, gdy ma się unieść." },
            { title: "Przester", text: "Odrobina. Ma warczeć z pedałem w podłodze, a nie cały czas." },
          ],
        },
        "**Instrument nie ma efektu Leslie?** Szukaj „rotary” w menu albo we wzmacniaczu. Ustaw wolno i niewiele.",
      ],
    },
    {
      id: "sound",
      heading: "Ustaw brzmienie pianina",
      blocks: [
        {
          table: {
            columns: ["Nastrój", "Brzmienie", "Ustawienie"],
            rows: [
              ["Chicago", "Pianino akustyczne, najlepiej „upright”", "Ujmij trochę basu, podnieś środek, mało pogłosu"],
              ["Soul i slow", "Pianino elektryczne", "Wolne tremolo, odrobina przesteru"],
              ["Ballada", "Fortepian", "Trochę pogłosu i graj cicho"],
              ["Boogie", "Pianino z twardą krzywą uderzenia", "Bez pogłosu, wyraźna góra"],
            ],
          },
        },
        "Znajdź w menu „touch” albo „velocity”. Jeśli grasz cicho i wszystko brzmi martwo, wybierz lżej. Jeśli wszystko krzyczy, wybierz ciężej. To minuta, a zmienia instrument.",
      ],
    },
    {
      id: "setup",
      heading: "Ustaw się dobrze",
      blocks: [
        {
          list: [
            "**Wysokość:** przedramiona mają być poziomo, gdy palce leżą na klawiszach.",
            "**Na stojąco:** ta sama zasada. Nie zginaj nadgarstków w górę.",
            "**Organy i pianino razem:** organy na górze, lekko pochylone do ciebie.",
            "**Pedał:** połóż go na gumowej macie albo przyklej taśmą. Inaczej ucieknie w piątym takcie.",
            "**Pedał działa odwrotnie?** Wyłącz instrument, podłącz pedał i włącz ponownie, nie naciskając go.",
          ],
        },
        {
          gear: [
            { id: "keyboard-stand", text: "Składany statyw X. Znajdź dobrą wysokość i zaznacz otwór taśmą." },
            { id: "sustain-pedal", text: "Pedał z czuciem pianina. Małe kwadraciki z zestawu zawsze uciekają." },
          ],
        },
      ],
    },
    {
      id: "amps",
      heading: "Wzmacniacz do klawiszy",
      blocks: [
        "Nie używaj wzmacniacza gitarowego do pianina. Ma barwić dźwięk i robi z pianina błoto. Do organów za to potrafi brzmieć cudownie.",
        {
          gear: [
            { id: "dka-80-amp", text: "80 W, głośnik 10 cali i Bluetooth. Do domu i na małe próby." },
            { id: "vox-vx50-kb", text: "50 W, trzy kanały i wejście mikrofonowe w pudełku, które nosisz w jednej ręce." },
            { id: "roland-kc-400", text: "150 W, głośnik 12 cali i cztery kanały. Nadąża za perkusją." },
          ],
        },
        "Jeśli grasz przez nagłośnienie, wystarczy mały wzmacniacz jako własny odsłuch albo żaden.",
      ],
    },
    {
      id: "connect",
      heading: "Podłączanie",
      blocks: [
        {
          steps: [
            { title: "Mono czy stereo", text: "Masz jeden kabel? Wepnij go w wyjście L/MONO. Z wyjścia R stracisz pół pianina." },
            { title: "Do wzmacniacza", text: "Zwykły kabel jack, najlepiej do sześciu metrów." },
            { title: "Do nagłośnienia", text: "Jack do DI-boxu, a stamtąd kabel mikrofonowy do miksera. Bez brumienia." },
            { title: "Głośność", text: "Około trzech czwartych na instrumencie, reszta na wzmacniaczu." },
            { title: "Kolejność", text: "Najpierw włącz instrument, na końcu wzmacniacz. Wyłączaj odwrotnie." },
          ],
        },
        {
          gear: [
            { id: "behringer-di100", text: "DI-box, który leży w połowie walizek z kablami na świecie." },
          ],
        },
        "[Poradnik sceniczny](/learn/instruments/blues-band-stage-setup) pokazuje cały zespół podłączony razem.",
      ],
    },
    {
      id: "used",
      heading: "Kupujesz używane?",
      blocks: [
        {
          list: [
            "Naciśnij każdy klawisz, cicho i mocno. Wszystkie mają odpowiadać tak samo.",
            "Poruszaj drawbarami i pokrętłami, gdy gra dźwięk. Słuchaj trzasków.",
            "Sprawdź, czy jest zasilacz. Często to właśnie jego brakuje.",
            "Prawdziwy Hammond: zapytaj, kiedy ostatnio był oliwiony, i zabierz trzy silne osoby.",
          ],
        },
        "Gotowe? [Naucz się bluesa na pianinie i organach](/learn/play/blues-piano-and-organ) zaczyna od dwóch palców.",
      ],
    },
  ],
  faq: [
    { q: "Ile klawiszy potrzebuję do bluesa?", a: "88, jeśli chcesz uczyć się pianina, 61 do organów albo na małą scenę. Poniżej 49 lewej ręce szybko brakuje miejsca." },
    { q: "Czy klawisze muszą być ważone?", a: "Do pianina tak, najlepiej młoteczkowe. Do organów nie. Gra na organach opiera się na szybkich, lekkich klawiszach." },
    { q: "Co to jest Leslie?", a: "Kolumna, w której obracają się tuba i bęben, więc dźwięk krąży po sali. Większość współczesnych organów ma wbudowaną wersję cyfrową." },
    { q: "Czy mogę grać na keyboardzie przez wzmacniacz gitarowy?", a: "Do organów bywa przepięknie. Pianino robi się mętne. Właściwe narzędzie to wzmacniacz klawiszowy albo aktywna kolumna." },
  ],
};

export default body;
