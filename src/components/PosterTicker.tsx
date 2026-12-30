import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Pause, Play } from "lucide-react";
import type { TickerItem } from "@/lib/newsfeed.functions";
import { useI18n, tr } from "@/i18n";

// Small concert posters pegged to a rope, one per ticker item, drifting left.
// The track is a native horizontal scroller, so swiping works in every
// browser; the drift only nudges scrollLeft. Styles: .poster-* in styles.css.

type Paper = { paper: string; ink: string; accent: string };

const CREAM: Paper = { paper: "#efdcb2", ink: "#1a2233", accent: "#a82a24" };
const MUSTARD: Paper = { paper: "#e0a63c", ink: "#24150c", accent: "#7c1c1c" };
const RED: Paper = { paper: "#9c2a24", ink: "#fbeed0", accent: "#fbd98a" };
const BLUE: Paper = { paper: "#27405a", ink: "#f8ead0", accent: "#efc880" };
const TAN: Paper = { paper: "#e6cfa0", ink: "#24150c", accent: "#27405a" };
const NIGHT: Paper = { paper: "#422a18", ink: "#efc880", accent: "#efc880" };

const SOURCE_PAPER: Record<string, Paper> = {
  "Living Blues": CREAM,
  "Blues Matters": MUSTARD,
  "Blues Rock Review": RED,
  "European Blues Union": BLUE,
};

function paperFor(item: TickerItem): Paper {
  if (item.kind === "external") return SOURCE_PAPER[item.sourceName ?? ""] ?? CREAM;
  return item.kind === "house" ? NIGHT : TAN;
}

// Labels arrive in capitals ("GUESTBOOK", "[LIVING BLUES]").
function heading(item: TickerItem): string {
  if (item.sourceName) return item.sourceName;
  const label = item.label.replace(/^\[|\]$/g, "");
  if (label === "SLOWBLUES") return "SlowBlues";
  return label.charAt(0) + label.slice(1).toLowerCase();
}

const STEP = 244; // poster width + gap; must match .poster-hang
const PX_PER_MS = 0.032;
const TOUCH_HOLD_MS = 4000;
const LONG_TEXT = 60;

export function PosterTicker({ items }: { items: TickerItem[] }) {
  const { lang } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  // One copy in the HTML, so crawlers read each poster once; the browser adds the rest.
  const [copies, setCopies] = useState(1);
  const [stopped, setStopped] = useState(false);
  const holdUntil = useRef(0);
  const hovering = useRef(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const setWidth = items.length * STEP;

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) setStopped(true);
  }, []);

  // Enough copies that the loop never shows an empty stretch of rope.
  useEffect(() => {
    const fit = () => setCopies(Math.ceil((trackRef.current?.clientWidth ?? 0) / setWidth) + 1);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [setWidth]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || stopped) return;
    let frame = 0;
    let last = performance.now();
    let x = track.scrollLeft;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 60);
      last = now;
      const focused = track.querySelector(":focus-visible") !== null;
      if (hovering.current || drag.current || focused || now < holdUntil.current) {
        x = track.scrollLeft;
      } else {
        // Keep the fraction ourselves (some browsers round scrollLeft), but
        // follow along when the visitor has scrolled.
        if (Math.abs(track.scrollLeft - x) > 2) x = track.scrollLeft;
        x += dt * PX_PER_MS;
        if (x >= setWidth) x -= setWidth;
        track.scrollLeft = x;
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    // Only run while the rope is on screen.
    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => cancelAnimationFrame(frame);
    }
    const seen = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? start() : cancelAnimationFrame(frame),
    );
    seen.observe(track);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [stopped, setWidth]);

  const hold = () => {
    holdUntil.current = performance.now() + TOUCH_HOLD_MS;
  };

  // Touch swipes natively; this adds the same for a mouse.
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = e.currentTarget;
    const d = { x: e.clientX, left: track.scrollLeft, moved: false };
    drag.current = d;
    const move = (ev: PointerEvent) => {
      if (Math.abs(ev.clientX - d.x) > 5) d.moved = true;
      if (d.moved) track.scrollLeft = d.left - (ev.clientX - d.x);
    };
    const end = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      // After the click event that follows pointerup.
      setTimeout(() => {
        drag.current = null;
      }, 0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  };

  if (items.length === 0) return null;

  return (
    <section
      className={`poster-rope${stopped ? " is-stopped" : ""}`}
      aria-label={tr(lang, {
        no: "Direkte bluesnyheter",
        en: "Live blues news ticker",
        sv: "Direkta bluesnyheter",
        de: "Blues-Nachrichtenticker live",
        pl: "Wiadomości bluesowe na żywo",
      })}
    >
      <div
        ref={trackRef}
        className="poster-track"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hovering.current = true;
        }}
        onPointerLeave={() => {
          hovering.current = false;
        }}
        onPointerDown={onPointerDown}
        onClickCapture={(e) => {
          if (drag.current?.moved) e.preventDefault();
        }}
        onTouchStart={hold}
        onTouchMove={hold}
        onTouchEnd={hold}
        onWheel={hold}
      >
        {Array.from({ length: copies }, (_, copy) =>
          items.map((item, i) => {
            const { paper, ink, accent } = paperFor(item);
            return (
              <div
                key={`${copy}-${item.id}`}
                className="poster-hang"
                aria-hidden={copy > 0 || undefined}
                style={
                  {
                    "--paper": paper,
                    "--ink": ink,
                    "--accent": accent,
                    animationDelay: `-${i * 1.7}s`,
                  } as CSSProperties
                }
              >
                <a
                  className={`poster poster-worn-${(i % 4) + 1}${i % 8 > 3 ? " is-mirrored" : ""}`}
                  href={item.href}
                  title={item.text}
                  draggable={false}
                  tabIndex={copy > 0 ? -1 : undefined}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className="poster-source">{heading(item)}</span>
                  <span className={`poster-title${item.text.length > LONG_TEXT ? " is-long" : ""}`}>
                    {item.text}
                  </span>
                  <span className="poster-bar" />
                </a>
              </div>
            );
          }),
        )}
      </div>
      <button
        type="button"
        className="poster-pause"
        onClick={() => setStopped((s) => !s)}
        aria-label={
          stopped
            ? tr(lang, {
                no: "Start plakatene",
                en: "Start the posters",
                sv: "Starta affischerna",
                de: "Plakate starten",
                pl: "Uruchom plakaty",
              })
            : tr(lang, {
                no: "Stopp plakatene",
                en: "Stop the posters",
                sv: "Stoppa affischerna",
                de: "Plakate anhalten",
                pl: "Zatrzymaj plakaty",
              })
        }
      >
        {stopped ? (
          <Play className="size-4" fill="currentColor" />
        ) : (
          <Pause className="size-4" fill="currentColor" />
        )}
      </button>
    </section>
  );
}
