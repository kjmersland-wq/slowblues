import { ArrowUpRight, Clock, MapPin, Ticket, type LucideIcon } from "lucide-react";

const ICONS = { pin: MapPin, clock: Clock, ticket: Ticket, more: ArrowUpRight } satisfies Record<
  string,
  LucideIcon
>;

/**
 * The drawings behind ConcertIcon. Render it once on every page that shows concerts: the list has
 * several hundred rows, and a full copy of each icon made the page heavier than Google reads.
 */
export function ConcertIconSheet() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      {Object.entries(ICONS).map(([id, Icon]) => (
        <symbol key={id} id={`gi-${id}`} viewBox="0 0 24 24">
          <Icon width="24" height="24" />
        </symbol>
      ))}
    </svg>
  );
}

export function ConcertIcon({ id, className }: { id: keyof typeof ICONS; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#gi-${id}`} />
    </svg>
  );
}
