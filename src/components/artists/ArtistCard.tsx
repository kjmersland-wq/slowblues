import { Link } from "@tanstack/react-router";
import { SafeImage } from "@/components/SafeImage";
import { ArtistInitialsPlaceholder } from "@/components/artists/ArtistInitialsPlaceholder";
import { resolveArtistImage } from "@/lib/artistImageMap";
import { pickLang, type ArtistRecord, type Lang } from "@/lib/artists";
import { localizeCredit, localizeEra, localizePlace, localizeRegion } from "@/lib/artistTerms";
import { artistDetailPath, type ArtistLocale } from "@/lib/locale";

const photoCredit = (credit: string | null | undefined, locale: ArtistLocale) =>
  localizeCredit(`Photo: ${(credit ?? "Wikimedia Commons").replace(/^(?:photo|foto):\s*/i, "")}`, locale);

export function ArtistCard({ artist: a, locale }: { artist: ArtistRecord; locale: ArtistLocale }) {
  const img = resolveArtistImage(a.img, "card");
  const short = pickLang(a, locale as Lang, "short") ?? a.short;
  const place = a.country ? localizePlace(a.country, locale) : a.region && localizeRegion(a.region, locale);
  return (
    <Link to={artistDetailPath(locale, a.slug)} className="group bg-card/50 border border-border rounded-lg overflow-hidden hover:border-gold/60 transition">
      <div className="relative aspect-[3/4] overflow-hidden bg-card/60">
        {img ? (
          <>
            <SafeImage src={img} alt="" thumb className="absolute inset-0 size-full object-cover blur-xl scale-110 opacity-40" loading="lazy" />
            <SafeImage src={img} alt={a.name} thumb loading="lazy" className="relative size-full object-contain group-hover:scale-[1.03] transition duration-700" />
            <span
              title={photoCredit(a.image_credit, locale)}
              aria-label={photoCredit(a.image_credit, locale)}
              className="absolute bottom-1.5 right-1.5 size-5 rounded-full bg-black/60 text-gold text-[11px] font-bold flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
            >
              i
            </span>
          </>
        ) : (
          <ArtistInitialsPlaceholder name={a.name} className="absolute inset-0" />
        )}
      </div>
      <div className="p-4">
        <div className="text-[10px] tracking-[0.25em] text-gold uppercase mb-1">{place}{a.era && ` · ${localizeEra(a.era, locale)}`}</div>
        <h3 className="font-display text-xl mb-1">{a.name}</h3>
        {short && <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{short}</p>}
      </div>
    </Link>
  );
}
