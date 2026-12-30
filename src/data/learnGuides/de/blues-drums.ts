import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Am Schlagzeug entscheidet sich, ob die Leute nicken oder ein Bier holen gehen. Hier lernst du, richtig zu sitzen, Shuffle und Slow Blues zu spielen und eine Band durch einen ganzen 12-Bar zusammenzuhalten.",
  sections: [
    {
      heading: "Dein Job in einer Bluesband",
      blocks: [
        "Du sollst nicht beeindrucken. Du sollst es allen anderen leicht machen. Gutes Bluesschlagzeug ist gleichmäßig, hört ständig zu und weiß, wann Stille dran ist.",
        { photo: "rob-townsend-drums", caption: "Rob Townsend mit The Blues Band. Schau auf die Hände: ruhig, tief und entspannt." },
        "[Little Walter](artist:little-walter) bekam seinen Schub von Fred Below, der an einer Schlagzeugschule in Chicago Noten und Swing gelernt hatte, bevor er in den 1950ern Hausdrummer bei Chess wurde. Dieser Swing aus dem Jazz ist ein Teil des Geheimnisses hinter dem Chicago-Shuffle.",
        "In der ersten Woche brauchst du kein Schlagzeug. Ein Kissen, zwei Sticks und ein Fuß auf dem Boden reichen.",
      ],
    },
    {
      id: "hold",
      heading: "Lektion 1: Richtig sitzen, Sticks halten",
      blocks: [
        {
          steps: [
            { title: "Hocker einstellen", text: "Die Hüfte etwas höher als die Knie. Beide Füße flach auf den Pedalen, ohne dich zu strecken." },
            { title: "Balancepunkt finden", text: "Halt den Stick zwischen Daumen und Zeigefinger, etwa ein Drittel vom Ende entfernt. Die anderen Finger liegen locker darum." },
            { title: "Den Stick springen lassen", text: "Lass ihn auf die Trommel fallen und von selbst zurückspringen. Du lenkst ihn, du prügelst nicht." },
            { title: "Flach spielen", text: "Heb den Stick etwa eine Handbreit. Flache Schläge sind gleichmäßiger, und nebenan wird geschlafen." },
          ],
        },
        "Spiel eine Minute lang rechts, links, rechts, links bei 60 BPM. Sind alle Schläge gleich stark? Gut. Dann spielst du jetzt Schlagzeug.",
      ],
    },
    {
      id: "kit",
      heading: "Lektion 2: Wo ist was?",
      blocks: [
        { figure: "drum-kit" },
        "Stell die Trommeln dorthin, wo deine Hände von selbst landen, nicht umgekehrt. Musst du dich strecken, rück sie näher. Der [Equipment-Ratgeber](/learn/instruments/blues-drum-kit-guide) zeigt, wie du das Set aufbaust und stimmst.",
        {
          list: [
            "**Die rechte Hand** spielt Hi-Hat oder Ride. Sie ist die Uhr.",
            "**Die linke Hand** spielt die Snare auf 2 und 4. Sie ist die Antwort.",
            "**Der rechte Fuß** spielt die Bassdrum. Er ist das Herz.",
            "**Der linke Fuß** schließt die Hi-Hat auf 2 und 4. Er kommt zuletzt, also lass dir Zeit.",
          ],
        },
      ],
    },
    {
      id: "first",
      heading: "Lektion 3: Der allererste Takt",
      blocks: [
        "Zähl laut „eins, zwei, drei, vier“ und bau eine Schicht nach der anderen.",
        {
          table: {
            columns: ["Zählen", "1", "2", "3", "4"],
            rows: [
              ["Hi-Hat", "x", "x", "x", "x"],
              ["Snare", "·", "x", "·", "x"],
              ["Bassdrum", "x", "·", "x", "·"],
            ],
          },
        },
        "Zuerst nur die Hi-Hat, acht Takte lang. Dann die Bassdrum dazu. Dann die Snare. Fällt es auseinander, nimm wieder eine Schicht weg.",
        { tool: "counter" },
        "Du bist so weit, wenn du zwei Minuten ohne Pause schaffst und dabei laut zählst.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lektion 4: Shuffle",
      blocks: [
        "Der Shuffle ist der Motor des Blues. Jeder Schlag ist in drei geteilt, und du spielst Nummer eins und Nummer drei. Lang, kurz, lang, kurz.",
        { figure: "drum-shuffle" },
        {
          steps: [
            { title: "Erst sprechen", text: "„Hum-pel, hum-pel.“ Was du sagen kannst, kannst du auch spielen." },
            { title: "Nur die rechte Hand", text: "Spiel das Muster auf der Hi-Hat, bis es von selbst schaukelt." },
            { title: "2 und 4 dazu", text: "Die Snare ist das Stärkste im ganzen Takt." },
            { title: "Den Fuß dazu", text: "Fang mit 1 und 3 an. Später kannst du die Bassdrum ganz leise auf allen vier spielen. Man soll sie eher spüren als hören." },
          ],
        },
        "**Häufiger Fehler:** Der kurze Ton kommt zu früh, und alles wird gerade und steif. Warte etwas länger, als du denkst.",
        "Sitzt er, probier den **Double Shuffle**. Die linke Hand spielt dasselbe Muster wie die rechte, aber fast lautlos, und nur 2 und 4 sind stark. Das dauert ein paar Monate. Es lohnt sich.",
      ],
    },
    {
      id: "slow",
      heading: "Lektion 5: Slow Blues in 12/8",
      blocks: [
        "Im Slow Blues zählst du drei auf jeden Schlag: „eins-und-a, zwei-und-a, drei-und-a, vier-und-a.“ Zwölf kleine Schläge, vier große.",
        { figure: "drum-slow" },
        { tool: "backing" },
        {
          list: [
            "Die Hi-Hat geht wie eine Uhr an der Wand. Nie schneller.",
            "Die Snare kommt auf 2 und 4, breit und spät.",
            "Wenn jemand singt, spielst du leiser. Wenn die Gitarre antwortet, machst du etwas auf.",
          ],
        },
        "Hier rennen alle, die neu sind. Slow Blues ist schwer, weil die Schläge so weit auseinanderliegen. Zähl innerlich immer alle zwölf mit.",
      ],
    },
    {
      id: "brushes",
      heading: "Lektion 6: Besen",
      blocks: [
        "Mit Besen kannst du im Wohnzimmer spielen, ohne dass jemand auszieht.",
        {
          steps: [
            { title: "Die linke Hand rührt", text: "Zieh langsame Kreise auf der Snare, als würdest du in einem Topf rühren. Es soll gleichmäßig rauschen." },
            { title: "Die rechte Hand tupft", text: "Spiel Shuffle oder ruhige Schläge auf dem Rauschen, leicht wie Regen." },
            { title: "2 und 4 dazu", text: "Drück den linken Besen dort etwas fester auf." },
          ],
        },
        "Das Fell muss rau sein, im Laden heißt das „coated“. Auf einem glatten Fell rauscht nichts.",
      ],
    },
    {
      id: "fills",
      heading: "Lektion 7: Kleine Fills, große Pausen",
      blocks: [
        "Ein Fill ist ein Satz zwischen zwei Strophen. Er sagt „gleich kommt etwas Neues“, nicht „schaut mich an“.",
        {
          table: {
            columns: ["Wo", "Was du tun kannst"],
            rows: [
              ["Takt 4", "Ein Extraschlag auf der Snare, der die Band zu A7 hebt"],
              ["Takt 8", "Die Hi-Hat auf dem letzten Schlag öffnen"],
              ["Takt 12", "Eine kurze Runde mit drei Schlägen pro Trommel, und Becken auf 1"],
              ["Wenn der Gesang einsetzt", "Nichts"],
            ],
          },
        },
        "Die Regel: Was du nicht singen kannst, spielst du nicht. Und auf der 1 bist du immer zurück.",
      ],
    },
    {
      id: "cues",
      heading: "Lektion 8: Anfang, Stopp und Schluss",
      blocks: [
        {
          list: [
            "**Einzählen:** Sag „eins, zwei, eins-zwei-drei-vier“ im richtigen Tempo. Sing die erste Zeile vorher im Kopf, dann passt es.",
            "**Stops:** Die Band schlägt zusammen auf die 1 und schweigt, während gesungen wird. Zähl weiter, denn du holst alle zurück.",
            "**Der Schluss:** Schau auf die Person, die leitet. Die letzten zwei Takte werden oft etwas langsamer, und der letzte Schlag gehört dir.",
            "**Das Tempo:** Nimm die Probe auf. Endet der Song schneller, als er anfing, bist du in guter Gesellschaft. Üb mit einem Metronom, das nur auf 2 und 4 klickt.",
          ],
        },
        "[Mit anderen spielen](/learn/play/playing-blues-together) erklärt die Zeichen, die man auf einer Jam benutzt.",
      ],
    },
    {
      id: "bass",
      heading: "Freunde werden mit dem Bass",
      blocks: [
        "Bassdrum und Bass sind ein Tier mit vier Beinen. Setzt euch dicht zusammen und spielt eine ganze Runde nur zu zweit. Klingt es nach Musik, dürfen die anderen dazu. Der [Basskurs](/learn/play/blues-bass) zeigt, was am Bass im Kopf vorgeht.",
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
              ["1", "Rechts, links auf einem Kissen", "Der allererste Takt, langsam"],
              ["2", "Shuffle nur mit rechts", "Shuffle mit allen Schichten"],
              ["3", "12/8 laut zählen", "Slow Blues zum Backing Track"],
              ["4", "Metronom auf 2 und 4", "Drei ganze Runden mit einem Fill in Takt 12"],
            ],
          },
        },
        "Fünfzehn Minuten jeden Tag. Trag vom ersten Tag an Ohrstöpsel, auch bei einer kleinen Probe. Das Gehör wächst nicht nach.",
      ],
    },
    {
      id: "listen",
      heading: "Hör dir das an",
      blocks: [
        {
          list: [
            "**Little Walter, „Juke“:** Hör, wie das Schlagzeug tanzt, statt zu hämmern.",
            "**Chuck Berry, „Maybellene“:** Fred Below aus dem Blueshaus Chess, mitten in der Geburt des Rock 'n' Roll.",
            "**Muddy Waters, „Hoochie Coochie Man“:** eine Schule der Stops.",
            "**B.B. King, „The Thrill Is Gone“:** Es passiert fast nichts, und genau darum funktioniert es.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Kann ich Schlagzeug ohne Schlagzeug lernen?", a: "Ja. Ein Übungspad, zwei Sticks und ein Stuhl reichen für die ersten Wochen. Den Fuß übst du auf dem Boden. Hol dir das Set, wenn der Shuffle in den Händen sitzt." },
    { q: "Wie alt muss man sein, um mit Schlagzeug anzufangen?", a: "Viele beginnen mit sieben oder acht, wenn die Beine an die Pedale reichen. Nach oben gibt es keine Grenze. Den Rhythmus hast du beim Gehen schon in den Beinen." },
    { q: "Was ist am Bluesschlagzeug am schwersten?", a: "Langsam, leise und gleichmäßig zu spielen. Ein Slow Blues bei 60 BPM verrät mehr als ein schneller Rocksong." },
    { q: "Wie höre ich auf zu eilen?", a: "Zähl die kleinen Schläge innerlich mit, nimm die Proben auf und üb mit Metronom auf 2 und 4. Atme beim Fill aus. Genau dort rennen die meisten." },
  ],
};

export default body;
