import type { ReactNode } from "react";
import { AlbumLink } from "@/components/AlbumLink";
import { AlbumYouTubeCell, DiscographyVideos } from "@/components/artists/ArtistYouTube";
import { NameLink } from "@/components/artists/NameLink";
import type { ProfileLabels } from "@/components/artists/profileLabels";
import { hasValue } from "@/lib/artistProfile";
import type { DiscographyEntry } from "@/lib/artists";
import type { ArtistLocale } from "@/lib/locale";
import type { NameIndex } from "@/lib/nameIndex";

type Column = {
  key: string;
  label: string;
  /** Whether this row has something to show. A column where no row does is left out. */
  filled: (d: DiscographyEntry) => boolean;
  cell: (d: DiscographyEntry) => ReactNode;
  className?: string;
};

export function DiscographyTable({
  rows,
  albums,
  artistName,
  locale,
  t,
  nameIndex,
}: {
  rows: DiscographyEntry[];
  /** The title to look for at the shop, per row. Null where the row is not an album. */
  albums: (string | null)[];
  artistName: string;
  locale: ArtistLocale;
  t: ProfileLabels;
  nameIndex: NameIndex;
}) {
  // "Fleetwood Mac (Peter Green era)" is filed under "Fleetwood Mac" at the shop.
  const shopArtist = artistName.replace(/\s*\([^)]*\)$/, "");
  const text = (
    key: string,
    label: string,
    value: (d: DiscographyEntry) => unknown,
    className = "text-muted-foreground",
  ): Column => ({
    key,
    label,
    className,
    filled: (d) => hasValue(value(d)),
    cell: (d) => String(value(d)),
  });

  const columns: Column[] = [
    text("year", t.year, (d) => d.year, "whitespace-nowrap font-mono text-gold"),
    {
      key: "title",
      label: t.title,
      className: "min-w-[11rem] font-medium",
      filled: (d) => hasValue(d.title),
      cell: (d) => {
        const album = albums[rows.indexOf(d)];
        return (
          <>
            {d.title}
            {album && (
              <AlbumLink artist={shopArtist} album={album} locale={locale} className="mt-1 block whitespace-nowrap" />
            )}
          </>
        );
      },
    },
    text("producer", t.producer, (d) => d.producer),
    text("studio", t.studio, (d) => d.studio),
    text("label", t.label, (d) => d.label),
    text("chart", t.chart, (d) => (hasValue(d.chart_position) ? d.chart_position : d.chart), ""),
    text("sales", t.sales, (d) => (hasValue(d.sales_estimate) ? d.sales_estimate : d.sales)),
    {
      key: "musicians",
      label: t.musicians,
      className: "min-w-[14rem] max-w-[20rem] text-muted-foreground",
      filled: (d) => !!d.musicians?.some((m) => hasValue(m?.name)),
      cell: (d) =>
        d.musicians!.map((m, i) => (
          <span key={i}>
            <NameLink name={m.name} index={nameIndex} locale={locale} />
            {m.instrument ? ` (${m.instrument})` : ""}
            {i < d.musicians!.length - 1 ? ", " : ""}
          </span>
        )),
    },
    {
      key: "listen",
      label: t.listen,
      filled: (d) => hasValue(d.youtube_id),
      cell: (d) => (
        <AlbumYouTubeCell
          artistName={artistName}
          albumTitle={d.title}
          watchLabel={t.watch}
          initialVideoId={d.youtube_id}
          locale={locale}
        />
      ),
    },
    text("notes", t.notes, (d) => d.notes, "min-w-[14rem] max-w-md text-muted-foreground"),
  ];
  const shown = columns.filter((c) => rows.some(c.filled));

  return (
    <DiscographyVideos locale={locale}>
      <div
        className="overflow-x-auto rounded-xl border border-border bg-card/40"
        tabIndex={0}
        role="region"
        aria-label={t.discography}
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-card/60 text-left text-xs text-muted-foreground">
              {shown.map((c) => (
                <th key={c.key} scope="col" className="whitespace-nowrap px-3 py-2.5 font-medium">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((d, i) => (
              <tr
                key={i}
                className="border-b border-border/50 align-top last:border-0 hover:bg-gold/5"
              >
                {shown.map((c) => (
                  <td key={c.key} className={`px-3 py-2.5 ${c.className ?? ""}`}>
                    {c.filled(d) ? c.cell(d) : null}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DiscographyVideos>
  );
}
