import { useRef, useState } from "react";

// Standard guitar tuning, low to high, concert pitch (A4 = 440 Hz).
const STRINGS: { name: string; freq: number }[] = [
  { name: "E", freq: 82.41 },
  { name: "A", freq: 110.0 },
  { name: "D", freq: 146.83 },
  { name: "G", freq: 196.0 },
  { name: "B", freq: 246.94 },
  { name: "e", freq: 329.63 },
];

/** Bass strings, one octave above the real pitch: a phone speaker cannot play 41 Hz. */
export const BASS_STRINGS: typeof STRINGS = [
  { name: "E", freq: 82.41 },
  { name: "A", freq: 110.0 },
  { name: "D", freq: 146.83 },
  { name: "G", freq: 196.0 },
];

const SECONDS = 2.5;

/** Reference tones (Web Audio oscillators, no audio file) for tuning by ear. Tap a string to hear it. */
export function TuningTones({ label, strings = STRINGS }: { label: string; strings?: typeof STRINGS }) {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);

  function playTone(i: number) {
    oscRef.current?.stop();
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    // Triangle, not sine: phone speakers cannot play the 82 Hz fundamental of the low E.
    osc.type = "triangle";
    osc.frequency.value = strings[i].freq;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.25, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + SECONDS);
    osc.connect(gain).connect(ctx.destination);
    osc.onended = () => {
      if (oscRef.current === osc) setPlayingIndex(null);
    };
    osc.start();
    osc.stop(now + SECONDS);
    oscRef.current = osc;
    setPlayingIndex(i);
  }

  return (
    <div className="rounded-lg border border-border bg-card/40 p-4">
      <p className="text-xs text-muted-foreground mb-3">{label}</p>
      <div className={`grid gap-1.5 ${strings.length === 4 ? "grid-cols-4" : "grid-cols-6"}`}>
        {strings.map((s, i) => (
          <button
            key={s.name + i}
            type="button"
            onClick={() => playTone(i)}
            className={`rounded-md border px-2 py-3 text-center font-display text-lg transition-colors ${
              playingIndex === i ? "border-gold bg-gold/20 text-gold" : "border-border text-foreground hover:border-gold/40"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
