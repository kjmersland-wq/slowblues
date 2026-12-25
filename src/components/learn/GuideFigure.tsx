import type { ReactNode } from "react";
import type { ArtistLocale } from "@/lib/locale";

/**
 * Explanatory drawings for the learning pages, in the site's own colours. All words are real
 * text, so they follow the reader's language and can be read by a screen reader.
 */
export type FigureId = "verse" | "stage" | "slide" | "guitar-bend" | "harp-bend" | "amp";

const GOLD = "var(--gold)";
const INK = "var(--foreground)";
const DIM = "var(--muted-foreground)";
const LINE = "var(--border)";
const PANEL = "var(--secondary)";
const WOOD = "oklch(0.27 0.04 50)";
const SHIRT = "oklch(0.52 0.08 45)";
const STEEL = "oklch(0.72 0.01 80)";

type Text = { [L in ArtistLocale]: string[] };

/** Per language: caption, then the words in the drawing in the order they are used. */
const TEXT: Record<FigureId, Text> = {
  verse: {
    no: ["Et bluesvers er tolv takter, delt i tre linjer. Du synger i to takter og svarer på instrumentet i to.", "Linje 1", "Samme linje", "Poenget", "syng", "svar"],
    en: ["A blues verse is twelve bars in three lines. Sing for two bars, answer on your instrument for two.", "Line 1", "Same line", "The point", "sing", "answer"],
    sv: ["En bluesvers är tolv takter i tre rader. Du sjunger i två takter och svarar på instrumentet i två.", "Rad 1", "Samma rad", "Poängen", "sjung", "svara"],
    de: ["Eine Bluesstrophe hat zwölf Takte in drei Zeilen. Zwei Takte singst du, zwei Takte antwortet dein Instrument.", "Zeile 1", "Noch einmal", "Die Pointe", "singen", "antworten"],
    pl: ["Bluesowa zwrotka to dwanaście taktów w trzech wersach. Dwa takty śpiewasz, dwa odpowiada instrument.", "Wers 1", "To samo", "Puenta", "śpiew", "odpowiedź"],
  },
  stage: {
    no: ["En liten scene sett ovenfra. Bass og trommer står tett, for det er de to som holder huset oppe. Alle skal kunne se trommeslageren.", "Trommer", "Bass", "Gitar", "Sang", "Munnspill", "Publikum", "forsterker", "høyttaler"],
    en: ["A small stage from above. Bass and drums stand close, because those two hold the house up. Everyone should be able to see the drummer.", "Drums", "Bass", "Guitar", "Vocals", "Harmonica", "Audience", "amp", "speaker"],
    sv: ["En liten scen sedd uppifrån. Bas och trummor står tätt, för det är de två som håller huset uppe. Alla ska kunna se trummisen.", "Trummor", "Bas", "Gitarr", "Sång", "Munspel", "Publik", "förstärkare", "högtalare"],
    de: ["Eine kleine Bühne von oben. Bass und Schlagzeug stehen eng zusammen, denn die beiden tragen das Haus. Alle sollten den Drummer sehen können.", "Schlagzeug", "Bass", "Gitarre", "Gesang", "Harp", "Publikum", "Verstärker", "Lautsprecher"],
    pl: ["Mała scena z góry. Bas i perkusja stoją blisko, bo to oni dwoje trzymają cały dom. Perkusistę powinni widzieć wszyscy.", "Perkusja", "Bas", "Gitara", "Wokal", "Harmonijka", "Publiczność", "wzmacniacz", "głośnik"],
  },
  slide: {
    no: ["Gitarhalsen sett forfra. Legg sliden rett over metallet i båndet, ikke mellom to bånd. La de andre fingrene hvile lett bak, så rasler det ikke.", "her: rent", "her: surt", "5. bånd", "hviler lett"],
    en: ["The neck from the front. Put the slide right above the metal of the fret, not between two frets. Let the other fingers rest lightly behind it to stop the rattle.", "here: in tune", "here: flat", "5th fret", "resting lightly"],
    sv: ["Gitarrhalsen framifrån. Lägg sliden rakt över metallen i bandet, inte mellan två band. Låt de andra fingrarna vila lätt bakom, så skramlar det inte.", "här: rent", "här: surt", "5:e bandet", "vilar lätt"],
    de: ["Der Hals von vorn. Leg den Slide genau über das Metall des Bundes, nicht zwischen zwei Bünde. Die anderen Finger ruhen leicht dahinter, dann scheppert nichts.", "hier: sauber", "hier: zu tief", "5. Bund", "ruhen leicht"],
    pl: ["Gryf z przodu. Połóż slide dokładnie nad metalem progu, nie między progami. Pozostałe palce niech lekko leżą za nim, wtedy nic nie brzęczy.", "tu: czysto", "tu: za nisko", "5. próg", "leżą lekko"],
  },
  "guitar-bend": {
    no: ["Gitarhalsen sett forfra. Tre fingre på samme streng, og hele hånda skyver mot taket. Stopp når tonen er framme, ikke når fingeren er sliten.", "skyv", "ringfinger", "langfinger", "pekefinger", "bånd"],
    en: ["The neck from the front. Three fingers on the same string, and the whole hand pushes toward the ceiling. Stop when the note has arrived, not when the finger is tired.", "push", "ring", "middle", "index", "fret"],
    sv: ["Gitarrhalsen framifrån. Tre fingrar på samma sträng, och hela handen skjuter mot taket. Sluta när tonen är framme, inte när fingret är trött.", "skjut", "ringfinger", "långfinger", "pekfinger", "band"],
    de: ["Der Hals von vorn. Drei Finger auf derselben Saite, und die ganze Hand schiebt Richtung Decke. Aufhören, wenn der Ton angekommen ist, nicht wenn der Finger müde ist.", "schieben", "Ringfinger", "Mittelfinger", "Zeigefinger", "Bund"],
    pl: ["Gryf z przodu. Trzy palce na tej samej strunie, a cała dłoń pcha w stronę sufitu. Skończ, gdy dźwięk dojdzie na miejsce, a nie gdy palec się zmęczy.", "pchaj", "serdeczny", "środkowy", "wskazujący", "próg"],
  },
  "harp-bend": {
    no: ["Hull 2, på sug. Leppene står stille. Det er tunga som flytter seg fra «i» til «å», og da synker tonen.", "«i»", "«å»", "tunga høyt og framme", "tunga lavt og bak", "vanlig tone", "tonen synker"],
    en: ["Hole 2, breathing in. The lips stay still. It is the tongue that moves from “ee” to “aw”, and the note sinks with it.", "“ee”", "“aw”", "tongue high, in front", "tongue low, at the back", "normal note", "the note sinks"],
    sv: ["Hål 2, på insug. Läpparna står stilla. Det är tungan som flyttar sig från ”i” till ”å”, och då sjunker tonen.", "”i”", "”å”", "tungan högt och fram", "tungan lågt och bak", "vanlig ton", "tonen sjunker"],
    de: ["Kanal 2, gezogen. Die Lippen bleiben ruhig. Nur die Zunge wandert von „i“ zu „o“, und der Ton sinkt mit.", "„i“", "„o“", "Zunge hoch und vorn", "Zunge tief und hinten", "normaler Ton", "der Ton sinkt"],
    pl: ["Kanał 2, na wdechu. Usta się nie ruszają. To język wędruje od „i” do „o”, a dźwięk opada razem z nim.", "„i”", "„o”", "język wysoko, z przodu", "język nisko, z tyłu", "zwykły dźwięk", "dźwięk opada"],
  },
  amp: {
    no: ["Et godt sted å begynne: litt gain, mye mellomtone og bare en dråpe klang. Rommet og naboen bestemmer volumet.", "Gain", "Bass", "Mellomtone", "Diskant", "Klang", "Volum"],
    en: ["A good place to start: a little gain, plenty of middle and just a drop of reverb. The room and the neighbour decide the volume.", "Gain", "Bass", "Middle", "Treble", "Reverb", "Volume"],
    sv: ["Ett bra ställe att börja: lite gain, mycket mellanregister och bara en droppe reverb. Rummet och grannen bestämmer volymen.", "Gain", "Bas", "Mellan", "Diskant", "Reverb", "Volym"],
    de: ["Ein guter Anfang: wenig Gain, viel Mitten und nur ein Tropfen Hall. Über die Lautstärke entscheiden der Raum und die Nachbarn.", "Gain", "Bass", "Mitten", "Höhen", "Hall", "Lautstärke"],
    pl: ["Dobry początek: trochę gainu, dużo środka i tylko kropla pogłosu. O głośności decydują pokój i sąsiad.", "Gain", "Bas", "Środek", "Góra", "Pogłos", "Głośność"],
  },
};

