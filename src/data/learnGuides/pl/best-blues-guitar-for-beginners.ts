import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Najlepsza gitara bluesowa na początek trzyma strój, nie boli przy graniu i sprawia, że chce się po nią sięgnąć. Napis na główce znaczy dużo mniej. Oto jak znaleźć taką za pieniądze, które masz.",
  sections: [
    {
      heading: "Akustyczna czy elektryczna?",
      blocks: [
        "Idź za płytami, które kochasz. Jeśli to [Mississippi John Hurt](artist:mississippi-john-hurt) albo [Robert Johnson](artist:robert-johnson), kup akustyczną. Jeśli to [B.B. King](artist:bb-king), [Buddy Guy](artist:buddy-guy) albo [Stevie Ray Vaughan](artist:stevie-ray-vaughan), kup elektryczną. Nigdzie nie jest napisane, że na elektryczną trzeba najpierw zasłużyć na akustyku.",
        {
          table: {
            columns: ["", "Akustyczna", "Elektryczna"],
            rows: [
              ["Brzmienie", "Delta, Piedmont, country blues", "Chicago, Teksas, slow blues"],
              ["Opuszki", "Trudniej: grubsze struny", "Łatwiej: cieńsze struny"],
              ["Bending", "Ciężka praca", "Do tego ją stworzono"],
              ["Dodatkowy koszt", "Żaden", "Wzmacniacz i kabel, od ok. 110 euro"],
              ["W nocy", "Ciche skubanie", "Słuchawki"],
            ],
          },
        },
      ],
    },
    {
      heading: "Nasze typy w trzech cenach",
      blocks: [
        "Po jednej nowej gitarze na każdy budżet. Wszystkie są na tyle popularne, że znajdziesz je też z drugiej ręki.",
        {
          gear: [
            {
              id: "harley-benton-te52",
              text: "Telecaster ma dwa przetworniki, jeden przełącznik i żadnego tremolo, z którym trzeba by walczyć, więc łatwo go nastroić. Z małym wzmacniaczem grasz za około 280 euro.",
            },
            {
              id: "yamaha-pacifica-112",
              text: "Dwa single i humbucker, więc przechodzi od cienkiego i kłującego do grubego i ciepłego. Gitara na długie lata.",
            },
            {
              id: "epiphone-es335",
              text: "Semi-hollow, dwa humbuckery i ciepły głos, który kocha slow blues. Korpus jest duży: przy drobnej budowie przymierz ją na siedząco.",
            },
          ],
        },
        "Wolisz akustyczną? [Yamaha F370](gear:yamaha-f370) za około 180 euro to porządna pierwsza gitara, a [Yamaha FG800](gear:yamaha-fg800) za około 330 euro ma lity wierzch i więcej tonu.",
      ],
    },
    {
      heading: "Czego słucha bluesowe ucho",
      blocks: [
        {
          list: [
            "**Przetworniki.** Single są jasne i odszczekują. Humbuckery są grubsze i mniej brumią. Jedno i drugie to blues: pomyśl o [Albercie Collinsie](artist:albert-collins) z Telecasterem i o [Freddiem Kingu](artist:freddie-king) z Gibsonem.",
            "**Struny.** Zacznij od kompletu 9 lub 10 na elektrycznej i od lekkich strun na akustycznej. Grube struny nie dadzą ci duszy, tylko pęcherze.",
            "**Akcja strun.** Czyli jak wysoko struny leżą nad progami. Za wysoko boli, za nisko brzęczy. Lutnik poprawi to w godzinę.",
            "**Sustain.** Zagraj jeden dźwięk i pozwól mu wybrzmieć. W slow bluesie mieszkasz w środku tego jednego dźwięku.",
          ],
        },
      ],
    },
    {
      heading: "Pięć minut kontroli w sklepie",
      blocks: [
        {
          steps: [
            {
              title: "Nastrój ją",
              text: "Potem mocno podciągnij jedną strunę dziesięć razy i sprawdź jeszcze raz. Mała różnica przy nowych strunach jest normalna. Duża nie.",
            },
            {
              title: "Zagraj na każdym progu",
              text: "Powoli, na każdej strunie. Szukaj głuchych dźwięków i brzęczenia, najbardziej od 5. do 12. progu.",
            },
            {
              title: "Spójrz wzdłuż gryfu",
              text: "Od korpusu w stronę główki. Powinien być prawie prosty i nieskręcony.",
            },
            {
              title: "Poczuj krawędzie",
              text: "Przejedź dłonią po boku gryfu. Ostre końce progów będą cię drażnić każdego dnia.",
            },
            {
              title: "Pokręć każdą gałką",
              text: "Trzaski często leczy spray do styków. Cisza to rachunek z serwisu.",
            },
          ],
        },
        "Jeszcze nie grasz? Zabierz kogoś, kto gra, albo poproś w sklepie, żeby ktoś zagrał, a ty posłuchaj z drugiej strony. Dobry sklep zrobi to z przyjemnością.",
      ],
    },
    {
      heading: "Błędy, które robi prawie każdy",
      blocks: [
        {
          list: [
            "**Wszystko na gitarę.** Potrzebujesz jeszcze stroika (darmowa aplikacja wystarczy), paska, kostek, zapasowych strun, a do elektrycznej wzmacniacza i kabla. Odłóż od 30 do 150 euro.",
            "**Gitara idola.** Rąk idola nie ma w zestawie.",
            "**Najtańszy komplet.** Niektóre są w porządku, ale w wielu siedzi wzmacniacz, przez który wszystko brzmi jak osa w puszce. Najpierw wybierz gitarę.",
            "**Czekanie na idealną.** [Hound Dog Taylor](artist:hound-dog-taylor) robił cudowny hałas na taniej japońskiej gitarze, przez wzmacniacz z popękanymi głośnikami.",
          ],
        },
      ],
    },
    {
      id: "amp-settings",
      heading: "Jak ustawić wzmacniacz do bluesa",
      blocks: [
        "Bluesowe brzmienie mieszka dokładnie tam, gdzie wzmacniacz zaczyna ustępować: czysto, gdy grasz lekko, trochę szorstko, gdy uderzysz mocniej. To punkt wyjścia, nie gotowa recepta. O reszcie decydują pokój, głośnik i twoje dłonie.",
        { figure: "amp" },
        {
          steps: [
            { title: "Najpierw ustaw wszystko na środku", text: "Bas, środek i góra prosto do góry. Wyłącz efekty i posłuchaj, co naprawdę masz." },
            { title: "Podkręcaj gain, aż dźwięk lekko pęknie", text: "I tu stop. To mniej, niż myślisz. Przy zbyt dużym gainie każdy dźwięk brzmi tak samo, cokolwiek mówi dłoń." },
            { title: "Podnieś środek, zanim ruszysz bas i górę", text: "To tam gitara śpiewa. Za mało środka brzmi pięknie w samotności i znika w zespole." },
            { title: "Głośność ustaw na końcu", text: "Wzmacniacz lampowy budzi się, gdy może trochę popracować. Dlatego w domu mały wzmacniacz to przyjaciel." },
          ],
        },
        {
          table: {
            columns: ["", "Single coil", "Humbucker"],
            rows: [
              ["Gain", "Trochę więcej", "Trochę mniej, on i tak pcha mocniej"],
              ["Bas", "Mniej więcej środek", "Trochę w dół, zwłaszcza przy gryfie"],
              ["Góra", "Trochę w dół, jeśli kłuje", "Trochę w górę, jeśli jest ciemno"],
            ],
          },
        },
        {
          list: [
            "**Przełącznik przetworników.** Przetwornik przy gryfie jest ciepły i okrągły, idealny do slow bluesa. Ten przy mostku jest ostrzejszy i przebija się, gdy chcesz być słyszany.",
            "**Gałka głośności w gitarze.** To najlepszy efekt, jaki masz. W dół na 6 albo 7, gdy ktoś śpiewa, i na 10, gdy przychodzi twoja kolej.",
            "**Gałka tonu.** Skręć ją trochę, jeśli dźwięk jest kłujący. Nie jest tam dla ozdoby.",
          ],
        },
        "Brzmi cienko i brzęczy? Pewnie masz za dużo gainu i za mało środka. Każdemu z nas się to zdarza.",
        "Nie masz jeszcze wzmacniacza? Zajrzyj do [poradnika o wzmacniaczach do bluesa](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Pierwszy wieczór",
      blocks: [
        "Nastrój gitarę do dźwięków poniżej, usiądź i zagraj powoli jedno niskie E, a stopa niech wybija rytm. Potem przejdź do [pierwszej lekcji kursu gitary](/learn/play/guitar). Nic nie kosztuje i zaczyna się od tego, jak to w ogóle trzymać.",
        { tool: "tuner" },
      ],
    },
  ],
  faq: [
    {
      q: "Do bluesa lepszy jest Stratocaster czy Les Paul?",
      a: "Na obu powstały wielkie bluesowe płyty. Gitara typu Strat jest lżejsza i jaśniejsza, typu Les Paul cięższa i grubsza w brzmieniu. Weź do ręki obie i wybierz tę, która po pół godzinie wciąż jest wygodna.",
    },
    {
      q: "Jaki rozmiar gitary dla dwunastolatka?",
      a: "Większość dwunastolatków radzi sobie z pełnowymiarową gitarą elektryczną. Jeśli ręka musi się wyciągać nad dużym pudłem akustycznym, wybierz mniejszy korpus albo gitarę 3/4.",
    },
    {
      q: "Czy mogę uczyć się bluesa na gitarze klasycznej z nylonowymi strunami?",
      a: "Akordów, rytmu i formy 12-bar tak. Bending i slide słabo wychodzą na nylonie, więc z czasem przejdź na gitarę ze strunami stalowymi. Nigdy nie zakładaj stalowych strun na gitarę klasyczną, bo gryf może nie wytrzymać naciągu.",
    },
    {
      q: "Ile minie, zanim zagram bluesowy numer?",
      a: "Przy piętnastu minutach w większość dni wolny 12-bar na trzech akordach jest w zasięgu w jakieś dwa miesiące. Będzie wolny i trochę szorstki. I będzie bluesem.",
    },
  ],
};

export default body;
