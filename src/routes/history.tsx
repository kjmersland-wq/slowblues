import { createFileRoute, Link } from "@tanstack/react-router";
import { localizedPath } from "@/lib/locale";
import { SafeImage } from "@/components/SafeImage";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { IMG } from "@/data/images";
import { pageHead } from "@/lib/pageSeo";
import { ERAS } from "@/data/historyEras";
import { AlbumLink } from "@/components/AlbumLink";
import { timelineEvents } from "@/data/timeline";

// Local public-domain timeline images (Library of Congress / Wikimedia Commons)
const timelineImages = import.meta.glob("@/assets/timeline/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const timelineImageByYear: Record<number, string> = {};
for (const [path, url] of Object.entries(timelineImages)) {
  const match = path.match(/(\d{4})-/);
  if (match) timelineImageByYear[parseInt(match[1], 10)] = url;
}

export const Route = createFileRoute("/history")({
  component: HistoryPage,
  head: () => pageHead("/history", "en"),
});

const CATEGORY_LABELS: Record<string, { no: string; en: string; sv: string; de: string; pl: string }> = {
  origin: { no: "Opphav", en: "Origin", sv: "Ursprung", de: "Ursprung", pl: "Początki" },
  recording: { no: "Innspilling", en: "Recording", sv: "Inspelning", de: "Aufnahme", pl: "Nagranie" },
  migration: { no: "Migrasjon", en: "Migration", sv: "Migration", de: "Migration", pl: "Migracja" },
  artist: { no: "Artist", en: "Artist", sv: "Artist", de: "Künstler", pl: "Artysta" },
  milestone: { no: "Milepæl", en: "Milestone", sv: "Milstolpe", de: "Meilenstein", pl: "Kamień milowy" },
};


export function HistoryPage() {
  const { t, lang } = useI18n();
  return (
    <PageShell>
      <PageHero eyebrow={t.pages.history.eyebrow} title={t.pages.history.title} lead={t.pages.history.lead} img={IMG.cottonField} />
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="space-y-16">
          {ERAS.map((e, i) => {
            const era = e.text[lang];
            return (
            <article key={e.years} className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
              <div className="md:[direction:ltr]">
                <div className="text-xs tracking-[0.25em] text-gold uppercase mb-2">{era.years ?? e.years}</div>
                <h2 className="font-display text-3xl mb-3">{era.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{era.body}</p>
              </div>
              <div className="md:[direction:ltr] aspect-[4/3] rounded-lg overflow-hidden border border-border">
                <SafeImage src={e.img} alt={era.title} thumb loading="lazy" className="size-full object-cover" />
              </div>
            </article>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground text-center mt-16">{t.common.photoBy}: Library of Congress / Wikimedia Commons · {t.common.publicDomain} & Unsplash</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <header className="mb-10 text-center">
          <div className="text-xs tracking-[0.25em] text-gold uppercase mb-2">
            {tr(lang, { no: "År for år", en: "Year by year", sv: "År för år", de: "Jahr für Jahr", pl: "Rok po roku" })}
          </div>
          <h2 className="font-display text-3xl md:text-4xl">
            {tr(lang, { no: "Detaljert tidslinje · 1865 — 2025", en: "Detailed Timeline · 1865 — 2025", sv: "Detaljerad tidslinje · 1865 — 2025", de: "Detaillierte Zeitleiste · 1865 — 2025", pl: "Szczegółowa oś czasu · 1865 — 2025" })}
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            {tr(lang, {
              no: "Hver dokumenterte milepæl i musikkens historie — fra frigjøringen til dagens nye generasjon.",
              en: "Every documented milestone in the music's history — from emancipation to today's new generation.",
              sv: "Varje dokumenterad milstolpe i musikens historia — från frigörelsen till dagens nya generation.",
              de: "Jeder dokumentierte Meilenstein in der Geschichte der Musik — von der Emanzipation bis zur heutigen neuen Generation.",
              pl: "Każdy udokumentowany kamień milowy w historii tej muzyki — od zniesienia niewolnictwa po dzisiejsze nowe pokolenie.",
            })}
          </p>
        </header>

        <ol className="space-y-6">
          {timelineEvents.map((ev) => {
            const img = timelineImageByYear[ev.year];
            const evTitle = lang === "no" ? ev.titleNo : lang === "sv" ? ev.titleSv : lang === "de" ? ev.titleDe : lang === "pl" ? ev.titlePl : ev.title;
            const evDescription = lang === "no" ? ev.descriptionNo : lang === "sv" ? ev.descriptionSv : lang === "de" ? ev.descriptionDe : lang === "pl" ? ev.descriptionPl : ev.description;
            return (
              <li key={ev.year} className="bg-card/60 border border-border rounded-lg overflow-hidden grid md:grid-cols-[200px_1fr] gap-0">
                {img ? (
                  <div className="aspect-[4/3] md:aspect-auto md:h-full overflow-hidden bg-card border-b md:border-b-0 md:border-r border-border">
                    <SafeImage src={img} alt={evTitle} loading="lazy" className="size-full object-cover" />
                  </div>
                ) : (
                  <div className="hidden md:flex items-center justify-center bg-card border-r border-border">
                    <span className="font-display text-4xl text-gold">{ev.year}</span>
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-display text-2xl text-gold">{ev.year}</span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{tr(lang, CATEGORY_LABELS[ev.category])}</span>
                  </div>
                  <h3 className="font-display text-xl">{evTitle}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{evDescription}</p>
                  {ev.album && <AlbumLink artist={ev.album.artist} album={ev.album.title} className="mt-2 inline-block" />}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="max-w-2xl mx-auto px-6 pb-20 text-center">
        <p className="text-muted-foreground">
          {tr(lang, {
            no: "Vil du spille det selv? ",
            en: "Want to play it yourself? ",
            sv: "Vill du spela det själv? ",
            de: "Willst du es selbst spielen? ",
            pl: "Chcesz zagrać to sam? ",
          })}
          <Link to={localizedPath("/learn/play", lang) as any} className="text-gold hover:underline underline-offset-4">
            {tr(lang, { no: "Start her.", en: "Start here.", sv: "Börja här.", de: "Hier anfangen.", pl: "Zacznij tutaj." })}
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