export function GuideFigure({ id, locale }: { id: FigureId; locale: ArtistLocale }) {
  const [caption, ...words] = TEXT[id][locale];
  const Drawing = DRAWINGS[id];
  return (
    <figure className="max-w-2xl mx-auto rounded-xl border border-border bg-card/60 p-4 sm:p-6">
      <Drawing words={words} />
      <figcaption className="mt-4 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function Canvas({ height, children }: { height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 640 ${height}`} className="w-full h-auto" fontFamily="Inter, sans-serif" fontSize="21" fill={INK} textAnchor="middle">
      {children}
    </svg>
  );
}

type DrawingProps = { words: string[] };

function VerseDrawing({ words: [first, again, point, sing, answer] }: DrawingProps) {
  const rows = [
    { label: first, chords: ["E", "E", "E", "E"] },
    { label: again, chords: ["A", "A", "E", "E"] },
    { label: point, chords: ["B7", "A", "E", "B7"] },
  ];
  return (
    <Canvas height={420}>
      {rows.map(({ label, chords }, r) => {
        const y = 8 + r * 138;
        return (
          <g key={label}>
            <text x="2" y={y + 20} textAnchor="start" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="25">{label}</text>
            {chords.map((chord, c) => (
              <g key={c}>
                <rect x={2 + c * 160} y={y + 32} width="156" height="56" rx="6" fill={c < 2 ? "color-mix(in oklab, var(--gold) 16%, transparent)" : PANEL} stroke={LINE} />
                <text x={14 + c * 160} y={y + 50} textAnchor="start" fontSize="15" fill={DIM}>{r * 4 + c + 1}</text>
                <text x={80 + c * 160} y={y + 70} fontSize="27" fontWeight="600">{chord}</text>
              </g>
            ))}
            {/* a sung line, then notes from the instrument */}
            <path d={`M10 ${y + 108} q18 -14 36 0 t36 0 t36 0 t36 0`} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
            <text x="172" y={y + 115} textAnchor="start" fill={GOLD}>{sing}</text>
            {[338, 372, 406].map((x, i) => (
              <g key={x} stroke={INK} fill={INK}>
                <ellipse cx={x} cy={y + 113 - i * 3} rx="7" ry="5" transform={`rotate(-20 ${x} ${y + 113 - i * 3})`} />
                <path d={`M${x + 6} ${y + 112 - i * 3} v-21`} strokeWidth="2" />
              </g>
            ))}
            <text x="436" y={y + 115} textAnchor="start">{answer}</text>
          </g>
        );
      })}
    </Canvas>
  );
}

