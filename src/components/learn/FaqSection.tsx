import { GuideText, plainText } from "@/components/learn/GuideText";
import type { ArtistLocale } from "@/lib/locale";

const HEADING: Record<ArtistLocale, string> = {
  en: "Questions people ask",
  no: "Spørsmål folk stiller",
  sv: "Frågor folk ställer",
  de: "Was oft gefragt wird",
  pl: "O co ludzie pytają",
};

/** Questions and answers, with the matching FAQPage data. Use it once per page. */
export function FaqSection({ faq, from, locale }: { faq: { q: string; a: string }[]; from: string; locale: ArtistLocale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
  };
  return (
    <section id="faq" className="scroll-mt-24">
      <h2 className="font-display text-3xl mb-4">{HEADING[locale]}</h2>
      <dl className="space-y-5">
        {faq.map((f) => (
          <div key={f.q}>
            <dt className="font-display text-xl mb-1">{f.q}</dt>
            <dd className="text-foreground/85 leading-relaxed"><GuideText text={f.a} from={from} /></dd>
          </div>
        ))}
      </dl>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
    </section>
  );
}
