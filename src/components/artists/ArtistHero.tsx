import { useEffect, useRef, useState } from "react";
import { artistPhotoTerms } from "@/lib/artistPhotoTerms";
import { ArrowUpRight, Check, Play, Sparkles } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { ArtistInitialsPlaceholder } from "@/components/artists/ArtistInitialsPlaceholder";
import { SongLink } from "@/components/artists/SongLink";
import type { ProfileLabels } from "@/components/artists/profileLabels";
import type { KeySong } from "@/lib/artistProfile";
import { artistDetailPath, type ArtistLocale } from "@/lib/locale";

export type Fact = { label: string; value: string };

/** Portrait on the left, compact fact box on the right; stacked on small screens. */
export function ArtistHero({
  name,
  slug,
  locale,
  t,
  image,
  group,
  imageCredit,
  subtitle,
  facts,
  songs,
  onPlay,
}: {
  name: string;
  slug: string;
  locale: ArtistLocale;
  t: ProfileLabels;
  image: string | null;
  /** more than one face to keep inside the frame */
  group: boolean;
  imageCredit: string | null;
  subtitle: string[];
  facts: Fact[];
  songs: KeySong[];
  onPlay: (song: KeySong) => void;
}) {
  const photoTerms = artistPhotoTerms(slug);
  const aiImage = !!imageCredit?.toLowerCase().includes("ai-generated");
  return (
    <div className="grid gap-6 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[350px_minmax(0,1fr)] lg:gap-8 items-start">
      <figure className="mx-auto w-full max-w-[350px]">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
          {image ? (
            <Portrait key={image} src={image} name={name} group={group} keepWhole={!!photoTerms?.whole} />
          ) : (
            <ArtistInitialsPlaceholder name={name} className="size-full" />
          )}
        </div>
        {image && imageCredit && (
          <figcaption
            className={`mt-2 text-[11px] leading-snug ${aiImage ? "text-amber-300" : "text-muted-foreground/80"}`}
          >
            {aiImage ? (
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3 shrink-0" /> {t.aiImageNote}
              </span>
            ) : photoTerms ? (
              <a href={photoTerms.creditUrl} target="_blank" rel="noopener" className="hover:text-gold underline underline-offset-2">
                {imageCredit}
              </a>
            ) : (
              imageCredit
            )}
          </figcaption>
        )}
      </figure>

      <div className="min-w-0 rounded-xl border border-border border-t-4 border-t-gold bg-card/70 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h1
            id="top"
            className={`min-w-0 break-words font-display uppercase leading-[1.08] ${name.length > 22 ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl lg:text-[2.75rem]"}`}
          >
            {name}
          </h1>
          <ShareButton
            locale={locale}
            slug={slug}
            label={t.share}
            shortLabel={t.shareShort}
            copiedLabel={t.copied}
          />
        </div>
        {subtitle.length > 0 && <p className="mt-1.5 text-gold">{subtitle.join(" · ")}</p>}

        {facts.length > 0 && (
          <dl className="mt-5 divide-y divide-border">
            {facts.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 py-2.5 text-[15px] sm:grid-cols-[7.5rem_minmax(0,1fr)]"
              >
                <dt className="text-muted-foreground">{f.label}:</dt>
                <dd className="text-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {songs.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2.5 text-[15px]">
            <span className="text-muted-foreground">{t.startHere}</span>
            <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-medium text-gold">
              <Play className="size-3.5 shrink-0 fill-current" aria-hidden="true" />
              {songs.map((s, i) => (
                <span key={s.title} className="inline-flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <SongLink
                    song={s}
                    artistName={name}
                    t={t}
                    onPlay={onPlay}
                    className="hover:underline underline-offset-4"
                  />
                </span>
              ))}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// Faces sit near the middle of a photo and high up in a tall one, so this crop keeps them.
// Very wide photos, and wide ones of a band, would lose people at the sides: those are shown
// whole on a blurred copy of themselves.
const MAX_RATIO = { person: 1.55, group: 1.2 };

function Portrait({ src, name, group, keepWhole }: { src: string; name: string; group: boolean; keepWhole: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const [whole, setWhole] = useState(group || keepWhole);

  useEffect(() => {
    if (keepWhole) return;
    const img = frame.current?.querySelector<HTMLImageElement>("img[data-portrait]");
    if (!img) return;
    const measure = () => {
      if (img.naturalHeight > 0)
        setWhole(img.naturalWidth / img.naturalHeight > MAX_RATIO[group ? "group" : "person"]);
    };
    measure(); // it may have loaded before the page became interactive
    img.addEventListener("load", measure);
    return () => img.removeEventListener("load", measure);
  }, [group, keepWhole]);

  return (
    <div ref={frame} className="absolute inset-0">
      {whole && (
        <SafeImage
          src={src}
          alt=""
          className="absolute inset-0 size-full object-cover blur-2xl scale-110 opacity-40"
          loading="eager"
        />
      )}
      <SafeImage
        src={src}
        alt={name}
        data-portrait=""
        className={`relative size-full ${whole ? "object-contain" : "object-cover object-[50%_15%]"}`}
        loading="eager"
      />
    </div>
  );
}

function ShareButton({
  locale,
  slug,
  label,
  shortLabel,
  copiedLabel,
}: {
  locale: ArtistLocale;
  slug: string;
  label: string;
  shortLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const path = artistDetailPath(locale, slug);
    const url = typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ url });
        return;
      } catch {
        // user cancelled or share failed — fall through to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — no-op
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={label}
      className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md border border-gold/30 bg-gold/5 text-gold hover:bg-gold/15 transition shrink-0"
    >
      {copied ? copiedLabel : shortLabel}
      {copied ? <Check className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
    </button>
  );
}
