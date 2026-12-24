import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { FESTIVALS } from "@/data/blues";
import { IMG } from "@/data/images";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { PAGE_SEO, pageHead } from "@/lib/pageSeo";
import { ExternalLink, MapPin, Calendar } from "lucide-react";

export const Route = createFileRoute("/festivals")({
  component: FestivalsPage,
  head: () => festivalsHead("en"),
});

export function festivalsHead(locale: ArtistLocale) {
  const url = `https://www.slow-blues.com${localizedPath("/festivals", locale)}`;
  return {
    ...pageHead("/festivals", locale),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${url}#list`,
          name: PAGE_SEO["/festivals"].text[locale].title,
          url,
          numberOfItems: FESTIVALS.length,
          itemListElement: FESTIVALS.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "MusicFestival",
              name: f.name,
              url: f.url,
              location: { "@type": "Place", name: `${f.city}, ${f.country.replace(/^\S+\s/, "")}` },
            },
          })),
        }),
      },
    ],
  };
}

/** "🇳🇴 Norway" and "August" in the reader's language. */
const COUNTRIES: Record<string, Record<ArtistLocale, string>> = {
  Norway: { no: "Norge", en: "Norway", sv: "Norge", de: "Norwegen", pl: "Norwegia" },
  USA: { no: "USA", en: "USA", sv: "USA", de: "USA", pl: "USA" },
  France: { no: "Frankrike", en: "France", sv: "Frankrike", de: "Frankreich", pl: "Francja" },
  Netherlands: { no: "Nederland", en: "Netherlands", sv: "Nederländerna", de: "Niederlande", pl: "Holandia" },
  Europe: { no: "Europa", en: "Europe", sv: "Europa", de: "Europa", pl: "Europa" },
};

function countryIn(country: string, lang: ArtistLocale): string {
  const [flag, name] = country.split(" ");
  return `${flag} ${COUNTRIES[name]?.[lang] ?? name}`;
}

const DATE_LOCALE: Record<ArtistLocale, string> = { no: "nb-NO", en: "en-GB", sv: "sv-SE", de: "de-DE", pl: "pl-PL" };

function monthIn(month: string, lang: ArtistLocale): string {
  const name = new Intl.DateTimeFormat(DATE_LOCALE[lang], { month: "long", timeZone: "UTC" }).format(new Date(`${month} 15, 2026 12:00 UTC`));
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function FestivalsPage() {
  const { t, lang } = useI18n();
  return (
    <PageShell>
      <PageHero eyebrow={t.pages.festivals.eyebrow} title={t.pages.festivals.title} lead={t.pages.festivals.lead} img={IMG.crowd} />
      <section className="max-w-5xl mx-auto px-6 py-12">
        <p className="text-center text-sm text-muted-foreground mb-8">
          {tr(lang, {
            no: "Vil du heller lage lyden selv enn å bare høre den på festival? ",
            en: "Would rather make that sound yourself than just hear it at a festival? ",
            sv: "Vill du hellre skapa ljudet själv än bara höra det på festival? ",
            de: "Willst du den Sound lieber selbst machen, statt ihn nur auf einem Festival zu hören? ",
            pl: "Wolisz sam/a tworzyć to brzmienie zamiast tylko słuchać go na festiwalu? ",
          })}
          <Link to="/learn/play" className="text-gold hover:underline font-medium">
            {tr(lang, { no: "Prøv gitar eller munnspill fra bunnen av", en: "Try guitar or harmonica from scratch", sv: "Prova gitarr eller munspel från grunden", de: "Probier Gitarre oder Mundharmonika von Grund auf", pl: "Spróbuj gitary lub harmonijki od podstaw" })}
          </Link>
        </p>
        <div className="space-y-3">
          {FESTIVALS.map((f) => {
            const Card = f.url ? "a" : "div";
            const cardProps = f.url ? { href: f.url, target: "_blank", rel: "noopener" } : {};
            return (
              <Card key={f.name} {...cardProps} className={`block bg-card/60 border border-border rounded-lg p-5 transition ${f.url ? "group hover:border-gold/60" : ""}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-display text-xl">{f.name}</div>
                    <div className="text-sm text-muted-foreground mt-1 flex items-center gap-4 flex-wrap">
                      <span className="inline-flex items-center gap-1"><MapPin className="size-3.5 text-gold" /> {f.city}</span>
                      <span className="inline-flex items-center gap-1"><Calendar className="size-3.5 text-gold" /> {monthIn(f.month, lang)}</span>
                      <span>{countryIn(f.country, lang)}</span>
                    </div>
                  </div>
                  {f.url && (
                    <span className="text-gold text-sm inline-flex items-center gap-1">{tr(lang, { no: "Nettside", en: "Website", sv: "Webbplats", de: "Website", pl: "Strona internetowa" })} <ExternalLink className="size-3.5" /></span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
