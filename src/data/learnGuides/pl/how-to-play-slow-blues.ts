import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues ma mało dźwięków i żadnej kryjówki. Dlatego jest trudny i dlatego nawet ktoś początkujący może już pierwszego wieczoru powiedzieć nim coś prawdziwego. Liczy się pięć rzeczy: czas, dotyk, bendy, odpowiedzi i cisza.",
  sections: [
    {
      heading: "Licz dobrze: wolna triola",
      blocks: [
        "Szybki shuffle podskakuje. Slow blues się kołysze. W każdym uderzeniu siedzą trzy małe kroki, a muzycy zapisują to jako 12/8. Powiedz to powoli i tupnij na cyfrach:",
        "**RAZ**-i-a, **DWA**-i-a, **TRZY**-i-a, **CZTE**-ry-a.",
        "To jeden takt. Przy 60 uderzeniach na minutę trwa cztery sekundy, a ty się zdziwisz, jak długie są cztery sekundy. Najczęstszy błąd w slow bluesie to nerwy i pośpiech. Zanim weźmiesz instrument, poćwicz samą stopą i głosem.",
        { tool: "counter" },
        "[Poradnik o 12-bar](/guides/12-bar-blues) wyjaśnia, skąd biorą się akordy, jeśli oprócz drogi chcesz mieć też mapę.",
      ],
    },
    {
      heading: "Graj późno, ale nie wolno",
      blocks: [
        "Posłuchaj, jak [Jimmy Reed](artist:jimmy-reed) albo [Muddy Waters](artist:muddy-waters) siedzą tuż za uderzeniem, jakby odchylali się na krześle. Rytm idzie dalej. Im się po prostu nie spieszy, żeby go dogonić.",
        "Spróbuj: puść podkład i przez osiem taktów stawiaj jeden dźwięk dokładnie na RAZ. Potem przez osiem taktów ten sam dźwięk o włos za RAZ. To drugie to feeling. Żadnych czarów, parę setnych sekundy i luźne ramię.",
      ],
    },
    {
      heading: "Dotyk: jeden dźwięk, pięć sposobów",
      blocks: [
        "Weź jeden dźwięk i zostań przy nim przez minutę. Zagraj go miękko, zagraj twardo, daj mu wybrzmieć, utnij go, niech zadrży. [B.B. King](artist:bb-king) potrafił wejść na scenę i dokładnie tym kupić całą salę.",
        {
          list: [
            "**Gitara:** bliżej gryfu jest ciepło, bliżej mostka jest pazur. Spróbuj kciuka zamiast kostki. Vibrato idzie z nadgarstka, nie z opuszka.",
            "**Harmonijka:** zacznij dźwięk miękkim „ha”, potem twardym „ka”. Otwieraj i zamykaj dłonie. Ton rodzi się w gardle i w piersi, nie w harmonijce.",
          ],
        },
      ],
    },
    {
      heading: "Bendy: najpierw celuj, potem pchaj",
      blocks: [
        "Bend musi mieć dokąd iść. Jeśli przypadkiem stanie w pół drogi, brzmi kwaśno. Jeśli stanie tam, bo tak chcesz, to jest blues. Różnica polega na tym, że najpierw słyszysz go w głowie.",
        {
          steps: [
            {
              title: "Zagraj dźwięk, do którego idziesz",
              text: "Na gitarze dwa progi wyżej. Na harmonijce go zaśpiewaj.",
            },
            {
              title: "Wróć i podciągnij albo opuść do niego",
              text: "Struny gitary idą w górę, stroiki harmonijki zwykle w dół.",
            },
            {
              title: "Porównaj",
              text: "Zagraj cel jeszcze raz. Udało się dojść? W tym tygodniu prawie wystarczy.",
            },
            {
              title: "Przytrzymaj go przez dwa uderzenia",
              text: "Bend, który umiesz utrzymać, jest twój.",
            },
          ],
        },
        "Na gitarze użyj trzech palców naraz: serdeczny na strunie, dwa za nim do pomocy. [Lekcja bendingu](/learn/play/guitar) i [pierwszy bend na harmonijce](/learn/play/harmonica) zaczynają od samego początku.",
        { figure: "guitar-bend" },
        { figure: "harp-bend" },
      ],
    },
    {
      heading: "Fingerpicking: kciuk to cały zespół",
      blocks: [
        "Odłóż kostkę na jeden wieczór. [Lightnin' Hopkins](artist:lightnin-hopkins) i [Big Bill Broonzy](artist:big-bill-broonzy) pozwalali kciukowi dudnić na jednym niskim dźwięku, a palce opowiadały historię. Brzmi to jak dwie osoby. A to jedna, z upartym kciukiem.",
        { figure: "fingerpicking" },
        "Zacznij od samego kciuka, przez dwie minuty, aż stopa sama zacznie przytupywać. Potem dodaj jeden palec. Jeśli kciuk staje, gdy wchodzi palec, grasz za szybko. Później kciuk może chodzić między dwiema basowymi strunami, tak jak u [Mississippi John Hurt](artist:mississippi-john-hurt). Na harmonijce zrobisz to samo stopą: ona trzyma rytm, usta odpowiadają.",
      ],
    },
    {
      heading: "Wołanie i odpowiedź",
      blocks: [
        "Blues to rozmowa. Wokalista mówi linijkę, gitara odpowiada. To przyszło z pieśni pracy i z kościoła, gdzie jeden głos wołał, a wszyscy odpowiadali.",
        {
          steps: [
            {
              title: "Zaśpiewaj albo zanuć linijkę na dwa takty",
              text: "Cokolwiek. „I woke up this morning” już nieraz zadziałało.",
            },
            {
              title: "Odpowiedz na instrumencie przez dwa takty",
              text: "Weź rytm z tego, co przed chwilą było zaśpiewane. Trzy, cztery dźwięki.",
            },
            {
              title: "Zaśpiewaj linijkę jeszcze raz",
              text: "Te same słowa. Tak zbudowana jest zwrotka.",
            },
            { title: "Odpowiedz inaczej", text: "Zmień tylko ostatni dźwięk." },
            {
              title: "Zaśpiewaj puentę i odpowiedz ostatni raz",
              text: "Skończ na dźwięku domowym i daj mu wybrzmieć.",
            },
          ],
        },
        "Nie lubisz śpiewać? Nuć. Nikt nie słucha, a twoje granie zacznie oddychać we właściwych miejscach.",
        { figure: "verse" },
      ],
    },
    {
      heading: "Cisza",
      blocks: [
        "Oto ćwiczenie, które trochę boli: graj jeden takt, potem milcz jeden takt, przez całą formę. Nie zapełniaj. Słuchaj zespołu, pokoju albo własnej stopy. Po kilku okrążeniach zauważysz, że ludzie czekają na twój następny dźwięk. I to dlatego, że go nie ma.",
        "[Peter Green](artist:peter-green) był w tym mistrzem. [Otis Rush](artist:otis-rush) też. Puść jednego z nich i policz, jak długo czekają.",
      ],
    },
    {
      heading: "Turnaround: droga z powrotem na początek",
      blocks: [
        "Ostatnie dwa takty 12-bar to turnaround. Mówią: jeszcze nie skończyliśmy, siedźcie. [Robert Johnson](artist:robert-johnson) robił z nich małe arcydzieła.",
        { figure: "turnaround" },
        "Graj go tak wolno, żeby dało się liczyć na głos, i pilnuj, żeby B7 trafił dokładnie na raz. W polskich śpiewnikach ten akord to często H7. Harmonijka: w takcie 11 zostań na kanale 2 na wdechu, a w takcie 12 przejdź na kanał 1 na wdechu. Jeśli to koniec utworu, odpuść B7 i zostań w domu, na E.",
      ],
    },
    {
      heading: "Zagraj to teraz",
      blocks: [
        "Slow blues w E, 60 uderzeń na minutę. Gitara: użyj pięciu dźwięków z lekcji [Twoje pierwsze bluesowe dźwięki](/learn/play/guitar). Harmonijka: w tonacji A, i trzymaj się blisko kanału 2 na wdechu.",
        { tool: "backing" },
        "Pierwsze okrążenie: tylko licz. Drugie: jeden dźwięk na takt. Trzecie: pytaj i odpowiadaj. Potem zrób przerwę, a jutro jeszcze raz.",
      ],
    },
  ],
  faq: [
    {
      q: "Jakie tempo ma slow blues?",
      a: "Zwykle gdzieś między 40 a 70 uderzeń na minutę, liczone w czterech wolnych uderzeniach po trzy małe kroki. Jeśli na każde uderzenie spokojnie zdążysz powiedzieć „raz-i-a”, jest mniej więcej dobrze.",
    },
    {
      q: "Jakiej skali używa się w slow bluesie?",
      a: "Zacznij od pentatoniki molowej, pięć dźwięków. Potem dodaj obniżoną kwintę, czyli blue note, a później tercję wielką, która wszystko osładza. B.B. King ciągle mieszał słodkie z kwaśnym.",
    },
    {
      q: "Którego slow bluesa nauczyć się najpierw?",
      a: "Wybierz taki, który kochasz, z wyraźną formą 12-bar. „Five Long Years”, „Sweet Little Angel” i „Stormy Monday” gra się na jamach na całym świecie. Dodatkowe akordy w „Stormy Monday” zostaw na później.",
    },
  ],
};

export default body;
