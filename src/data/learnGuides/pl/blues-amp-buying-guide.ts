import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Połowa bluesowego brzmienia bierze się z gitary i dłoni. Reszta z pudła, które stoi za tobą. Oto sześć wzmacniaczy do bluesa, od malucha na kuchennym blacie po Fender Blues Junior.",
  sections: [
    {
      heading: "Lampa, tranzystor czy modelowanie?",
      blocks: [
        "Lampa ustępuje, gdy uderzysz mocniej. To ten miękki przester, który słychać na tylu starych bluesowych płytach. Tylko że lampy muszą się trochę napracować, zanim zaśpiewają, a praca hałasuje.",
        {
          table: {
            columns: ["", "Lampa", "Tranzystor i modelowanie"],
            rows: [
              ["Brzmienie", "Ciepłe, reaguje na dłoń", "Czyste i równe, wiele barw w jednym pudle"],
              ["Cicha gra", "Budzi się dopiero, gdy podkręcisz", "Brzmi dobrze, nawet gdy dom śpi"],
              ["Słuchawki", "Często nie", "Zazwyczaj"],
              ["Waga", "Ciężki", "Lekki"],
              ["Obsługa", "Lampy się zużywają i trzeba je wymieniać", "Prawie żadna"],
            ],
          },
        },
        "Nie ma tu jednej dobrej odpowiedzi. Grasz głównie wtedy, gdy inni już śpią? Wygrywa modelowanie. Chcesz czuć, że dźwięk ci odpowiada? Wygrywa lampa.",
      ],
    },
    {
      heading: "Ile watów potrzebujesz?",
      blocks: [
        "Mniej, niż myślisz. Żeby było dwa razy głośniej, trzeba mniej więcej dziesięć razy więcej watów. Do tego lampa brzmi głośniej niż tranzystor z tą samą liczbą na kartonie.",
        {
          list: [
            "**W domu:** od 1 do 5 watów lampy albo wzmacniacz modelujący, który da się mocno ściszyć.",
            "**Próba z perkusją:** około 15 watów lampy albo 50 watów tranzystora.",
            "**Koncert:** to samo. Na większych scenach przed głośnikiem staje mikrofon.",
          ],
        },
        "Szukaj przełącznika, który obniża moc. Masz wtedy dobre brzmienie i nadal masz sąsiadów.",
      ],
    },
    {
      heading: "Do domu: trzy małe",
      blocks: [
        {
          gear: [
            { id: "boss-katana-mini", text: "Działa na baterie, ma wyjście słuchawkowe i waży trochę ponad kilogram. Zabierzesz go na działkę." },
            { id: "boss-katana-25", text: "Dużo brzmień, głośnik 8 cali i wyjście słuchawkowe. Bezpieczny wybór, gdy jeszcze nie wiesz, co lubisz." },
            { id: "marshall-dsl5cr", text: "Prawdziwe lampy i przełącznik z 5 watów na pół wata. Pogłos i wyjście słuchawkowe są w komplecie, więc nadaje się na późny wieczór." },
          ],
        },
        "Ten 5-watowy jest najbliżej małych wzmacniaczy z dawnych lat. Podkręć go, a resztę załatw gałką głośności w gitarze.",
      ],
    },
    {
      heading: "Próba i scena: trzy, które nadążą za zespołem",
      blocks: [
        {
          gear: [
            { id: "boss-katana-50", text: "50 watów, które można zmniejszyć do połowy wata. W nocy słuchawki, w sobotę perkusista." },
            { id: "laney-cub-super12", text: "15 watów lampy, głośnik 12 cali, pogłos sprężynowy i osobne wejście o mocy 1 wata na ciche wieczory. Dużo bluesa za te pieniądze." },
            { id: "fender-blues-junior", text: "Mała legenda. 15 watów lampy, głośnik 12 cali, pogłos sprężynowy i przełącznik FAT, który pogrubia brzmienie." },
          ],
        },
      ],
    },
    {
      heading: "Fender Blues Junior: wart swojej ceny?",
      blocks: [
        "Fender pokazał go w 1995 roku i od tamtej pory stał na niezliczonych małych scenach. Jeden kanał, kilka gałek i ciepły głos. Podłączasz i grasz, oto cały sekret.",
        {
          list: [
            "**Za:** prosty, piękny pogłos sprężynowy, dość głośny do klubu i łatwo go odsprzedać.",
            "**Przeciw:** brak wyjścia słuchawkowego, brak przełącznika mocy i 14 kilo do noszenia. W domu to może być za dużo dobrego.",
          ],
        },
        "Nasza rada: jeśli grasz tylko w domu, kup jeden z małych, a resztę wydaj na lekcje i płyty. Jeśli masz zespół, z Blues Juniorem można się zestarzeć.",
      ],
    },
    {
      id: "pedals",
      heading: "Pogłos i overdrive: dwa efekty, które naprawdę coś dają",
      blocks: [
        "Slow blues nie potrzebuje pedalboardu. Jeśli już coś kupujesz, kup te dwa, i to w tej kolejności.",
        {
          list: [
            "**Pogłos** stawia dźwięk w pokoju. Odkręć, aż go usłyszysz, a potem trochę cofnij. Wszystkie wzmacniacze na tej stronie mają go w środku. Jeśli twój nie ma, dobrze pasuje [TC Electronic Hall of Fame 2 Mini](gear:tc-hof2-mini): trzy gałki i żadnej baterii, więc potrzebny jest zasilacz.",
            "**Overdrive** popycha dźwięk, żeby zaczął pękać, zanim usłyszy go cała ulica. Trzymaj gain nisko, a level wysoko, i resztę zostaw wzmacniaczowi.",
          ],
        },
        {
          gear: [
            { id: "ibanez-ts-mini", text: "Zielony klasyk w małym pudełku. Tube Screamer stał się sławny dzięki Steviemu Rayowi Vaughanowi. Podbija środek, a tam gitara śpiewa. Potrzebuje zasilacza." },
            { id: "boss-bd2", text: "Bardziej otwarty i trochę szorstki. Dobrze słucha ręki: zagraj delikatnie, a się oczyści. Działa na baterię 9 V albo z zasilaczem." },
          ],
        },
        "Masz wzmacniacz modelujący? Najpierw wypróbuj brzmienia, które już w nim są, a dopiero potem wydawaj pieniądze.",
      ],
    },
    {
      heading: "Harmonijka przez wzmacniacz",
      blocks: [
        "Mały wzmacniacz lampowy to stary przyjaciel harmonijki. Obejmij mikrofon szczelnie dłońmi, zacznij cicho i skręć wysokie tony. Jeśli piszczy, najpierw odejdź krok od głośnika, a dopiero potem ruszaj gałki.",
      ],
    },
    {
      heading: "Pięć minut sprawdzania przed zakupem",
      blocks: [
        {
          steps: [
            { title: "Weź własną gitarę", text: "Nowa gitara i nowy wzmacniacz naraz nic ci nie powiedzą." },
            { title: "Zagraj lekko, potem mocno", text: "Brzmienie ma się zmieniać razem z dłonią, a nie tylko robić się głośniejsze." },
            { title: "Sprawdź go na domowej głośności", text: "W sklepie na piątce wszystko brzmi świetnie. Mieszkać będziesz z nim na dwójce." },
            { title: "Pokręć wszystkimi gałkami", text: "Trzaski często da się wyleczyć. Kupujesz używany? Weź kogoś, kto się zna." },
            { title: "Podnieś go", text: "Schody w domu są dłuższe niż te w sklepie." },
          ],
        },
        "I jeszcze jedno: nigdy nie rozkręcaj wzmacniacza lampowego na własną rękę. W środku może być niebezpieczne napięcie, nawet po wyjęciu wtyczki. Zostaw to serwisantowi.",
      ],
    },
    {
      heading: "Gdy już stoi w domu",
      blocks: [
        "Zacznij od [naszych ustawień bluesowego brzmienia](/learn/instruments/best-blues-guitar-for-beginners#amp-settings). Zobaczysz tam, jak ustawić gałki przy singlach i humbuckerach. Nie masz jeszcze gitary? Mamy też [poradnik o gitarach](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
  ],
  faq: [
    { q: "Jaki tani wzmacniacz do bluesa jest najlepszy?", a: "Jeśli chcesz prawdziwych lamp, Marshall DSL5CR to uczciwy początek. Jeśli potrzebujesz słuchawek, weź Boss Katana Mini albo Katana 25." },
    { q: "Czy Fender Blues Junior jest za głośny do domu?", a: "Może być. 15 watów lampy wypełni mały klub, a przełącznika mocy nie ma. W mieszkaniu 1 do 5 watów to życzliwszy wybór." },
    { q: "Czy do bluesa potrzebny jest wzmacniacz lampowy?", a: "Nie. [B.B. King](artist:bb-king) latami grał na Lab Series L5, a w nim nie ma ani jednej lampy. Nikt nie chciał zwrotu pieniędzy." },
  ],
};

export default body;
