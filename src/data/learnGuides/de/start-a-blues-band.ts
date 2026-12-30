import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Drei Leute, drei Akkorde und ein Raum, in dem ihr Krach machen dürft. Mehr braucht eine Bluesband nicht. Hier ist der Weg von der ersten Nachricht bis zum ersten Auftritt, für eine Schulband und für eine Band, in der alle schon Enkel haben.",
  sections: [
    {
      heading: "Wen braucht ihr?",
      blocks: [
        "Die kleinste Band, die funktioniert, ist Gitarre, Bass und Schlagzeug, und einer von euch singt. Als Nächstes fragt ihr jemanden mit Harp oder Tasten. Kein Drummer? Fangt als Duo oder Trio an, mit Gitarre, Harp und einem Fuß auf dem Boden. So hat es der Blues jahrzehntelang gemacht.",
        "Nehmt lieber Leute, die ihr mögt, als Leute, die viel können. Ihr werdet mehr Zeit mit Schleppen und Kaffeetrinken verbringen als mit Soli. Die wichtigste Frage ist nicht „Wie gut bist du?“, sondern „Kannst du dienstags?“.",
      ],
    },
    {
      heading: "Wo findet ihr sie?",
      blocks: [
        {
          list: [
            "**Schule oder Uni:** Fragt den Musiklehrer, hängt einen Zettel auf, spielt in der Pause. Irgendwer kommt rüber.",
            "**Arbeit:** ein Satz in der Kantine. „Spielt hier jemand Bass?“ In jedem Betrieb versteckt sich ein Gitarrist.",
            "**In der Gegend:** Musikschule, Bluesverein, Kirchengemeinde, Kulturzentrum, Musikladen. Geht dreimal auf [eine Jam](/learn/play/playing-blues-together), dann wisst ihr, mit wem ihr spielen wollt.",
            "**Im Netz:** lokale Musikgruppen und Seiten, auf denen Musiker einander suchen. Schreibt, was ihr mögt, wie alt ihr ungefähr seid, wie oft ihr spielen wollt und dass Anfänger willkommen sind.",
          ],
        },
        "Eine Anzeige, die funktioniert: *„Gitarre und Harp suchen Bass und Schlagzeug. Slow Blues und Shuffles, von Muddy bis Kingfish. Wir sind 45 und 61, proben dienstags und lachen, wenn es schiefgeht. Jedes Alter willkommen.“*",
      ],
    },
    {
      heading: "Die erste Probe",
      blocks: [
        {
          steps: [
            {
              title: "Einigt euch vorher auf zwei Songs",
              text: "Schickt allen die Links und die Tonarten. Nicht zehn. Zwei.",
            },
            {
              title: "Stellt euch im Kreis auf",
              text: "Damit jeder jeden sieht. Das Schlagzeug bestimmt die Lautstärke, alle anderen bleiben darunter.",
            },
            {
              title: "Fangt mit einem langsamen 12-Bar in A an",
              text: "Zehn Minuten ohne Pause. Findet euch.",
            },
            {
              title: "Spielt Song eins, schlecht, bis zum Ende",
              text: "Dann redet über eine Sache, die besser werden soll. Dann noch mal.",
            },
            {
              title: "Übt Anfang und Schluss",
              text: "An die beiden erinnert sich das Publikum. Die Mitte kommt von allein.",
            },
            {
              title: "Macht den nächsten Termin, bevor ihr einpackt",
              text: "Bands zerbrechen nicht am Streit. Sie zerbrechen, weil keiner die nächste Woche gebucht hat.",
            },
          ],
        },
      ],
    },
    {
      heading: "Zehn Songs für eine neue Bluesband",
      blocks: [
        "Alle hier gehen mit zwei oder drei Akkorden, und auf Jams in der ganzen Welt sind sie Standard. Die Tonarten sind Vorschläge. Wer singt, entscheidet.",
        {
          table: {
            columns: ["Song", "Hör dir an", "Feeling", "Probiert es in"],
            rows: [
              [
                "Bright Lights, Big City",
                "[Jimmy Reed](artist:jimmy-reed)",
                "Lockerer Shuffle",
                "A",
              ],
              [
                "Baby What You Want Me to Do",
                "[Jimmy Reed](artist:jimmy-reed)",
                "Fauler Shuffle",
                "E",
              ],
              [
                "Got My Mojo Working",
                "[Muddy Waters](artist:muddy-waters)",
                "Schnell, alle singen mit",
                "E",
              ],
              [
                "Hoochie Coochie Man",
                "[Muddy Waters](artist:muddy-waters)",
                "Stops, 16 Takte",
                "A",
              ],
              ["Dust My Broom", "[Elmore James](artist:elmore-james)", "Slide-Shuffle", "E"],
              [
                "Everyday I Have the Blues",
                "[B.B. King](artist:bb-king)",
                "Swingender Shuffle",
                "A",
              ],
              ["The Thrill Is Gone", "[B.B. King](artist:bb-king)", "Moll, gerade", "Am"],
              [
                "Hound Dog",
                "[Big Mama Thornton](artist:big-mama-thornton)",
                "Knurrend, mit einem Grinsen",
                "E",
              ],
              [
                "Born Under a Bad Sign",
                "[Albert King](artist:albert-king)",
                "Ein schweres Riff",
                "A",
              ],
              [
                "Sweet Home Chicago",
                "[Robert Johnson](artist:robert-johnson)",
                "Den kennt jeder",
                "E",
              ],
            ],
          },
        },
        "Macht am Ende einen Slow Blues, in dem jeder eine Runde bekommt. [So spielst du Slow Blues](/learn/play/how-to-play-slow-blues) hilft euch dabei.",
      ],
    },
    {
      heading: "Ein Platz zum Proben",
      blocks: [
        {
          list: [
            "**Umsonst oder günstig:** die Schule nach Unterrichtsschluss, der Jugendclub, das Bürgerhaus, das Gemeindehaus, abends die Kantine im Betrieb.",
            "**Stundenweise mieten:** Proberäume, in denen Schlagzeug und Verstärker schon stehen. Durch vier geteilt ist das oft der Preis einer Kinokarte.",
            "**Garage oder Keller:** Redet vor dem ersten Abend mit den Nachbarn, macht aus, wann Schluss ist, und ladet sie zum ersten Konzert ein.",
            "**Bei jemandem daheim, leise:** E-Drums, kleine Verstärker und Gesang ohne Mikrofon. Gutes Training im Zuhören.",
          ],
        },
      ],
    },
    {
      heading: "Ausrüstung für eine kleine Bluesband",
      blocks: [
        "Teilt und leiht, was geht. Das ist die ganze Liste für eine Band zu viert.",
        {
          list: [
            "**Gitarre** mit einem Verstärker von 15 bis 30 Watt. Siehe [den Gitarrenguide](/learn/instruments/best-blues-guitar-for-beginners).",
            "**Bass** mit einem richtigen Bassverstärker, 100 Watt oder mehr, wenn ihr ein akustisches Schlagzeug habt.",
            "**Schlagzeug:** Bassdrum, Snare, ein oder zwei Toms, Hi-Hat und ein Ridebecken.",
            "**Gesang:** ein Mikrofon pro Stimme, Stativ, Kabel, ein kleines Mischpult und zwei Boxen. Viele Proberäume und Clubs haben das.",
            "**Mundharmonika:** [Harps in A, C, D und G](/learn/instruments/how-to-choose-a-blues-harmonica) und das Gesangsmikrofon.",
            "**Die Tasche, die den Abend rettet:** Ersatzsaiten, zwei Ersatzkabel, Batterien, Gaffa, Verlängerungskabel, Taschenlampe, Ohrstöpsel und ein Stift.",
          ],
        },
        "Ihr kauft für die Band ein? [Finde dein Bluesinstrument](/learn/instruments) hat für jedes Instrument drei Preisklassen.",
      ],
    },
    {
      heading: "Der erste Auftritt",
      blocks: [
        "Wartet nicht, bis ihr gut seid. Bucht etwas Kleines in drei Monaten, bis dahin seid ihr gut genug.",
        {
          list: [
            "**Sucht euch eine freundliche Bühne:** ein Geburtstag, die Aula, ein Seniorenheim, das Betriebsfest, die offene Bühne im Bluesclub.",
            "**Spielt 30 Minuten.** Sieben Songs. Den besten zuletzt, den zweitbesten zuerst.",
            "**Schreibt die Setlist** in großen Buchstaben mit Tonarten. Eine für jeden, auf den Boden.",
            "**Macht das Praktische schriftlich aus:** wann ihr aufbaut, wie lange ihr spielt, was vor Ort steht, was ihr bekommt und wer sich um die GEMA kümmert. Meistens der Veranstalter, aber fragt nach.",
            "**Sagt, wie ihr heißt, und sagt danke.** Schaut mindestens einmal pro Song hoch.",
            "**Nehmt es auf.** Hört es nach einer Woche an, wenn die Nerven sich beruhigt haben.",
          ],
        },
        { figure: "stage" },
      ],
    },
    {
      heading: "Wenn ihr eine junge Band seid",
      blocks: [
        {
          list: [
            "Sucht euch einen Erwachsenen als Roadie: fahren, Verträge, ein Wort mit den Nachbarn. Nicht, um die Songs auszusuchen.",
            "Macht zu Hause Lautstärke und Uhrzeit aus und haltet euch daran. Das bringt euch viel Freiheit.",
            "Mischt Songs dazu, die eure Freunde kennen. Ein Shuffle unter einem Song von diesem Jahr ist immer noch ein Shuffle.",
            "Haltet Ausschau nach Jugendbühnen, Schulkonzerten und Bandwettbewerben. Seid ihr zwischen 13 und 26 und hungrig, lest über Little Steven's Blues School in Notodden in Norwegen. Es gibt sie seit 1989.",
            "Erst die Hausaufgaben. Öder Rat, aber eine Band mit Hausarrest spielt nicht.",
          ],
        },
      ],
    },
    {
      heading: "Wenn ihr eine erwachsene Band seid",
      blocks: [
        {
          list: [
            "Legt einen festen Tag fest. Jeder zweite Dienstag schlägt „wenn es allen passt“, also nie.",
            "Sagt offen, was ihr wollt. Manche träumen von Festivals, andere wollen einen schönen Abend. Beides ist gut, solange alle davon wissen.",
            "Nehmt leichtes Equipment. Euer Rücken gehört zur Band, und moderne Verstärker wiegen wenig.",
            "Seid großzügig mit denen, die dreißig Jahre nicht gespielt haben oder noch nie. In einem Jahr sind das eure treuesten Mitglieder.",
            "Mischt die Generationen. Ein Drummer mit 17 und eine Sängerin mit 70 sind kein Problem. Das ist eine gute Band.",
          ],
        },
      ],
    },
    {
      id: "tips",
      heading: "Zwölf Tipps für eine Bluesband, die in Erinnerung bleibt",
      blocks: [
        "Für keinen davon müsst ihr jung, alt oder besonders gut sein.",
        {
          list: [
            "**Spielt leiser.** Eine Band, die flüstern kann, kann auch brüllen. Übt eine Strophe so leise, dass ihr eure Füße hört.",
            "**Lasst Bass und Schlagzeug allein proben,** eine halbe Stunde lang. Der Rest der Band wird besser, ohne dabei zu sein.",
            "**Immer nur ein Solo.** Die anderen machen Platz. Im Zweifel: Pause.",
            "**Schaut euch an.** Einigt euch auf einen Blick fürs Solo, einen für den Turnaround und einen für den Schluss.",
            "**Zusammen anfangen, zusammen aufhören.** Das Publikum merkt sich Anfang und Ende und verzeiht die Mitte.",
            "**Lernt Text und Refrain auswendig.** Noten sind eine Hilfe, kein Versteck.",
            "**Nehmt jede Probe auf,** mit dem Handy. Einmal anhören, eine Sache aussuchen, beim nächsten Mal beheben.",
            "**Wechselt Tempo und Tonart.** Drei Shuffles in E hintereinander klingen wie ein langer Song.",
            "**Findet euren eigenen Sound.** Lernt das Original richtig und spielt es dann als ihr selbst.",
            "**Eine Person leitet die Probe,** gern reihum. Demokratie ist schön, aber nicht mitten im Turnaround.",
            "**Kommt pünktlich und gestimmt.** Das schlägt Talent öfter, als man denkt.",
            "**Passt aufeinander auf.** Ohrstöpsel, Pausen, Essen und zusammen lachen. Darum halten Bands.",
          ],
        },
        "Sitzen die Songs, kommt die Bühne. [Bluesband auf der Bühne](/learn/instruments/blues-band-stage-setup) zeigt Plätze, Kabel, Soundcheck und kluge Helfer wie Notenständer und iPad-Halter.",
      ],
    },
    {
      heading: "Was meistens schiefgeht",
      blocks: [
        {
          list: [
            "**Zu laut.** Dreht runter, bis alle den Gesang hören. Dann noch ein Stück weiter.",
            "**Zu viele Songs.** Fünf, die sitzen, sind besser als zwanzig, die wackeln.",
            "**Alle spielen immer.** Lasst in jeder Strophe einen pausieren.",
            "**Das Tempo läuft davon.** Nehmt euch auf und übt mit Metronom auf Schlag zwei und vier.",
            "**Einer macht alles.** Teilt es auf: Einer bucht, einer hat die Kasse, einer hat den Kaffee.",
            "**Die Namenssuche dauert drei Monate.** Nehmt einen. Nach dem ersten Auftritt könnt ihr ihn ändern. Machen alle.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "Wie viele Leute braucht eine Bluesband?",
      a: "Zum Anfangen reichen zwei, und drei sind eine komplette kleine Band: Gitarre, Bass und Schlagzeug, und einer von euch singt. Zu viert oder fünft ist Platz für Harp, Klavier oder eine zweite Gitarre.",
    },
    {
      q: "Was kostet es, eine Bluesband zu gründen?",
      a: "Hat jeder schon ein Instrument, fast nichts: ein geliehener Raum und ein geliehenes Mikrofon. Kauft ihr alles neu, bleibt bei einfachem Equipment, gern gebraucht, und kauft das Gesangsmikrofon zusammen.",
    },
    {
      q: "Wann kann eine neue Band auftreten?",
      a: "Mit einer Probe pro Woche dauert es etwa drei Monate bis zu einem kurzen Set von sechs oder sieben Songs. Macht zuerst den Termin.",
    },
    {
      q: "Müssen wir eigene Songs schreiben?",
      a: "Nein. Bluesbands haben immer die Songs der anderen gespielt. Wenn ihr so weit seid, schreibt den Text eines 12-Bar so um, dass er von eurer eigenen Stadt handelt. Dann habt ihr einen geschrieben.",
    },
  ],
};

export default body;
