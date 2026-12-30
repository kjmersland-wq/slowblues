import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { IMG } from "@/data/images";
import { pageHead } from "@/lib/pageSeo";
import { bluesRadioStations } from "@/data/bluesRadio";
import { Play, Radio as RadioIcon, ExternalLink, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/radio")({
  component: RadioPage,
  head: () => pageHead("/radio", "en"),
});

const REGIONS = [
  { id: "all", labels: { no: "Alle", en: "All", sv: "Alla", de: "Alle", pl: "Wszystkie" } },
  { id: "norway", labels: { no: "Norge", en: "Norway", sv: "Norge", de: "Norwegen", pl: "Norwegia" } },
  { id: "nordic", labels: { no: "Norden", en: "Nordic", sv: "Norden", de: "Nordeuropa", pl: "Kraje nordyckie" } },
  { id: "world", labels: { no: "Verden", en: "World", sv: "Världen", de: "Welt", pl: "Świat" } },
] as const;

export function RadioPage() {
  const { t, lang } = useI18n();
  const [region, setRegion] = useState<string>("all");
  const stations = region === "all" ? bluesRadioStations : bluesRadioStations.filter((s) => s.region === region);

  return (
    <PageShell>
      <PageHero eyebrow={t.pages.radio.eyebrow} title={t.pages.radio.title} lead={t.pages.radio.lead} img={IMG.microphone} />

      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="font-display text-2xl mb-2 inline-flex items-center gap-2">
          <RadioIcon className="size-5 text-gold" />
          {tr(lang, { no: "Bluesprogrammer & stasjoner", en: "Blues programs & stations", pl: "Programy i stacje bluesowe", sv: "Bluesprogram & stationer", de: "Blues-Programme & Sender" })}
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          {tr(lang, {
            no: `${bluesRadioStations.length} kuraterte bluesprogrammer fra hele verden.`,
            en: `${bluesRadioStations.length} curated blues programs from around the world.`,
            sv: `${bluesRadioStations.length} kurerade bluesprogram från hela världen.`,
            de: `${bluesRadioStations.length} kuratierte Blues-Programme aus aller Welt.`,
            pl: `${bluesRadioStations.length} wyselekcjonowanych programów bluesowych z całego świata.`,
          })}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {REGIONS.map((r) => (
            <button key={r.id} onClick={() => setRegion(r.id)} className={`px-4 py-1.5 rounded-full text-sm transition ${region === r.id ? "bg-gold text-primary-foreground" : "bg-card border border-border hover:border-gold/50"}`}>
              {tr(lang, r.labels)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {stations.map((s) => (
            <article key={s.id} className="bg-card/60 border border-border rounded-xl p-5 hover:border-gold/40 transition">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] text-gold uppercase mb-2">
                <MapPin className="size-3" /> {s.country[lang]}
              </div>
              <h3 className="font-display text-lg mb-2 leading-tight">{s.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.description[lang]}</p>
              <div className="flex flex-wrap gap-3 text-xs">
                <a href={s.listenUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold hover:underline">
                  <Play className="size-3" /> {tr(lang, { no: "Lytt", en: "Listen", pl: "Słuchaj", sv: "Lyssna", de: "Hören" })} {s.listenNote && <span className="text-muted-foreground">({s.listenNote})</span>}
                </a>
                <a href={s.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted-foreground hover:text-gold">
                  {tr(lang, { no: "Nettside", en: "Website", pl: "Strona internetowa", sv: "Webbplats", de: "Webseite" })} <ExternalLink className="size-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
