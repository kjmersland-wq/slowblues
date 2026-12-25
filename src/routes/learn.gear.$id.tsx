import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ExternalLink, ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { useReadersTitle } from "@/i18n/useReadersTitle";
import { FOUNDERS } from "@/data/gearFounders";

const SITE = "https://www.slow-blues.com";

export const Route = createFileRoute("/learn/gear/$id")({
  loader: ({ params }) => {
    const f = FOUNDERS[params.id];
    if (!f) throw notFound();
    return { founder: f, id: params.id };
  },
  head: ({ loaderData }) => {
    const f = loaderData?.founder;
    const title = f ? `${f.name} — ${f.title.en} | SlowBlues` : "Founder | SlowBlues";
    const desc = f ? f.lede.en : "";
    if (!f || !loaderData) {
      return {
        meta: [{ title }, { name: "description", content: desc }],
      };
    }
    const canonical = `${SITE}/learn/gear/${loaderData.id}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: canonical },
        { property: "og:type", content: "profile" },
        ...(f.image ? [{ property: "og:image", content: f.image }] : []),
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": canonical,
            name: f.name,
            url: canonical,
            ...(f.image ? { image: f.image } : {}),
            ...(f.birthplace ? { birthPlace: typeof f.birthplace === "string" ? f.birthplace : f.birthplace.en } : {}),
            description: f.lede.en,
            jobTitle: f.title.en,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Gear", item: `${SITE}/learn/gear` },
              { "@type": "ListItem", position: 3, name: f.name, item: canonical },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => {
    const { lang } = useI18n();
    return (
      <PageShell>
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-4xl text-gold mb-4">404</h1>
          <Link to="/learn/gear" className="text-gold hover:underline">
            ← {tr(lang, { no: "Tilbake til utstyr", en: "Back to gear", sv: "Tillbaka till utrustning", de: "Zurück zum Equipment", pl: "Powrót do sprzętu" })}
          </Link>
        </div>
      </PageShell>
    );
  },
  errorComponent: ({ error }) => (
    <PageShell>
      <div className="max-w-3xl mx-auto px-6 py-24 text-center text-muted-foreground">{String(error)}</div>
    </PageShell>
  ),
  component: FounderPage,
});

function FounderPage() {
  const { founder } = Route.useLoaderData();
  const { lang } = useI18n();
  const f = founder;
  useReadersTitle(`${f.name} — ${tr(lang, f.title)}`);

  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-5 py-12">
        <Link
          to="/learn/gear"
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
              <li key={i} className="border-l-2 border-gold/50 pl-4 text-foreground/85 leading-relaxed">{a}</li>
            ))}
          </ul>
        </section>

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

        <div className="mt-16 border-t border-border pt-8 flex justify-between text-sm">
          <Link to="/learn/gear" className="text-muted-foreground hover:text-gold transition">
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
