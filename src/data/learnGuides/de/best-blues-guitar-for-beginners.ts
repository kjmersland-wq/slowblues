import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Die beste Bluesgitarre für Anfänger hält die Stimmung, tut beim Spielen nicht weh und macht Lust, sie in die Hand zu nehmen. Der Name auf der Kopfplatte zählt viel weniger. So findest du sie für das Geld, das du hast.",
  sections: [
    {
      heading: "Akustisch oder elektrisch?",
      blocks: [
        "Geh nach den Platten, die du liebst. Ist es [Mississippi John Hurt](artist:mississippi-john-hurt) oder [Robert Johnson](artist:robert-johnson), kauf eine akustische. Ist es [B.B. King](artist:bb-king), [Buddy Guy](artist:buddy-guy) oder [Stevie Ray Vaughan](artist:stevie-ray-vaughan), kauf eine elektrische. Nirgends steht geschrieben, dass du dir die Elektrische erst auf der Akustischen verdienen musst.",
        {
          table: {
            columns: ["", "Akustisch", "Elektrisch"],
            rows: [
              ["Klang", "Delta, Piedmont, Country Blues", "Chicago, Texas, Slow Blues"],
              ["Fingerkuppen", "Härter: dickere Saiten", "Leichter: dünnere Saiten"],
              ["Bending", "Schwerarbeit", "Dafür ist sie gemacht"],
              ["Kommt dazu", "Nichts", "Verstärker und Kabel, ab ca. 110 Euro"],
              ["Nachts", "Leises Zupfen", "Kopfhörer"],
            ],
          },
        },
      ],
    },
    {
      heading: "Unsere Auswahl in drei Preisklassen",
      blocks: [
        "Eine neue Gitarre für jedes Budget. Alle sind so verbreitet, dass du sie auch gebraucht findest.",
        {
          gear: [
            {
              id: "harley-benton-te52",
              text: "Die Telecaster-Form hat zwei Tonabnehmer, einen Schalter und kein Vibratosystem, mit dem du dich herumärgern musst. Sie lässt sich also leicht stimmen. Mit kleinem Verstärker spielst du für rund 280 Euro.",
            },
            {
              id: "yamaha-pacifica-112",
              text: "Zwei Single Coils und ein Humbucker, sie geht also von dünn und stechend bis dick und warm. Eine Gitarre, die viele Jahre bleiben darf.",
            },
            {
              id: "epiphone-es335",
              text: "Halbhohl, zwei Humbucker und eine warme Stimme, die Slow Blues liebt. Der Korpus ist groß: Probier sie im Sitzen, wenn du klein bist.",
            },
          ],
        },
        "Doch lieber akustisch? Die [Yamaha F370](gear:yamaha-f370) für rund 180 Euro ist eine gute erste Gitarre, und die [Yamaha FG800](gear:yamaha-fg800) für rund 330 Euro hat eine massive Decke und mehr Ton.",
      ],
    },
    {
      heading: "Worauf Bluesohren achten",
      blocks: [
        {
          list: [
            "**Tonabnehmer.** Single Coils sind hell und schnappen zurück. Humbucker sind dicker und brummen weniger. Blues ist beides: Denk an [Albert Collins](artist:albert-collins) mit seiner Telecaster und an [Freddie King](artist:freddie-king) mit seiner Gibson.",
            "**Saiten.** Nimm für den Anfang einen 9er- oder 10er-Satz auf der Elektrischen und leichte Saiten auf der Akustischen. Dicke Saiten geben dir keine Seele, nur Blasen.",
            "**Saitenlage.** Das ist der Abstand zwischen Saiten und Bünden. Zu hoch tut weh, zu tief schnarrt. Ein Gitarrenbauer richtet das in einer Stunde.",
            "**Sustain.** Schlag einen Ton an und lass ihn klingen. Im Slow Blues wohnst du in diesem einen Ton.",
          ],
        },
      ],
    },
    {
      heading: "Der Fünf-Minuten-Check im Laden",
      blocks: [
        {
          steps: [
            {
              title: "Stimm sie",
              text: "Zieh dann eine Saite zehnmal kräftig und prüf noch mal. Ein bisschen Abweichung ist bei neuen Saiten normal. Viel ist es nicht.",
            },
            {
              title: "Spiel jeden Bund",
              text: "Langsam, auf jeder Saite. Hör auf tote Töne und Schnarren, vor allem vom 5. bis zum 12. Bund.",
            },
            {
              title: "Schau den Hals entlang",
              text: "Vom Korpus zum Kopf. Er sollte fast gerade sein und nicht verdreht.",
            },
            {
              title: "Fühl die Kanten",
              text: "Fahr mit der Hand seitlich am Hals entlang. Scharfe Bundenden ärgern dich jeden Tag.",
            },
            {
              title: "Dreh an jedem Regler",
              text: "Kratzen lässt sich oft mit Kontaktspray beheben. Stille ist eine Werkstattrechnung.",
            },
          ],
        },
        "Du kannst noch nicht spielen? Nimm jemanden mit, der es kann, oder bitte im Laden darum, dass jemand spielt, während du von vorn zuhörst. Ein guter Laden macht das gern.",
      ],
    },
    {
      heading: "Fehler, die fast alle machen",
      blocks: [
        {
          list: [
            "**Alles für die Gitarre ausgeben.** Du brauchst auch ein Stimmgerät (eine kostenlose App reicht), Gurt, Plektren, Ersatzsaiten und für die Elektrische Verstärker und Kabel. Leg 30 bis 150 Euro zurück.",
            "**Die Gitarre des Helden kaufen.** Die Hände des Helden liegen nicht bei.",
            "**Das billigste Komplettpaket.** Manche sind in Ordnung, viele haben einen Verstärker, der alles nach Wespe in der Blechdose klingen lässt. Such erst die Gitarre aus.",
            "**Auf die perfekte warten.** [Hound Dog Taylor](artist:hound-dog-taylor) machte herrlichen Krach auf einer billigen japanischen Gitarre, durch einen Verstärker mit gerissenen Lautsprechern.",
          ],
        },
      ],
    },
    {
      id: "amp-settings",
      heading: "So stellst du den Verstärker für Blues ein",
      blocks: [
        "Der Bluston wohnt genau da, wo der Verstärker anfängt nachzugeben: sauber, wenn du leise spielst, ein bisschen rau, wenn du zupackst. Das hier ist ein Anfang, keine Musterlösung. Den Rest entscheiden der Raum, der Lautsprecher und deine Hände.",
        { figure: "amp" },
        {
          steps: [
            { title: "Stell erst alles auf die Mitte", text: "Bass, Mitten und Höhen senkrecht nach oben. Effekte aus, und dann hör hin, was du wirklich hast." },
            { title: "Dreh Gain auf, bis der Ton ein wenig bricht", text: "Da hörst du auf. Es ist weniger, als du denkst. Mit zu viel Gain klingt jeder Ton gleich, egal, was die Hand sagt." },
            { title: "Heb die Mitten an, bevor du Bass und Höhen anfasst", text: "Dort singt die Gitarre. Zu wenig Mitten klingen allein wunderbar und verschwinden in der Band." },
            { title: "Die Lautstärke kommt zuletzt", text: "Ein Röhrenverstärker wacht auf, wenn er ein wenig arbeiten darf. Darum ist zu Hause ein kleiner Verstärker dein Freund." },
          ],
        },
        {
          table: {
            columns: ["", "Single Coil", "Humbucker"],
            rows: [
              ["Gain", "Etwas mehr", "Etwas weniger, er schiebt von sich aus stärker"],
              ["Bass", "Ungefähr Mitte", "Etwas zurück, vor allem am Hals-Pickup"],
              ["Höhen", "Etwas zurück, wenn es sticht", "Etwas mehr, wenn es dumpf klingt"],
            ],
          },
        },
        {
          list: [
            "**Der Pickup-Schalter.** Der Hals-Pickup ist warm und rund, genau richtig für Slow Blues. Der Steg-Pickup ist schärfer und setzt sich durch, wenn du gehört werden willst.",
            "**Der Lautstärkeregler an der Gitarre.** Das beste Effektpedal, das du besitzt. Runter auf 6 oder 7, solange jemand singt, und rauf auf 10, wenn du dran bist.",
            "**Der Tonregler.** Dreh ihn etwas zurück, wenn der Ton spitz ist. Er ist nicht zur Zierde da.",
          ],
        },
        "Klingt es dünn und kratzig, hast du wahrscheinlich zu viel Gain und zu wenig Mitten. Das passiert uns allen.",
        "Noch kein Verstärker? Hier ist der [Ratgeber für Blues-Verstärker](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Der erste Abend",
      blocks: [
        "Stimm mit den Tönen hier unten, setz dich hin und spiel langsam ein tiefes E, während der Fuß klopft. Dann geht es weiter mit [Lektion eins des Gitarrenkurses](/learn/play/guitar). Sie kostet nichts und fängt damit an, wie man das Ding überhaupt hält.",
        { tool: "tuner" },
      ],
    },
  ],
  faq: [
    {
      q: "Ist eine Stratocaster oder eine Les Paul besser für Blues?",
      a: "Mit beiden sind große Bluesplatten entstanden. Eine Gitarre vom Typ Strat ist leichter und heller, eine vom Typ Les Paul schwerer und dicker im Ton. Probier beide und nimm die, die auch nach einer halben Stunde noch bequem ist.",
    },
    {
      q: "Welche Gitarrengröße braucht ein zwölfjähriges Kind?",
      a: "Die meisten kommen mit einer E-Gitarre in voller Größe zurecht. Muss sich der Arm über einen großen akustischen Korpus strecken, nimm einen kleineren Korpus oder eine Dreiviertelgitarre.",
    },
    {
      q: "Kann ich Blues auf einer Konzertgitarre mit Nylonsaiten lernen?",
      a: "Akkorde, Rhythmus und die 12-Bar-Form ja. Bending und Slide gehen auf Nylon schlecht, also wechsle später zu einer Gitarre für Stahlsaiten. Zieh niemals Stahlsaiten auf eine Konzertgitarre, der Hals hält den Zug vielleicht nicht aus.",
    },
    {
      q: "Wie lange dauert es, bis ich einen Bluessong spielen kann?",
      a: "Mit fünfzehn Minuten an den meisten Tagen ist ein langsamer 12-Bar mit drei Akkorden in etwa zwei Monaten drin. Er wird langsam sein und ein bisschen rau, und er wird Blues sein.",
    },
  ],
};

export default body;
