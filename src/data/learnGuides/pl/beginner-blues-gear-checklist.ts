import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Gitara to tylko połowa listy zakupów. Druga połowa jest mała, tania i zwykle przypomina się dopiero po zamknięciu sklepu. Oto, czego potrzebujesz do bluesa, co może poczekać i co można pożyczyć.",
  sections: [
    {
      heading: "Cała lista",
      blocks: [
        {
          table: {
            columns: ["Co", "Czy potrzebujesz?", "Dlaczego"],
            rows: [
              [
                "Gitara",
                "Tak",
                "Zobacz [sześć gitar do 500 euro](/learn/instruments/best-guitars-for-slow-blues-under-500)",
              ],
              ["Stroik", "Tak", "Wystarczy darmowa aplikacja. Klips pomaga, gdy w pokoju jest głośno."],
              ["Kabel", "Tylko do elektrycznej", "W domu wystarczą trzy metry"],
              ["Wzmacniacz do ćwiczeń", "Tylko do elektrycznej", "Mały, z wyjściem na słuchawki"],
              ["Kostki", "Tak", "Kup garść. Lubią znikać."],
              ["Zapasowe struny", "Tak", "Zawsze któraś pęka w niedzielę"],
              ["Pasek", "Tak, jeśli grasz na stojąco", "A na siedząco stabilizuje gitarę"],
              ["Slide", "Od szóstej lekcji", "Szkło jest łagodniejsze, metal jaśniejszy"],
              ["Kapodaster", "Może poczekać", "Przydaje się, gdy śpiewasz"],
            ],
          },
        },
      ],
    },
    {
      heading: "Drobiazgi, które byśmy kupili",
      blocks: [
        {
          gear: [
            { id: "korg-pitchclip-2", text: "Przypinasz go do główki i czuje dźwięk przez drewno, więc włączony telewizor mu nie przeszkadza." },
            { id: "daddario-exl110", text: "Niklowane struny od 10 do 46. Popularny komplet: na tyle cienki, by podciągać, i na tyle gruby, by coś oddać." },
            { id: "dunlop-tortex-088", text: "Dwanaście kostek 0,88 mm. Dość sztywne do pojedynczych dźwięków, dość miękkie do shuffle." },
            { id: "boss-cable-3m", text: "Trzy metry i prosty wtyk na obu końcach. Nic ekscytującego i właśnie o to chodzi." },
          ],
        },
      ],
    },
    {
      heading: "Pierwszy wzmacniacz",
      blocks: [
        "W domu potrzebujesz małej mocy i wyjścia na słuchawki. [Boss Katana Mini](gear:boss-katana-mini) działa na baterie i ma jedno i drugie. Jeśli wolisz prawdziwą lampę, spójrz na [Marshall DSL5CR](gear:marshall-dsl5cr). Kosztuje więcej, można go przyciszyć do pół wata i też ma wyjście na słuchawki. Resztę znajdziesz w [poradniku o wzmacniaczach do bluesa](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Struny: jakie do bluesa?",
      blocks: [
        {
          list: [
            "**Elektryczna:** komplet 9 najłatwiej podciągać, 10 stawia trochę więcej oporu. Do bluesa nadają się oba.",
            "**Akustyczna:** poproś o cienkie struny. Są łagodniejsze, dopóki opuszki nie stwardnieją.",
            "**Slide:** weź o stopień grubsze, żeby szkło nie dociskało struny do progów.",
            "**Zmień je,** gdy robią się szorstkie albo nie trzymają stroju. Przy codziennym graniu to mniej więcej co miesiąc lub dwa.",
          ],
        },
      ],
    },
    {
      heading: "Czy potrzebujesz kapodastra?",
      blocks: [
        "Na początek nie. Nasz kurs jest w E, na pustych strunach, i na gryfie nic nie potrzeba. Kapodaster przydaje się, gdy śpiewasz, a tonacja nie pasuje do głosu: zostawiasz łatwe chwyty i przesuwasz wszystko w górę. [Albert Collins](artist:albert-collins) zakładał go wysoko na gryfie i nikt nie nazywał tego oszustwem. [Dunlop Trigger Fly](gear:dunlop-trigger-fly) pasuje i do elektrycznej, i do akustycznej.",
      ],
    },
    {
      heading: "Co może poczekać",
      blocks: [
        {
          list: [
            "**Efekty.** Najpierw pograj kilka miesięcy. Potem przeczytaj o [pogłosie i overdrive](/learn/instruments/blues-amp-buying-guide#pedals).",
            "**Druga gitara.** Będziesz jej chcieć. Mimo to poczekaj.",
            "**Twardy futerał.** Miękki pokrowiec wystarczy, dopóki nie zaczniesz jeździć.",
            "**Looper.** Świetna zabawa, gdy już trzymasz rytm, i lustro, które nigdy nie kłamie.",
          ],
        },
      ],
    },
    {
      heading: "Wolisz harmonijkę?",
      blocks: [
        "Wtedy lista ma jedną linijkę: harmonijka diatoniczna w A. Pasuje do całego naszego [kursu harmonijki](/learn/play/harmonica). [Hohner Special 20](gear:hohner-special-20-a) to bezpieczny początek.",
      ],
    },
    {
      heading: "Przed pierwszym wieczorem",
      blocks: [
        {
          steps: [
            { title: "Nastrój gitarę", text: "Klipsem albo dźwiękami z naszej [strony o gitarach](/learn/instruments/best-blues-guitar-for-beginners)." },
            { title: "Ścisz wzmacniacz, zanim włożysz kabel", text: "Podziękują ci uszy i sąsiedzi." },
            { title: "Trzymaj gitarę na widoku", text: "Na stojaku albo haku, nie w pokrowcu pod łóżkiem. Na gitarze, którą widać, się gra." },
            { title: "Otwórz pierwszą lekcję", text: "[Kurs gitary](/learn/play/guitar) jest darmowy i zaczyna się od zera." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Czego potrzebuje początkujący do gitary bluesowej?", a: "Gitary, która trzyma strój, stroika, kilku kostek i zapasowych strun. Do elektrycznej dochodzi mały wzmacniacz i kabel. Reszta może poczekać." },
    { q: "Czy zestawy startowe to dobry pomysł?", a: "Niektóre tak. Najpierw sprawdź, jaka gitara jest w środku. Jeśli na pudełku tego nie ma, wybierz części samodzielnie. Z listą powyżej zajmie to dziesięć minut." },
    { q: "Czy można grać na gitarze elektrycznej bez wzmacniacza?", a: "Przez kilka wieczorów tak, w cichym pokoju. Ale nie usłyszysz, co ręka robi z dźwiękiem, a w bluesie to połowa lekcji." },
  ],
};

export default body;
