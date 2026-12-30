import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Wszystkie dźwięki leżą przed tobą, nastrojone, w jednym rzędzie. Tu nauczysz się całego bluesa w C kilkoma palcami, porządnego boogie, slow bluesa, który kołysze, i tego, jak sprawić, żeby organy śpiewały.",
  sections: [
    {
      heading: "Twoja robota w zespole bluesowym",
      blocks: [
        "Klawisze to klej. Wypełniasz miejsce między gitarą a basem, odpowiadasz wokalowi i podnosisz refren, nikomu nie wchodząc w drogę.",
        { photo: "pinetop-perkins", caption: "Pinetop Perkins na festiwalu bluesowym w Fort Lauderdale. Po Otisie Spannie przejął stołek pianisty u Muddy'ego Watersa." },
        "[Otis Spann](artist:otis-spann) to szkoła chicagowskiego fortepianu. [Leroy Carr](artist:leroy-carr) to szkoła śpiewania o smutku w półmroku. Obaj grali mniej, niż myślisz.",
        {
          list: [
            "**Pianino i keyboard:** dźwięk sam gaśnie. Sterujesz siłą uderzenia.",
            "**Organy:** dźwięk trwa, dopóki nie puścisz. Sterujesz drawbarami i stopą.",
            "**Nie masz w domu żadnego?** Na pierwsze miesiące wystarczy prosty keyboard. W wyborze pomoże [poradnik o sprzęcie](/learn/instruments/blues-piano-organ-keyboard-guide).",
          ],
        },
      ],
    },
    {
      id: "posture",
      heading: "Lekcja 1: Usiądź, opuść ramiona, znajdź C",
      blocks: [
        {
          steps: [
            { title: "Wysokość", text: "Łokcie na poziomie klawiszy. Usiądź na przedniej połowie stołka." },
            { title: "Dłonie", text: "Zaokrąglone palce, jak wokół pomarańczy. Ciężar idzie z ręki, nie z palca." },
            { title: "Znajdź C", text: "Czarne klawisze stoją po dwa i po trzy. C to biały tuż na lewo od dwóch czarnych." },
            { title: "Znajdź F i G", text: "F jest tuż na lewo od trzech czarnych. G to następny biały." },
          ],
        },
        "Znasz już trzy dźwięki, na których stoi cały blues w C.",
      ],
    },
    {
      id: "shells",
      heading: "Lekcja 2: Cały blues dwoma palcami",
      blocks: [
        "Lewa ręka gra jeden niski dźwięk. Prawa gra dwa dźwięki na środku klawiatury. Te dwa to serce akordu i prawie zawsze wystarczą.",
        { figure: "piano-shells" },
        {
          table: {
            columns: ["Akord", "Lewa ręka", "Prawa ręka"],
            rows: [
              ["C7", "C", "E i B♭"],
              ["F7", "F", "E♭ i A"],
              ["G7", "G", "F i B"],
            ],
          },
        },
        "Używamy nazw międzynarodowych: B♭ to po polsku B, a B to H. B♭ to czarny klawisz tuż na lewo od H.",
        {
          table: {
            columns: ["Takt", "Akord"],
            rows: [
              ["1 do 4", "C7"],
              ["5 i 6", "F7"],
              ["7 i 8", "C7"],
              ["9", "G7"],
              ["10", "F7"],
              ["11", "C7"],
              ["12", "G7 i od nowa"],
            ],
          },
        },
        { tool: "counter" },
        "Możesz iść dalej, gdy grasz całą rundę bez zerkania w dół przy każdej zmianie.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lekcja 3: Niech to zabuja",
      blocks: [
        "Lewa ręka zostaje na 1 i 3. Prawa odpowiada krótko na 2 i 4, dokładnie tam, gdzie siedzi werbel. Szybko puszczaj klawisze. To cisza po dźwięku buja.",
        { figure: "shuffle" },
        "Następny krok: zagraj prawą ręką na małym dźwięku *tuż przed* 1. Pochylasz się wtedy w takt, a reszta idzie za tobą.",
      ],
    },
    {
      id: "boogie",
      heading: "Lekcja 4: Boogie w lewej ręce",
      blocks: [
        { figure: "piano-boogie" },
        {
          steps: [
            { title: "Tylko lewa ręka", text: "Jeden dźwięk na miarę. Tak wolno, żeby dało się przy tym rozmawiać." },
            { title: "Przesuń figurę", text: "Ten sam kształt od F, a potem od G." },
            { title: "Całe 12-bar", text: "Nadal tylko lewa. Ma iść sama, jak wchodzenie po schodach." },
            { title: "Dodaj prawą", text: "Dwa dźwięki z lekcji 2, raz na takt. Potem dwa razy." },
          ],
        },
        {
          table: {
            columns: ["Akord", "Dźwięki figury"],
            rows: [
              ["C7", "C E G A B♭ A G E"],
              ["F7", "F A C D E♭ D C A"],
              ["G7", "G B D E F E D B"],
            ],
          },
        },
        "**Częsty błąd:** zbyt wczesne dodanie prawej ręki. Jeśli lewa się sypie, to ona potrzebuje ćwiczeń.",
      ],
    },
    {
      id: "slow",
      heading: "Lekcja 5: Slow blues",
      blocks: [
        "W slow bluesie dzielisz każdą miarę na trzy. Prawa ręka toczy się miękko trójkami: *raz*-i-a, *dwa*-i-a.",
        {
          list: [
            "Lewa ręka gra prymę na 1 i kwintę na 3.",
            "Prawa gra dwa dźwięki z lekcji 2 jako triole, ciszej, niż myślisz.",
            "Gdy wokal milknie, wejdź oktawę wyżej i odpowiedz trzema lub czterema dźwiękami. Potem wróć na dół.",
            "Oszczędzaj pedał. Puszczaj go przy każdej zmianie akordu, inaczej wyjdzie zupa.",
          ],
        },
        "[Jak grać slow bluesa](/learn/play/how-to-play-slow-blues) pokazuje formę dla całego zespołu.",
      ],
    },
    {
      id: "licks",
      heading: "Lekcja 6: Bluesowe brzmienie w prawej ręce",
      blocks: [
        "Blue notes leżą między klawiszami, więc pianiści oszukują. Grają dwa sąsiednie dźwięki prawie naraz.",
        {
          steps: [
            { title: "Zgnieciony dźwięk", text: "Zsuń palec z E♭ (czarny) na E (biały), trzymając nad nim G. To cały blues w jednym chwycie." },
            { title: "Skala bluesowa", text: "C, E♭, F, F♯, G, B♭. Cokolwiek zagrasz z tych sześciu, pasuje do całej rundy." },
            { title: "Tremolo", text: "Na końcu wersu potrząśnij dłonią między dwoma dźwiękami w odległości oktawy. Jak wibrato na gitarze." },
            { title: "Pytanie i odpowiedź", text: "Dwa takty grania, dwa takty niczego. Cisza to połowa roboty." },
          ],
        },
      ],
    },
    {
      id: "organ",
      heading: "Lekcja 7: Organy to inne zwierzę",
      blocks: [
        { photo: "hammond-b3", caption: "Hammond B-3 z 1958 roku. Drawbary są nad klawiaturą, a po lewej stoi kolumna Leslie." },
        "Organom jest wszystko jedno, jak mocno uderzasz. Ekspresja bierze się z czterech miejsc:",
        {
          list: [
            "**Drawbary** wybierają barwę. Liczba mówi, jak daleko każdy jest wyciągnięty, od 0 do 8.",
            "**Pedał głośności** to twój oddech. Ruszaj nim cały czas, jak głosem.",
            "**Głośnik Leslie** się obraca. Wolno w zwrotkach, szybko, gdy numer odlatuje. Przełączaj na początku nowego wersu.",
            "**Połączenia:** trzymaj dźwięk, aż następny będzie wciśnięty. Puścisz za wcześnie i zostanie dziura.",
          ],
        },
        { figure: "drawbars" },
        {
          table: {
            columns: ["Brzmienie", "Drawbary", "Do czego"],
            rows: [
              ["Solo", "888000000, z percussion", "Wyraźna melodia z małym „plop” na początku"],
              ["Akompaniament", "888800000, bez percussion", "Za wokalem i gitarą"],
              ["Gospelowy wieczór", "888888888", "Ostatni refren, rzadko wcześniej"],
              ["Bas lewą ręką", "808000000", "Gdy basista ma wolne"],
            ],
          },
        },
        "Wchodząc w nową zwrotkę, zjedź płaską dłonią w dół po klawiszach. Wolno, a do tego to frajda.",
      ],
    },
    {
      id: "band",
      heading: "Lekcja 8: Granie z zespołem",
      blocks: [
        {
          list: [
            "**Jeśli jest bas, zabierz lewą rękę z piwnicy.** Dwa basy w jednym pokoju to papka.",
            "**Jeśli jest gitara, zamieszkaj gdzie indziej.** Gdy gra wysoko, ty graj w środku.",
            "**Nigdy na śpiewie.** Odpowiadaj w lukach.",
            "**Trzymaj długo jeden akord organowy** za solówką. Często nic więcej nie trzeba.",
          ],
        },
      ],
    },
    {
      id: "turnaround",
      heading: "Lekcja 9: Turnaround",
      blocks: [
        "Dwa ostatnie takty wspinają się do G7:",
        {
          table: {
            columns: ["Miara", "1", "2", "3", "4"],
            rows: [
              ["Takt 11, lewa", "C", "E", "F", "F♯"],
              ["Takt 12, lewa", "G", "·", "G", "·"],
            ],
          },
        },
        "Prawa ręka trzyma E i B♭ w takcie 11, a w takcie 12 przechodzi na F i B. Jeśli numer się kończy, wyląduj na C.",
      ],
    },
    {
      id: "plan",
      heading: "Plan na cztery tygodnie",
      blocks: [
        {
          table: {
            columns: ["Tydzień", "Pierwsze pięć minut", "Reszta"],
            rows: [
              ["1", "Znajdź C, F i G z zamkniętymi oczami", "12-bar dwoma palcami"],
              ["2", "Boogie lewą ręką na C", "Boogie przez całą rundę"],
              ["3", "Skala bluesowa w górę i w dół", "Slow blues triolami"],
              ["4", "Zgnieciony dźwięk i tremolo", "Trzy rundy z turnaroundem, i nagraj to"],
            ],
          },
        },
      ],
    },
    {
      id: "listen",
      heading: "Posłuchaj tych nagrań",
      blocks: [
        {
          list: [
            "**Leroy Carr, „How Long, How Long Blues”:** 1928 rok i nadal tak się to robi.",
            "**Muddy Waters, „Hoochie Coochie Man”:** Otis Spann odpowiada w lukach. Raz posłuchaj tylko jego.",
            "**Ray Charles, „What'd I Say”:** 12-bar, elektryczne pianino i cały parkiet.",
            "**Booker T. & the M.G.'s, „Green Onions”:** cała szkoła organowego bluesa w trzy minuty.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Czy muszę znać nuty, żeby grać bluesa na pianinie?", a: "Nie. Większość starych mistrzów uczyła się ze słuchu. Musisz znaleźć C, F i G oraz umieć liczyć do dwunastu." },
    { q: "Czy mogę uczyć się na keyboardzie bez ważonych klawiszy?", a: "Tak, przez pierwsze miesiące. Do pianina warto z czasem przejść na 88 ważonych klawiszy. Do organów lekkie klawisze są wręcz właściwe." },
    { q: "Od jakiej tonacji zacząć?", a: "Od C, bo tam najłatwiej wszystko zobaczyć. Potem G i F. Gitarzyści kochają E i A, więc spotkasz je na jamie." },
    { q: "Ile czasu minie, zanim zagram całego bluesa?", a: "Z lekcją 2 wielu udaje się to w pierwszym tygodniu. Boogie obiema rękami zajmuje zwykle dwa lub trzy miesiące." },
  ],
};

export default body;
