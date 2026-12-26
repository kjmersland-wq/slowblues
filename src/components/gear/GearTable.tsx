import { PriceRange, ShopButton } from "@/components/gear/ThomannProductCard";
import { SHOP_TEXT } from "@/components/gear/shopText";
import { GEAR } from "@/data/gearLinks";
import type { GearGuide } from "@/data/gearGuides/types";
import type { ArtistLocale } from "@/lib/locale";

const COLUMNS: Record<ArtistLocale, { model: string; bestFor: string; specs: string; price: string; shop: string }> = {
  en: { model: "Model", bestFor: "Best for", specs: "Key specs", price: "Price range", shop: "Shop" },
  no: { model: "Modell", bestFor: "Passer til", specs: "Kort fortalt", price: "Prisklasse", shop: "Butikk" },
  sv: { model: "Modell", bestFor: "Passar till", specs: "I korthet", price: "Prisklass", shop: "Butik" },
  de: { model: "Modell", bestFor: "Passt zu", specs: "Eckdaten", price: "Preisklasse", shop: "Shop" },
  pl: { model: "Model", bestFor: "Dla kogo", specs: "W skrócie", price: "Półka cenowa", shop: "Sklep" },
};

const HEAD = "p-3 text-[10px] font-normal uppercase tracking-[0.2em] text-gold";
// Below md every row becomes a block, so nothing has to be scrolled sideways.
const CELL = "block px-4 py-1.5 md:table-cell md:p-3";

/** Compares the products of a brand page. The page must set `shopLinks` on PageShell. */
export function GearTable({ products, from, locale }: { products: GearGuide["products"]; from: string; locale: ArtistLocale }) {
  const columns = COLUMNS[locale];
  const label = (text: string) => <span className="block text-[10px] uppercase tracking-[0.25em] text-gold md:hidden">{text}</span>;
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card/60">
      <table className="block w-full text-left text-sm md:table">
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-border">
            {Object.values(columns).map((c) => <th key={c} scope="col" className={HEAD}>{c}</th>)}
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {products.map(({ id, bestFor, specs }) => (
            <tr key={id} className="block border-b border-border/60 py-3 align-top last:border-0 md:table-row md:py-0">
              <th scope="row" className={`${CELL} font-display text-lg font-normal leading-tight text-foreground`}>{GEAR[id].name}</th>
              <td className={CELL}>{label(columns.bestFor)}{bestFor}</td>
              <td className={`${CELL} text-muted-foreground`}>{label(columns.specs)}{specs}</td>
              <td className={`${CELL} whitespace-nowrap`}>{label(columns.price)}<PriceRange id={id} locale={locale} /></td>
              <td className={`${CELL} md:w-48`}>
                <ShopButton id={id} from={from} locale={locale} />
                <p className="mt-1.5 text-xs text-muted-foreground">{SHOP_TEXT[locale].adLink}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
