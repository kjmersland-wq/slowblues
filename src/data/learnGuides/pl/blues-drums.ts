import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "To perkusja decyduje, czy ludzie kiwają głowami, czy idą po piwo. Tu nauczysz się dobrze siedzieć, grać shuffle i slow bluesa oraz trzymać zespół razem przez całe 12-bar.",
  sections: [
    {
      heading: "Twoja robota w zespole bluesowym",
      blocks: [
        "Nie masz imponować. Masz sprawić, żeby innym grało się łatwo. Dobra bluesowa perkusja jest równa, cały czas słucha i wie, kiedy ma być cicho.",
        { photo: "rob-townsend-drums", caption: "Rob Townsend z The Blues Band. Popatrz na dłonie: spokojne, nisko i na luzie." },
        "[Little Walter](artist:little-walter) miał za plecami Freda Belowa, który uczył się nut i swingu w szkole perkusyjnej w Chicago, zanim w latach 50. został etatowym perkusistą wytwórni Chess. Ten jazzowy swing to część tajemnicy chicagowskiego shuffle'a.",
        "Przez pierwszy tydzień nie potrzebujesz zestawu. Wystarczą poduszka, dwie pałki i stopa na podłodze.",
      ],
    },
    {
      id: "hold",
      heading: "Lekcja 1: Usiądź dobrze i chwyć pałki",
      blocks: [
        {
          steps: [
            { title: "Ustaw stołek", text: "Biodra trochę wyżej niż kolana. Obie stopy płasko na pedałach, bez wyciągania się." },
            { title: "Znajdź punkt równowagi", text: "Trzymaj pałkę między kciukiem a palcem wskazującym, mniej więcej w jednej trzeciej od końca. Reszta palców leży luźno dookoła." },
            { title: "Pozwól pałce odskoczyć", text: "Upuść ją na bęben i niech sama wróci. Prowadzisz ją, a nie walisz." },
            { title: "Graj nisko", text: "Unoś pałkę mniej więcej na szerokość dłoni. Niskie uderzenia są równiejsze, a sąsiad śpi." },
          ],
        },
        "Graj przez minutę prawa, lewa, prawa, lewa w tempie 60 BPM. Wszystkie uderzenia są tak samo mocne? Świetnie. Już grasz na perkusji.",
      ],
    },
    {
      id: "kit",
      heading: "Lekcja 2: Gdzie co stoi?",
      blocks: [
        { figure: "drum-kit" },
        "Ustaw bębny tam, gdzie ręce opadają same, a nie odwrotnie. Jeśli musisz po coś sięgać, przysuń to. [Poradnik o sprzęcie](/learn/instruments/blues-drum-kit-guide) pokazuje, jak ustawić i nastroić zestaw.",
        {
          list: [
            "**Prawa ręka** gra na hi-hacie albo na ride. To zegar.",
            "**Lewa ręka** gra na werblu na 2 i 4. To odpowiedź.",
            "**Prawa stopa** gra na bębnie basowym. To serce.",
            "**Lewa stopa** zamyka hi-hat na 2 i 4. Dochodzi na końcu, więc bez pośpiechu.",
          ],
        },
      ],
    },
    {
      id: "first",
      heading: "Lekcja 3: Pierwszy takt w życiu",
      blocks: [
        "Licz na głos „raz, dwa, trzy, cztery” i dokładaj po jednej warstwie.",
        {
          table: {
            columns: ["Licz", "1", "2", "3", "4"],
            rows: [
              ["Hi-hat", "x", "x", "x", "x"],
              ["Werbel", "·", "x", "·", "x"],
              ["Bęben basowy", "x", "·", "x", "·"],
            ],
          },
        },
        "Najpierw sam hi-hat, osiem taktów. Potem bęben basowy. Potem werbel. Jeśli się sypie, zdejmij znowu jedną warstwę.",
        { tool: "counter" },
        "Możesz iść dalej, gdy grasz dwie minuty bez przerwy i liczysz na głos.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lekcja 4: Shuffle",
      blocks: [
        "Shuffle to silnik bluesa. Każda miara dzieli się na trzy, a ty grasz numer jeden i numer trzy. Długo, krótko, długo, krótko.",
        { figure: "drum-shuffle" },
        {
          steps: [
            { title: "Najpierw to powiedz", text: "„Ku-la, ku-la”, z długim „ku”. Co umiesz powiedzieć, umiesz zagrać." },
            { title: "Tylko prawa ręka", text: "Graj wzór na hi-hacie, aż zacznie bujać sam." },
            { title: "Dodaj 2 i 4", text: "Werbel ma być najmocniejszy w całym takcie." },
            { title: "Dodaj stopę", text: "Zacznij od 1 i 3. Później możesz grać bębnem basowym bardzo cicho na wszystkie cztery. Ma się go bardziej czuć niż słyszeć." },
          ],
        },
        "**Częsty błąd:** krótki dźwięk wchodzi za wcześnie i wszystko robi się równe i sztywne. Poczekaj trochę dłużej, niż ci się wydaje.",
        "Gdy już siedzi, spróbuj **double shuffle**. Lewa ręka gra to samo co prawa, ale prawie bezgłośnie, a mocne są tylko 2 i 4. Zajmie to kilka miesięcy. Warto.",
      ],
    },
    {
      id: "slow",
      heading: "Lekcja 5: Slow blues w 12/8",
      blocks: [
        "W slow bluesie liczysz do trzech na każdą miarę: „raz-i-a, dwa-i-a, trzy-i-a, czte-ry-a”. Dwanaście małych uderzeń, cztery duże.",
        { figure: "drum-slow" },
        { tool: "backing" },
        {
          list: [
            "Hi-hat chodzi jak zegar na ścianie. Nigdy szybciej.",
            "Werbel wchodzi na 2 i 4, szeroko i późno.",
            "Gdy ktoś śpiewa, grasz ciszej. Gdy odpowiada gitara, trochę się otwierasz.",
          ],
        },
        "Tu początkujący uciekają z tempem. Slow blues jest trudny, bo miary są daleko od siebie. Cały czas licz w środku wszystkie dwanaście.",
      ],
    },
    {
      id: "brushes",
      heading: "Lekcja 6: Miotełki",
      blocks: [
        "Z miotełkami zagrasz w salonie i nikt się nie wyprowadzi.",
        {
          steps: [
            { title: "Lewa ręka miesza", text: "Rysuj powolne koła na werblu, jakbyś mieszał w garnku. Ma równo szumieć." },
            { title: "Prawa ręka klepie", text: "Graj shuffle albo spokojne uderzenia na tym szumie, lekko jak deszcz." },
            { title: "Dodaj 2 i 4", text: "Dociśnij tam trochę mocniej lewą miotełkę." },
          ],
        },
        "Naciąg musi być szorstki, w sklepie nazywa się „coated”. Na gładkim nic nie szumi.",
      ],
    },
    {
      id: "fills",
      heading: "Lekcja 7: Małe przejścia, duże pauzy",
      blocks: [
        "Przejście to jedno zdanie między zwrotkami. Ma mówić „zaraz będzie coś nowego”, a nie „patrzcie na mnie”.",
        {
          table: {
            columns: ["Gdzie", "Co możesz zrobić"],
            rows: [
              ["Takt 4", "Jedno dodatkowe uderzenie w werbel, żeby podnieść zespół ku A7"],
              ["Takt 8", "Otwórz hi-hat na ostatniej mierze"],
              ["Takt 12", "Krótka runda po trzy uderzenia na każdym bębnie i talerz na 1"],
              ["Gdy wchodzi wokal", "Nic"],
            ],
          },
        },
        "Zasada: jeśli nie umiesz zaśpiewać przejścia, nie graj go. I zawsze bądź z powrotem na 1.",
      ],
    },
    {
      id: "cues",
      heading: "Lekcja 8: Start, stop i koniec",
      blocks: [
        {
          list: [
            "**Nabicie:** powiedz „raz, dwa, raz-dwa-trzy-cztery” w dobrym tempie. Zanim zaczniesz, zaśpiewaj w głowie pierwszy wers, wtedy trafisz.",
            "**Stopy:** zespół uderza razem na 1 i milknie, gdy ktoś śpiewa. Licz dalej, bo to ty sprowadzasz wszystkich z powrotem.",
            "**Koniec:** patrz na osobę, która prowadzi. Dwa ostatnie takty często trochę zwalniają, a ostatnie uderzenie należy do ciebie.",
            "**Tempo:** nagraj próbę. Jeśli numer kończy się szybciej, niż się zaczął, jesteś w dobrym towarzystwie. Ćwicz z metronomem, który klika tylko na 2 i 4.",
          ],
        },
        "[Granie z innymi](/learn/play/playing-blues-together) wyjaśnia znaki, których używa się na jamie.",
      ],
    },
    {
      id: "bass",
      heading: "Zaprzyjaźnij się z basem",
      blocks: [
        "Bęben basowy i bas to jedno zwierzę o czterech nogach. Usiądźcie blisko i zagrajcie całą rundę tylko we dwoje. Jeśli brzmi jak muzyka, reszta może wejść. [Kurs basu](/learn/play/blues-bass) pokaże ci, o czym myśli osoba z basem.",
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
              ["1", "Prawa, lewa na poduszce", "Pierwszy takt w życiu, powoli"],
              ["2", "Shuffle samą prawą ręką", "Shuffle ze wszystkimi warstwami"],
              ["3", "Licz 12/8 na głos", "Slow blues z podkładem"],
              ["4", "Metronom na 2 i 4", "Trzy pełne rundy z jednym przejściem w takcie 12"],
            ],
          },
        },
        "Kwadrans codziennie. Noś zatyczki od pierwszego dnia, także na małej próbie. Słuch nie odrasta.",
      ],
    },
    {
      id: "listen",
      heading: "Posłuchaj tych nagrań",
      blocks: [
        {
          list: [
            "**Little Walter, „Juke”:** usłysz, jak bębny tańczą, zamiast walić.",
            "**Chuck Berry, „Maybellene”:** Fred Below z bluesowej wytwórni Chess, w samym środku narodzin rock'n'rolla.",
            "**Muddy Waters, „Hoochie Coochie Man”:** szkoła stopów.",
            "**B.B. King, „The Thrill Is Gone”:** prawie nic się nie dzieje i właśnie dlatego to działa.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Czy nauczę się perkusji bez perkusji?", a: "Tak. Pad do ćwiczeń, dwie pałki i krzesło wystarczą na pierwsze tygodnie. Stopę ćwiczysz na podłodze. Zestaw kup, gdy shuffle siedzi już w rękach." },
    { q: "Od jakiego wieku można zacząć grać na perkusji?", a: "Wiele osób zaczyna w wieku siedmiu lub ośmiu lat, gdy nogi sięgają pedałów. Górnej granicy nie ma. Rytm masz w nogach już wtedy, gdy idziesz." },
    { q: "Co jest najtrudniejsze w bluesowej perkusji?", a: "Granie wolno, cicho i równo. Slow blues w tempie 60 BPM zdradza więcej niż szybki rockowy numer." },
    { q: "Jak przestać przyspieszać?", a: "Licz w środku małe uderzenia, nagrywaj próby i ćwicz z metronomem na 2 i 4. Przy przejściu zrób wydech. Właśnie tam większość ucieka." },
  ],
};

export default body;
