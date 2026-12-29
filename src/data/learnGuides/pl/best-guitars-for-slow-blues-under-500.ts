import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues nie wymaga drogiej gitary. Wymaga dźwięku, który potrafi chwilę powisieć w powietrzu. Oto sześć gitar w kształcie Strata, Tele, Les Paula i 335. Wszystkie kosztowały nowe mniej niż 500 euro, gdy sprawdzaliśmy w Thomannie pod koniec 2026 roku.",
  sections: [
    {
      heading: "Czego slow blues chce od gitary",
      blocks: [
        "W wolnym tempie nie ma się gdzie schować. Grasz mniej dźwięków, a każdy musi unieść więcej.",
        {
          list: [
            "**Długi dźwięk.** Zagraj jeden na 3. strunie w okolicy 9. progu i licz. Jeśli zgaśnie, zanim dojdziesz do czterech, spróbuj innej gitary.",
            "**Lekkie bendy.** Będziesz podciągać struny w każdej frazie. Komplet 9 lub 10 i gładki gryf oszczędzą palce.",
            "**Dobry przetwornik przy gryfie.** Tam mieszka okrągły, ciepły głos. Wypróbuj go, zanim sięgniesz po ten przy mostku.",
            "**Strój, który trzyma.** Podciągnij mocno dziesięć razy i sprawdź. W wolnym numerze wszyscy zdążą to usłyszeć.",
          ],
        },
      ],
    },
    {
      heading: "Cztery kształty, cztery głosy",
      blocks: [
        {
          table: {
            columns: ["Kształt", "Głos", "Posłuchaj", "Pamiętaj"],
            rows: [
              [
                "Stratocaster",
                "Jasny i szklisty, z dźwiękami pośrednimi",
                "[Buddy Guy](artist:buddy-guy)",
                "Ruchomy mostek może się rozstrajać. Na początek zostaw wajchę w futerale.",
              ],
              [
                "Telecaster",
                "Suchy i bezpośredni",
                "[Albert Collins](artist:albert-collins)",
                "Nie ukryje żadnej niedbałości.",
              ],
              [
                "Les Paul",
                "Grube, długie dźwięki",
                "[Freddie King](artist:freddie-king) na początku, z Goldtopem z 1954 roku",
                "Często mocniej ciąży na ramieniu.",
              ],
              [
                "335, semi-hollow",
                "Ciepły i pełen powietrza",
                "[Freddie King](artist:freddie-king) później, z ES-345",
                "Duży korpus. Tuż przy głośnym wzmacniaczu może zacząć piszczeć.",
              ],
            ],
          },
        },
        "Dwie pierwsze mają trochę dłuższe struny, około 648 milimetrów wobec 628. Dlatego kształty Fendera wydają się odrobinę sztywniejsze, a kształty Gibsona odrobinę miększe.",
      ],
    },
    {
      heading: "Sześć gitar do 500 euro",
      blocks: [
        {
          gear: [
            { id: "harley-benton-st62", text: "Trzy single i klasyczny kształt za nieduże pieniądze. Zacznij od przetwornika przy gryfie i trochę skręć barwę." },
            { id: "harley-benton-te52", text: "Dwa single, jesionowy korpus i stały mostek. Tę najłatwiej tu utrzymać w stroju." },
            { id: "harley-benton-sc450-p90", text: "Dwa przetworniki P-90: tłustsze niż w Stracie, bardziej szorstkie niż humbucker. Mnóstwo starego bluesa mieszka właśnie tam." },
            { id: "harley-benton-hb35plus", text: "Semi-hollow z litym blokiem w środku i dwoma humbuckerami. Wyciągnij gałkę głośności, a zmienią się w single. Nasz pierwszy wybór do slow bluesa w tej cenie." },
            { id: "yamaha-pacifica-112", text: "Dwa single i humbucker. Dla kogoś, kto jeszcze nie wie, jakim gitarzystą chce być." },
            { id: "squier-cv60-strat", text: "Najdroższa z szóstki. Trzy single alnico i mostek w dawnym stylu, dla tych, którzy już wiedzą, że to musi być Strat." },
          ],
        },
        "Ceny się zmieniają i różnią się w zależności od kraju, więc sprawdź aktualną, zanim się zakochasz.",
      ],
    },
    {
      heading: "Która jest twoja?",
      blocks: [
        {
          list: [
            "**Chcesz jednej ciepłej gitary do slow bluesa:** HB-35Plus.",
            "**Chcesz mieć jak najmniej kłopotów:** TE-52.",
            "**Chcesz grać po trochu wszystkiego:** Pacifica.",
            "**Musisz jeszcze kupić wzmacniacz:** ST-62 albo SC-450, a resztę wydaj na [wzmacniacz](/learn/instruments/blues-amp-buying-guide).",
          ],
        },
        "Nie możesz wybrać między dwoma kształtami Fendera? Postawiliśmy [Telecastera i Stratocastera](/learn/instruments/telecaster-vs-stratocaster-for-blues) obok siebie.",
      ],
    },
    {
      heading: "Na czym oszczędzają tanie gitary",
      blocks: [
        "Gitary w tej cenie budują głównie maszyny i wychodzi to całkiem dobrze. Oszczędności widać zwykle w drobiazgach: w kluczach, siodełku, końcówkach progów i w tym, jak starannie gitarę wyregulowano. To wszystko da się później poprawić. Skręconego gryfu nie, więc [najpierw sprawdź gryf](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
    {
      heading: "Jak sprawić, by tania gitara zaśpiewała",
      blocks: [
        {
          steps: [
            { title: "Oddaj ją do regulacji", text: "Lutnik ustawi gryf, wysokość strun i menzurę. Lepiej nie da się wydać pieniędzy na tanią gitarę." },
            { title: "Załóż świeże struny", text: "Nowy [komplet 10](gear:daddario-exl110) obudzi gitarę, która długo wisiała na ścianie w sklepie." },
            { title: "Skręć głośność do 7", text: "Wtedy masz jeszcze zapas, gdy przyjdzie solo." },
            { title: "Zagraj jedno kółko pięcioma dźwiękami", text: "Resztę zostaw pustą. [Jak grać slow blues](/learn/play/how-to-play-slow-blues) pokaże ci, jak to zrobić." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Czy Harley Benton wystarczy do bluesa?", a: "Tak, i do nauki, i na scenę. Harley Benton to własna marka Thomanna, więc nie wypróbujesz jej w każdym sklepie. Wykorzystaj czas na zwrot, żeby porządnie sprawdzić gryf, progi i strój." },
    { q: "Jakie przetworniki są najlepsze do slow bluesa?", a: "Te, przy których grasz mniej dźwięków. Humbuckery i P-90 dają grubszy dźwięk, single czystszy. Do slow bluesa zacznij od przetwornika przy gryfie." },
    { q: "Czy za 500 euro kupię prawdziwego Fendera albo Gibsona?", a: "Nowego raczej nie. Używanego Fendera czasem tak. Squier należy do Fendera, a Epiphone do Gibsona, i ich gitary mają te same kształty." },
  ],
};

export default body;
