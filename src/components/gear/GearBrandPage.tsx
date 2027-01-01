import { Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GearTable } from "@/components/gear/GearTable";
import { SHOP_TEXT } from "@/components/gear/shopText";
import { FaqSection } from "@/components/learn/FaqSection";
import { GuideText } from "@/components/learn/GuideText";
import { PageShell } from "@/components/PageShell";
import type { GearBlock, GearGuide } from "@/data/gearGuides/types";
import { tr, useI18n } from "@/i18n";
import { useReadersTitle } from "@/i18n/useReadersTitle";
import { useReadersVersion } from "@/i18n/useReadersVersion";
import { BRAND_NAMES, loadGearBrand, type LoadedGearBrand } from "@/lib/gearBrandRoute";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

const UI = {
  en: { gear: "Recommended gear for blues", guide: "Buyer's guide", faq: "Questions" },
  no: { gear: "Anbefalt utstyr til blues", guide: "Kjøpsguide", faq: "Spørsmål" },
  sv: { gear: "Rekommenderad utrustning för blues", guide: "Köpguide", faq: "Frågor" },
  de: { gear: "Empfohlenes Equipment für Blues", guide: "Kaufberatung", faq: "Fragen" },
  pl: { gear: "Polecany sprzęt do bluesa", guide: "Poradnik zakupowy", faq: "Pytania" },
} satisfies Record<ArtistLocale, unknown>;

