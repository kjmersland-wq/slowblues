import { Link } from "@tanstack/react-router";
import { SHOP_TEXT } from "@/components/gear/shopText";
import { useI18n } from "@/i18n";

/** The line at the top of every page with shop links. PageShell shows it when `shopLinks` is set. */
export function AffiliateDisclosure() {
  const { lang } = useI18n();
  const text = SHOP_TEXT[lang];
  return (
    <aside className="border-b border-border bg-card/40">
      <p className="mx-auto max-w-5xl px-6 py-2 text-center text-xs leading-relaxed text-muted-foreground">
        {text.disclosure}{" "}
        <Link to="/disclaimer" hash="affiliate" className="text-gold hover:underline">{text.readMore}</Link>
      </p>
    </aside>
  );
}
