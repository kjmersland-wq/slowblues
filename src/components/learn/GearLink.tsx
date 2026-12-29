import type { ReactNode } from "react";
import { gearPath, type GearId } from "@/data/gearLinks";

/** The only way to link to a shop: through /go/, always marked as sponsored. `from` is the slug of the page it stands on. */
export function GearLink({ id, from, className, children }: { id: GearId; from: string; className?: string; children: ReactNode }) {
  return (
    <a href={gearPath(id, from)} target="_blank" rel="nofollow sponsored noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