function Player({ x, y, label, children }: { x: number; y: number; label: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="30" ry="14" fill={SHIRT} />
      <circle r="13" fill={INK} />
      {children}
      <text y="58" fontWeight="600">{label}</text>
    </g>
  );
}

function StageDrawing({ words: [drums, bass, guitar, vocals, harmonica, audience, amp, speaker] }: DrawingProps) {
  const box = (x: number, label: string) => (
    <g>
      <rect x={x - 48} y="42" width="96" height="30" rx="4" fill={PANEL} stroke={STEEL} strokeWidth="2" />
      <text x={x} y="33" fontSize="18" fill={DIM}>{label}</text>
    </g>
  );
  const guitarShape = (
    <g transform="translate(4 22) rotate(-14)" fill={GOLD} stroke={GOLD}>
      <ellipse cx="-10" rx="13" ry="7" stroke="none" />
      <path d="M0 0 H42" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
  const mic = (
    <g>
      <path d="M0 30 V24 M-11 34 Q0 26 11 34" stroke={STEEL} strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cy="22" r="5" fill={GOLD} />
    </g>
  );
  return (
    <Canvas height={470}>
      <path d="M44 6 H596 L630 372 H10 Z" fill={WOOD} opacity="0.55" stroke={LINE} strokeWidth="2" />
      {[82, 158, 234, 310].map((y) => <path key={y} d={`M${44 - (y - 6) * 0.093} ${y} H${596 + (y - 6) * 0.093}`} stroke={LINE} />)}
      {/* who needs to see whom */}
      <g stroke={GOLD} strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" opacity="0.8">
        <path d="M300 118 L190 134 M345 134 L475 140 M296 174 L210 262 M344 174 L412 262" />
      </g>
      {box(140, amp)}
      {box(510, amp)}
      {/* drum kit: bass drum, toms, snare, hi-hat, ride */}
      <g fill={PANEL} stroke={INK} strokeWidth="2">
        <circle cx="320" cy="112" r="25" />
        <circle cx="298" cy="84" r="13" />
        <circle cx="330" cy="80" r="13" />
        <circle cx="358" cy="98" r="16" />
        <circle cx="282" cy="108" r="13" />
        <circle cx="262" cy="88" r="16" fill={GOLD} fillOpacity="0.5" stroke={GOLD} />
        <circle cx="370" cy="68" r="19" fill={GOLD} fillOpacity="0.5" stroke={GOLD} />
      </g>
      <g transform="translate(320 52)">
        <ellipse rx="30" ry="14" fill={SHIRT} />
        <circle r="13" fill={INK} />
      </g>
      <text x="320" y="164" fontWeight="600">{drums}</text>
      <Player x={150} y={132} label={bass}>{guitarShape}</Player>
      <Player x={510} y={140} label={guitar}>{guitarShape}</Player>
      <Player x={200} y={272} label={vocals}>{mic}</Player>
      <Player x={430} y={272} label={harmonica}>{mic}</Player>
      {[74, 566].map((x) => (
        <g key={x}>
          <rect x={x - 24} y="306" width="48" height="40" rx="4" fill={PANEL} stroke={STEEL} strokeWidth="2" />
          <circle cx={x} cy="327" r="12" fill="none" stroke={STEEL} strokeWidth="2" />
          <text x={x} y="296" fontSize="18" fill={DIM}>{speaker}</text>
        </g>
      ))}
      {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={44 + i * 46} cy={i % 2 ? 402 : 410} r="10" fill={DIM} opacity="0.45" />)}
      <text x="320" y="452" fill={DIM}>{audience}</text>
    </Canvas>
  );
}

