import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Alle Töne liegen vor dir, fertig gestimmt, in einer Reihe. Hier lernst du einen ganzen Blues in C mit ein paar Fingern, einen richtigen Boogie, einen Slow Blues, der schaukelt, und wie du eine Orgel zum Singen bringst.",
  sections: [
    {
      heading: "Dein Job in einer Bluesband",
      blocks: [
        "Die Tasten sind der Leim. Du füllst den Raum zwischen Gitarre und Bass, antwortest dem Gesang und hebst den Refrain, ohne jemandem den Platz zu nehmen.",
        { photo: "pinetop-perkins", caption: "Pinetop Perkins auf einem Bluesfestival in Fort Lauderdale. Er übernahm nach Otis Spann den Klavierhocker bei Muddy Waters." },
        "[Otis Spann](artist:otis-spann) ist die Schule des Chicago-Pianos. [Leroy Carr](artist:leroy-carr) ist die Schule dafür, wie man Kummer im Halbdunkel singt. Beide spielten weniger, als du denkst.",
        {
          list: [
            "**Klavier und Keyboard:** Der Ton verklingt von selbst. Du steuerst mit der Stärke des Anschlags.",
            "**Orgel:** Der Ton bleibt, bis du loslässt. Du steuerst mit den Zugriegeln und dem Fuß.",
            "**Beides nicht zu Hause?** Für die ersten Monate reicht ein einfaches Keyboard. Der [Equipment-Ratgeber](/learn/instruments/blues-piano-organ-keyboard-guide) hilft bei der Wahl.",
          ],
        },
      ],
    },
    {
      id: "posture",
      heading: "Lektion 1: Hinsetzen, Schultern fallen lassen, C finden",
      blocks: [
        {
          steps: [
            { title: "Die Höhe", text: "Ellbogen auf Höhe der Tasten. Setz dich auf die vordere Hälfte des Hockers." },
            { title: "Die Hände", text: "Runde Finger, als hieltest du eine Orange. Das Gewicht kommt aus dem Arm, nicht aus dem Finger." },
            { title: "C finden", text: "Die schwarzen Tasten liegen in Zweier- und Dreiergruppen. C ist die weiße direkt links von zwei schwarzen." },
            { title: "F und G finden", text: "F liegt direkt links von drei schwarzen. G ist die nächste weiße." },
          ],
        },
        "Jetzt kennst du die drei Töne, die den ganzen Blues in C tragen.",
      ],
    },
    {
      id: "shells",
      heading: "Lektion 2: Ein ganzer Blues mit zwei Fingern",
      blocks: [
        "Die linke Hand spielt einen tiefen Ton. Die rechte spielt zwei Töne in der Mitte der Tastatur. Diese zwei sind das Herz des Akkords, und fast immer genügen sie.",
        { figure: "piano-shells" },
        {
          table: {
            columns: ["Akkord", "Linke Hand", "Rechte Hand"],
            rows: [
              ["C7", "C", "E und B♭"],
              ["F7", "F", "E♭ und A"],
              ["G7", "G", "F und B"],
            ],
          },
        },
        "Hier stehen die internationalen Namen: B♭ heißt auf Deutsch B, und B heißt H. B♭ ist die schwarze Taste direkt links vom H.",
        {
          table: {
            columns: ["Takt", "Akkord"],
            rows: [
              ["1 bis 4", "C7"],
              ["5 und 6", "F7"],
              ["7 und 8", "C7"],
              ["9", "G7"],
              ["10", "F7"],
              ["11", "C7"],
              ["12", "G7, und dann von vorn"],
            ],
          },
        },
        { tool: "counter" },
        "Du bist so weit, wenn du die ganze Runde spielst, ohne bei jedem Wechsel hinunterzuschauen.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lektion 3: Zum Swingen bringen",
      blocks: [
        "Die linke Hand bleibt auf 1 und 3. Die rechte antwortet kurz auf 2 und 4, genau dort, wo die Snare sitzt. Lass die Tasten schnell los. Die Stille danach ist es, die swingt.",
        { figure: "shuffle" },
        "Nächster Schritt: Spiel die rechte Hand auf dem kleinen Ton *kurz vor* der 1. So lehnst du dich in den Takt, und alle anderen kommen mit.",
      ],
    },
    {
      id: "boogie",
      heading: "Lektion 4: Boogie in der linken Hand",
      blocks: [
        { figure: "piano-boogie" },
        {
          steps: [
            { title: "Nur die linke Hand", text: "Ein Ton pro Schlag. So langsam, dass du dabei reden kannst." },
            { title: "Die Figur verschieben", text: "Dieselbe Form ab F und dann ab G." },
            { title: "Der ganze 12-Bar", text: "Immer noch nur links. Es soll von allein laufen, wie Treppensteigen." },
            { title: "Die rechte dazu", text: "Zwei Töne aus Lektion 2, einmal pro Takt. Dann zweimal." },
          ],
        },
        {
          table: {
            columns: ["Akkord", "Die Töne der Figur"],
            rows: [
              ["C7", "C E G A B♭ A G E"],
              ["F7", "F A C D E♭ D C A"],
              ["G7", "G B D E F E D B"],
            ],
          },
        },
        "**Häufiger Fehler:** die rechte Hand zu früh dazuzunehmen. Fällt die linke auseinander, muss die linke üben.",
      ],
    },
    {
      id: "slow",
      heading: "Lektion 5: Slow Blues",
      blocks: [
        "Im Slow Blues teilst du jeden Schlag in drei. Die rechte Hand rollt sanft in Dreiern: *eins*-und-a, *zwei*-und-a.",
        {
          list: [
            "Die linke Hand spielt den Grundton auf 1 und die Quinte auf 3.",
            "Die rechte spielt die zwei Töne aus Lektion 2 als Triolen, leiser, als du denkst.",
            "Macht der Gesang Pause, gehst du eine Oktave hoch und antwortest mit drei oder vier Tönen. Dann wieder hinunter.",
            "Nimm wenig Pedal. Lass es bei jedem Akkordwechsel los, sonst wird es Suppe.",
          ],
        },
        "[So spielst du Slow Blues](/learn/play/how-to-play-slow-blues) zeigt die Form für die ganze Band.",
      ],
    },
    {
      id: "licks",
      heading: "Lektion 6: Der Bluesklang in der rechten Hand",
      blocks: [
        "Blue Notes liegen zwischen den Tasten, darum wird am Klavier geschummelt. Man spielt zwei Nachbarn fast gleichzeitig.",
        {
          steps: [
            { title: "Gequetschter Ton", text: "Lass den Finger von E♭ (schwarz) auf E (weiß) rutschen und halte G darüber. Das ist der ganze Blues in einem Griff." },
            { title: "Die Bluestonleiter", text: "C, E♭, F, F♯, G, B♭. Was du mit diesen sechs spielst, passt durch die ganze Runde." },
            { title: "Tremolo", text: "Schüttle die Hand am Ende einer Zeile zwischen zwei Tönen im Oktavabstand. Wie Vibrato auf der Gitarre." },
            { title: "Frage und Antwort", text: "Zwei Takte Lick, zwei Takte nichts. Die Stille ist die halbe Arbeit." },
          ],
        },
      ],
    },
    {
      id: "organ",
      heading: "Lektion 7: Eine Orgel ist ein anderes Tier",
      blocks: [
        { photo: "hammond-b3", caption: "Eine Hammond B-3 von 1958. Die Zugriegel sitzen über den Tasten, links steht das Leslie-Kabinett." },
        "Einer Orgel ist es egal, wie fest du drückst. Der Ausdruck kommt aus vier Quellen:",
        {
          list: [
            "**Die Zugriegel** wählen den Klang. Die Zahl sagt, wie weit jeder herausgezogen ist, von 0 bis 8.",
            "**Das Lautstärkepedal** ist dein Atem. Beweg es ständig, wie eine Stimme.",
            "**Der Leslie-Lautsprecher** dreht sich. Langsam in der Strophe, schnell, wenn es abhebt. Schalte am Anfang einer neuen Zeile um.",
            "**Die Verbindungen:** Halt einen Ton, bis der nächste liegt. Lässt du zu früh los, entsteht ein Loch.",
          ],
        },
        { figure: "drawbars" },
        {
          table: {
            columns: ["Klang", "Zugriegel", "Wofür"],
            rows: [
              ["Solo", "888000000, mit Percussion", "Klare Melodie mit einem kleinen „Plopp“ am Anfang"],
              ["Begleitung", "888800000, ohne Percussion", "Hinter Gesang und Gitarre"],
              ["Gospelabend", "888888888", "Der letzte Refrain, selten vorher"],
              ["Bass mit links", "808000000", "Wenn am Bass niemand steht"],
            ],
          },
        },
        "Rutsch mit der flachen Hand die Tasten hinunter, wenn es in eine neue Strophe geht. Das ist erlaubt und macht Spaß.",
      ],
    },
    {
      id: "band",
      heading: "Lektion 8: Mit der Band spielen",
      blocks: [
        {
          list: [
            "**Gibt es einen Bass, nimm die linke Hand aus dem Keller.** Zwei Bässe in einem Raum werden Brei.",
            "**Gibt es eine Gitarre, wohn woanders.** Spielt sie hoch, spielst du in der Mitte.",
            "**Nie über den Gesang.** Antworte in den Lücken.",
            "**Halt an der Orgel einen Akkord lange aus** hinter einem Solo. Oft braucht es nicht mehr.",
          ],
        },
      ],
    },
    {
      id: "turnaround",
      heading: "Lektion 9: Turnaround",
      blocks: [
        "Die letzten zwei Takte steigen zu G7 hinauf:",
        {
          table: {
            columns: ["Schlag", "1", "2", "3", "4"],
            rows: [
              ["Takt 11, links", "C", "E", "F", "F♯"],
              ["Takt 12, links", "G", "·", "G", "·"],
            ],
          },
        },
        "Die rechte Hand hält in Takt 11 E und B♭ und wechselt in Takt 12 zu F und B. Soll der Song enden, landest du stattdessen auf C.",
      ],
    },
    {
      id: "plan",
      heading: "Ein Plan für vier Wochen",
      blocks: [
        {
          table: {
            columns: ["Woche", "Die ersten fünf Minuten", "Der Rest"],
            rows: [
              ["1", "C, F und G blind finden", "12-Bar mit zwei Fingern"],
              ["2", "Boogie, linke Hand auf C", "Boogie durch die ganze Runde"],
              ["3", "Bluestonleiter rauf und runter", "Slow Blues mit Triolen"],
              ["4", "Gequetschter Ton und Tremolo", "Drei Runden mit Turnaround, und aufnehmen"],
            ],
          },
        },
      ],
    },
    {
      id: "listen",
      heading: "Hör dir das an",
      blocks: [
        {
          list: [
            "**Leroy Carr, „How Long, How Long Blues“:** 1928, und so macht man es noch heute.",
            "**Muddy Waters, „Hoochie Coochie Man“:** Otis Spann antwortet in den Lücken. Folge einmal nur ihm.",
            "**Ray Charles, „What'd I Say“:** ein 12-Bar, ein E-Piano und eine ganze Tanzfläche.",
            "**Booker T. & the M.G.'s, „Green Onions“:** die ganze Schule des Orgelblues in drei Minuten.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Muss ich Noten lesen können, um Bluespiano zu spielen?", a: "Nein. Die meisten der Alten lernten nach Gehör. Du musst C, F und G finden und bis zwölf zählen können." },
    { q: "Kann ich auf einem Keyboard ohne gewichtete Tasten lernen?", a: "Ja, in den ersten Monaten. Für Klavier solltest du mit der Zeit auf 88 gewichtete Tasten wechseln. Für Orgel sind leichte Tasten sogar die richtigen." },
    { q: "In welcher Tonart fange ich an?", a: "In C, da sieht man alles am leichtesten. Danach G und F. An der Gitarre liebt man E und A, die triffst du auf jeder Jam." },
    { q: "Wie lange dauert es bis zum ersten ganzen Blues?", a: "Mit Lektion 2 schaffen es viele in der ersten Woche. Boogie mit beiden Händen dauert meist zwei oder drei Monate." },
  ],
};

export default body;
