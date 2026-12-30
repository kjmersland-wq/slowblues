import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDB } from "@/integrations/d1/client";
import { requireAdmin } from "@/lib/adminAuth.server";
import { listUpcomingConcerts } from "@/lib/concerts.functions";
import { concertPath } from "@/lib/concerts";
import {
  findSubmission,
  insertSubmission,
  mailEditor,
  mailSender,
  oddSubmission,
  prepareSubmissions,
  publishSubmission,
  takeDownSubmission,
} from "@/lib/concertSubmissions.server";
import { isUpcoming, sameEvent, submissionSchema, type SubmissionRow, type SubmissionStatus } from "@/lib/concertSubmissions";

const MIN_MS_ON_PAGE = 3000;
// Each submission sends an email, so there is a ceiling for one address and for all.
const MAX_PER_SENDER_A_DAY = 20;
const MAX_A_DAY = 150;

type SubmitResult =
  | { ok: true; next: "email" | "editor" }
  | { ok: false; reason: "duplicate"; title: string; path: string }
  | { ok: false; reason: "too_many" };

export const submitConcert = createServerFn({ method: "POST" })
  .inputValidator((d) => submissionSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    // Robots get the same answer as everyone else.
    if (data.website.trim() || data.elapsed_ms < MIN_MS_ON_PAGE) return { ok: true, next: "email" };

    if (!data.confirmed) {
      const { concerts } = await listUpcomingConcerts();
      const match = concerts.find((c) => sameEvent(data, c));
      if (match) return { ok: false, reason: "duplicate", title: match.title, path: concertPath(match, data.locale) };
    }

    const db = getDB();
    await prepareSubmissions(db);
    const recent = await db
      .prepare(
        "SELECT COUNT(*) AS total, SUM(CASE WHEN lower(contact_email) = lower(?) THEN 1 ELSE 0 END) AS mine FROM concert_submissions WHERE created_at > datetime('now', '-1 day')",
      )
      .bind(data.contact_email)
      .first<{ total: number; mine: number | null }>();
    if ((recent?.total ?? 0) >= MAX_A_DAY || (recent?.mine ?? 0) >= MAX_PER_SENDER_A_DAY) return { ok: false, reason: "too_many" };

    const row = await insertSubmission(db, data);
    if (await mailSender(row)) return { ok: true, next: "email" };

    // Without the confirmation email nobody could publish it, so the editor gets it instead.
    await db.prepare("UPDATE concert_submissions SET status = 'pending', reason = 'no_email' WHERE id = ?").bind(row.id).run();
    await mailEditor({ ...row, status: "pending", reason: "no_email" });
    return { ok: true, next: "editor" };
  });

const token = z.object({ token: z.string().uuid() });

export type ManagedSubmission = Pick<
  SubmissionRow,
  "status" | "slug" | "title" | "artist_name" | "event_type" | "organiser" | "venue" | "city" | "country" | "event_date" | "end_date" | "start_time"
> & { editor: boolean; over: boolean };

/** What the page behind the link in an email shows. The sender's name and email are left out. */
function managed(row: SubmissionRow, editor: boolean): ManagedSubmission {
  const { status, slug, title, artist_name, event_type, organiser, venue, city, country, event_date, end_date, start_time } = row;
  return { status, slug, title, artist_name, event_type, organiser, venue, city, country, event_date, end_date, start_time, editor, over: !isUpcoming(row) };
}

export const getSubmission = createServerFn({ method: "POST" })
  .inputValidator((d) => token.parse(d))
  .handler(async ({ data }): Promise<ManagedSubmission | null> => {
    const found = await findSubmission(getDB(), data.token);
    return found && managed(found.row, found.editor);
  });

/** The sender confirms, or the editor approves. Runs from a button, since mail programs open links by themselves. */
export const confirmSubmission = createServerFn({ method: "POST" })
  .inputValidator((d) => token.parse(d))
  .handler(async ({ data }): Promise<ManagedSubmission | null> => {
    const db = getDB();
    const found = await findSubmission(db, data.token);
    if (!found) return null;
    const { row, editor } = found;
    const mayPublish = row.status === "unconfirmed" || (editor && row.status === "pending");
    if (!mayPublish || !isUpcoming(row)) return managed(row, editor);

    const reason = editor ? null : await oddSubmission(db, row);
    if (reason) {
      const { meta } = await db
        .prepare("UPDATE concert_submissions SET status = 'pending', reason = ? WHERE id = ? AND status = 'unconfirmed'")
        .bind(reason, row.id)
        .run();
      const pending: SubmissionRow = { ...row, status: "pending", reason };
      if (meta.changes) await mailEditor(pending);
      return managed(pending, editor);
    }
    const slug = await publishSubmission(db, row);
    const published: SubmissionRow = { ...row, status: "published", slug };
    if (!editor) await mailEditor(published);
    return managed(published, editor);
  });

export const withdrawSubmission = createServerFn({ method: "POST" })
  .inputValidator((d) => token.parse(d))
  .handler(async ({ data }): Promise<ManagedSubmission | null> => {
    const db = getDB();
    const found = await findSubmission(db, data.token);
    if (!found) return null;
    const { row, editor } = found;
    if (row.status === "rejected" || row.status === "withdrawn") return managed(row, editor);
    const status: SubmissionStatus = editor ? "rejected" : "withdrawn";
    await takeDownSubmission(db, row.id, status);
    return managed({ ...row, status }, editor);
  });

export type AdminSubmission = Omit<SubmissionRow, "sender_token">;

export const listSubmissions = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(async (): Promise<AdminSubmission[]> => {
    const db = getDB();
    await prepareSubmissions(db);
    const { results } = await db
      .prepare("SELECT * FROM concert_submissions WHERE status IN ('pending', 'published') ORDER BY event_date, created_at")
      .all<SubmissionRow>();
    return results.map(({ sender_token: _, ...row }) => row);
  });
