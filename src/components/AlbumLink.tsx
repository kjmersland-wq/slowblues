import type { ReactNode } from "react";
import { useI18n } from "@/i18n";
import { getThaliaAlbumUrl, hasThaliaAlbum } from "@/lib/affiliate";
import type { ArtistLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const LABEL: Record<ArtistLocale | "se", string> = {
  no: "Finn på CD / Vinyl ↗",
  en: "Find on CD / Vinyl ↗",
  se: "Hitta på CD / Vinyl ↗",
  sv: "Hitta på CD / Vinyl ↗",
  de: "Auf CD / Vinyl finden ↗",
  pl: "Znajdź na CD / Winylu ↗",
};

/** The only way to link to an album at the shop. Without a confirmed release there is no link, only the children. The address is built in lib/affiliate.ts. */
export function AlbumLink({
  artist,
  album,
  label,
  locale,
  className,
  children,
}: {
  artist: string;
  album: string;
  label?: string;
  locale?: ArtistLocale | "se";
  className?: string;
  children?: ReactNode;
}) {
  const { lang } = useI18n();
  if (!hasThaliaAlbum(artist, album)) return <>{children}</>;
  const text = label ?? LABEL[locale ?? lang];
  return (
    <a
      href={getThaliaAlbumUrl(artist, album)}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      // The same words stand next to every album, so screen readers also get the title.
      aria-label={children ? undefined : `${text} ${artist}: ${album}`}
      className={cn(
        "text-xs font-normal text-muted-foreground decoration-dashed underline-offset-4 transition hover:text-gold hover:underline",
        className,
      )}
    >
      {children ?? text}
    </a>
  );
}