const STRINGS = [0, 1, 2, 3, 4, 5].map((i) => ({ y: 78 + i * 24, width: 4.2 - i * 0.55 }));

/** The neck seen from the front: low E on top, the headstock to the right. */
function Neck({ frets, bent }: { frets: { x: number; label: string }[]; bent?: number }) {
  return (
    <>
      <rect x="0" y="62" width="640" height="152" fill={WOOD} />
      {frets.map(({ x, label }) => (
        <g key={x}>
          <rect x={x - 3} y="62" width="6" height="152" rx="2" fill={STEEL} />
          <text x={x} y="50" fill={DIM}>{label}</text>
        </g>
      ))}
      {STRINGS.map(({ y, width }, i) => i !== bent && <path key={y} d={`M0 ${y} H640`} stroke={STEEL} strokeWidth={width} />)}
    </>
  );
}

function Finger({ x, tip, number, faint }: { x: number; tip: number; number?: number; faint?: boolean }) {
  return (
    <g opacity={faint ? 0.75 : 1}>
      <rect x={x - 21} y={tip - 20} width="42" height={262 - tip} rx="21" fill="oklch(0.55 0.06 55)" stroke={INK} strokeWidth="2" />
      <path d={`M${x - 11} ${tip - 5} a11 12 0 0 1 22 0 v5 h-22 z`} fill="oklch(0.74 0.05 60)" />
      {number && <text x={x} y={tip + 40} fontWeight="600">{number}</text>}
    </g>
  );
}

function SlideDrawing({ words: [right, wrong, fret, resting] }: DrawingProps) {
  return (
    <Canvas height={300}>
      <Neck frets={[{ x: 60, label: "" }, { x: 210, label: fret }, { x: 370, label: "" }, { x: 540, label: "" }]} />
      <Finger x={455} tip={150} faint />
      <Finger x={400} tip={158} faint />
      {/* glass slide, exactly over the fifth fret */}
      <rect x="186" y="54" width="48" height="190" rx="16" fill="oklch(0.85 0.04 220 / 0.42)" stroke={GOLD} strokeWidth="3" />
      <path d="M198 74 V222" stroke="oklch(0.97 0.01 220 / 0.8)" strokeWidth="5" strokeLinecap="round" />
      <rect x="266" y="62" width="48" height="172" rx="16" fill="none" stroke={DIM} strokeWidth="2.5" strokeDasharray="8 7" />
      <text x="196" y="278" fill={GOLD} fontWeight="600">✓ {right}</text>
      <text x="300" y="28" fill={DIM}>✗ {wrong}</text>
      <path d="M290 34 V58" stroke={DIM} strokeWidth="2" />
      <text x="428" y="290" fill={DIM}>{resting}</text>
    </Canvas>
  );
}

