import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Sechs Instrumente haben den Sound des Blues gebaut. Du brauchst eins davon, und teuer muss es nicht sein. Hier erfährst du, was jedes macht, was ein ordentliches erstes kostet und worauf du achten solltest.",
  sections: [
    {
      heading: "Welches ist deins?",
      blocks: [
        "Geh nach dem Klang, auf den du immer wieder hörst. Wenn eine Bluesplatte läuft: Folgst du der Gitarre des Sängers, der Harp, die hinter der Stimme weint, oder dem Bass, den du im Bauch spürst? Diese Antwort ist mehr wert als jeder Test. Das Instrument, das du liebst, wird gespielt. Das vernünftige steht in der Ecke.",
        {
          table: {
            columns: [
              "Instrument",
              "Ein ordentlicher Start kostet",
              "Erstes Stück nach",
              "Die Nachbarn",
            ],
            rows: [
              [
                "[Mundharmonika](#harmonica)",
                "sehr wenig",
                "ein paar Tagen",
                "Ziemlich freundlich",
              ],
              [
                "[Akustische Gitarre](#acoustic-guitar)",
                "einiges mehr",
                "ein paar Wochen",
                "Freundlich",
              ],
              [
                "[E-Gitarre](#electric-guitar)",
                "einiges mehr, mit kleinem Verstärker",
                "ein paar Wochen",
                "Still mit Kopfhörern",
              ],
              [
                "[Bass](#bass)",
                "einiges mehr, mit kleinem Verstärker",
                "ein paar Wochen",
                "Still mit Kopfhörern",
              ],
              [
                "[Klavier](#piano-and-organ)",
                "einiges mehr, digital",
                "ein paar Wochen",
                "Still mit Kopfhörern",
              ],
              [
                "[Schlagzeug](#drums)",
                "einiges mehr",
                "ein paar Wochen",
                "E-Drums, oder vorher reden",
              ],
            ],
          },
        },
        "Das alles geht mit 12, und es geht mit 80. Was sich ändert, sind die Größe des Instruments, die Dicke der Saiten und wie lange du am Stück sitzt. Mehr dazu steht in [Günstige Bluesinstrumente für jedes Alter](/learn/instruments/affordable-blues-instruments).",
      ],
    },
    {
      id: "acoustic-guitar",
      heading: "Akustische Gitarre und Resonator",
      blocks: [
        "Hier wohnt der Delta Blues der alten Platten: eine Stimme, eine Gitarre und ein Daumen, der nie stehen bleibt. [Charley Patton](artist:charley-patton) und [Robert Johnson](artist:robert-johnson) machten das auf ganz normalen Holzgitarren. Ende der 1920er kam der Resonator dazu, eine Gitarre mit einem Metallkegel im Bauch, gebaut, um in einem lauten Raum gehört zu werden, als es noch keine Verstärker gab. [Son House](artist:son-house), [Bukka White](artist:bukka-white) und [Tampa Red](artist:tampa-red) machten dieses metallische Bellen zu einem Teil des Blues.",
        "Warum sie zum Blues passt: Du bist die ganze Band allein. Der Daumen ist Bass und Schlagzeug, die Finger geben dem Sänger Antwort. Kein Kabel, kein Verstärker.",
        {
          gear: [
            {
              id: "yamaha-f370",
              text: "Eine ehrliche Holzgitarre, die die Stimmung hält. Reicht für unseren ganzen Kurs.",
            },
            {
              id: "yamaha-fg800",
              text: "Massive Fichtendecke, also mehr Ton, und sie wird mit jedem Jahr Spielen schöner.",
            },
            {
              id: "gretsch-honey-dipper",
              text: "Resonator mit Metallkorpus und rundem Hals. Laut, hell und frech, im besten Sinn.",
            },
          ],
        },
        {
          list: [
            "**Achte auf:** Saiten, die so tief liegen, dass du sie ohne Schmerzen drücken kannst, vor allem am ersten Bund.",
            "**Häufiger Fehler:** ein Resonator mit eckigem Hals. Der ist dafür gemacht, flach auf dem Schoß zu liegen, und lässt sich nicht wie eine normale Gitarre halten.",
            "**Kauftipp:** Bezahl erst eine Einstellung beim Gitarrenbauer, bevor du mehr Geld in die Gitarre steckst.",
          ],
        },
        "Weiterlesen: [Resonator oder E-Gitarre für Delta Blues?](/learn/instruments/resonator-vs-electric-guitar-for-delta-blues)",
      ],
    },
    {
      id: "electric-guitar",
      heading: "E-Gitarre",
      blocks: [
        "Als die Leute aus Mississippi nach Norden zogen, waren die Clubs in Chicago lauter als die Veranden daheim. [Muddy Waters](artist:muddy-waters) steckte das Kabel ein, [T-Bone Walker](artist:t-bone-walker) hatte schon gezeigt, was ein Solo auf einer einzigen Saite erzählen kann, und bei [B.B. King](artist:bb-king) erledigte ein gezogener Ton die Arbeit von zehn.",
        "Warum sie zum Blues passt: Dünne Saiten lassen sich leicht ziehen, Töne bleiben in der Luft hängen, und du kannst flüstern. Wunde Fingerkuppen haben es hier auch besser als auf der Akustischen.",
        {
          gear: [
            {
              id: "knoxville-electric",
              text: "Eine schlichte Gitarre im Telecaster-Stil mit zwei Single Coils. Viel Gitarre fürs Geld. Lass noch etwas übrig für einen kleinen Verstärker.",
            },
            {
              id: "yamaha-pacifica-112",
              text: "Gut gebaut, bequem, und sie kann sowohl die hellen als auch die dicken Bluestöne.",
            },
            {
              id: "epiphone-es335",
              text: "Die halbhohle Form, die man von B.B. King und Freddie King kennt. Großer Korpus, warme Stimme.",
            },
          ],
        },
        {
          list: [
            "**Achte auf:** einen Hals, der gut in der Hand liegt. Die Farbe kommt danach, auch wenn eine Gitarre, die du gern ansiehst, öfter gespielt wird.",
            "**Häufiger Fehler:** ein großer Verstärker im kleinen Schlafzimmer. Fünf bis zwanzig Watt reichen zu Hause dicke.",
            "**Kauftipp:** Ein kleiner Verstärker wie der [Boss Katana Mini](gear:boss-katana-mini) gehört zu den günstigsten und läuft mit Batterien.",
          ],
        },
        "Weiterlesen: [Die beste Bluesgitarre für Anfänger](/learn/instruments/best-blues-guitar-for-beginners)",
      ],
    },
    {
      id: "harmonica",
      heading: "Blues Harp",
      blocks: [
        "Die Mundharmonika war billig, zäh und passte in die Hosentasche, also ging sie überall mit, wo der Blues hinging. Die kleine diatonische mit zehn Löchern war für Volkslieder gedacht. Bluesleute merkten: Spielst du sie in der „falschen“ Tonart und ziehst die Töne mit dem Mund nach unten, dann weint sie. [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) redete durch sie hindurch, und [Little Walter](artist:little-walter) legte die Hände um sie und ein Mikrofon und ließ sie brüllen.",
        "Warum sie zum Blues passt: Du atmest durch sie. Nichts in der Band ist so nah an einer Stimme.",
        {
          gear: [
            {
              id: "hohner-special-20-a",
              text: "Dicht, leicht zu spielen und freundlich zu den Lippen. Für unseren Kurs in A kaufen.",
            },
            {
              id: "seydel-session-steel",
              text: "Stimmzungen aus Edelstahl, die lange halten, auch wenn du kräftig spielst.",
            },
            {
              id: "hohner-crossover-a",
              text: "Eine Marine Band mit versiegeltem Bambuskamm. Spricht schnell an und lässt sich schön benden.",
            },
          ],
        },
        {
          list: [
            "**Achte auf:** eine diatonische mit zehn Löchern in der Durtonart, die du brauchst. Keine Tremolo und keine chromatische.",
            "**Häufiger Fehler:** ein Set mit zwölf Tonarten zum Preis von zwei guten Harps. Auf undichten Harps ist Bending fast unmöglich, und du denkst, es liegt an dir.",
            "**Kauftipp:** erst eine gute Harp. Die zweite Tonart kommt, wenn du mit anderen spielst.",
          ],
        },
        "Weiterlesen: [So findest du die richtige Blues Harp](/learn/instruments/how-to-choose-a-blues-harmonica)",
      ],
    },
    {
      id: "bass",
      heading: "Bass",
      blocks: [
        "[Willie Dixon](artist:willie-dixon) stand in Chicago hinter dem Kontrabass und schrieb nebenbei das halbe Songbook. In den 1950ern übernahm der E-Bass, aber die Aufgabe blieb dieselbe: von Akkord zu Akkord gehen, damit alle anderen wissen, wo zu Hause ist.",
        "Warum er zum Blues passt: Die 12-Bar-Form kommt immer wieder, also trägt eine gute Basslinie einen ganzen Song. Außerdem sind Bassisten rar. Lern zehn Songs, und dein Telefon klingelt.",
        {
          gear: [
            {
              id: "la-select-bass",
              text: "Ein schlichter Bass im Precision-Stil. Ein Tonabnehmer, zwei Regler, da kann man wenig falsch machen.",
            },
            {
              id: "squier-affinity-pj",
              text: "Ein zweiter Tonabnehmer am Steg gibt dir einen helleren Ton dazu.",
            },
            {
              id: "fender-player-ii-p",
              text: "Das Original, für alle, die wissen, dass der Bass bleibt.",
            },
          ],
        },
        {
          list: [
            "**Achte auf:** ein Gewicht, das du zwei Stunden tragen kannst. Probier ihn im Stehen, mit Gurt.",
            "**Häufiger Fehler:** den Bass laut über einen Gitarrenverstärker spielen. Der Lautsprecher kann kaputtgehen. Nimm Kopfhörer oder einen Bassverstärker.",
            "**Kauftipp:** Für kleinere Hände ist ein Shortscale-Bass gut, mit rund 76 cm Mensur statt 86.",
          ],
        },
        "Lust auf mehr? [Bluesbass lernen](/learn/play/blues-bass) beginnt beim ersten Ton, und [der Ratgeber zu Bass und Bassverstärker](/learn/instruments/blues-bass-and-amp-guide) behandelt Kontrabass, Einstellung und alle Regler.",
      ],
    },
    {
      id: "drums",
      heading: "Schlagzeug",
      blocks: [
        "Fred Below trommelte auf vielen der großen Chicago-Platten der 1950er, und dabei swingte er wie ein Jazzdrummer. Genau das ist das Geheimnis eines Blues-Shuffle: Er rollt, er marschiert nicht.",
        "Warum es zum Blues passt: Du brauchst wenige Trommeln und viel Ohr. Bassdrum, Snare, Hi-Hat und ein Becken reichen für jeden Song an einem Jamabend.",
        {
          gear: [
            {
              id: "visiondrum-kit",
              text: "E-Drums mit Mesh-Fellen. Du hörst sie im Kopfhörer, die Familie hört ein Klopfen.",
            },
            {
              id: "bdk-20-drum-kit",
              text: "Ein komplettes akustisches Set mit Becken und Hocker. Gut für den Proberaum. Tausch zuerst die Becken.",
            },
            {
              id: "gretsch-catalina-jazz",
              text: "Kleine Trommeln mit rundem, altem Ton. Der Preis gilt nur für die Trommeln: Ständer und Becken kommen dazu.",
            },
          ],
        },
        {
          list: [
            "**Achte auf:** eine kleine Bassdrum, 18 oder 20 Zoll. Die passt zum Blues, zu kleinen Bühnen und zu kleinen Autos.",
            "**Häufiger Fehler:** den Boden vergessen. Pedale wummern auch bei E-Drums in die Wohnung darunter, also leg eine dicke Matte unter.",
            "**Kauftipp:** Trag vom ersten Tag an Gehörschutz, egal wie alt du bist. Das Gehör wächst nicht nach.",
          ],
        },
        "Lust auf mehr? [Bluesschlagzeug lernen](/learn/play/blues-drums) beginnt beim ersten Takt, und [der Schlagzeug-Ratgeber](/learn/instruments/blues-drum-kit-guide) zeigt Größen, Felle und Stimmung.",
      ],
    },
    {
      id: "piano-and-organ",
      heading: "Klavier und Orgel",
      blocks: [
        "Bevor die Gitarre sich nach vorn stellte, war das Klavier in den Barrelhouse-Kneipen oft das ganze Orchester. [Otis Spann](artist:otis-spann) war das Rückgrat der Band von Muddy Waters, und [Dr. John](artist:dr-john) trug weiter, wie man in New Orleans die Tasten rollen lässt. Die Hammondorgel kam aus der Kirche und blieb für die langsamen Songs.",
        "Warum es zum Blues passt: links die Band, rechts der Sänger. Und die Töne stimmen schon, wenn du dich hinsetzt.",
        {
          gear: [
            {
              id: "casio-cdp-s110",
              text: "88 Tasten mit Hammermechanik in einem schlanken Gehäuse. Alles, was du in den ersten Jahren brauchst.",
            },
            {
              id: "roland-fp-10",
              text: "Eine Stufe besser, was das Gefühl unter den Fingern angeht.",
            },
            {
              id: "roland-fp-40",
              text: "Bessere Lautsprecher und mehr Klänge, für zu Hause und kleine Bühnen.",
            },
          ],
        },
        {
          list: [
            "**Achte auf:** 88 gewichtete Tasten. Leichte Spielzeugtasten bringen den Fingern die falsche Kraft bei.",
            "**Häufiger Fehler:** für 500 Klänge bezahlen. Du brauchst ein gutes Klavier und eines Tages vielleicht eine gute Orgel.",
            "**Kauftipp:** Alte Klaviere werden oft verschenkt. Bezahl erst jemanden, der es stimmt und prüft, bevor du jemanden fürs Tragen bezahlst.",
          ],
        },
        "Lust auf mehr? [Bluespiano und Orgel lernen](/learn/play/blues-piano-and-organ) fängt bei null an, und [der Ratgeber zu Piano, Orgel und Keyboard](/learn/instruments/blues-piano-organ-keyboard-guide) hilft dir bei der Wahl.",
      ],
    },
    {
      heading: "Und wie geht es weiter?",
      blocks: [
        "Wenn du das Instrument in den Händen hast, fangen unsere kostenlosen Kurse für [Gitarre](/learn/play/guitar) und [Mundharmonika](/learn/play/harmonica) bei null an, und [Deine ersten 12 Wochen](/learn/play/first-12-weeks) machen einen Plan daraus. Willst du lieber erst von den alten Nationals, den Marine Bands und den Tweed-Verstärkern lesen, steht diese Geschichte in [Das Equipment des Blues](/instruments), und die Hersteller haben ihre eigene Seite unter [Gear & Marken](/learn/gear).",
      ],
    },
  ],
  faq: [
    {
      q: "Welches Bluesinstrument lernt man am leichtesten?",
      a: "Die Mundharmonika klingt am schnellsten nach Blues und kostet am wenigsten, aber das Bending braucht Monate. Der Bass ist der kürzeste Weg in eine Band. Die Gitarre braucht am Anfang länger, hat dafür die meisten Lehrer, Lektionen und Songs.",
    },
    {
      q: "Welche Instrumente gehören in eine Bluesband?",
      a: "Meist Gesang, eine oder zwei Gitarren, Bass und Schlagzeug. Harp, Klavier und Orgel sind häufig dabei, und in den größeren Bands kommen Bläser dazu. Zum Anfangen reichen zwei Leute.",
    },
    {
      q: "Wie viel soll ich für mein erstes Instrument ausgeben?",
      a: "Wenig, wenn es eine Mundharmonika von einer bekannten Marke wird. Bei Gitarren nimmst du die günstigste von einer Marke mit gutem Namen, und bei der E-Gitarre planst du einen kleinen Verstärker ein. Darunter sind Instrumente oft schwer zu stimmen und schwer zu spielen, und das ist schlimmer als teuer.",
    },
  ],
};

export default body;
