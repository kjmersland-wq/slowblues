import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Bluesowy zestaw jest mały, ciepły i łatwy do noszenia. Tu przeczytasz, co kupić, jak ustawić perkusję pod swoje ciało i jak nastroić bębny, żeby śpiewały, a nie dudniły.",
  sections: [
    {
      id: "choose",
      heading: "Akustyczna czy elektroniczna?",
      blocks: [
        {
          table: {
            columns: ["", "Akustyczna", "Elektroniczna"],
            rows: [
              ["Brzmienie", "Żywe, ale zawsze głośne", "Słuchawki i spokój w domu"],
              ["Miejsce", "Dwa metry na dwa", "Kąt pokoju"],
              ["Czucie", "Prawdziwe naciągi i talerze", "Siatkowe naciągi są blisko, gumowe talerze nie całkiem"],
              ["Zespół", "Gotowa na scenę", "Potrzebuje nagłośnienia lub wzmacniacza"],
              ["Sąsiad", "Musi lubić bluesa", "Czuje tylko tupanie w podłodze"],
            ],
          },
        },
        "Mieszkasz w bloku? W domu elektroniczna, w sali prób akustyczna. W wielu salach zestaw już stoi.",
      ],
    },
    {
      id: "parts",
      heading: "Czego potrzebujesz do bluesa?",
      blocks: [
        { photo: "ludwig-kit", caption: "Cztery bębny i kilka talerzy. Więcej nie trzeba. Zwróć uwagę na dywan pod spodem i poduszkę w bębnie basowym." },
        {
          list: [
            "**Bęben basowy:** 18 do 22 cali. Mały daje ciepłe „bum”, duży więcej ciśnienia.",
            "**Werbel:** 14 cali. Najważniejszy bęben, jaki masz.",
            "**Jeden tom i jeden floor tom:** 12 oraz 14 lub 16 cali.",
            "**Hi-hat:** 14 cali, raczej cienki i ciemny niż jasny i ostry.",
            "**Ride:** 20 do 22 cali. Tu mieszka shuffle.",
            "**Stołek, dwa statywy, pedał.** Stołek to jedyne miejsce, na którym nigdy nie oszczędzaj.",
          ],
        },
      ],
    },
    {
      id: "kits",
      heading: "Wybór zestawu",
      blocks: [
        "W domu, ze słuchawkami:",
        {
          gear: [
            { id: "visiondrum-kit", text: "Siatkowe naciągi, które uginają się pod pałką. Dobry pierwszy rok za niewielkie pieniądze." },
            { id: "roland-td-02k", text: "Cichy i solidny. Ćwiczysz z metronomem i własnymi numerami w uszach." },
          ],
        },
        "Akustycznie:",
        {
          gear: [
            { id: "bdk-20-drum-kit", text: "Komplet z talerzami i stołkiem. Dobry do sali prób. Najpierw wymień talerze." },
            { id: "ludwig-breakbeats", text: "Małe bębny o dużym brzmieniu, zrobione na ciasne sceny i małe auta. Talerze osobno." },
            { id: "gretsch-catalina-jazz", text: "Okrągły, staroświecki ton, idealny do slow bluesa. Statywy i talerze osobno." },
          ],
        },
      ],
    },
    {
      id: "snare",
      heading: "Werbel i talerze",
      blocks: [
        "Masz prosty zestaw? To dwa najlepsze miejsca na wydanie pieniędzy. Dobry werbel i dobry ride sprawiają, że wszystko inne brzmi drożej.",
        {
          gear: [
            { id: "ludwig-supralite", text: "Stal, 14 x 6,5 cala. Szybko odpowiada i znosi ciężką pracę." },
            { id: "ludwig-supraphonic", text: "Werbel, który znasz z niezliczonych płyt. Zakup na całe życie." },
          ],
        },
        "Talerze:",
        {
          gear: [
            { id: "meinl-hcs-set", text: "Hi-hat i crash-ride razem. Uczciwy początek." },
            { id: "zildjian-planet-z-set", text: "Cały komplet i wyraźny krok w górę od tego, co dają z tanimi bębnami." },
            { id: "zildjian-k-sweet-ride", text: "21 cali, ciemny i czytelny. Pograj na nim shuffle przez dziesięć minut, a zrozumiesz cenę." },
          ],
        },
      ],
    },
    {
      id: "setup",
      heading: "Ustaw zestaw pod swoje ciało",
      blocks: [
        { figure: "drum-kit" },
        "Zacznij od stołka i buduj zestaw dookoła siebie. Nigdy odwrotnie.",
        {
          steps: [
            { title: "Stołek", text: "Uda mają lekko opadać. Postaw stopy tam, gdzie same lądują." },
            { title: "Pedały", text: "Przysuń bęben basowy i hi-hat do stóp, a nie stopy do pedałów." },
            { title: "Werbel", text: "Między kolanami, około pięciu centymetrów nad udem. Może lekko pochylać się ku tobie." },
            { title: "Hi-hat", text: "Na tyle wysoko, żeby lewa ręka swobodnie uderzała w werbel pod prawym ramieniem." },
            { title: "Tomy", text: "Delikatnie pochylone do ciebie. Strome tomy to twarde uderzenia i zniszczone naciągi." },
            { title: "Ride", text: "Na tyle blisko, żeby łokieć zwisał podczas gry. Boli bark? Stoi za daleko." },
            { title: "Dywan", text: "Połóż pod spodem dywan i zaznacz taśmą, gdzie co stoi. Następnym razem skończysz w pięć minut." },
          ],
        },
        "Jeśli jesteś leworęczny lub leworęczna, zrób wszystko w lustrzanym odbiciu.",
      ],
    },
    {
      id: "tuning",
      heading: "Nastrój bębny",
      blocks: [
        "Bębny się stroi, tak jak gitary. Potrzebujesz kluczyka i dziesięciu spokojnych minut na bęben.",
        {
          steps: [
            { title: "Załóż naciąg", text: "Przetrzyj krawędź. Dokręć wszystkie śruby palcami, ile się da." },
            { title: "Pracuj na krzyż", text: "Ćwierć obrotu na jednej śrubie, potem na tej naprzeciwko. Aż znikną zmarszczki." },
            { title: "Stukaj przy każdej śrubie", text: "Parę centymetrów od krawędzi. Wszędzie ma być ten sam ton. Niższe miejsce podciągnij." },
            { title: "Dolny naciąg", text: "W tomach mniej więcej ten sam ton co góra. W werblu trochę wyżej." },
            { title: "Posłuchaj z daleka", text: "Ze stołka słychać głównie klik. Poproś kogoś, żeby uderzał, i wyjdź na salę." },
          ],
        },
        "**Bęben basowy:** naciągaj, aż znikną zmarszczki, a potem jeszcze około pół obrotu. Połóż zwinięty ręcznik lekko przy obu naciągach. Z buuuum zrobi się bum.",
        "**Sprężyny pod werblem:** naciągnij tak, żeby odpowiadały na ciche uderzenia, nie więcej. Za mocno i dusisz bęben.",
        "**Brzęczy, gdy gra bas?** U wszystkich brzęczy. Poluzuj trochę dwie śruby obok sprężyn.",
        {
          gear: [
            { id: "remo-ambassador-14", text: "Biały, szorstki naciąg na werbel. Bez niego nie zagrasz miotełkami." },
          ],
        },
      ],
    },
    {
      id: "damping",
      heading: "Tłum z głową",
      blocks: [
        "Zanim zaczniesz tłumić, nastrój jeszcze raz. Jeśli nadal trzeba, to odrobinę:",
        {
          list: [
            "Mały kawałek taśmy gaffa przy samej krawędzi naciągu.",
            "Portfel na werblu daje suche brzmienie lat 60.",
            "Cienka ściereczka na całym bębnie daje naprawdę stare, ciemne łupnięcie.",
          ],
        },
      ],
    },
    {
      id: "sticks",
      heading: "Pałki, miotełki i to, co zawsze się przyda",
      blocks: [
        {
          gear: [
            { id: "premier-practice-pad", text: "Ćwicz wszędzie. Najlepszy czas z perkusją to ten przed telewizorem." },
            { id: "vic-firth-7a", text: "Cienkie i lekkie. Łagodne dla nadgarstków i małych scen." },
            { id: "vic-firth-heritage-brushes", text: "Miotełki do slow bluesa i małych sal." },
            { id: "drum-throne", text: "Stołek, który się nie chwieje. Plecy podziękują ci za dziesięć lat." },
            { id: "musician-earplugs", text: "Ściszają, nie robiąc z muzyki papki. Zakładaj je za każdym razem." },
          ],
        },
        "Według amerykańskich zaleceń przy 85 decybelach można spędzić 8 godzin, ale przy 100 tylko około 15 minut. Perkusja w małym pokoju łatwo przekracza 100.",
      ],
    },
    {
      id: "stage",
      heading: "Na małej scenie",
      blocks: [
        {
          list: [
            "Zapytaj, czy klub ma perkusję. Wtedy zabierz tylko werbel, talerze i stołek.",
            "W pubie zestaw rzadko potrzebuje mikrofonu. Jeśli już, postaw jeden przed bębnem basowym.",
            "Graj pod salę. Cienkie pałki albo miotełki są lepsze niż to, że reszta się podgłośni.",
            "[Poradnik sceniczny](/learn/instruments/blues-band-stage-setup) pokazuje, kto gdzie stoi i co gdzie podłączyć.",
          ],
        },
        "Czas grać. [Naucz się bluesowej perkusji](/learn/play/blues-drums) zaczyna od pierwszego taktu w życiu.",
      ],
    },
  ],
  faq: [
    { q: "Jak duża perkusja wystarczy do bluesa?", a: "Cztery bębny: basowy, werbel, jeden tom i floor tom. Z hi-hatem i ride masz wszystko. Wielu radzi sobie z trzema bębnami." },
    { q: "Jak często wymieniać naciągi?", a: "Gdy naciąg ma wgniecenia, stracił powłokę na środku albo nie daje się już czysto nastroić. Przy graniu w domu to często raz w roku na werblu." },
    { q: "Czy perkusja elektroniczna hałasuje?", a: "W powietrzu niewiele, ale pedał basowy idzie prosto w podłogę. Gruby dywan albo mata tłumiąca bardzo pomaga w bloku." },
    { q: "Co ulepszyć najpierw?", a: "Naciągi, potem ride, potem werbel. Nowe naciągi i dobre strojenie zmieniają tani zestaw nie do poznania." },
  ],
};

export default body;
