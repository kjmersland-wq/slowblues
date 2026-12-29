import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { SHOP_TEXT } from "@/components/gear/shopText";
import { GearLink } from "@/components/learn/GearLink";
import { GEAR, shopName } from "@/data/gearLinks";
import { learnGuidePath, learnGuideText } from "@/data/learnGuides";
import type { LessonGear } from "@/data/lessonGear";
import type { ArtistLocale } from "@/lib/locale";

const HEADING: Record<ArtistLocale, string> = {
  en: "Recommended gear for this lesson",
  no: "Anbefalt utstyr til denne leksjonen",
  sv: "Rekommenderad utrustning för den här lektionen",
  de: "Empfohlenes Equipment für diese Lektion",
  pl: "Polecany sprzęt do tej lekcji",
};

/** The quiet box under a lesson. `from` tells the shop link which lesson it stood on. */
export function LessonGearBox({ item, from, locale }: { item: LessonGear; from: string; locale: ArtistLocale }) {
  return (
    <aside className="mt-6 rounded-xl border border-border bg-card/40 p-5 text-sm text-muted-foreground">
      <h3 className="mb-1.5 font-sans text-xs uppercase tracking-widest text-gold">{HEADING[locale]}</h3>
      <p>{item.text[locale]}</p>
      <p className="mt-2">
        {item.gear.map((id, i) => (
          <Fragment key={id}>
            {i > 0 && " · "}
            <GearLink id={id} from={from} className="text-gold hover:underline underline-offset-4">{GEAR[id].name}</GearLink>
          </Fragment>
        ))}{" "}
        ({shopName(item.gear[0])}, {SHOP_TEXT[locale].adLink})
      </p>
      <p className="mt-2">
        <Link to={learnGuidePath(item.guide, locale) as any} className="text-gold hover:underline underline-offset-4">{learnGuideText(item.guide, locale).title}</Link>
      </p>
    </aside>
  );
}
