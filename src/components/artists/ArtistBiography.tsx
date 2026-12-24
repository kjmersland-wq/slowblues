import type { ReactNode } from "react";
import type { ProfileLabels } from "@/components/artists/profileLabels";
import type { PressQuote } from "@/lib/artists";
import type { BioChapter } from "@/lib/bioChapters";

export type BioLink = { id: string; label: string };

/**
 * The life story in chapters, with the bare facts and a table of contents beside it. On a
 * phone the facts come first and the contents are left out: the headings are close enough.
 */
export function ArtistBiography({
  chapters,
  facts,
  factsNote,
  more,
  quote,
  t,
  children,
}: {
  chapters: BioChapter[];
  facts: Array<{ label: string; value: string }>;
  factsNote?: string;
  /** what follows the chapters in this section, for the table of contents */
  more: BioLink[];
  /** set between two chapters */
  quote?: PressQuote;
  t: ProfileLabels;
  children?: ReactNode;
}) {
  const contents: BioLink[] = [
    ...chapters.flatMap((c) => (c.title ? [{ id: c.id, label: c.title }] : [])),
    ...more,
  ];
  const showContents = contents.length > 1;
  const showFacts = facts.length > 0 || !!factsNote;
  const quoteAfter = Math.floor((chapters.length - 1) / 2);

  return (
    <div
      className={
        showContents || showFacts
          ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14"
          : undefined
      }
    >
      {(showContents || showFacts) && (
        <aside className="lg:order-2">
          <div className="space-y-5 lg:sticky lg:top-36">
            {showFacts && (
              <div className="rounded-xl border border-border bg-card/60 p-5">
                <dl className="space-y-3 text-sm">
                  {facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-xs text-muted-foreground">{f.label}</dt>
                      <dd className="mt-0.5 leading-snug">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                {factsNote && (
                  <p
                    className={`text-xs leading-relaxed text-muted-foreground ${facts.length > 0 ? "mt-4 border-t border-border pt-3" : ""}`}
                  >
                    {factsNote}
                  </p>
                )}
              </div>
            )}
            {showContents && (
              <nav
                aria-label={t.chapters}
                className="hidden border-l border-border pl-5 text-sm lg:block"
              >
                <p className="mb-3 font-semibold">{t.chapters}</p>
                <ol className="space-y-2">
                  {contents.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className="text-muted-foreground transition hover:text-gold"
                      >
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
        </aside>
      )}

      <div className="min-w-0 max-w-[43rem] text-[17px] leading-[1.75] text-foreground/90">
        {chapters.map((c, i) => (
          <div key={c.id} id={c.id} className={`scroll-mt-36 ${i > 0 ? "mt-12" : ""}`}>
            {c.title && <ChapterTitle>{c.title}</ChapterTitle>}
            <div className="space-y-5">
              {c.paragraphs.map((p, j) => (
                <p
                  key={j}
                  className={
                    i === 0 && j === 0 && !c.title && chapters.length > 1
                      ? "text-lg leading-[1.7] text-foreground sm:text-xl sm:leading-[1.65]"
                      : undefined
                  }
                >
                  {p}
                </p>
              ))}
            </div>
            {quote && i === quoteAfter && <PullQuote quote={quote} />}
          </div>
        ))}
        {children}
      </div>
    </div>
  );
}

export function ChapterTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-4 font-display text-xl text-gold sm:text-2xl">
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-gold/20" />
    </h3>
  );
}

function PullQuote({ quote }: { quote: PressQuote }) {
  const source =
    quote.source_title && quote.source_title !== quote.author ? quote.source_title : null;
  return (
    <figure className="mt-10 border-l-2 border-gold pl-6">
      <blockquote className="font-display text-xl italic leading-snug text-foreground sm:text-2xl">
        “{quote.quote}”
      </blockquote>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        {[quote.author, quote.role, quote.year].filter(Boolean).join(" · ")}
        {source && (
          <>
            {" — "}
            {quote.source_url ? (
              <a
                href={quote.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline-offset-4 hover:underline"
              >
                {source}
              </a>
            ) : (
              source
            )}
          </>
        )}
      </figcaption>
    </figure>
  );
}
