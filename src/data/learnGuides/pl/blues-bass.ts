import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Basu nikt nie zauważa, dopóki nie zniknie. Tu nauczysz się go trzymać, tłumić i przejść z nim przez całe 12-bar, na basie elektrycznym i na kontrabasie. Nut znać nie musisz.",
  sections: [
    {
      heading: "Twoja robota w zespole bluesowym",
      blocks: [
        "Gitara opowiada historię. Ty budujesz dom, w którym się dzieje. Bas mówi, na jakim jesteśmy akordzie i gdzie jest miara, a mówi to tak spokojnie, że reszta ma odwagę popłynąć.",
        { photo: "alex-dixon-basses", caption: "Alex Dixon, wnuk Williego Dixona, z oboma narzędziami: kontrabasem i basem typu Fender." },
        "[Willie Dixon](artist:willie-dixon) grał na kontrabasie na wielu płytach wytwórni Chess z Chicago. W latach 50. bas elektryczny przejmował kolejne sceny. Robota została ta sama, więc wszystko na tej stronie dotyczy obu.",
        {
          list: [
            "**Bas elektryczny** pozwala ruszyć najszybciej. Progi pomagają trafić w dźwięk.",
            "**Kontrabas** nie ma progów, zajmuje więcej miejsca i daje ciepły, krótki dźwięk, którego nic innego nie podrobi.",
            "**Nie wiesz, co wybrać?** Zacznij od elektrycznego. Palce uczą się kolejności, a ona zostaje z tobą. W wyborze pomoże [poradnik o sprzęcie](/learn/instruments/blues-bass-and-amp-guide).",
          ],
        },
      ],
    },
    {
      id: "electric",
      heading: "Lekcja 1: Nastrój i trzymaj bas elektryczny",
      blocks: [
        {
          steps: [
            { title: "Zacznij od najgrubszej", text: "Struny to E, A, D i G. Te same co cztery najniższe w gitarze, tylko oktawę niżej." },
            { title: "Zawieś go dobrze", text: "Używaj paska także na siedząco. Gdy wstaniesz, bas ma leżeć tak samo. Gryf patrzy lekko w górę." },
            { title: "Zakotwicz kciuk", text: "Oprzyj prawy kciuk na przetworniku albo na strunie E. To twoja poręcz." },
            { title: "Szarp dwoma palcami", text: "Wskazujący i środkowy na zmianę. Przeciągnij palec przez strunę tak, żeby oparł się na następnej." },
            { title: "Dociskaj tuż za progiem", text: "Lewy palec trzymaj blisko metalu. W połowie między progami musisz ściskać dwa razy mocniej, a i tak brzęczy." },
          ],
        },
        { tool: "bass-tuner" },
        { photo: "bass-headstock", caption: "Zawsze dostrajaj w górę do dźwięku. Jeśli przesadzisz, zejdź poniżej i wróć, inaczej struna opadnie." },
        "Możesz iść dalej, gdy na każdej strunie zagrasz cztery równe dźwięki, nie patrząc na prawą rękę.",
      ],
    },
    {
      id: "upright",
      heading: "Lekcja 2: Stań przy kontrabasie",
      blocks: [
        "Kontrabas ma się opierać o ciebie, nie odwrotnie. Jeśli trzymasz go lewą ręką, po dziesięciu minutach masz dość.",
        {
          steps: [
            { title: "Ustaw wysokość", text: "Wysuń nóżkę, aż siodełko na górze podstrunnicy będzie mniej więcej na wysokości brwi. Dobrze dokręć." },
            { title: "Znajdź równowagę", text: "Stań trochę z boku, za instrumentem. Tylna krawędź opiera się o biodro i o wewnętrzną stronę lewego kolana. Puść na chwilę obie ręce. Jeśli stoi, stoisz dobrze." },
            { title: "Ułóż lewą rękę w literę C", text: "Kciuk za gryfem, naprzeciw środkowego palca. Dociskaj ciężarem ręki, nie kciukiem." },
            { title: "Chwytaj palcami 1, 2 i 4", text: "Nisko na gryfie używasz wskazującego, środkowego i małego, a serdeczny pomaga małemu. Od wskazującego do małego są dwa półtony, a nie trzy jak na basie elektrycznym." },
            { title: "Ciągnij bokiem palca", text: "Oprzyj prawy kciuk o krawędź podstrunnicy, blisko jej końca. Pociągnij strunę w bok całym bokiem palca wskazującego. Brzmienie bierze się z ciała i ciężaru, nie z szybkości." },
          ],
        },
        "Bez progów rządzi ucho. Zagraj pustą strunę A, znajdź A na strunie E i przesuwaj palec, aż oba dźwięki przestaną się gryźć. Pięć minut dziennie jest lepsze niż każda naklejka na gryfie.",
        "Masz pęcherze? Przerwij. Odciski biorą się z krótkich sesji, nie z bohaterstwa.",
      ],
    },
    {
      id: "roots",
      heading: "Lekcja 3: Prymy przez całe 12-bar",
      blocks: [
        "Teraz zagrasz całego bluesa trzema dźwiękami. Cztery równe uderzenia w takcie i tylko pryma. B7 w polskich nutach bywa zapisywane jako H7.",
        {
          table: {
            columns: ["Takt", "Akord", "Gdzie to jest na basie"],
            rows: [
              ["1 do 4", "E7", "Pusta struna E"],
              ["5 i 6", "A7", "Pusta struna A"],
              ["7 i 8", "E7", "Pusta struna E"],
              ["9", "B7", "2. próg na strunie A"],
              ["10", "A7", "Pusta struna A"],
              ["11", "E7", "Pusta struna E"],
              ["12", "B7", "2. próg na strunie A i wszystko od nowa"],
            ],
          },
        },
        "Licz na głos. Basista to jedyna osoba, której nie wolno się zgubić.",
        { tool: "counter" },
        { tool: "backing" },
        "Możesz iść dalej, gdy zagrasz trzy rundy z rzędu i potem swobodnie z kimś pogadasz, bez ocierania czoła.",
      ],
    },
    {
      id: "muting",
      heading: "Lekcja 4: Cisza między dźwiękami",
      blocks: [
        "Początkującego od basisty nie odróżniają dźwięki. Odróżnia ich to, co się dzieje, gdy dźwięk ma się skończyć.",
        {
          list: [
            "**Lewa ręka:** zwolnij nacisk, ale zostaw palec na miejscu. Dźwięk od razu gaśnie.",
            "**Prawa ręka:** palec, który gra następny dźwięk, ląduje chwilę wcześniej i zatrzymuje stary.",
            "**Struny, których nie używasz:** kciuk wędruje z tobą w górę i na nich leży.",
            "**Stare brzmienie:** połóż krawędź dłoni lekko na strunach przy mostku i graj kciukiem. Krótko, okrągło i dudniąco, prawie jak kontrabas.",
          ],
        },
        "Ćwicz tak: dźwięk na 1, cisza na 2, dźwięk na 3, cisza na 4. Cisza ma być tak samo dokładna jak dźwięk.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lekcja 5: Shuffle",
      blocks: [
        "W shuffle'u każda miara dzieli się na trzy, a ty grasz pierwszą i ostatnią część. Długo, krótko, długo, krótko.",
        { figure: "shuffle" },
        {
          list: [
            "**Najprościej:** zostań przy czterech spokojnych uderzeniach i pozwól perkusji bujać wokół ciebie. Wiele wielkich płyt robi dokładnie to.",
            "**Krok dalej:** dodaj krótki dźwięk tylko przed 1 i 3. Popycha zespół do przodu.",
            "**Częsty błąd:** granie wszystkich ósemek tak samo długo. Wtedy wychodzi marsz. Mów na głos „ku-la, ku-la”, z długim „ku”.",
          ],
        },
      ],
    },
    {
      id: "walking",
      heading: "Lekcja 6: Walking bass",
      blocks: [
        "Walking to spacer po akordzie, z nowym dźwiękiem na każdą miarę. Potrzebujesz tylko jednej figury.",
        { figure: "bass-walk" },
        {
          table: {
            columns: ["Akord", "Pierwszy takt", "Drugi takt"],
            rows: [
              ["E7", "struna E 0, 4 · struna A 2, 4", "struna A 5, 4, 2 · struna E 4"],
              ["A7", "struna A 0, 4 · struna D 2, 4", "struna D 5, 4, 2 · struna A 4"],
              ["B7 (jeden takt)", "struna A 2 · struna D 1, 4 · struna G 1", "idź dalej do A7"],
            ],
          },
        },
        "Gdy figura siedzi w palcach, czas na sekret: ostatni dźwięk taktu ma wskazywać następny akord. Idziesz do A? Zagraj tuż przed nim G♯ (gis). To dźwięk prowadzący i to przez niego ludzie kiwają głowami.",
        "Zacznij od 60 BPM. Tempo przychodzi, gdy przestajesz o nim myśleć.",
      ],
    },
    {
      id: "slow",
      heading: "Lekcja 7: Slow blues",
      blocks: [
        "W slow bluesie miary są daleko od siebie i kusi, żeby zapełnić dziury. Nie rób tego.",
        {
          steps: [
            { title: "Pryma na 1", text: "Niech brzmi aż do 3." },
            { title: "Kwinta na 3", text: "Na E7 to 2. próg na strunie A." },
            { title: "Jedna odpowiedź na wers", text: "W czwartym takcie podejdź do następnego akordu, a poza tym siedź w domu." },
          ],
        },
        "[Jak grać slow bluesa](/learn/play/how-to-play-slow-blues) wyjaśnia 12/8 dla wszystkich instrumentów.",
      ],
    },
    {
      id: "drummer",
      heading: "Lekcja 8: Zaprzyjaźnij się ze stopą",
      blocks: [
        "Bas i bęben basowy mają brzmieć jak jeden instrument. Stań tak, żeby widzieć stopę perkusisty.",
        {
          list: [
            "Przez całą rundę graj tylko razem ze stopą. Ani dźwięku więcej.",
            "W slow bluesie siedź o włos za miarą, w shuffle'u dokładnie w niej. Nigdy przed.",
            "Nie słyszysz, co robi perkusja? Grasz za dużo.",
          ],
        },
        "Nie masz jeszcze nikogo do bębnów? Na [stronie o perkusji](/learn/play/blues-drums) nauczysz się, czego słuchać.",
      ],
    },
    {
      id: "turnaround",
      heading: "Lekcja 9: Turnaround i zakończenie",
      blocks: [
        "Dwa ostatnie takty to znak z napisem „jeszcze raz”. Ten wspina się prosto do B7:",
        {
          table: {
            columns: ["Miara", "1", "2", "3", "4"],
            rows: [
              ["Takt 11", "struna E 0", "struna E 4", "struna A 0", "struna A 1"],
              ["Takt 12", "struna A 2, niech brzmi", "·", "·", "·"],
            ],
          },
        },
        "Gdy numer się kończy, zagraj takt 11 tak samo i wyląduj na E zamiast na B7. Patrz na osobę, która śpiewa. Koniec przychodzi z kiwnięciem głowy.",
      ],
    },
    {
      id: "plan",
      heading: "Plan na cztery tygodnie",
      blocks: [
        "Kwadrans dziennie jest lepszy niż dwie godziny w niedzielę.",
        {
          table: {
            columns: ["Tydzień", "Pierwsze pięć minut", "Reszta"],
            rows: [
              ["1", "Strojenie, trzymanie, dwa palce", "Prymy z podkładem"],
              ["2", "Dźwięk i cisza", "Całe 12-bar bez liczenia na głos"],
              ["3", "Shuffle na jednym akordzie", "Walking na E7 i A7"],
              ["4", "Walking z dźwiękami prowadzącymi", "Trzy rundy z turnaroundem, i nagraj to"],
            ],
          },
        },
        "Po czterech tygodniach możesz iść na [swój pierwszy jam](/learn/play/playing-blues-together). Basistów zawsze wpuszczają.",
      ],
    },
    {
      id: "listen",
      heading: "Posłuchaj tych nagrań",
      blocks: [
        "Puść je na czymś z prawdziwym dołem. W telefonie bas nie istnieje.",
        {
          list: [
            "**Muddy Waters, „Hoochie Coochie Man”:** Willie Dixon na kontrabasie. Usłysz, ile znaczy pauza.",
            "**Howlin' Wolf, „The Red Rooster”:** znowu Dixon, tak późno i ciężko, że prawie staje.",
            "**Albert King, „Born Under a Bad Sign”:** Donald „Duck” Dunn. Riff basu to cały numer.",
            "**B.B. King, „The Thrill Is Gone”:** Jerry Jemmott pokazuje, jak niewiele trzeba grać.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Czy bas jest łatwiejszy od gitary?", a: "Na basie szybciej stajesz się przydatny. Po kilku dniach zagrasz całego bluesa trzema dźwiękami. Żeby być naprawdę dobrym, trzeba tyle samo czasu co na wszystkim innym." },
    { q: "Czy mogę uczyć się basu, nie znając gitary?", a: "Tak. Bas to osobny instrument i wielu najlepszych zaczęło właśnie od niego. Jeśli grasz już na gitarze, rozpoznasz struny, ale musisz nauczyć się grać mniej." },
    { q: "Ile trwa nauka gry na kontrabasie?", a: "Licz kilka tygodni, zanim dźwięk się zaokrągli, i kilka miesięcy, zanim trafisz czysto bez szukania. Nauczyciel na początku to dobrze wydane pieniądze, bo złe ułożenie ręki może skończyć się bólem." },
    { q: "Palce czy kostka?", a: "Jedno i drugie jest dozwolone. Palce dają okrągły bluesowy ton, o który chodzi większości. Kostka dodaje kliku i pasuje do ostrzejszego blues rocka." },
  ],
};

export default body;
