import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { GUIDES } from "@/data/guides";
import { IMG } from "@/data/images";
import { tr, useI18n } from "@/i18n";
import { guidePath, guidesHead } from "@/lib/guideSeo";
import { GUIDES_LABEL } from "@/lib/guidesLabel";

export const Route = createFileRoute("/guides/")({
  component: GuidesPage,
  head: () => guidesHead("en"),
});

export function GuidesPage() {
  const { t, lang } = useI18n();
  return (
    <PageShell>
      <PageHero
        eyebrow={t.nav.learn}
        title={GUIDES_LABEL[lang]}
        lead={tr(lang, {
          no: "Korte svar på det folk lurer på om bluesen, med opptak du kan høre med en gang.",
          en: "Short answers to what people wonder about the blues, with recordings you can hear right away.",
          sv: "Korta svar på det folk undrar om bluesen, med inspelningar du kan höra direkt.",
          de: "Kurze Antworten auf Fragen rund um den Blues, mit Aufnahmen, die du gleich hören kannst.",
          pl: "Krótkie odpowiedzi na pytania o bluesa, z nagraniami, których możesz od razu posłuchać.",
        })}
        img={IMG.vinyl}
      />
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-6">
        {GUIDES.map((g) => (
          <Link key={g.slug} to={guidePath(g.slug, lang) as any} className="block bg-card/60 border border-border rounded-xl p-6 hover:border-gold/60 transition">
            <h2 className="font-display text-2xl mb-2">{g.text[lang].title}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{g.text[lang].description}</p>
          </Link>
        ))}
      </section>
    </PageShell>
  );
}
