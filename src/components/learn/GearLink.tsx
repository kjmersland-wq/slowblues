import type { ReactNode } from "react";
import { gearPath, shopInfo, type GearId } from "@/data/gearLinks";

/** Link to a shop through /go/. `from` is the slug of the page it stands on. */
export function GearLink({ id, from, className, children }: { id: GearId; from: string; className?: string; children: ReactNode }) {
  const rel = `${shopInfo(id).affiliate ? "sponsored " : ""}nofollow noopener`;
  return (
    <a href={gearPath(id, from)} target="_blank" rel={rel} className={className}>
      {children}
    </a>
  );
}
