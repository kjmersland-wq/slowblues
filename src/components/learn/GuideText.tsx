import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import type { GearId } from "@/data/gearLinks";
import { AlbumLink } from "@/components/AlbumLink";
import { useI18n } from "@/i18n";
import { artistDetailPath, localizedPath } from "@/lib/locale";
import { GearLink } from "./GearLink";

const MARKUP = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)]+)\)/g;

/** The same text without the markup, for structured data. */
export const plainText = (text: string): string => text.replace(MARKUP, (_, bold, italic, label): string => (bold ? plainText(bold) : (italic ?? plainText(label))));

/** Renders **bold**, *italic* and [label](target). See data/learnGuides/types.ts for the targets. */
export function GuideText({ text, from }: { text: string; from: string }) {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const m of text.matchAll(MARKUP)) {
    parts.push(text.slice(end, m.index));
    const [whole, bold, italic, label, target] = m;
    const key = m.index;
    if (bold) parts.push(<strong key={key} className="font-semibold text-foreground"><GuideText text={bold} from={from} /></strong>);
    else if (italic) parts.push(<em key={key}>{italic}</em>);
    else parts.push(<GuideLink key={key} target={target} from={from}>{label}</GuideLink>);
    end = key + whole.length;
  }
  parts.push(text.slice(end));
  return <>{parts}</>;
}

const LINK = "text-gold hover:underline";

function GuideLink({ target, from, children }: { target: string; from: string; children: ReactNode }) {
  const { lang } = useI18n();
  if (target.startsWith("gear:")) return <GearLink id={target.slice(5) as GearId} from={from} className={LINK}>{children}</GearLink>;
  if (target.startsWith("album:")) {
    const [artist, album] = target.slice(6).split("|");
    return <AlbumLink artist={artist} album={album} className="text-[length:inherit] text-gold"><GuideText text={String(children)} from={from} /></AlbumLink>;
  }
  if (target.startsWith("#")) return <a href={target} className={LINK}>{children}</a>;
  if (target.startsWith("https:")) return <a href={target} target="_blank" rel="noopener noreferrer" className={LINK}>{children}</a>;
  const [path, hash] = target.split("#");
  const to = path.startsWith("artist:") ? artistDetailPath(lang, path.slice(7)) : (localizedPath(path, lang) ?? path);
  return <Link to={to as any} hash={hash} className={LINK}>{children}</Link>;
}
