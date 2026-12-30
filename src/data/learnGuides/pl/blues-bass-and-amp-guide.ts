import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Bas elektryczny czy kontrabas, jak duży wzmacniacz i co zrobić, żeby gryf przestał się kłócić? Tu znajdziesz wszystko, żeby od razu dobrze kupić, samemu ustawić bas i wydobyć z niego bluesa.",
  sections: [
    {
      id: "choose",
      heading: "Bas elektryczny czy kontrabas?",
      blocks: [
        {
          table: {
            columns: ["", "Bas elektryczny", "Kontrabas"],
            rows: [
              ["Początek", "Jeszcze tego samego wieczoru", "Kilka tygodni, aż dźwięk się ułoży"],
              ["Brzmienie", "Okrągłe i czytelne, znosi głośność", "Ciepłe i krótkie, drewno i powietrze"],
              ["Miejsce", "Za drzwiami", "Kąt salonu i duży samochód"],
              ["Bez wzmacniacza", "Prawie bezgłośny", "Wypełnia pokój"],
              ["Pasuje do", "Chicago, Teksas, soul blues, blues rock", "Wczesne Chicago, jump, blues akustyczny"],
            ],
          },
        },
        "Jeśli się wahasz, weź elektryczny. Na kontrabas zawsze możesz przejść później, a dźwięki będziesz już znać.",
      ],
    },
    {
      id: "electric",
      heading: "Wybór basu elektrycznego",
      blocks: [
        { photo: "precision-bass", caption: "Precision Bass w futerale. Leo Fender zaczął sprzedawać ten model w 1951 roku, a dzielony przetwornik pojawił się w 1957." },
        {
          list: [
            "**P-bass:** jeden dzielony przetwornik pośrodku. Gruby, prosty i nie da się go ustawić całkiem źle. To brzmienie bardzo wielu bluesowych płyt.",
            "**J-bass:** dwa przetworniki i smuklejszy gryf. Więcej warkotu i więcej możliwości.",
            "**PJ:** przetwornik P i J w jednym basie. Dobry wybór, gdy jeszcze nie wiesz, co lubisz.",
            "**Krótka menzura (30 cali):** progi są bliżej siebie. Przyjazna dla dzieci, małych dłoni i zmęczonych ramion. Zwykła długość to 34 cale.",
          ],
        },
        {
          gear: [
            { id: "la-select-bass", text: "Cały bas za niewielkie pieniądze. To, co zostanie, wydaj na wzmacniacz i godzinę regulacji." },
            { id: "squier-affinity-pj", text: "Dwa przetworniki, więc masz i gruby dźwięk, i warkot. Najbezpieczniejszy pierwszy bas na liście." },
            { id: "fender-player-ii-p", text: "Klasyczny P-bass. Wytrzyma trzydzieści lat i łatwo go odsprzedać." },
          ],
        },
        "Gryf jest za długi? Spróbuj tego:",
        {
          gear: [
            { id: "ibanez-tmb30", text: "Krótki gryf, mała waga i dwa przetworniki. Dobry dla młodzieży i dla tych, którzy grają na siedząco." },
          ],
        },
      ],
    },
    {
      id: "strings",
      heading: "Struny: okrągłe czy płaskie?",
      blocks: [
        "Struny zmieniają brzmienie bardziej niż nowy bas.",
        {
          list: [
            "**Roundwound** mają rowki, które czujesz pod palcem. Jasny dźwięk z odrobiną szurania. Są na większości nowych basów.",
            "**Flatwound** są gładkie jak linijka. Ciemny, krótki dźwięk, bliski kontrabasowi. Starczają na długo i są łagodne dla palców.",
          ],
        },
        {
          gear: [
            { id: "daddario-exl170", text: "Zwykłe roundwoundy 45 do 100. Zmień je, gdy bas brzmi jak mokra lina." },
            { id: "daddario-chromes-ecb81", text: "Flatwoundy do starego brzmienia. Założysz raz i może już nigdy nie wrócisz." },
          ],
        },
        "Zmieniaj po jednej strunie, wtedy gryf zachowa napięcie.",
      ],
    },
    {
      id: "setup",
      heading: "Ustaw bas elektryczny samodzielnie",
      blocks: [
        "Potrzebujesz kluczy imbusowych, małego śrubokręta, stroika, kapodastra i linijki z podziałką co pół milimetra. Najpierw nowe struny, a potem wszystko w tej kolejności.",
        { figure: "bass-setup" },
        {
          steps: [
            { title: "Nastrój bas", text: "Wszystkie pomiary mają sens tylko przy nastrojonych strunach." },
            { title: "Zmierz wygięcie gryfu", text: "Kapodaster na 1. progu. Dociśnij strunę E na ostatnim progu. Przy 8. progu powinno być około 0,3 mm powietrza, mniej więcej wizytówka." },
            { title: "Delikatnie wyreguluj pręt", text: "Za dużo powietrza: kręć zgodnie z zegarem. Za mało: w drugą stronę. Ćwierć obrotu, nastrój, zmierz znowu. Jeśli stawia opór, przestań i idź do lutnika." },
            { title: "Ustaw wysokość strun", text: "Mierz przy 17. progu, bez kapodastra. Około 2,4 mm dla E i 2,0 mm dla G to dobry początek. Jeśli brzęczy wszędzie, podnieś trochę." },
            { title: "Ustaw przetwornik", text: "Dociśnij strunę na ostatnim progu. Około 2,8 mm pod E i 2,0 mm pod G. Za blisko daje nierówny dźwięk i dziwne tony." },
            { title: "Ustaw oktawę", text: "Porównaj flażolet nad 12. progiem z dźwiękiem dociśniętym w tym samym miejscu. Jeśli dociśnięty jest za wysoki, przesuń siodełko mostka do tyłu. Jeśli za niski, do przodu." },
          ],
        },
        "Liczby to punkt wyjścia Fendera dla zwykłego gryfu o promieniu od 9,5 do 12 cali. Grasz mocno? Daj struny odrobinę wyżej. Nie chcesz kręcić śrubami? Zanieś bas raz do lutnika. To zmienia tani bas bardziej niż cokolwiek innego.",
      ],
    },
    {
      id: "knobs",
      heading: "Pokrętła w basie",
      blocks: [
        {
          list: [
            "**Głośność:** zacznij od maksimum i cofnij trochę, jeśli robi się ostro.",
            "**Tone:** skręć o połowę. Do starego bluesa prawie do zera.",
            "**Dwa pokrętła głośności (J albo PJ):** przetwornik przy gryfie na maksimum, tylny na pół.",
            "**Miejsce szarpnięcia:** bliżej gryfu jest ciepło, bliżej mostka warczy. To najlepsza regulacja barwy, jaką masz, i to za darmo.",
          ],
        },
      ],
    },
    {
      id: "upright",
      heading: "Wybór kontrabasu",
      blocks: [
        "Większość dorosłych gra na 3/4. Brzmi to jak coś małego, ale to normalny rozmiar. 4/4 zdarza się rzadko.",
        {
          list: [
            "**Sklejka** znosi suche powietrze, podróże i piwnice. Do bluesa w zupełności wystarcza, a wielu woli jej krótki dźwięk.",
            "**Lita płyta wierzchnia** daje więcej głębi i życia, ale łatwiej pęka w suchym powietrzu. Trzymaj wilgotność od 40 do 60 procent.",
            "**Kontrabas elektryczny** ma tę samą menzurę i to samo czucie, ale mieści się w małym aucie i nie wyje na scenie.",
          ],
        },
        {
          gear: [
            { id: "electric-double-bass", text: "Smukły kontrabas z przetwornikiem, przedwzmacniaczem i wyjściem na słuchawki. Możesz ćwiczyć w środku nocy." },
            { id: "student-double-bass", text: "Akustyczny 3/4 ze sklejkową płytą, smyczkiem i futerałem. Zniesie życie w trasie." },
            { id: "deluxe-double-bass", text: "Lita, rzeźbiona płyta i cieplejszy dół. Dla tych, którzy wiedzą, że to będzie kontrabas." },
          ],
        },
        "Odłóż trochę pieniędzy na lutnika. Nowy kontrabas prawie zawsze trzeba ustawić, zanim będzie się na nim dobrze grało.",
      ],
    },
    {
      id: "upright-setup",
      heading: "Ustawienie kontrabasu",
      blocks: [
        {
          list: [
            "**Mostek** jest luźny i trzymają go struny. Ma stać prosto, stopkami płasko na płycie, na wysokości nacięć w otworach f. Jeśli pochyla się ku gryfowi, poluzuj trochę struny i ostrożnie wyprostuj go obiema rękami.",
            "**Wysokość strun** mierzy się przy końcu podstrunnicy. Typowe ustawienie klasyczne to około 10 mm dla E i 5 mm dla G. Wielu grających pizzicato ma o połowę mniej. Jeśli mostek ma pokrętła, możesz kręcić samodzielnie, równo po obu stronach.",
            "**Duszy** wewnątrz instrumentu nigdy nie ruszaj. Jeśli się przewróci, poluzuj struny i zadzwoń do lutnika.",
            "**Struny:** jelitowe lub syntetyczne dają łupnięcie i krótkie wybrzmienie. Stalowe brzmią dłużej i łatwiej je nagłośnić.",
          ],
        },
        { photo: "alex-dixon-basses", caption: "Alex Dixon z basem typu P i kontrabasem. Ta sama robota, dwa temperamenty." },
      ],
    },
    {
      id: "amps",
      heading: "Wybór wzmacniacza basowego",
      blocks: [
        "Niskie dźwięki potrzebują więcej mocy niż wysokie. Wzmacniacz gitarowy 20 W jest głośny. Basowy 20 W jest do salonu. Nie graj głośno na basie przez wzmacniacz gitarowy, bo jego głośnik nie jest do tego zbudowany.",
        { photo: "bass-and-amp", caption: "Precision Bass i Fender Bassman. Pierwszy Bassman powstał właśnie dla takiego basu." },
        {
          table: {
            columns: ["Gdzie", "Ile potrzebujesz"],
            rows: [
              ["W domu", "10 do 40 W, głośnik 8 cali albo słuchawki"],
              ["Próba bez perkusji", "40 do 50 W"],
              ["Zespół z perkusją", "100 W lub więcej, 12 cali albo 2 x 10"],
              ["Większa scena", "300 do 500 W albo sygnał prosto do nagłośnienia"],
            ],
          },
        },
        "W domu:",
        {
          gear: [
            { id: "vox-amplug-3-bass", text: "Wielkości pudełka zapałek. Prosto do basu, słuchawki i nikt cię nie słyszy." },
            { id: "fender-rumble-25", text: "Lekki i prosty, z wyjściem na słuchawki. Zaczynało na nim całe pokolenie." },
            { id: "ampeg-rocket-bass-108", text: "30 W i okrągłe brzmienie Ampega, na którym wychowało się wielu basistów." },
          ],
        },
        "Z zespołem:",
        {
          gear: [
            { id: "orange-crush-bass-50", text: "12 cali i wbudowany stroik. Dobry na próby i do małych sal." },
            { id: "fender-rumble-100", text: "Najmniej, co postawilibyśmy obok perkusji. Łatwy do noszenia." },
            { id: "fender-rumble-500", text: "2 x 10 cali i zapas mocy. Waży mniej, niż myślisz." },
          ],
        },
      ],
    },
    {
      id: "settings",
      heading: "Dobre bluesowe brzmienie w pięć minut",
      blocks: [
        {
          table: {
            columns: ["", "Bas", "Niski środek", "Wysoki środek", "Góra"],
            rows: [
              ["Stare Chicago", "5", "6", "4", "2"],
              ["Shuffle z zespołem", "5", "7", "5", "4"],
              ["Slow blues", "6", "5", "4", "3"],
              ["Blues rock", "5", "6", "7", "5"],
            ],
          },
        },
        "Na tej skali 5 to środek. Zacznij tam i ruszaj jednym pokrętłem naraz. Jeśli giniesz w zespole, podnieś środek, a nie bas. Jeśli sala dudni, skręć bas i postaw wzmacniacz wyżej niż na podłodze.",
      ],
    },
    {
      id: "pickup",
      heading: "Kontrabas przez wzmacniacz",
      blocks: [
        "Kontrabas i duża głośność to kłótnia ze sprzężeniem. Wygrasz ją tak:",
        {
          steps: [
            { title: "Załóż przetwornik", text: "Łapie dźwięk z drewna, a nie z powietrza." },
            { title: "Stań z przodu i z boku", text: "Wzmacniacz nie może celować prosto w otwory f." },
            { title: "Zetnij sam dół", text: "Jeśli jest filtr oznaczony HPF albo low cut, użyj go. Dudnienie znika, dźwięk zostaje." },
            { title: "Odwróć fazę", text: "Masz przycisk fazy? Sprawdź obie pozycje i wybierz tę, która mniej wyje." },
          ],
        },
        {
          gear: [
            { id: "kna-db-1", text: "Wciska się w mostek bez zmian w instrumencie. Łatwy początek." },
            { id: "fishman-bp-100", text: "Dwa elementy przy mostku i mocny, wyraźny dźwięk, który się przebija." },
          ],
        },
      ],
    },
    {
      id: "used",
      heading: "Kupujesz używany?",
      blocks: [
        {
          list: [
            "Spójrz wzdłuż gryfu. Powinien być prawie prosty, bez skręcenia.",
            "Zagraj każdy próg na każdej strunie. Słuchaj brzęczenia i martwych dźwięków.",
            "Pokręć wszystkim. Trzaski naprawia się tanio, krzywy gryf nie.",
            "W kontrabasie szukaj pęknięć płyty, rozklejonych krawędzi i poluzowanego gryfu.",
            "Zabierz kogoś, kto gra. Kosztuje to jedną kawę.",
          ],
        },
        "Zostaje tylko zacząć. [Naucz się grać na bluesowym basie](/learn/play/blues-bass) przeprowadzi cię przez pierwsze 12-bar.",
      ],
    },
  ],
  faq: [
    { q: "Ile watów potrzebuję na bas z perkusją?", a: "Przy akustycznej perkusji licz co najmniej 100 W. Jeśli klub ma nagłośnienie, wystarczy mniejszy wzmacniacz dla siebie i sygnał do miksera." },
    { q: "Czy mogę grać na basie przez wzmacniacz gitarowy?", a: "Bardzo cicho tak. Głośno możesz zniszczyć głośnik. Bezpieczniejszy jest mały wzmacniacz basowy albo słuchawkowy." },
    { q: "Jaki bas dla dziecka?", a: "Z krótką menzurą, 30 cali. Łatwiej go objąć i mniej waży. Wielu dorosłych też przy nim zostaje." },
    { q: "Jak często trzeba regulować bas?", a: "Sprawdzaj go, gdy zmienia się pora roku. Gryf pracuje razem z wilgotnością. Często wystarczy ćwierć obrotu pręta." },
  ],
};

export default body;
