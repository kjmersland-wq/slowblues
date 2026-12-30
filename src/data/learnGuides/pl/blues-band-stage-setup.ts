import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Kto gdzie stoi, który kabel dokąd idzie i co ma leżeć w walizce? Oto sceniczny przepis na mały zespół bluesowy, od salonu po festiwal, dla ludzi w wieku 15 lat i w wieku 75.",
  sections: [
    {
      id: "stage",
      heading: "Kto gdzie stoi?",
      blocks: [
        { figure: "stage-plan" },
        "Jedna zasada jest ważniejsza od reszty: **wszyscy widzą perkusję, a zza perkusji widać wszystkich.** Reszta z tego wynika.",
        {
          list: [
            "**Perkusja** z tyłu na środku, na dywanie.",
            "**Bas** po stronie hi-hatu. Widać stamtąd stopę perkusisty i oboje brzmią jak jedno.",
            "**Gitara** po drugiej stronie, wzmacniacz lekko na skos z tyłu.",
            "**Klawisze** na zewnątrz, obrócone w połowie do zespołu, żeby było widać ręce i oczy.",
            "**Wokal** z przodu na środku. **Harmonijka** obok, we własnej małej kieszeni.",
          ],
        },
        "Jeśli jest ciasno, stójcie blisko. Zespół, który musi do siebie krzyczeć, gra gorzej niż ten, który czasem się potyka.",
        { photo: "blues-band-stage", caption: "Geoff Garbow Band na Ealing Blues Festival w Londynie. Zwróć uwagę na odsłuchy z przodu, wzmacniacze z tyłu i odległości między ludźmi." },
      ],
    },
    {
      id: "sizes",
      heading: "Ile sprzętu potrzebujecie?",
      blocks: [
        {
          table: {
            columns: ["Gdzie", "Co idzie przez nagłośnienie", "Reszta"],
            rows: [
              ["Salon i sala prób", "Tylko wokal", "Wzmacniacze radzą sobie same"],
              ["Pub, 30 do 80 osób", "Wokal, harmonijka, klawisze", "Gitara, bas i perkusja prosto na salę"],
              ["Sala, 80 do 200 osób", "Wszystko powyżej plus bas i bęben basowy", "Mikrofon przed wzmacniaczem gitary"],
              ["Festiwal", "Wszystko", "Decyduje realizator dźwięku. Bądźcie mili"],
            ],
          },
        },
        "Większość zespołów bluesowych używa za dużo sprzętu, a nie za mało. Zacznijcie od wokalu i dodawajcie tylko to, czego brakuje.",
      ],
    },
    {
      id: "wiring",
      heading: "Jak to podłączyć",
      blocks: [
        { figure: "stage-wiring" },
        {
          steps: [
            { title: "Mikrofony", text: "Kabel mikrofonowy (XLR) od każdego do miksera albo do stageboxu." },
            { title: "Bas", text: "Kabel jack do DI-boxu. Stamtąd jeden kabel idzie do wzmacniacza, a drugi, mikrofonowy, do miksera." },
            { title: "Klawisze", text: "Jack do DI-boxu, dalej kabel mikrofonowy." },
            { title: "Gitara", text: "Mikrofon parę centymetrów przed głośnikiem, trochę obok środka." },
            { title: "Głośniki główne", text: "Z wyjścia MAIN albo STEREO OUT w mikserze." },
            { title: "Odsłuchy", text: "Z wyjścia AUX. Każdy AUX to osobny miks, więc wokal może mieć więcej siebie, a publiczność tego nie zauważy." },
          ],
        },
        "Najpierw włączcie mikser, na końcu głośniki. Przy wyłączaniu głośniki idą pierwsze. Wtedy nic nie huknie.",
      ],
    },
    {
      id: "channels",
      heading: "Lista kanałów dla pięciu osób",
      blocks: [
        {
          table: {
            columns: ["Kanał", "Co", "Jak"],
            rows: [
              ["1", "Wokal", "Mikrofon na statywie"],
              ["2", "Harmonijka i chórki", "Mikrofon na statywie"],
              ["3", "Gitara", "Mikrofon przed wzmacniaczem"],
              ["4", "Bas", "DI-box"],
              ["5 i 6", "Klawisze", "Jeden lub dwa DI-boxy"],
              ["7", "Bęben basowy", "Mikrofon przed naciągiem"],
              ["8", "Werbel i talerze", "Jeden mikrofon nad zestawem"],
            ],
          },
        },
        "Wyślijcie tę listę do klubu tydzień wcześniej. Już samo to stawia was wśród dziesięciu procent, które realizatorzy lubią.",
      ],
    },
    {
      id: "cables",
      heading: "Kable po ludzku",
      blocks: [
        { photo: "stage-box", caption: "Stagebox. Wszystkie kable ze sceny trafiają tutaj, a jeden gruby biegnie dalej do miksera." },
        {
          list: [
            "**Jack:** z instrumentu do wzmacniacza. Najwyżej sześć metrów, bo długie kable zabierają górę pasma.",
            "**XLR:** do mikrofonów i wszystkiego, co idzie daleko. Znosi odległość bez brumienia.",
            "**Kabel głośnikowy:** wygląda jak jack, ale to coś innego. Nigdy nie łączcie wzmacniacza z głośnikiem kablem instrumentalnym.",
            "**DI-box:** zmienia sygnał instrumentu w coś, co mikser lubi. Jeśli brumi, spróbujcie przycisku „ground lift”.",
            "**Oznaczcie oba końce** kolorową taśmą, jeden kolor na osobę. Za każdym razem oszczędzacie dziesięć minut.",
          ],
        },
        {
          gear: [
            { id: "xlr-cable-6m", text: "Kupcie o jeden więcej, niż trzeba. Zawsze któryś umiera." },
            { id: "jack-cable-6m", text: "Zapasowy kabel, który ratuje koncert." },
            { id: "stage-box-8", text: "Osiem wejść i 15 metrów. W chwilę porządkuje scenę." },
            { id: "behringer-di100", text: "Do basu i klawiszy. Działa na baterię albo na zasilaniu z miksera." },
          ],
        },
      ],
    },
    {
      id: "monitors",
      heading: "Odsłuchy bez pisku",
      blocks: [
        "Piszczy wtedy, gdy mikrofon słyszy własny głośnik.",
        {
          steps: [
            { title: "Główne głośniki przed mikrofonami", text: "Jak najdalej do przodu i nigdy za wokalem." },
            { title: "Podnieście je", text: "Góra pasma ma przechodzić nad głowami pierwszego rzędu, około dwóch metrów nad ziemią." },
            { title: "Odsłuch dokładnie za mikrofonem", text: "Zwykły mikrofon wokalny najsłabiej słyszy od tyłu. Tam połóżcie odsłuch." },
            { title: "Śpiewajcie blisko", text: "Usta prawie przy siatce. Wtedy wszyscy mogą się ściszyć." },
            { title: "Nie obejmujcie główki mikrofonu", text: "Wygląda groźnie i od razu piszczy. Harmonijka musi, więc dostaje własny poziom odsłuchu." },
          ],
        },
        "Nie słychać wokalu? Najpierw ściszcie wzmacniacze, dopiero potem podgłaśniajcie wokal.",
      ],
    },
    {
      id: "pa",
      heading: "Wybór nagłośnienia",
      blocks: [
        "Mikser:",
        {
          gear: [
            { id: "yamaha-mg10", text: "Cztery wejścia mikrofonowe i jedno wyjście odsłuchowe. Tak prosty, że nauczy się go cały zespół." },
            { id: "behringer-xr16", text: "Osiem wejść mikrofonowych i cztery wyjścia odsłuchowe, sterowany z tabletu. Zapisujecie brzmienie na następny raz." },
          ],
        },
        "Głośniki, dwa takie same:",
        {
          gear: [
            { id: "alto-tx410", text: "10 cali i sześć kilogramów. Może też leżeć na podłodze jako odsłuch." },
            { id: "yamaha-dbr10", text: "Więcej mocy i czytelniejszy wokal. Wystarczy na wiele lat." },
          ],
        },
        "Reszta:",
        {
          gear: [
            { id: "active-floor-monitor-10", text: "Odsłuch z własnym wzmacniaczem i wejściem mikrofonowym. Wokal was za to pokocha." },
            { id: "speaker-stands", text: "Dwa statywy w torbie. Głośniki nigdy na krzesłach." },
            { id: "shure-sm58", text: "Mikrofon wokalny, który przetrwa wszystko, nawet ostatnie pół godziny." },
            { id: "boom-mic-stand", text: "Po jednym dla każdej śpiewającej osoby i jeden do wzmacniacza gitary." },
          ],
        },
      ],
    },
    {
      id: "soundcheck",
      heading: "Próba dźwięku w dziesięć minut",
      blocks: [
        {
          steps: [
            { title: "Najpierw perkusja, bez mikrofonu", text: "To ona ustala głośność na sali." },
            { title: "Bas do poziomu stopy", text: "Tak samo mocno. Ani więcej, ani mniej." },
            { title: "Gitara i klawisze", text: "Podgłaśniajcie, aż je słychać, a nie aż je czuć." },
            { title: "Wokal na wierzchu", text: "Ma być wyraźnie ponad wszystkim." },
            { title: "Zagrajcie najgłośniejszy numer", text: "Jedna zwrotka i jedno solo. Ktoś z was wychodzi na salę i słucha." },
            { title: "Ściszcie jeszcze trochę", text: "Sala brzmi inaczej, gdy jest pełna ludzi." },
          ],
        },
        "Naładujcie telefon i nagrajcie próbę ze środka sali. On nigdy nie kłamie.",
      ],
    },
    {
      id: "helpers",
      heading: "Sprytni pomocnicy",
      blocks: [
        "Nuty są dozwolone. Gapienie się w nie przez dwie godziny już nie.",
        "**Pulpit i tablet**",
        {
          gear: [
            { id: "music-stand", text: "Lekki i składany. Dobry na próby." },
            { id: "conductor-music-stand", text: "Stabilny, z miejscem na kilka kartek. W plenerze trudniej go przewrócić." },
            { id: "music-stand-light", text: "Mała lampka na klips. Sceny są ciemniejsze, niż pamiętacie." },
            { id: "km-19790-tablet-holder", text: "Trzyma iPada na statywie mikrofonowym, z uchwytem do większości tabletów." },
            { id: "tablet-tripod", text: "Osobny statyw na tablet lub telefon. Dobry także do filmowania prób." },
            { id: "page-turner-pedal", text: "Przewracasz strony stopą przez Bluetooth, a ręce zostają na instrumencie." },
            { id: "pageflip-butterfly", text: "Dwa duże pedały, w przód i w tył. Dla tych, którzy grają dużo koncertów." },
          ],
        },
        "Jak uniknąć kłopotów z tabletem:",
        {
          list: [
            "Pobierzcie wszystko wcześniej. Nigdy nie ufajcie sieci na miejscu.",
            "Włączcie „nie przeszkadzać” i wydłużcie czas do wygaszenia ekranu.",
            "Naładujcie do stu procent i miejcie prąd w pobliżu.",
            "Zmniejszcie jasność, inaczej twarz wygląda jak u ducha.",
            "Statyw nisko i z boku, nigdy przed twarzą.",
            "Miejcie też listę utworów na papierze. Papierowi nigdy nie pada bateria.",
          ],
        },
        "**To, co ułatwia wieczór**",
        {
          gear: [
            { id: "musician-earplugs", text: "Dla wszystkich w zespole, za każdym razem." },
            { id: "gaffer-tape", text: "Przyklejcie każdy kabel tam, gdzie chodzą ludzie. Czarna, matowa i nie niszczy podłogi." },
            { id: "equipment-trolley", text: "Wieźcie sprzęt, zamiast nosić. Plecy też są w zespole." },
          ],
        },
      ],
    },
    {
      id: "ages",
      heading: "W każdym wieku",
      blocks: [
        {
          list: [
            "**Poniżej 18 lat:** zanim się zgodzicie, ustalcie zasady wiekowe, godzinę odbioru i dorosłą osobę do kontaktu. Szkoły i domy kultury często mają nagłośnienie do pożyczenia.",
            "**Bolą kolana albo plecy:** usiądź. Wysoki stołek wygląda zawodowo, a wielu wielkich siedziało.",
            "**Słabszy wzrok:** lista utworów dużymi literami, jeden wers na numer, czarno na białym.",
            "**Aparat słuchowy:** zapytaj protetyka słuchu o program do muzyki i sprawdź go najpierw na próbie.",
            "**Mało siły:** jeden ciężki przedmiot na osobę. Wybierzcie małe wzmacniacze i puśćcie dźwięk przez nagłośnienie.",
            "**Wszyscy:** przerwa po 45 minutach, woda dla każdego i coś do jedzenia przed rozstawianiem.",
          ],
        },
        "Najpierw trzeba znaleźć ludzi? [Jak założyć zespół bluesowy](/learn/play/start-a-blues-band) ma rady, dzięki którym zespoły trwają.",
      ],
    },
    {
      id: "power",
      heading: "Prąd i bezpieczeństwo",
      blocks: [
        {
          list: [
            "Do wszystkiego używajcie gniazd z uziemieniem. Nigdy nie odcinajcie ani nie zaklejajcie bolca, żeby pozbyć się brumu.",
            "Jeśli się da, zasilajcie cały zespół z jednego obwodu. Mniej brumi.",
            "Rozwińcie przedłużacz bębnowy do końca. Pełny bęben się grzeje.",
            "W plenerze: dach nad wszystkim, co ma prąd, i wyłącznik różnicowoprądowy. Gdy pada do środka, najpierw wyłączcie, potem ratujcie sprzęt.",
            "Wyjście ewakuacyjne ma być wolne, także od walizek.",
          ],
        },
      ],
    },
    {
      id: "bag",
      heading: "Walizka, która ratuje wieczór",
      blocks: [
        {
          list: [
            "Dwa zapasowe kable jack i dwa mikrofonowe",
            "Struny, kostki, pałki, kluczyk do bębnów",
            "Baterie we wszystkich rozmiarach i ładowarka",
            "Taśma gaffa, marker, nożyczki, latarka",
            "Przedłużacz z kilkoma gniazdami",
            "Stroik, bezpieczniki, multitool",
            "Zatyczki do uszu, plastry, woda",
            "Lista utworów dla każdego i jedna dodatkowa dla realizatora",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Co najważniejszego może wspólnie kupić nowy zespół bluesowy?", a: "Dobry mikrofon wokalny, dwa aktywne głośniki i prosty mikser. Gdy słychać wokal, cały zespół brzmi lepiej." },
    { q: "Gdzie na scenie stoi bas?", a: "Obok hi-hatu. Stamtąd widać stopę na bębnie basowym i oboje trzymają się razem." },
    { q: "Czy w małych miejscach potrzebujemy odsłuchów?", a: "Często nie. Jeśli gracie dość cicho i wokal słyszy sam siebie, obejdziecie się bez nich. W innym razie wystarczy jeden przed wokalem." },
    { q: "Czy wypada używać na scenie iPada z nutami?", a: "Tak. Postaw go nisko i z boku, przewracaj strony pedałem i znaj refreny na pamięć. Publiczność chce widzieć twoje oczy." },
    { q: "Dlaczego nagłośnienie piszczy?", a: "Mikrofon zbiera dźwięk z głośnika. Przesuńcie głośniki do przodu, śpiewajcie bliżej i ściszcie trochę odsłuch." },
  ],
};

export default body;
