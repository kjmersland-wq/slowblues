import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { FESTIVALS } from "@/data/blues";
import { IMG } from "@/data/images";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { PAGE_SEO, pageHead } from "@/lib/pageSeo";
import { countryIn, festivalPath, festivalWhen, hasUpcomingDates } from "@/lib/festivalText";
import { ArrowRight, MapPin, Calendar } from "lucide-react";

export const Route = createFileRoute("/festivals/")({
  component: FestivalsPage,
  head: () => festivalsHead("en"),
});

export function festivalsHead(locale: ArtistLocale) {
  const url = `https://www.slow-blues.com${localizedPath("/festivals", locale)}`;
  const base = pageHead("/festivals", locale);
  return {
    ...base,
    scripts: [
      ...base.scripts,
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${url}#list`,
          name: PAGE_SEO["/festivals"].text[locale].title,
          url,
          numberOfItems: FESTIVALS.length,
          itemListElement: FESTIVALS.map((f, i) => {
            const pageUrl = f.slug ? `https://www.slow-blues.com${festivalPath(f.slug, locale)}` : f.url;
            const listItem = { "@type": "ListItem", position: i + 1 };
            // Google rejects events without a start date, so undated festivals are plain list entries.
            if (!hasUpcomingDates(f)) return { ...listItem, name: f.name, url: pageUrl };
            return {
              ...listItem,
              item: {
                "@type": "MusicFestival",
                name: f.name,
                url: pageUrl,
                startDate: f.start,
                endDate: f.end,
                location: { "@type": "Place", name: `${f.city}, ${f.country.replace(/^\S+\s/, "")}` },
              },
            };
          }),
        }),
      },
    ],
  };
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
          <Link to={localizedPath("/learn/play", lang) as any} className="text-gold hover:underline font-medium">
            {tr(lang, { no: "Prøv gitar eller munnspill fra bunnen av", en: "Try guitar or harmonica from scratch", sv: "Prova gitarr eller munspel från grunden", de: "Probier Gitarre oder Mundharmonika von Grund auf", pl: "Spróbuj gitary lub harmonijki od podstaw" })}
          </Link>
        </p>
        <p className="text-center text-sm text-muted-foreground mb-8">
          {tr(lang, {
            no: "Lager du festival selv? ",
            en: "Do you run a festival yourself? ",
            sv: "Ordnar du själv en festival? ",
            de: "Machst du selbst ein Festival? ",
            pl: "Organizujesz własny festiwal? ",
          })}
          <a href={localizedPath("/concerts/submit", lang)!} className="text-gold hover:underline font-medium">
            {tr(lang, { no: "Send den inn til konsertlisten", en: "Submit it to the concert list", sv: "Skicka in den till konsertlistan", de: "Trag es in die Konzertliste ein", pl: "Zgłoś go do listy koncertów" })}
          </a>
        </p>
        <div className="space-y-3">
          {FESTIVALS.map((f) => {
            const className = `block bg-card/60 border border-border rounded-lg p-5 transition ${f.slug ? "group hover:border-gold/60" : ""}`;
            const content = (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-display text-xl">{f.name}</div>
                  <div className="text-sm text-muted-foreground mt-1 flex items-center gap-4 flex-wrap">
                    <span className="inline-flex items-center gap-1"><MapPin className="size-3.5 text-gold" /> {f.city}</span>
                    <span className="inline-flex items-center gap-1"><Calendar className="size-3.5 text-gold" /> {festivalWhen(f, lang)}</span>
                    <span>{countryIn(f.country, lang)}</span>
                  </div>
                </div>
                {f.slug && (
                  <span className="text-gold text-sm inline-flex items-center gap-1">{tr(lang, { no: "Les mer", en: "Read more", sv: "Läs mer", de: "Mehr lesen", pl: "Czytaj więcej" })} <ArrowRight className="size-3.5" /></span>
                )}
              </div>
            );
            return f.slug
              ? <Link key={f.name} to={festivalPath(f.slug, lang) as any} className={className}>{content}</Link>
              : <div key={f.name} className={className}>{content}</div>;
          })}
        </div>
      </section>
    </PageShell>
  );
}
