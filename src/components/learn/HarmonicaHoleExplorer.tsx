import { useRef, useState } from "react";

// Standard richter tuning as MIDI note numbers for a C harmonica. An A harp has
// the same layout three semitones lower.
const HOLES: { blow: number; draw: number }[] = [
  { blow: 60, draw: 62 },
  { blow: 64, draw: 67 },
  { blow: 67, draw: 71 },
  { blow: 72, draw: 74 },
  { blow: 76, draw: 77 },
  { blow: 79, draw: 81 },
  { blow: 84, draw: 83 },
  { blow: 88, draw: 86 },
  { blow: 91, draw: 89 },
  { blow: 96, draw: 93 },
];
const KEY_OFFSET = { C: 0, A: -3 } as const;
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

const frequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/**
 * Tap a hole (1-10) to see its blow/draw note and optionally hear it (Web
 * Audio oscillator, no audio file).
 */
export function HarmonicaHoleExplorer({
  highlight = [],
  harpKey = "C",
  labels,
}: {
  highlight?: number[];
  harpKey?: keyof typeof KEY_OFFSET;
  labels: { blow: string; draw: string; tap: string };
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [direction, setDirection] = useState<"blow" | "draw">("draw");
  const ctxRef = useRef<AudioContext | null>(null);

  function playTone(freq: number) {
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.72);
  }

  const noteAt = (holeIndex: number, dir: "blow" | "draw") => HOLES[holeIndex][dir] + KEY_OFFSET[harpKey];

  const tap = (holeIndex: number, dir: "blow" | "draw") => {
    setSelected(holeIndex);
    setDirection(dir);
    playTone(frequency(noteAt(holeIndex, dir)));
  };

  return (
    <div className="rounded-lg border border-border bg-card/40 p-4">
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 mb-3">
        {HOLES.map((h, i) => {
          const n = i + 1;
          const isHighlighted = highlight.includes(n);
          const isSelected = selected === i;
          return (
            <button
              key={n}
              type="button"
              onClick={() => tap(i, direction)}
              aria-label={`${labels.tap} ${n}`}
              className={`rounded-md border px-1 py-3 text-center text-xs transition-colors ${
                isSelected ? "border-gold bg-gold/25 text-gold" : isHighlighted ? "border-gold/50 bg-gold/5 text-foreground" : "border-border text-muted-foreground"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 mb-3">
        <button
          type="button"
          onClick={() => { setDirection("blow"); if (selected !== null) tap(selected, "blow"); }}
          className={`px-4 py-1.5 rounded-full text-sm transition ${direction === "blow" ? "bg-gold text-primary-foreground" : "bg-background border border-border hover:border-gold/50"}`}
        >
          {labels.blow}
        </button>
        <button
          type="button"
          onClick={() => { setDirection("draw"); if (selected !== null) tap(selected, "draw"); }}
          className={`px-4 py-1.5 rounded-full text-sm transition ${direction === "draw" ? "bg-gold text-primary-foreground" : "bg-background border border-border hover:border-gold/50"}`}
        >
          {labels.draw}
        </button>
      </div>

      {selected !== null && (
        <p className="text-center text-sm text-foreground/90">
          {labels.tap} {selected + 1} — {direction === "blow" ? labels.blow : labels.draw}: <span className="text-gold font-medium">{NOTES[noteAt(selected, direction) % 12]}</span>
        </p>
      )}
    </div>
  );
}
