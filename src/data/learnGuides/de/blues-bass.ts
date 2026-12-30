import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Den Bass bemerkt niemand, bis er fehlt. Hier lernst du, ihn zu halten, zu dämpfen und mit ihm durch einen ganzen 12-Bar zu gehen, auf dem E-Bass und auf dem Kontrabass. Noten brauchst du nicht.",
  sections: [
    {
      heading: "Dein Job in einer Bluesband",
      blocks: [
        "Die Gitarre erzählt die Geschichte. Du baust das Haus, in dem sie spielt. Der Bass sagt, auf welchem Akkord wir sind und wo der Schlag sitzt, und er sagt es so ruhig, dass alle anderen sich trauen loszulassen.",
        { photo: "alex-dixon-basses", caption: "Alex Dixon, Enkel von Willie Dixon, mit beiden Werkzeugen: Kontrabass und Fender-Bass." },
        "[Willie Dixon](artist:willie-dixon) spielte Kontrabass auf vielen Platten von Chess in Chicago. Im Lauf der 1950er übernahm der E-Bass immer mehr Bühnen. Der Job blieb derselbe, darum gilt hier alles für beide.",
        {
          list: [
            "**E-Bass:** Damit kommst du am schnellsten los. Die Bünde helfen dir, den Ton zu treffen.",
            "**Kontrabass:** Er hat keine Bünde, braucht mehr Platz und schenkt dir einen warmen, kurzen Ton, den nichts anderes nachmachen kann.",
            "**Unsicher?** Fang mit dem E-Bass an. Die Finger lernen die Reihenfolge, und die nimmst du mit. Bei der Wahl hilft der [Equipment-Ratgeber](/learn/instruments/blues-bass-and-amp-guide).",
          ],
        },
      ],
    },
    {
      id: "electric",
      heading: "Lektion 1: E-Bass stimmen und halten",
      blocks: [
        {
          steps: [
            { title: "Von der dicksten Saite aus stimmen", text: "Die Saiten heißen E, A, D und G. Es sind dieselben wie die vier tiefsten der Gitarre, nur eine Oktave tiefer." },
            { title: "Richtig umhängen", text: "Nimm den Gurt auch im Sitzen. Der Bass soll gleich liegen, wenn du aufstehst. Der Hals zeigt leicht nach oben." },
            { title: "Den Daumen ankern", text: "Leg den rechten Daumen auf den Tonabnehmer oder auf die E-Saite. Das ist dein Geländer." },
            { title: "Mit zwei Fingern zupfen", text: "Zeige- und Mittelfinger wechseln sich ab. Zieh den Finger durch die Saite, bis er auf der nächsten zur Ruhe kommt." },
            { title: "Direkt hinter dem Bund greifen", text: "Der linke Finger gehört dicht ans Metall. Mitten zwischen zwei Bünden drückst du doppelt so fest, und es schnarrt trotzdem." },
          ],
        },
        { tool: "bass-tuner" },
        { photo: "bass-headstock", caption: "Stimm immer von unten zum Ton hin. Bist du zu hoch, geh darunter und komm wieder hoch, sonst sackt die Saite ab." },
        "Du bist so weit, wenn du auf jeder Saite vier gleichmäßige Töne spielst, ohne auf die rechte Hand zu schauen.",
      ],
    },
    {
      id: "upright",
      heading: "Lektion 2: Am Kontrabass stehen",
      blocks: [
        "Ein Kontrabass lehnt sich an dich, nicht umgekehrt. Wer ihn mit der linken Hand festhält, ist nach zehn Minuten fertig.",
        {
          steps: [
            { title: "Die Höhe einstellen", text: "Zieh den Stachel heraus, bis der Sattel oben am Griffbrett etwa auf Höhe deiner Augenbrauen ist. Gut festschrauben." },
            { title: "Das Gleichgewicht finden", text: "Steh leicht schräg hinter dem Bass. Die hintere Kante ruht an der Hüfte und an der Innenseite des linken Knies. Lass kurz mit beiden Händen los. Bleibt er stehen, stehst du richtig." },
            { title: "Mit der linken Hand ein C formen", text: "Der Daumen liegt hinter dem Hals, gegenüber dem Mittelfinger. Drück mit dem Gewicht des Arms, nicht mit dem Daumen." },
            { title: "Mit 1, 2 und 4 greifen", text: "Unten am Hals nimmst du Zeige-, Mittel- und kleinen Finger, der Ringfinger hilft dem kleinen. Vom Zeige- zum kleinen Finger sind es zwei Halbtöne, nicht drei wie auf dem E-Bass." },
            { title: "Mit der Seite des Fingers ziehen", text: "Leg den rechten Daumen an die Kante des Griffbretts, nahe am Ende. Zieh die Saite mit der ganzen Seite des Zeigefingers zur Seite. Der Klang kommt aus Fleisch und Gewicht, nicht aus Tempo." },
          ],
        },
        "Ohne Bünde entscheidet das Ohr. Spiel die leere A-Saite, such das A auf der E-Saite und schieb den Finger, bis sich die beiden nicht mehr reiben. Fünf Minuten davon am Tag schlagen jeden Aufkleber auf dem Hals.",
        "Bei Blasen: aufhören. Hornhaut kommt von kurzen Einheiten, nicht von Tapferkeit.",
      ],
    },
    {
      id: "roots",
      heading: "Lektion 3: Die Grundtöne durch den 12-Bar",
      blocks: [
        "Jetzt spielst du einen ganzen Blues mit drei Tönen. Vier gleiche Schläge pro Takt, und nur der Grundton. B7 heißt in deutschen Notenbüchern oft H7.",
        {
          table: {
            columns: ["Takt", "Akkord", "So findest du ihn auf dem Bass"],
            rows: [
              ["1 bis 4", "E7", "Leere E-Saite"],
              ["5 und 6", "A7", "Leere A-Saite"],
              ["7 und 8", "E7", "Leere E-Saite"],
              ["9", "B7", "2. Bund auf der A-Saite"],
              ["10", "A7", "Leere A-Saite"],
              ["11", "E7", "Leere E-Saite"],
              ["12", "B7", "2. Bund auf der A-Saite, und dann geht alles von vorn los"],
            ],
          },
        },
        "Zähl laut. Wer Bass spielt, ist die einzige Person, die sich nie verlaufen darf.",
        { tool: "counter" },
        { tool: "backing" },
        "Du bist so weit, wenn du drei Runden am Stück schaffst und danach noch plaudern kannst, ohne zu schwitzen.",
      ],
    },
    {
      id: "muting",
      heading: "Lektion 4: Die Stille zwischen den Tönen",
      blocks: [
        "Was Anfänger von Bassisten unterscheidet, sind nicht die Töne. Es ist das, was passiert, wenn ein Ton enden soll.",
        {
          list: [
            "**Linke Hand:** Druck wegnehmen, Finger liegen lassen. Der Ton stirbt sofort.",
            "**Rechte Hand:** Der Finger für den nächsten Ton landet etwas früher und stoppt den alten.",
            "**Saiten, die du nicht brauchst:** Der Daumen wandert mit nach oben und ruht darauf.",
            "**Der alte Klang:** Leg die Handkante leicht am Steg auf die Saiten und spiel mit dem Daumen. Kurz, rund und pochend, fast wie ein Kontrabass.",
          ],
        },
        "Üb so: ein Ton auf 1, Stille auf 2, ein Ton auf 3, Stille auf 4. Die Stille soll so genau sitzen wie der Ton.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lektion 5: Shuffle",
      blocks: [
        "Im Shuffle ist jeder Schlag in drei geteilt, und du spielst den ersten und den letzten Teil. Lang, kurz, lang, kurz.",
        { figure: "shuffle" },
        {
          list: [
            "**Am einfachsten:** Bleib bei vier ruhigen Schlägen und lass das Schlagzeug um dich herum swingen. Viele große Platten machen genau das.",
            "**Eine Stufe weiter:** Setz den kurzen Ton nur vor die 1 und die 3. Er schubst die Band nach vorn.",
            "**Häufiger Fehler:** alle Achtel gleich lang zu spielen. Dann marschiert es. Sag beim Spielen laut „hum-pel, hum-pel“.",
          ],
        },
      ],
    },
    {
      id: "walking",
      heading: "Lektion 6: Walking Bass",
      blocks: [
        "Walking heißt, durch den Akkord zu spazieren, mit einem neuen Ton auf jedem Schlag. Du brauchst nur eine Figur.",
        { figure: "bass-walk" },
        {
          table: {
            columns: ["Akkord", "Erster Takt", "Zweiter Takt"],
            rows: [
              ["E7", "E-Saite 0, 4 · A-Saite 2, 4", "A-Saite 5, 4, 2 · E-Saite 4"],
              ["A7", "A-Saite 0, 4 · D-Saite 2, 4", "D-Saite 5, 4, 2 · A-Saite 4"],
              ["B7 (ein Takt)", "A-Saite 2 · D-Saite 1, 4 · G-Saite 1", "weiter zu A7"],
            ],
          },
        },
        "Sitzt die Figur, kommt das Geheimnis: Der letzte Ton im Takt zeigt auf den nächsten Akkord. Geht es zu A, spiel kurz davor ein G♯ (Gis). Das nennt sich Leitton, und er bringt die Köpfe zum Nicken.",
        "Fang bei 60 BPM an. Tempo kommt, wenn du nicht mehr daran denkst.",
      ],
    },
    {
      id: "slow",
      heading: "Lektion 7: Slow Blues",
      blocks: [
        "Im Slow Blues liegen die Schläge weit auseinander, und es juckt, die Löcher zu füllen. Lass es.",
        {
          steps: [
            { title: "Den Grundton auf die 1", text: "Lass ihn bis zur 3 stehen." },
            { title: "Die Quinte auf die 3", text: "Über E7 ist das der 2. Bund auf der A-Saite." },
            { title: "Nur einmal pro Zeile antworten", text: "Lauf im vierten Takt zum nächsten Akkord hoch und bleib sonst zu Hause." },
          ],
        },
        "[So spielst du Slow Blues](/learn/play/how-to-play-slow-blues) erklärt 12/8 für alle Instrumente.",
      ],
    },
    {
      id: "drummer",
      heading: "Lektion 8: Freunde werden mit der Bassdrum",
      blocks: [
        "Bass und Bassdrum sollen wie ein einziges Instrument klingen. Stell dich so hin, dass du den Fuß am Schlagzeug siehst.",
        {
          list: [
            "Spiel eine ganze Runde lang nur mit der Bassdrum. Keinen Ton mehr.",
            "Im Slow Blues ein Haar hinter dem Schlag, im Shuffle genau darauf. Nie davor.",
            "Hörst du nicht, was am Schlagzeug passiert, spielst du zu viel.",
          ],
        },
        "Noch niemand am Schlagzeug? Auf der [Schlagzeugseite](/learn/play/blues-drums) lernst du, worauf du hören musst.",
      ],
    },
    {
      id: "turnaround",
      heading: "Lektion 9: Turnaround und Schluss",
      blocks: [
        "Die letzten zwei Takte sind das Schild, auf dem „noch einmal“ steht. Dieser Turnaround klettert direkt ins B7:",
        {
          table: {
            columns: ["Schlag", "1", "2", "3", "4"],
            rows: [
              ["Takt 11", "E-Saite 0", "E-Saite 4", "A-Saite 0", "A-Saite 1"],
              ["Takt 12", "A-Saite 2, klingen lassen", "·", "·", "·"],
            ],
          },
        },
        "Soll der Song enden, spielst du Takt 11 genauso und landest auf E statt auf B7. Schau zum Gesang. Der Schluss kommt mit einem Nicken.",
      ],
    },
    {
      id: "plan",
      heading: "Ein Plan für vier Wochen",
      blocks: [
        "Fünfzehn Minuten am Tag schlagen zwei Stunden am Sonntag.",
        {
          table: {
            columns: ["Woche", "Die ersten fünf Minuten", "Der Rest"],
            rows: [
              ["1", "Stimmen, halten, zwei Finger", "Grundtöne zum Backing Track"],
              ["2", "Ton und Stille", "Ein ganzer 12-Bar ohne lautes Zählen"],
              ["3", "Shuffle auf einem Akkord", "Walking über E7 und A7"],
              ["4", "Walking mit Leittönen", "Drei Runden mit Turnaround, und aufnehmen"],
            ],
          },
        },
        "Nach vier Wochen bist du bereit für [deine erste Jam](/learn/play/playing-blues-together). Wer Bass spielt, darf immer mitmachen.",
      ],
    },
    {
      id: "listen",
      heading: "Hör dir das an",
      blocks: [
        "Spiel sie über etwas mit echtem Tiefgang ab. Auf dem Handy existiert der Bass nicht.",
        {
          list: [
            "**Muddy Waters, „Hoochie Coochie Man“:** Willie Dixon am Kontrabass. Hör, wie viel die Pause ausmacht.",
            "**Howlin' Wolf, „The Red Rooster“:** noch einmal Dixon, so spät und schwer, dass es fast stehen bleibt.",
            "**Albert King, „Born Under a Bad Sign“:** Donald „Duck“ Dunn. Das Bassriff ist der Song.",
            "**B.B. King, „The Thrill Is Gone“:** Jerry Jemmott zeigt, wie wenig man spielen muss.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Ist Bass leichter als Gitarre?", a: "Auf dem Bass wirst du schneller nützlich. Nach ein paar Tagen spielst du einen ganzen Blues mit drei Tönen. Richtig gut zu werden dauert so lange wie bei allem anderen." },
    { q: "Kann ich Bass lernen, ohne Gitarre zu spielen?", a: "Ja. Der Bass ist ein eigenes Instrument, und viele der Besten haben direkt damit angefangen. Wer schon Gitarre spielt, erkennt die Saiten wieder, muss aber lernen, weniger zu spielen." },
    { q: "Wie lange dauert es, Kontrabass zu lernen?", a: "Rechne mit ein paar Wochen, bis der Ton rund wird, und ein paar Monaten, bis du sauber triffst, ohne zu suchen. Unterricht am Anfang ist gut angelegtes Geld, denn eine falsche Handhaltung kann wehtun." },
    { q: "Finger oder Plektrum?", a: "Beides ist erlaubt. Finger geben den runden Blueston, den die meisten suchen. Ein Plektrum bringt mehr Klick und passt zu härterem Bluesrock." },
  ],
};

export default body;
