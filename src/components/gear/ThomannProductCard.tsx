import { ExternalLink } from "lucide-react";
import { SHOP_TEXT } from "@/components/gear/shopText";
import { GearLink } from "@/components/learn/GearLink";
import { GEAR, shopName, type GearId } from "@/data/gearLinks";
import type { ArtistLocale } from "@/lib/locale";

/** €, €€ or €€€. We never show an amount: see PriceTier in data/gearLinks.ts. */
export function PriceRange({ id, locale }: { id: GearId; locale: ArtistLocale }) {
  const { tier } = GEAR[id];
  return (
    <span role="img" aria-label={SHOP_TEXT[locale].tier[tier - 1]} className="tracking-widest text-gold">
      {"€".repeat(tier)}
      <span className="text-muted-foreground/40">{"€".repeat(3 - tier)}</span>
    </span>
  );
}

/** The button to the shop, in the colours of this site and never the shop's own. */
export function ShopButton({ id, from, locale }: { id: GearId; from: string; locale: ArtistLocale }) {
  return (
    <GearLink
      id={id}
      from={from}
      className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-xs font-medium leading-snug text-primary-foreground transition hover:bg-gold/90"
    >
      <span>
        {SHOP_TEXT[locale].cta.replace("{shop}", shopName(id))}
        <span className="sr-only">: {GEAR[id].name}</span>
      </span>
      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
    </GearLink>
  );
}

/** One recommended product. The page it stands on must set `shopLinks` on PageShell. */
export function ThomannProductCard({ id, text, label, from, locale }: { id: GearId; text: string; label?: string; from: string; locale: ArtistLocale }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card/60 p-5">
      {label && <div className="mb-2 text-[10px] uppercase tracking-[0.25em] text-gold">{label}</div>}
      <h3 className="font-display text-xl leading-tight">{GEAR[id].name}</h3>
      <div className="mt-1 text-sm"><PriceRange id={id} locale={locale} /></div>
      <p className="mb-4 mt-2 text-sm">{text}</p>
      <div className="mt-auto">
        <ShopButton id={id} from={from} locale={locale} />
        <p className="mt-1.5 text-xs text-muted-foreground">{SHOP_TEXT[locale].adLink}</p>
      </div>
    </article>
  );
}
