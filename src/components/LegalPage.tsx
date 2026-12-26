import { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { MessageSquare } from "lucide-react";
import { useI18n, tr } from "@/i18n";
import { PUBLISHER, publisherAddress } from "@/lib/publisher";

export function LegalPage({
  eyebrow,
  title,
  lead,
  updated,
  children,
  hideMerchCta = true,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  updated?: string;
  children: ReactNode;
  /** Legal pages hide the merch CTA by default; accessibility.tsx opts back in. */
  hideMerchCta?: boolean;
}) {
  const { lang } = useI18n();
  return (
    <PageShell hideMerchCta={hideMerchCta}>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <article className="max-w-3xl mx-auto px-6 py-12">
        {updated && (
          <p className="text-xs uppercase tracking-[0.25em] text-gold/80 mb-6">
            {tr(lang, { no: "Sist oppdatert", en: "Last updated", sv: "Senast uppdaterad", de: "Zuletzt aktualisiert", pl: "Ostatnia aktualizacja" })}: {updated}
          </p>
        )}
        <div className="space-y-8 text-foreground/85 leading-relaxed">{children}</div>

        <aside className="mt-14 border-t border-border pt-8 text-sm">
          <p className="text-muted-foreground mb-3">
            {tr(lang, { no: "Utgiver", en: "Publisher", sv: "Utgivare", de: "Herausgeber", pl: "Wydawca" })}:{" "}
            <span className="text-foreground/90">{PUBLISHER.name}</span> ·{" "}
            {publisherAddress(lang).join(", ")} ·{" "}
            {tr(lang, { no: "Ansvarlig redaktør", en: "Editor in charge", sv: "Ansvarig utgivare", de: "Verantwortlicher Redakteur", pl: "Redaktor odpowiedzialny" })}: {PUBLISHER.editor} ·{" "}
            {tr(lang, { no: "Support", en: "Support", sv: "Support", de: "Support", pl: "Wsparcie" })}:{" "}
            <a href={`mailto:${PUBLISHER.email}`} className="text-foreground/90 hover:text-gold">{PUBLISHER.email}</a>
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gold/40 text-gold hover:bg-gold hover:text-primary-foreground transition text-xs font-medium tracking-wide"
          >
            <MessageSquare className="size-3.5" aria-hidden="true" />
            {tr(lang, {
              no: "Spørsmål? Bruk kontaktskjemaet",
              en: "Questions? Use the contact form",
              sv: "Frågor? Använd kontaktformuläret",
              de: "Fragen? Nutzen Sie das Kontaktformular",
              pl: "Pytania? Skorzystaj z formularza kontaktowego",
            })}
          </Link>
        </aside>
      </article>
    </PageShell>
  );
}

export function Section({ heading, id, children }: { heading: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={id && "scroll-mt-24"}>
      <h2 className="font-display text-2xl text-gold mb-3">{heading}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
