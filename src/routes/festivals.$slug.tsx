import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { firstFittingTitle } from "@/lib/seoText";
import { Calendar, ExternalLink, MapPin } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { FESTIVALS, type Festival } from "@/data/blues";
import { FESTIVAL_PAGES, type FestivalPage as FestivalText } from "@/data/festivalPages";
import { tr, useI18n } from "@/i18n";
import { countryIn, festivalPath, festivalWhen, hasUpcomingDates } from "@/lib/festivalText";
import { artistDetailPath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead } from "@/lib/pageSeo";

export const Route = createFileRoute("/festivals/$slug")({
  beforeLoad: ({ params }) => {
    if (!findFestival(params.slug)) throw notFound();
  },
  component: () => <FestivalPage slug={Route.useParams().slug} />,
  head: ({ params }) => festivalHead(params.slug, "en"),
});

export function findFestival(slug: string): (Festival & FestivalText) | undefined {
  const festival = FESTIVALS.find((f) => f.slug === slug);
  const page = FESTIVAL_PAGES.find((p) => p.slug === slug);
  return festival && page && { ...festival, ...page };
}

export function festivalHead(slug: string, locale: ArtistLocale) {
  const f = findFestival(slug);
  if (!f) return { meta: [{ title: "SlowBlues" }] };
  const dated = hasUpcomingDates(f);
  const place = f.name.includes(f.city.split(",")[0]) ? f.name : `${f.name}, ${f.city}`;
  const info = tr(locale, { no: "dato og info", en: "Dates and Info", sv: "datum och info", de: "Termin und Infos", pl: "termin i informacje" });
  const title = dated ? `${f.name}, ${festivalWhen(f, locale)}` : firstFittingTitle(`${place}: ${info} — SlowBlues`, `${place}: ${info}`, `${f.name}: ${info}`);
  const url = `https://www.slow-blues.com${festivalPath(slug, locale)}`;
  const crumbs = breadcrumbs(
    locale,
    { name: tr(locale, { no: "Festivaler", en: "Festivals", sv: "Festivaler", de: "Festivals", pl: "Festiwale" }), path: localizedPath("/festivals", locale)! },
    { name: f.name, path: festivalPath(slug, locale) },
  );
  const festival = {
    "@context": "https://schema.org",
    "@type": "MusicFestival",
    "@id": `${url}#festival`,
    name: f.name,
    description: f.text[locale][0],
    url: f.url,
    image: f.image,
    ...(dated ? { startDate: f.start, endDate: f.end, eventStatus: "https://schema.org/EventScheduled" } : {}),
    location: { "@type": "Place", name: f.city, address: { "@type": "PostalAddress", addressLocality: f.city, addressCountry: f.country.split(" ")[1] } },
  };
  return {
    ...localizedHead({ path: `/festivals/${slug}`, locale, title: dated ? `${title} — SlowBlues` : title, description: f.text[locale][0], image: f.image, type: "article" }),
    // Google rejects events without a start date, so festivals get markup only once dates are announced.
    scripts: [...(dated ? [festival] : []), crumbs].map((data) => ({ type: "application/ld+json", children: JSON.stringify(data) })),
  };
}

export function FestivalPage({ slug }: { slug: string }) {
  const { t, lang } = useI18n();
  const f = findFestival(slug)!;
  const [lead, ...paragraphs] = f.text[lang];
  return (
    <PageShell>
      <PageHero eyebrow={t.pages.festivals.title} title={f.name} lead={lead} img={f.image} />
      <article className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        <div className="bg-card/60 border border-border rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl inline-flex items-center gap-2"><Calendar className="size-5 text-gold" /> {festivalWhen(f, lang)}</div>
            <div className="text-sm text-muted-foreground mt-1 flex items-center gap-4 flex-wrap">
              <span className="inline-flex items-center gap-1"><MapPin className="size-3.5 text-gold" /> {f.city}</span>
              <span>{countryIn(f.country, lang)}</span>
            </div>
            {!hasUpcomingDates(f) && (
              <p className="text-sm text-muted-foreground mt-2">
                {tr(lang, {
                  no: "Vi har ikke funnet neste dato hos arrangøren ennå. Sjekk nettsiden deres før du bestiller reise.",
                  en: "We have not found the next dates from the organiser yet. Check their website before you book a trip.",
                  sv: "Vi har inte hittat nästa datum hos arrangören ännu. Kolla deras webbplats innan du bokar resan.",
                  de: "Den nächsten Termin haben wir beim Veranstalter noch nicht gefunden. Schau auf seine Website, bevor du die Reise buchst.",
                  pl: "Nie znaleźliśmy jeszcze u organizatora kolejnego terminu. Zajrzyj na jego stronę, zanim zarezerwujesz podróż.",
                })}
              </p>
            )}
          </div>
          <a href={f.url} target="_blank" rel="noopener" className="text-gold text-sm inline-flex items-center gap-1 hover:underline">
            {tr(lang, { no: "Festivalens nettside", en: "Festival website", sv: "Festivalens webbplats", de: "Website des Festivals", pl: "Strona festiwalu" })} <ExternalLink className="size-3.5" />
          </a>
        </div>

        <div className="space-y-5 text-foreground/85 leading-relaxed">
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>

        {f.artists && (
          <section>
            <h2 className="font-display text-2xl mb-3">{tr(lang, { no: "Møt artistene", en: "Meet the artists", sv: "Möt artisterna", de: "Die Künstler", pl: "Poznaj artystów" })}</h2>
            <ul className="flex flex-wrap gap-2 text-sm">
              {f.artists.map((a) => (
                <li key={a.slug}>
                  <Link to={artistDetailPath(lang, a.slug) as any} className="inline-block px-3 py-1.5 rounded-full border border-border hover:border-gold hover:text-gold transition">{a.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav aria-labelledby="more-festivals">
          <h2 id="more-festivals" className="font-display text-2xl mb-3">{tr(lang, { no: "Flere festivaler", en: "More festivals", sv: "Fler festivaler", de: "Weitere Festivals", pl: "Więcej festiwali" })}</h2>
          <ul className="space-y-1.5 text-sm">
            {FESTIVALS.filter((o) => o.slug && o.slug !== slug).map((o) => (
              <li key={o.slug}>
                <Link to={festivalPath(o.slug!, lang) as any} className="text-gold hover:underline">{o.name}</Link>
                <span className="text-muted-foreground"> · {festivalWhen(o, lang)}</span>
              </li>
            ))}
          </ul>
        </nav>

        <footer className="border-t border-border pt-6 text-xs text-muted-foreground">
          {tr(lang, { no: "Kilder", en: "Sources", sv: "Källor", de: "Quellen", pl: "Źródła" })}:{" "}
          {f.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && " · "}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline underline-offset-2">{s.name}</a>
            </span>
          ))}
        </footer>
      </article>
    </PageShell>
  );
}
