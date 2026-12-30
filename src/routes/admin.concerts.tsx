import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { PageHero, PageShell } from "@/components/PageShell";
import { formatConcertDays, placeLine } from "@/lib/concerts";
import { REASON_TEXT, isUpcoming } from "@/lib/concertSubmissions";
import { confirmSubmission, listSubmissions, withdrawSubmission, type AdminSubmission } from "@/lib/concertSubmissions.functions";
import { useAuth } from "@/lib/useAuth";

export const Route = createFileRoute("/admin/concerts")({
  component: AdminConcertsPage,
  head: () => ({ meta: [{ title: "Innsendte konserter — SlowBlues" }, { name: "robots", content: "noindex" }] }),
});

const BUTTON = "px-4 py-2 rounded-md border border-border text-sm hover:border-gold disabled:opacity-60";

function AdminConcertsPage() {
  const { isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [rows, setRows] = useState<AdminSubmission[]>();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!loading && !isAdmin) navigate({ to: "/login" });
  }, [loading, isAdmin, navigate]);

  const refresh = useCallback(async () => {
    try {
      setRows(await listSubmissions());
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) void refresh();
  }, [isAdmin, refresh]);

  if (loading || !isAdmin) return null;

  const run = async (action: typeof confirmSubmission | typeof withdrawSubmission, row: AdminSubmission) => {
    setBusy(true);
    try {
      await action({ data: { token: row.editor_token } });
      await refresh();
    } catch {
      setFailed(true);
    }
    setBusy(false);
  };

  const waiting = rows?.filter((r) => r.status === "pending") ?? [];
  const live = rows?.filter((r) => r.status === "published") ?? [];

  const card = (r: AdminSubmission) => (
    <li key={r.id} className="border border-border rounded-xl bg-card/60 p-5 space-y-2 text-sm">
      <h3 className="font-display text-xl text-gold">{r.title}</h3>
      {r.status === "pending" && r.reason && <p className="font-medium">{REASON_TEXT[r.reason]}</p>}
      <p>{[r.artist_name, formatConcertDays(r, "no"), r.start_time && `kl. ${r.start_time}`].filter(Boolean).join(" · ")}</p>
      <p>{placeLine(r, "no", true)}</p>
      <p className="break-all">
        <a href={r.source_url} target="_blank" rel="noopener noreferrer nofollow" className="text-gold underline underline-offset-4">
          {r.source_url}
        </a>
      </p>
      {r.ticket_url && <p className="break-all">Billetter: {r.ticket_url}</p>}
      {r.note && <p className="whitespace-pre-line border-l-2 border-gold/50 pl-3">{r.note}</p>}
      <p className="text-muted-foreground">
        Sendt inn av {r.contact_name},{" "}
        <a href={`mailto:${r.contact_email}?subject=${encodeURIComponent(r.title)}`} className="underline underline-offset-4">
          {r.contact_email}
        </a>
      </p>
      <div className="flex flex-wrap gap-2 pt-1">
        {r.status === "pending" ? (
          <>
            {isUpcoming(r) && (
              <button disabled={busy} onClick={() => void run(confirmSubmission, r)} className="px-4 py-2 rounded-md bg-gold text-primary-foreground text-sm font-medium disabled:opacity-60">
                Godkjenn og legg ut
              </button>
            )}
            <button disabled={busy} onClick={() => void run(withdrawSubmission, r)} className={BUTTON}>
              Avvis
            </button>
          </>
        ) : (
          <>
            <a href={`/concerts/${r.slug}`} target="_blank" rel="noopener" className={BUTTON}>
              Se konserten
            </a>
            <button disabled={busy} onClick={() => void run(withdrawSubmission, r)} className={BUTTON}>
              Fjern fra siden
            </button>
          </>
        )}
      </div>
    </li>
  );

  return (
    <PageShell hideMerchCta>
      <PageHero eyebrow="Admin" title="Innsendte konserter" lead="Konserter som er bekreftet på e-post, legges ut av seg selv. Bare de som ser uvanlige ut, venter på deg her." />
      <section className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        {failed && <p role="alert" className="text-destructive">Noe gikk galt. Last inn siden på nytt og prøv igjen.</p>}
        <div>
          <h2 className="font-display text-2xl mb-4">Venter på deg ({waiting.length})</h2>
          {waiting.length ? <ul className="space-y-4">{waiting.map(card)}</ul> : <p className="text-muted-foreground">{rows ? "Ingenting venter på deg." : "Henter …"}</p>}
        </div>
        <div>
          <h2 className="font-display text-2xl mb-4">Ligger ute ({live.length})</h2>
          {live.length ? <ul className="space-y-4">{live.map(card)}</ul> : <p className="text-muted-foreground">{rows ? "Ingen innsendte konserter ligger ute." : "Henter …"}</p>}
        </div>
      </section>
    </PageShell>
  );
}
