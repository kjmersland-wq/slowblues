import type { ProfileLabels } from "@/components/artists/profileLabels";
import { songHref, type KeySong } from "@/lib/artistProfile";

/**
 * A song title that plays the stored video on the page. Songs without a stored video open a
 * YouTube search instead: we never guess a video. It is a real link, so it works without
 * JavaScript and can be opened in a new tab.
 */
export function SongLink({
  song,
  artistName,
  t,
  onPlay,
  className,
}: {
  song: KeySong;
  artistName: string;
  t: ProfileLabels;
  onPlay: (song: KeySong) => void;
  className?: string;
}) {
  return (
    <a
      href={songHref(artistName, song)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${song.youtubeId ? t.playSong : t.searchSong} ${song.title}`}
      className={className}
      onClick={(e) => {
        if (!song.youtubeId || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onPlay(song);
      }}
    >
      {song.title}
    </a>
  );
}
