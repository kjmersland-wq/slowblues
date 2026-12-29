import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Jeśli chcesz grać w domu bluesa z Delty, wystarczy gitara akustyczna, którą może już masz. Rezonator da ci szczekanie starych płyt. Elektryczna da ci drogę z Clarksdale do Chicago. Oto jak wybrać i nie żałować.",
  sections: [
    {
      heading: "Co to jest rezonator?",
      blocks: [
        "To gitara z cienkim metalowym stożkiem w środku, trochę jak głośnik. Struny trzęsą stożkiem, a stożek wyrzuca dźwięk na zewnątrz. John Dopyera zbudował pierwsze w latach 20., bo gitarzyści ginęli pod resztą orkiestry. Bluesmani usłyszeli w tym coś innego: gitarę, która sama wypełni salę, na długo przed tym, jak w ścianie pojawiło się gniazdko.",
        "[Son House](artist:son-house), [Bukka White](artist:bukka-white) i [Tampa Red](artist:tampa-red) wszyscy grali na Nationalach. Puść Son House'a, a usłyszysz dlaczego. To pół gitary, pół kuźni.",
      ],
    },
    {
      heading: "Obok siebie",
      blocks: [
        {
          table: {
            columns: ["", "Rezonator", "Akustyczna z drewna", "Elektryczna"],
            rows: [
              [
                "Brzmienie",
                "Metaliczne, głośne, krótkie dźwięki",
                "Ciepłe, okrągłe, równe",
                "Długie dźwięki, od czystych po brudne",
              ],
              ["Slide", "Tu jest u siebie", "W porządku", "Bardzo dobrze, śpiewa najdłużej"],
              ["Fingerpicking", "Dobrze, z pazurem", "Najlepiej", "Dobrze"],
              ["Bending", "Ciężko", "Ciężko", "Łatwo"],
              ["Waga", "Metal swoje waży", "Lekka", "Średnia"],
              ["Na początek", "Pośrodku", "Najtaniej", "Najdrożej, bo potrzebny jest wzmacniacz"],
              [
                "Posłuchaj",
                "[Son House](artist:son-house)",
                "[Mississippi John Hurt](artist:mississippi-john-hurt)",
                "[Muddy Waters](artist:muddy-waters)",
              ],
            ],
          },
        },
      ],
    },
    {
      heading: "Wybierz tę, jeśli",
      blocks: [
        {
          list: [
            "**Dopiero zaczynasz:** drewniana akustyczna. Umie wszystko, a jeszcze dziś możesz ją przestroić i zagrać slide.",
            "**Już grasz i marzysz o slide:** rezonator z okrągłym gryfem.",
            "**Chcesz grać w zespole:** elektryczna. Rezonator trudno nagłośnić obok perkusji tak, żeby nie wył.",
            "**Mieszkasz w bloku z cienkimi ścianami:** elektryczna ze słuchawkami. Metalowy rezonator ma być głośny i jest.",
            "**Masz sztywne albo obolałe dłonie:** elektryczna z cienkimi strunami albo slide w otwartym stroju, gdzie jeden palec robi za trzy.",
          ],
        },
      ],
    },
    {
      heading: "Pułapka: gryf okrągły czy kwadratowy",
      blocks: [
        "Są dwa rodzaje rezonatorów, a sklepy nie zawsze mówią o tym jasno. **Okrągły gryf** (round neck) trzymasz i grasz jak na każdej gitarze. To ten do bluesa. **Kwadratowy gryf** (square neck) leży płasko na kolanach, ze strunami wysoko nad podstrunnicą, i używa się go głównie w bluegrassie i country.",
        "Nie ufaj nazwie. Kiedy to piszemy, w sprzedaży jest gitara z „Delta Blues” w nazwie i z kwadratowym gryfem. Zanim zapłacisz, przeczytaj linijkę o kształcie gryfu.",
        "Potem stożek. **Biscuit** (jeden stożek, styl National) daje twarde szczekanie Delty. **Spider** (styl Dobro) jest słodszy i bardziej nosowy. **Tricone** ma trzy małe stożki i dłuższy, jedwabisty dźwięk. Do bluesa z Delty zwykle wybiera się biscuit.",
      ],
    },
    {
      heading: "Nasze typy w trzech cenach",
      blocks: [
        {
          gear: [
            {
              id: "yamaha-f370",
              text: "To w ogóle nie jest rezonator i o to chodzi. Ze slide'em i otwartym strojem sprawdzisz, czy to bajka dla ciebie.",
            },
            {
              id: "hartwood-electro-resonator",
              text: "Niedrogi rezonator, który trzymasz jak gitarę, z przetwornikiem na małe koncerty. Oddaj go do regulacji.",
            },
            {
              id: "gretsch-honey-dipper",
              text: "Metalowy korpus, okrągły gryf, jeden stożek. Często wyprzedany, więc zapytaj, zanim pojedziesz.",
            },
          ],
        },
        "Nowe gitary National kosztują wielokrotnie więcej. Są cudowne i wcale ich nie potrzebujesz.",
        "Najtańsze ulepszenie ze wszystkich to slide. [Szklany slide](gear:dunlop-202-slide) kosztuje niewiele więcej niż komplet strun. Szkło jest gładkie i miękkie w tonie, stal jaśniejsza i twardsza. Ma siedzieć pewnie na palcu serdecznym albo małym i nie spadać, kiedy potrząśniesz ręką.",
      ],
    },
    {
      heading: "Spróbuj dziś otwartego G",
      blocks: [
        {
          steps: [
            {
              title: "Obniż trzy struny",
              text: "Najniższe E do D, A do G, a najwyższe E do D. Od niskiej do wysokiej masz teraz D G D G H D. (Po angielsku to H nazywa się B.)",
            },
            {
              title: "Uderz w struny, nic nie dociskając",
              text: "To akord G. Gitara już umie bluesa.",
            },
            {
              title: "Połóż slide nad 5. progiem",
              text: "Dokładnie nad metalem, nie za nim, i prawie bez nacisku. To twój drugi akord, C. Na 7. progu jest trzeci, D.",
            },
            {
              title: "Pozostałe palce niech leżą za slide'em",
              text: "Dzięki nim nic nie grzechocze.",
            },
            {
              title: "Powoli wjedź na 12. próg",
              text: "Zatrzymaj się, kiedy powie ucho, nie oko. Potrząśnij lekko dłonią. No i jest.",
            },
          ],
        },
        "Obniżenie stroju nie szkodzi gitarze. W [kursie gitary](/learn/play/guitar) czeka lekcja slide'a na następny krok, a [Delta blues kontra Chicago blues](/guides/delta-blues-vs-chicago-blues) opowiada, dokąd ten dźwięk powędrował potem.",
        { figure: "slide" },
      ],
    },
  ],
  faq: [
    {
      q: "Czy do bluesa z Delty potrzebuję rezonatora?",
      a: "Nie. Charley Patton i Robert Johnson nagrywali na drewnianych gitarach. Rezonator dodaje głośności i metalicznej krawędzi, ale styl siedzi w prawej ręce.",
    },
    {
      q: "Czy na zwykłej gitarze da się grać slide'em?",
      a: "Tak. Jeśli slide stuka o progi, naciskaj lżej albo poproś o lekkie podniesienie strun. Druga, tania gitara ustawiona tylko pod slide to dobre życie dla starego instrumentu.",
    },
    {
      q: "Czy rezonator jest dobry na początek?",
      a: "Może być, jeśli ma okrągły gryf i dobrą regulację. Ale jest głośniejszy, cięższy i mniej wybacza niż drewniana akustyczna, więc większości ludzi daje więcej radości jako druga gitara.",
    },
  ],
};

export default body;
