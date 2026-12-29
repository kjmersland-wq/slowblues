import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { SHOP_TEXT } from "@/components/gear/shopText";
import { GearLink } from "@/components/learn/GearLink";
import { GEAR, shopName } from "@/data/gearLinks";
import { similarGear } from "@/data/similarGear";
import type { ArtistGearLink } from "@/lib/artistGear";
import type { ArtistLocale } from "@/lib/locale";

export const ARTIST_GEAR_HEADING: Record<ArtistLocale, string> = {
  en: "Blues Sound & Gear",
  no: "Blueslyd og utstyr",
  sv: "Bluesljud och utrustning",
  de: "Bluessound & Equipment",
  pl: "Bluesowe brzmienie i sprzęt",
};

const INTRO: Record<ArtistLocale, string> = {
  en: "Want to get closer to that sound? Start here.",
  no: "Vil du nærmere den lyden? Begynn her.",
  sv: "Vill du närmare det ljudet? Börja här.",
  de: "Willst du näher an diesen Sound? Fang hier an.",
  pl: "Chcesz zbliżyć się do tego brzmienia? Zacznij tutaj.",
};

/** For profiles that say which instrument is played, but not which make. */
const INTRO_KIND: Record<ArtistLocale, string> = {
  en: "Want to play the same kind of instrument? Start here.",
  no: "Vil du spille samme type instrument? Begynn her.",
  sv: "Vill du spela samma sorts instrument? Börja här.",
  de: "Willst du dieselbe Art Instrument spielen? Fang hier an.",
  pl: "Chcesz grać na takim samym instrumencie? Zacznij tutaj.",
};

/** Links from a profile to our own pages about the gear, and to similar new models in the shop. */
export function ArtistGear({ slug, links, documented, locale, similarLabel }: { slug: string; links: ArtistGearLink[]; documented: boolean; locale: ArtistLocale; similarLabel: string }) {
  const similar = similarGear(slug);
  return (
    <div className="rounded-xl border border-border bg-card/40 p-5">
      {links.length > 0 && (
        <>
          <p className="mb-3 text-sm text-muted-foreground">{(documented ? INTRO : INTRO_KIND)[locale]}</p>
          <ul className="flex flex-wrap gap-2 text-sm">
            {links.map(({ path, label }) => (
              <li key={path}>
                <Link to={path as any} className="inline-block rounded-full border border-gold/30 bg-card/60 px-3 py-1 text-gold transition hover:border-gold hover:bg-gold/10">{label}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
      {similar.length > 0 && (
        <p className={`text-sm text-muted-foreground ${links.length > 0 ? "mt-4" : ""}`}>
          {similarLabel}:{" "}
          {similar.map((id, i) => (
            <Fragment key={id}>
              {i > 0 && " · "}
              <GearLink id={id} from={slug} className="text-gold hover:underline underline-offset-4">{GEAR[id].name}</GearLink>
            </Fragment>
          ))}{" "}
          ({shopName(similar[0])}, {SHOP_TEXT[locale].adLink})
        </p>
      )}
    </div>
  );
}