function GuitarBendDrawing({ words: [push, ring, middle, index, fret] }: DrawingProps) {
  const { y, width } = STRINGS[3];
  const top = y - 34;
  return (
    <Canvas height={318}>
      <Neck frets={[{ x: 50, label: "" }, { x: 180, label: `4. ${fret}` }, { x: 320, label: "3." }, { x: 468, label: "2." }, { x: 610, label: "" }]} bent={3} />
      <path d={`M0 ${y} H640`} stroke={GOLD} strokeWidth="2" strokeDasharray="5 8" opacity="0.7" />
      <path d={`M0 ${y - 9} L205 ${top} L495 ${top} L640 ${y - 21}`} fill="none" stroke={GOLD} strokeWidth={width + 1.5} strokeLinejoin="round" />
      <Finger x={212} tip={top} />
      <Finger x={350} tip={top} />
      <Finger x={492} tip={top} />
      {[212, 350, 492].map((x, i) => (
        <text key={x} x={x} y="284">{[ring, middle, index][i]}</text>
      ))}
      <path d="M92 204 V112 M74 132 L92 110 L110 132" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="92" y="244" fill={GOLD} fontWeight="600">{push}</text>
    </Canvas>
  );
}

function HarpBendDrawing({ words: [ee, aw, high, low, normal, sinks] }: DrawingProps) {
  const mouth = (tongue: string, vowel: string, place: string) => (
    <>
      <text x="150" y="28" fill={GOLD} fontFamily="Playfair Display, serif" fontSize="30">{vowel}</text>
      {/* mouth from the side: palate, throat, jaw */}
      <path d="M92 92 C120 52 236 44 262 104 C274 140 268 176 262 214 L214 214 C190 206 120 196 92 150 Z" fill="oklch(0.30 0.07 25)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d={tongue} fill="oklch(0.62 0.13 20)" />
      <g stroke={INK} strokeWidth="2" fill="oklch(0.55 0.06 55)">
        <ellipse cx="88" cy="90" rx="13" ry="16" />
        <ellipse cx="88" cy="152" rx="13" ry="16" />
      </g>
      {/* harmonica end-on, air drawn in through the hole */}
      <rect x="8" y="100" width="76" height="42" rx="5" fill={PANEL} stroke={STEEL} strokeWidth="3" />
      <path d="M12 121 H84" stroke={LINE} strokeWidth="9" />
      <path d="M26 121 H116 M104 112 L117 121 L104 130" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="150" y="250" fontSize="20">{place}</text>
    </>
  );
  return (
    <Canvas height={350}>
      <g>{mouth("M232 212 C246 170 226 100 172 82 C142 74 122 92 132 112 C150 140 160 178 214 212 Z", ee, high)}</g>
      <g transform="translate(340 0)">{mouth("M238 212 C262 160 250 128 222 126 C196 126 186 158 150 164 C124 166 122 176 140 184 C160 194 190 206 214 212 Z", aw, low)}</g>
      <path d="M20 290 H280 C360 290 380 326 450 326 H606" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <path d="M594 316 L608 326 L594 336" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="150" y="318" fill={DIM} fontSize="19">{normal}</text>
      <text x="520" y="308" fill={DIM} fontSize="19">{sinks}</text>
    </Canvas>
  );
}

/** Two rows of three, so that the names stay readable on a phone. The scale runs from 0 to 10. */
const AMP_SETTINGS = [4, 5, 7, 5, 2, 4];

function AmpDrawing({ words }: DrawingProps) {
  return (
    <Canvas height={400}>
      <rect x="4" y="4" width="632" height="392" rx="16" fill={WOOD} stroke={STEEL} strokeWidth="2" />
      {words.map((name, i) => {
        const value = AMP_SETTINGS[i];
        const at = (n: number, r: number) => {
          const a = ((n * 30 - 150) * Math.PI) / 180;
          return { x: +(Math.sin(a) * r).toFixed(1), y: +(-Math.cos(a) * r).toFixed(1) };
        };
        const tip = at(value, 37);
        return (
          <g key={name} transform={`translate(${112 + (i % 3) * 208} ${88 + Math.floor(i / 3) * 192})`}>
            {Array.from({ length: 11 }, (_, n) => {
              const [a, b] = [at(n, 50), at(n, n % 5 ? 56 : 61)];
              return <path key={n} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={n <= value ? GOLD : DIM} strokeWidth="3" strokeLinecap="round" />;
            })}
            <circle r="41" fill="oklch(0.14 0.01 60)" stroke={STEEL} strokeWidth="2.5" />
            <path d={`M0 0 L${tip.x} ${tip.y}`} stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
            <text y="92" fontSize="23" fontWeight="600">{name}</text>
          </g>
        );
      })}
    </Canvas>
  );
}

const DRAWINGS: Record<FigureId, (props: DrawingProps) => ReactNode> = {
  verse: VerseDrawing,
  stage: StageDrawing,
  slide: SlideDrawing,
  "guitar-bend": GuitarBendDrawing,
  "harp-bend": HarpBendDrawing,
  amp: AmpDrawing,
};
