import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Piętnaście minut dziennie, pięć dni w tygodniu, przez dwanaście tygodni. Ten plan prowadzi cię przez nasze darmowe lekcje we właściwej kolejności i pomaga, kiedy coś brzmi źle. Na końcu grasz 12-bar bluesa drugiemu człowiekowi.",
  sections: [
    {
      heading: "Jak działa plan",
      blocks: [
        {
          list: [
            "**Trzy minuty:** rozgrzej się czymś, co już umiesz.",
            "**Osiem minut:** lekcja tygodnia, powoli.",
            "**Cztery minuty:** graj dla frajdy, z podkładem albo bez.",
          ],
        },
        "Jeśli tydzień nie wystarczy, weź dwa. Tu nie ma egzaminu. Gdy wypadnie ci kilka dni, zacznij jeszcze raz od lekcji z zeszłego tygodnia i idź dalej. I raz w tygodniu nagraj się telefonem. Będzie ci się zdawało, że nic się nie dzieje, dopóki w szóstym tygodniu nie posłuchasz pierwszego.",
        "Zanim zaczniesz, potrzebujesz nastrojonego instrumentu. Jeśli jeszcze go nie masz, przeczytaj [Wybierz swój instrument bluesowy](/learn/instruments).",
      ],
    },
    {
      id: "guitar",
      heading: "Gitara: tydzień po tygodniu",
      blocks: [
        "Wszystkie lekcje są w [kursie gitary](/learn/play/guitar). Gramy w E, na akordach E, A i H7. W angielskich książkach i filmach H7 nazywa się B7. To ten sam akord.",
        {
          unnumbered: true,
          steps: [
            {
              title: "Tydzień 1: Najpierw uszy, Strojenie i trzymanie",
              text: "Zanim zagrasz choć jeden dźwięk, policz na głos dwanaście taktów razem z podkładem. Potem nastrój, usiądź wygodnie i uderz w struny. Gotowe, kiedy wszystkie sześć brzmi czysto.",
            },
            {
              title: "Tydzień 2: E i A",
              text: "Zmieniaj między dwoma akordami. Gotowe, kiedy cztery razy przejdziesz E, A, E bez zatrzymania.",
            },
            {
              title: "Tydzień 3 i 4: 12 taktów, powoli",
              text: "Dochodzi H7 i grasz całą formę. To ten duży kawałek, więc dostaje dwa tygodnie. Gotowe, kiedy policzysz i zagrasz wszystkie dwanaście taktów i się nie zgubisz.",
            },
            {
              title: "Tydzień 5: Shuffle",
              text: "Długo, krótko, długo, krótko. Mów to na głos, kiedy grasz. Gotowe, kiedy po całej minucie nadal buja.",
            },
            {
              title: "Tydzień 6: Tłumienie i akcenty",
              text: "Naucz się zatrzymywać akord. Cisza to połowa rytmu.",
            },
            {
              title: "Tydzień 7: Hammer-on i smak slide'a",
              text: "Dwa dźwięki z jednego uderzenia. Jeśli masz slide, weź też lekcję slide'a. Jeśli nie, zagraj shuffle z piątego tygodnia z nową sztuczką w środku.",
            },
            {
              title: "Tydzień 8: Bending i vibrato",
              text: "Pchaj strunę, aż dźwięk naprawdę dojdzie na miejsce. Najpierw go zaśpiewaj, potem podciągnij do tego, co zaśpiewane.",
            },
            {
              title: "Tydzień 9: Twoje pierwsze bluesowe dźwięki",
              text: "Pięć dźwięków, które do siebie należą. Graj je powoli w górę i w dół i zatrzymaj się na tym, który ci się podoba.",
            },
            {
              title: "Tydzień 10: Wołanie, odpowiedź i przestrzeń",
              text: "Zapytaj czterema dźwiękami, poczekaj, odpowiedz czterema innymi.",
            },
            {
              title: "Tydzień 11: Twoja pierwsza bluesowa fraza",
              text: "Jedna fraza, która jest twoja, na wolnym 12-barze.",
            },
            {
              title: "Tydzień 12: Zagraj komuś",
              text: "Dwa okrążenia 12-bar: jedno z akordami, jedno z twoją frazą. Koleżance, wnukowi, w ostateczności kotu. I masz za sobą pierwszą publiczność.",
            },
          ],
        },
        "Tu nastroisz gitarę. Struny idą od niskiej do wysokiej.",
        { tool: "tuner" },
      ],
    },
    {
      id: "harmonica",
      heading: "Harmonijka: tydzień po tygodniu",
      blocks: [
        "Wszystkie lekcje są w [kursie harmonijki](/learn/play/harmonica). Używa harmonijki A i daje ci bluesa w E, więc możesz grać z kimś, kto idzie planem gitarowym.",
        {
          unnumbered: true,
          steps: [
            {
              title: "Tydzień 1: Najpierw uszy, Trzymanie i szczelność",
              text: "Policz dwanaście taktów. Potem weź harmonijkę, rozluźnij usta i oddychaj przez kanał 4. Gotowe, kiedy jeden dźwięk trwa cały oddech.",
            },
            {
              title: "Tydzień 2: Pojedynczy dźwięk vs. akord",
              text: "Z trzech kanałów na jeden i z powrotem. Gotowe, kiedy to ty decydujesz, co wyjdzie.",
            },
            {
              title: "Tydzień 3: Druga pozycja",
              text: "Wdech na kanałach od 1 do 4. W bluesie tu jest dom. Zostań tam, aż ci się spodoba.",
            },
            {
              title: "Tydzień 4 i 5: Jeden riff na 12 taktów",
              text: "Wdech 4, wdech 3, wydech 2, wdech 2. Powoli i równo, aż zrobi się nudno.",
            },
            {
              title: "Tydzień 6: Rytmiczne powtarzanie",
              text: "Ten sam riff dziesięć razy, dokładnie tak samo, jak pociąg.",
            },
            {
              title: "Tydzień 7 i 8: Pierwszy bend",
              text: "Kanał 2, wdech. W ustach od „i” do „o”. Próbuj pięć minut dziennie, nie więcej, a przez resztę czasu graj riff.",
            },
            {
              title: "Tydzień 9: Kontrola bendu i vibrato",
              text: "Zostań tam na dole przez dwie sekundy. Jeśli bendu jeszcze nie ma, oddaj mu ten tydzień, a kontrolą zajmij się później.",
            },
            {
              title: "Tydzień 10: Barwa, atak i efekty ręką",
              text: "Otwieraj i zamykaj dłonie. Tam mieszka wah-wah.",
            },
            {
              title: "Tydzień 11: Wołanie i odpowiedź",
              text: "Zagraj riff, poczekaj i niech następny skończy się inaczej.",
            },
            {
              title: "Tydzień 12: Budowanie bluesowej frazy, dla kogoś",
              text: "Twój riff, jeden bend, jeden takt pauzy, na wolnym 12-barze. I jedna osoba, która słucha.",
            },
          ],
        },
        "Dotykaj kanałów, żeby usłyszeć, jak powinny brzmieć. To harmonijka A, a dom jest zaznaczony.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Licz z nami: 12-bar w E",
      blocks: [
        "Naciśnij start i licz na głos razem z klikiem. Najpierw tylko licz. Potem graj akord, który się podświetla, jedno uderzenie na takt. Na harmonijce rób wdech na kanałach od 1 do 4, kiedy świeci E, a przy pozostałych odpoczywaj.",
        { tool: "counter" },
        "Kiedy to już siedzi, przejdź do prawdziwej muzyki. Ten podkład jest wolny, w E, i ma cały czas świata.",
        { tool: "backing" },
      ],
    },
    {
      heading: "Kiedy brzmi źle",
      blocks: [
        {
          list: [
            "**Struna brzęczy:** przysuń palec tuż do metalowego progu i sprawdź, czy nie opiera się o sąsiednią strunę. Mocniejsze dociskanie rzadko pomaga.",
            "**Zmiana akordu przychodzi za późno:** przy zmianie powiedz na głos numer taktu. Słowo pociągnie rękę.",
            "**Gubisz się gdzieś przy 7. albo 8. takcie:** prawie każdy tak ma. Wyklaszcz ten fragment trzy razy bez instrumentu.",
            "**Shuffle robi się płaski i równy:** mów „bum-ba, bum-ba” i pozwól, żeby „ba” się spóźniało.",
            "**W solówce jest ciasno:** zagraj o połowę mniej dźwięków, o połowę wolniej.",
            "**Harmonijka daje kilka dźwięków naraz:** usta są za szeroko. Pomyśl o gwizdaniu.",
            "**Harmonijka brzmi, jakby ktoś ją dusił:** za mocno dociskasz albo za mocno oddychasz. Opuść szczękę i graj tak, jakby w pokoju ktoś spał.",
          ],
        },
      ],
    },
    {
      heading: "A potem?",
      blocks: [
        "Jeszcze jedno okrążenie. Za drugim razem usłyszysz rzeczy, które wcześniej umknęły. Głębiej wejdziesz z poradnikiem [Jak grać slow blues](/learn/play/how-to-play-slow-blues). Możesz też znaleźć kogoś do pary i przeczytać [Wspólne granie bluesa](/learn/play/playing-blues-together).",
      ],
    },
  ],
  faq: [
    {
      q: "Ile trwa nauka gitary bluesowej?",
      a: "Do prostego 12-bara: dwa, trzy miesiące po piętnaście minut w większość dni. Do swobody na jamie: często rok albo dwa. Do końca: tego jeszcze nikomu się nie udało.",
    },
    {
      q: "Czy muszę znać nuty?",
      a: "Nie. Blues szedł zwykle z ucha do ucha. Pomaga znajomość nazw akordów i umiejętność liczenia do dwunastu.",
    },
    {
      q: "Czy 15 minut dziennie naprawdę wystarczy?",
      a: "Tak, na początku. Palce i usta uczą się między ćwiczeniami, kiedy ty robisz coś innego. Piętnaście minut codziennie wygrywa z dwiema godzinami w niedzielę.",
    },
  ],
};

export default body;
