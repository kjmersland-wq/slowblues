import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow Blues hat wenige Töne und kein Versteck. Darum ist er schwer, und darum kann man als Anfänger schon am ersten Abend etwas Wahres damit sagen. Fünf Dinge zählen: Zeit, Anschlag, Bends, Antworten und Stille.",
  sections: [
    {
      heading: "Richtig zählen: die langsame Triole",
      blocks: [
        "Ein schneller Shuffle hüpft. Ein Slow Blues wiegt sich. In jedem Schlag stecken drei kleine Schritte, Musiker schreiben das als 12/8. Sag das langsam und klopf mit dem Fuß auf die Zahlen:",
        "**EINS**-und-a, **ZWEI**-und-a, **DREI**-und-a, **VIER**-und-a.",
        "Das ist ein Takt. Bei 60 Schlägen pro Minute dauert er vier Sekunden, und du wirst staunen, wie lang vier Sekunden sind. Der häufigste Fehler im Slow Blues: Man wird nervös und eilt. Üb erst nur mit Fuß und Stimme, bevor du das Instrument in die Hand nimmst.",
        { tool: "counter" },
        "Der [Guide zum 12-Bar](/guides/12-bar-blues) erklärt, woher die Akkorde kommen, falls du nicht nur die Straße, sondern auch die Karte willst.",
      ],
    },
    {
      heading: "Spät spielen, aber nicht langsam",
      blocks: [
        "Hör, wie [Jimmy Reed](artist:jimmy-reed) oder [Muddy Waters](artist:muddy-waters) ganz knapp hinter dem Schlag sitzen, als würden sie sich im Stuhl zurücklehnen. Der Takt läuft weiter. Sie haben es nur nicht eilig, ihn zu treffen.",
        "Probier das: Lass den Track laufen und setz acht Takte lang einen Ton genau auf die EINS. Dann acht Takte lang denselben Ton eine Haaresbreite nach der EINS. Das Zweite ist Feeling. Keine Zauberei, nur ein paar Hundertstel und eine lockere Schulter.",
      ],
    },
    {
      heading: "Anschlag: ein Ton, fünf Arten",
      blocks: [
        "Nimm einen Ton und bleib eine Minute bei ihm. Spiel ihn weich, spiel ihn hart, lass ihn klingen, schneid ihn ab, bring ihn zum Zittern. [B.B. King](artist:bb-king) konnte auf eine Bühne gehen und genau damit den Saal gewinnen.",
        {
          list: [
            "**Gitarre:** Nah am Hals klingt es warm, nah am Steg hat es Biss. Nimm mal den Daumen statt des Plektrums. Das Vibrato kommt aus dem Handgelenk, nicht aus der Fingerkuppe.",
            "**Mundharmonika:** Fang den Ton mit einem weichen „ha“ an, dann mit einem harten „ka“. Hände auf, Hände zu. Der Ton entsteht in Kehle und Brust, nicht in der Harp.",
          ],
        },
      ],
    },
    {
      heading: "Die Pentatonik: fünf Töne und ein blauer",
      blocks: [
        "Ist die Pentatonik wichtig? Ja. Wenn du im Leben nur eine Tonleiter lernst, dann diese. Fünf Töne, und fast jedes Blues-Solo, das du kennst, wohnt darin. In A sind es A, C, D, E und G. Im Kurs spielst du [dieselben fünf Stufen auf einer Saite in E](/learn/play/guitar). Hier liegen sie alle beieinander unter deiner Hand.",
        { figure: "pentatonic" },
        "Der blaue Ton liegt zwischen D und E. Geh hindurch, zieh nicht ein. Er soll kurz brennen und dann loslassen. So kommst du durch eine 12-bar in A:",
        {
          steps: [
            { title: "Takt 1 bis 4: bleib zu Hause", text: "Drei oder vier Töne, und lande auf A." },
            { title: "Takt 5 und 6: der Akkord wird D", text: "Dieselbe Box, aber ruh dich auf D aus. Hör, wie der Raum die Farbe wechselt." },
            { title: "Takt 7 und 8: wieder nach Hause", text: "Zurück zu A. Lass es eine Weile still sein." },
            { title: "Takt 9 und 10: erst E, dann D", text: "Lande auf E, wenn E7 kommt, und auf D, wenn D7 kommt." },
            { title: "Takt 11 und 12: mach die Runde zu", text: "Such ein letztes Mal das A und mach dich bereit für die nächste Runde." },
          ],
        },
        "Schieb die ganze Box hoch in den 12. Bund, und du spielst in E. Dieselben Finger, neue Tonart. Auch die Harp hat diese Tonleiter: Auf einer A-Harp liegt sie in E, und der Weg nach oben geht so: 2 gezogen, 3 gezogen mit einem Halbton-Bend, 4 geblasen, 4 gezogen, 5 gezogen, 6 geblasen. Der blaue Ton ist 4 gezogen, nach unten gebendet.",
      ],
    },
    {
      heading: "Bends: erst zielen, dann ziehen",
      blocks: [
        "Ein Bend braucht ein Ziel. Bleibt er aus Versehen auf halbem Weg stehen, klingt es sauer. Bleibt er dort stehen, weil du es so wolltest, ist es Blues. Der Unterschied ist, dass du ihn vorher im Kopf gehört hast.",
        {
          steps: [
            {
              title: "Spiel den Ton, zu dem du willst",
              text: "Auf der Gitarre zwei Bünde höher. Auf der Harp singst du ihn.",
            },
            {
              title: "Geh zurück und zieh hoch oder runter zu ihm",
              text: "Gitarrensaiten gehen beim Ziehen nach oben, Stimmzungen meistens nach unten.",
            },
            {
              title: "Vergleich",
              text: "Spiel noch mal das Ziel. Warst du da? Fast reicht diese Woche.",
            },
            {
              title: "Halt ihn zwei Schläge lang",
              text: "Ein Bend, den du halten kannst, gehört dir.",
            },
          ],
        },
        "Nimm auf der Gitarre drei Finger zusammen: den Ringfinger auf die Saite, zwei dahinter helfen. Die [Bending-Lektion](/learn/play/guitar) und der [erste Bend auf der Harp](/learn/play/harmonica) fangen ganz von vorn an.",
        { figure: "guitar-bend" },
        { figure: "harp-bend" },
      ],
    },
    {
      heading: "Fingerpicking: Dein Daumen ist die Band",
      blocks: [
        "Leg das Plektrum einen Abend lang weg. [Lightnin' Hopkins](artist:lightnin-hopkins) und [Big Bill Broonzy](artist:big-bill-broonzy) ließen den Daumen auf einem einzigen tiefen Ton pochen, während die Finger die Geschichte erzählten. Das klingt nach zwei Leuten. Es ist einer, mit einem sturen Daumen.",
        { figure: "fingerpicking" },
        "Fang zwei Minuten lang nur mit dem Daumen an, bis der Fuß von selbst mitgeht. Dann nimm einen Finger dazu. Bleibt der Daumen stehen, sobald der Finger kommt, bist du zu schnell. Später kann der Daumen zwischen zwei Basssaiten wechseln, so wie bei [Mississippi John Hurt](artist:mississippi-john-hurt). Auf der Harp geht das mit dem Fuß: Er hält den Takt, der Mund antwortet.",
      ],
    },
    {
      heading: "Ruf und Antwort",
      blocks: [
        "Der Blues ist ein Gespräch. Der Sänger sagt eine Zeile, die Gitarre antwortet. Das kommt von den Worksongs und aus der Kirche, wo eine Stimme rief und alle antworteten.",
        {
          steps: [
            {
              title: "Sing oder summ eine Zeile über zwei Takte",
              text: "Irgendwas. „I woke up this morning“ hat schon öfter funktioniert.",
            },
            {
              title: "Antworte zwei Takte lang auf dem Instrument",
              text: "Nimm den Rhythmus von dem, was du gerade gesungen hast. Drei oder vier Töne.",
            },
            {
              title: "Sing die Zeile noch mal",
              text: "Dieselben Worte. So ist die Strophe gebaut.",
            },
            { title: "Antworte anders", text: "Änder nur den letzten Ton." },
            {
              title: "Sing die Pointe und antworte ein letztes Mal",
              text: "Ende auf dem Grundton und lass ihn ausklingen.",
            },
          ],
        },
        "Du singst nicht gern? Dann summ. Es hört keiner zu, und dein Spiel atmet an den richtigen Stellen.",
        { figure: "verse" },
      ],
    },
    {
      heading: "Die Stille",
      blocks: [
        "Hier ist eine Übung, die ein bisschen wehtut: Spiel einen Takt, dann schweig einen Takt, die ganze Form hindurch. Nicht auffüllen. Hör auf die Band, den Raum oder deinen eigenen Fuß. Nach ein paar Runden merkst du, dass die Leute auf deinen nächsten Ton warten. Das hast du geschafft, indem du nicht gespielt hast.",
        "[Peter Green](artist:peter-green) war ein Meister darin. [Otis Rush](artist:otis-rush) auch. Leg einen von beiden auf und zähl, wie lange sie warten.",
      ],
    },
    {
      heading: "Turnaround: der Weg zurück zum Anfang",
      blocks: [
        "Die letzten zwei Takte einer 12-bar heißen Turnaround. Sie sagen: Wir sind noch nicht fertig, bleibt sitzen. [Robert Johnson](artist:robert-johnson) hat kleine Meisterwerke daraus gemacht.",
        { figure: "turnaround" },
        "Spiel ihn so langsam, dass du laut mitzählen kannst, und achte darauf, dass das B7 genau auf der Eins landet. In deutschen Notenbüchern heißt der Akkord oft H7. Harp: Bleib in Takt 11 auf Loch 2 gezogen und geh in Takt 12 auf Loch 1 gezogen. Soll der Song enden, lass das B7 weg und bleib zu Hause auf E.",
      ],
    },
    {
      heading: "Jetzt spielen",
      blocks: [
        "Slow Blues in E, 60 Schläge pro Minute. Gitarre: Nimm die fünf Töne aus [Deine ersten Blues-Töne](/learn/play/guitar). Harp: eine A-Harp, und bleib in der Nähe von Loch 2 gezogen.",
        { tool: "backing" },
        "Erste Runde: nur zählen. Zweite Runde: ein Ton pro Takt. Dritte Runde: fragen und antworten. Dann mach Pause, und morgen noch mal.",
      ],
    },
  ],
  faq: [
    {
      q: "Welches Tempo hat ein Slow Blues?",
      a: "Meist irgendwo zwischen 40 und 70 Schlägen pro Minute, gezählt in vier langsamen Schlägen mit je drei kleinen Schritten. Kannst du auf jeden Schlag in Ruhe „eins-und-a“ sagen, liegst du ungefähr richtig.",
    },
    {
      q: "Welche Tonleiter nimmt man für Slow Blues?",
      a: "Fang mit der Moll-Pentatonik an, fünf Töne. Dann kommt die verminderte Quinte dazu, die Blue Note heißt, und später die große Terz, die alles süßer macht. B.B. King mischte ständig süß und sauer.",
    },
    {
      q: "Welchen Slow Blues soll ich zuerst lernen?",
      a: "Nimm einen, den du liebst, mit klarer 12-Bar-Form. „Five Long Years“, „Sweet Little Angel“ und „Stormy Monday“ werden auf Jams in der ganzen Welt gespielt. Die Zusatzakkorde in „Stormy Monday“ dürfen noch warten.",
    },
  ],
};

export default body;
