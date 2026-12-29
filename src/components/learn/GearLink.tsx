import type { ReactNode } from "react";
import { PARTNER_LINKS_ON } from "@/data/affiliateLinks";
import { gearPath, type GearId } from "@/data/gearLinks";
import { useI18n } from "@/i18n";

const REL = `nofollow ${PARTNER_LINKS_ON ? "sponsored " : ""}noopener noreferrer`;

/** The only way to link to a shop: through /go/, to the shop for the language of the page. `from` is the slug of the page it stands on. */
export function GearLink({ id, from, className, children }: { id: GearId; from: string; className?: string; children: ReactNode }) {
  const { lang } = useI18n();
  return (
    <a href={gearPath(id, from, lang)} target="_blank" rel={REL} className={className}>
      {children}
    </a>
  );
}