/** /learn/gear/<id>: the founder's story, and for most brands what to buy. */
export function GearBrandPage({ brand: loaded }: { brand: LoadedGearBrand }) {
  const { id, locale, founder: f, guide } = useReadersVersion(loaded, loadGearBrand);
  const { lang } = useI18n();
  useReadersTitle(`${f.name} — ${tr(lang, f.title)}`);

  return (
    <PageShell shopLinks={!!guide}>
      <article className="max-w-3xl mx-auto px-5 py-12">
        <Link
          to={localizedPath("/learn/gear", lang) as any}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition mb-8"
        >
          <ArrowLeft className="size-4" />
          {tr(lang, { no: "Tilbake til verktøyet", en: "Back to the tools", pl: "Powrót do narzędzi", sv: "Tillbaka till verktygen", de: "Zurück zu den Werkzeugen" })}
        </Link>

        <header className="flex flex-col sm:flex-row gap-6 items-start border-b border-border pb-8">
          {f.image ? (
            <a href={f.imageCreditUrl || "#"} target="_blank" rel="noopener noreferrer" className="shrink-0">
              <img
                src={f.image}
                alt={f.name}
                loading="eager"
                className="size-32 sm:size-40 rounded-full object-cover border-2 border-gold/40 shadow-xl"
              />
            </a>
          ) : (
            <div className="size-32 sm:size-40 rounded-full border-2 border-gold/30 bg-gradient-to-br from-[oklch(0.32_0.08_25)] to-[oklch(0.18_0.04_25)] flex items-center justify-center text-gold font-display text-4xl shrink-0">
              {f.name.split(/\s+/).slice(0, 2).map((w: string) => w[0]).join("")}
            </div>
          )}
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-2">
              {tr(lang, { no: "Grunnlegger", en: "Founder", pl: "Założyciel", sv: "Grundare", de: "Gründer" })}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-gold leading-tight">{f.name}</h1>
            <p className="text-sm text-muted-foreground mt-2">
              {f.years}
              {f.birthplace ? ` · ${typeof f.birthplace === "string" ? f.birthplace : tr(lang, f.birthplace)}` : ""}
            </p>
            <p className="font-display text-xl sm:text-2xl text-foreground/90 mt-4 italic">{tr(lang, f.title)}</p>
          </div>
        </header>

        {guide && (
          <nav className="mt-6">
            <ul className="flex flex-wrap gap-2 text-sm" lang={locale}>
              {(["gear", "guide", "faq"] as const).map((part) => (
                <li key={part}>
                  <a href={`#${part}`} className="inline-block px-3 py-1.5 rounded-full border border-border hover:border-gold hover:text-gold transition">{UI[locale][part]}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <p className="mt-8 text-lg leading-relaxed text-foreground/90 italic font-serif">{tr(lang, f.lede)}</p>

        <section className="mt-8 space-y-5">
          {(f.bio[lang] ?? f.bio.en).map((p: string, i: number) => (
            <p key={i} className="text-foreground/85 leading-relaxed text-[15px] sm:text-base">{p}</p>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-[11px] uppercase tracking-[0.25em] text-gold mb-4">
            {tr(lang, { no: "Anekdoter & hendelser", en: "Anecdotes & moments", pl: "Anegdoty i chwile", sv: "Anekdoter & händelser", de: "Anekdoten & Momente" })}
          </h2>
          <ul className="space-y-4">
            {(f.anecdotes[lang] ?? f.anecdotes.en).map((a: string, i: number) => (
              <li key={i} className="border-l-2 border-gold/50 pl-4 text-foreground/85 leading-relaxed"><GuideText text={a} from={id} /></li>
            ))}
          </ul>
        </section>

        {guide && <BuyingGuide guide={guide} from={id} locale={locale} />}

        {f.links.length > 0 && (
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="text-[11px] uppercase tracking-[0.25em] text-gold mb-4">
              {tr(lang, { no: "Lenker", en: "Links", pl: "Linki", sv: "Länkar", de: "Links" })}
            </h2>
            <ul className="space-y-2">
              {f.links.map((l: { label: string; url: string }) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-gold hover:underline"
                  >
                    {l.label} <ExternalLink className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {f.imageCredit && (
          <p className="mt-12 text-[11px] text-muted-foreground/70">
            {tr(lang, { no: "Foto", en: "Photo", pl: "Zdjęcie", sv: "Foto", de: "Foto" })}: {f.imageCreditUrl ? (
              <a href={f.imageCreditUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{f.imageCredit}</a>
            ) : f.imageCredit}
          </p>
        )}

        <nav className="mt-16" aria-labelledby="more-brands">
          <h2 id="more-brands" className="font-display text-2xl mb-4">
            {tr(lang, { no: "Flere merker", en: "More brands", sv: "Fler märken", de: "Weitere Marken", pl: "Inne marki" })}
          </h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {Object.entries(BRAND_NAMES).filter(([b]) => b !== id).map(([b, name]) => (
              <li key={b}>
                <Link to={localizedPath(`/learn/gear/${b}`, lang) as any} className="inline-block px-3 py-1.5 rounded-full border border-border hover:border-gold hover:text-gold transition">{name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-16 border-t border-border pt-8 flex justify-between text-sm">
          <Link to={localizedPath("/learn/gear", lang) as any} className="text-muted-foreground hover:text-gold transition">
            ← {tr(lang, { no: "Alle verktøy", en: "All tools", pl: "Wszystkie narzędzia", sv: "Alla verktyg", de: "Alle Werkzeuge" })}
          </Link>
          <Link to="/contact" className="text-gold hover:underline">
            {tr(lang, { no: "Send oss noe vi mangler", en: "Send us something we're missing", pl: "Wyślij nam, czego brakuje", sv: "Skicka oss något vi saknar", de: "Schick uns, was fehlt" })}
          </Link>
        </div>
      </article>
    </PageShell>
  );
}

function BuyingGuide({ guide, from, locale }: { guide: GearGuide; from: string; locale: ArtistLocale }) {
  return (
    <div className="mt-14 space-y-12 border-t border-border pt-12" lang={locale}>
      <section id="gear" className="scroll-mt-24">
        <h2 className="font-display text-3xl mb-5">{UI[locale].gear}</h2>
        <GearTable products={guide.products} from={from} locale={locale} />
        <p className="mt-4 text-sm text-muted-foreground">{SHOP_TEXT[locale].choice} {SHOP_TEXT[locale].tiers}</p>
      </section>

      <section id="guide" className="scroll-mt-24">
        <h2 className="font-display text-3xl mb-5">{guide.heading}</h2>
        <div className="space-y-8">
          {guide.parts.map((part) => (
            <div key={part.heading}>
              <h3 className="font-display text-2xl mb-2">{part.heading}</h3>
              <div className="space-y-4 text-foreground/85 leading-relaxed">
                {part.blocks.map((block, i) => <Block key={i} block={block} from={from} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqSection faq={guide.faq} from={from} locale={locale} />
    </div>
  );
}

function Block({ block, from }: { block: GearBlock; from: string }) {
  if (typeof block === "string") return <p><GuideText text={block} from={from} /></p>;
  return (
    <ul className="list-disc pl-5 space-y-2 marker:text-gold">
      {block.map((item) => <li key={item}><GuideText text={item} from={from} /></li>)}
    </ul>
  );
}

export function GearBrandNotFound() {
  const { lang } = useI18n();
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-4xl text-gold mb-4">404</h1>
        <Link to={localizedPath("/learn/gear", lang) as any} className="text-gold hover:underline">
          ← {tr(lang, { no: "Tilbake til utstyr", en: "Back to gear", sv: "Tillbaka till utrustning", de: "Zurück zum Equipment", pl: "Powrót do sprzętu" })}
        </Link>
      </div>
    </PageShell>
  );
}
