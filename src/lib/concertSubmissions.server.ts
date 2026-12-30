import type { z } from "zod";
import type { getDB } from "@/integrations/d1/client";
import createTable from "../../migrations/0014_concert_submissions.sql?raw";
import { withListing } from "@/lib/concertListings.server";
import { addDays, formatConcertDays, localNow, placeLine } from "@/lib/concerts";
import { listUpcomingConcerts } from "@/lib/concerts.functions";
import { sendContactEmail, sendPlainEmail } from "@/lib/email.server";
import {
  REASON_TEXT,
  oddText,
  sameEvent,
  submissionSlug,
  type Reason,
  type Sender,
  type SubmissionRow,
  type SubmissionStatus,
  type submissionSchema,
} from "@/lib/concertSubmissions";
import { tr, type Lang } from "@/i18n";

type DB = ReturnType<typeof getDB>;

const KEEP_DAYS_AFTER_EVENT = 30;
const KEEP_UNCONFIRMED_DAYS = 7;
const AUTOMATIC_PER_DAY = 10;

let tableReady: Promise<unknown> | undefined;

/** Creates the table the first time, so nothing has to be run by hand in the database. */
function ensureTable(db: DB): Promise<unknown> {
  tableReady ??= db
    .prepare(createTable)
    .run()
    .catch((e) => {
      tableReady = undefined;
      throw e;
    });
  return tableReady;
}

/** The table, without the submissions that are too old to keep. */
export async function prepareSubmissions(db: DB): Promise<void> {
  await ensureTable(db);
  await db
    .prepare(
      `DELETE FROM concert_submissions
       WHERE COALESCE(end_date, event_date) < ? OR (status = 'unconfirmed' AND created_at < datetime('now', ?))`,
    )
    .bind(addDays(localNow().date, -KEEP_DAYS_AFTER_EVENT), `-${KEEP_UNCONFIRMED_DAYS} days`)
    .run();
}

const COLUMNS = [
  "id",
  "sender_token",
  "editor_token",
  "sender",
  "event_type",
  "title",
  "artist_name",
  "organiser",
  "venue",
  "city",
  "country",
  "event_date",
  "end_date",
  "start_time",
  "ticket_url",
  "ticket_status",
  "source_url",
  "contact_name",
  "contact_email",
  "note",
  "locale",
] as const;

export async function insertSubmission(db: DB, data: z.output<typeof submissionSchema>): Promise<SubmissionRow> {
  const row: SubmissionRow = {
    ...data,
    id: crypto.randomUUID(),
    sender_token: crypto.randomUUID(),
    editor_token: crypto.randomUUID(),
    status: "unconfirmed",
    reason: null,
    slug: null,
    created_at: "",
  };
  await db
    .prepare(`INSERT INTO concert_submissions (${COLUMNS.join(", ")}) VALUES (${COLUMNS.map(() => "?").join(", ")})`)
    .bind(...COLUMNS.map((c) => row[c]))
    .run();
  return row;
}

export async function findSubmission(db: DB, token: string): Promise<{ row: SubmissionRow; editor: boolean } | null> {
  await ensureTable(db);
  const row = await db
    .prepare("SELECT * FROM concert_submissions WHERE sender_token = ? OR editor_token = ?")
    .bind(token, token)
    .first<SubmissionRow>();
  return row && { row, editor: row.editor_token === token };
}

/** Why a confirmed submission should wait for the editor, or null when it can go straight on the site. */
export async function oddSubmission(db: DB, row: SubmissionRow): Promise<Reason | null> {
  const text = oddText(row);
  if (text) return text;
  const { concerts } = await listUpcomingConcerts();
  if (concerts.some((c) => sameEvent(row, c))) return "duplicate";
  const before = await db
    .prepare(
      `SELECT SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected,
              SUM(CASE WHEN status = 'published' AND created_at > datetime('now', '-1 day') THEN 1 ELSE 0 END) AS today
       FROM concert_submissions WHERE lower(contact_email) = lower(?)`,
    )
    .bind(row.contact_email)
    .first<{ rejected: number | null; today: number | null }>();
  if (before?.rejected) return "sender";
  if ((before?.today ?? 0) >= AUTOMATIC_PER_DAY) return "many";
  return null;
}

const concertId = (submissionId: string) => `submission-${submissionId}`;

/** Copies the submission to the concert list and returns the concert's slug. */
export async function publishSubmission(db: DB, row: SubmissionRow): Promise<string> {
  const base = submissionSlug(row);
  let slug = base;
  for (let n = 2; ; n++) {
    const taken = await db.prepare("SELECT 1 AS x FROM concerts WHERE slug = ?").bind(slug).first();
    if (!taken && !withListing(slug, null)) break;
    slug = `${base}-${n}`;
  }
  // Links to the artist's profile when the name is the same.
  const artist = row.artist_name
    ? await db.prepare("SELECT slug FROM artists WHERE lower(name) = lower(?)").bind(row.artist_name).first<{ slug: string }>()
    : null;
  // The id comes from the submission, so two clicks can't publish it twice.
  await db.batch([
    db
      .prepare(
        `INSERT INTO concerts
          (id, slug, title, artist_name, artist_slug, event_type, status, venue, city, country, event_date, end_date,
           ticket_url, organiser, start_time, ticket_status, source_url, published_at)
         VALUES (?, ?, ?, ?, ?, ?, 'published', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
      )
      .bind(
        concertId(row.id),
        slug,
        row.title,
        row.artist_name,
        artist?.slug ?? null,
        row.event_type,
        row.venue,
        row.city,
        row.country,
        row.event_date,
        row.end_date,
        row.ticket_url,
        row.organiser,
        row.start_time,
        row.ticket_status,
        row.source_url,
      ),
    db.prepare("UPDATE concert_submissions SET status = 'published', slug = ? WHERE id = ?").bind(slug, row.id),
  ]);
  return slug;
}

export async function takeDownSubmission(db: DB, id: string, status: SubmissionStatus): Promise<void> {
  await db.batch([
    db.prepare("DELETE FROM concerts WHERE id = ?").bind(concertId(id)),
    db.prepare("UPDATE concert_submissions SET status = ? WHERE id = ?").bind(status, id),
  ]);
}

const SITE = "https://www.slow-blues.com";
// The token comes after "#", so it never reaches server logs or the visitor counter.
const manageLink = (token: string, lang: Lang) => `${SITE}/concerts/manage?lang=${lang}#${token}`;
const oneLine = (v: string) => v.replace(/\s+/g, " ");
const summary = (s: SubmissionRow, lang: Lang) =>
  [oneLine(s.title), [formatConcertDays(s, lang), s.start_time].filter(Boolean).join(", "), placeLine(s, lang, true)].join("\n");

/** The link that publishes the concert. False when the email could not be sent. */
export async function mailSender(row: SubmissionRow): Promise<boolean> {
  const lang = row.locale;
  const link = manageLink(row.sender_token, lang);
  try {
    return await sendPlainEmail({
      to: row.contact_email,
      subject: tr(lang, {
        no: "Bekreft konserten din på Slow-Blues",
        en: "Confirm your concert on Slow-Blues",
        sv: "Bekräfta din konsert på Slow-Blues",
        de: "Bestätige dein Konzert auf Slow-Blues",
        pl: "Potwierdź swój koncert na Slow-Blues",
      }),
      text: tr(lang, {
        no: `Hei!\n\nTakk for at du sendte inn dette til Slow-Blues.com:\n\n${summary(row, lang)}\n\nÅpne lenken og trykk på knappen, så legges det ut:\n${link}\n\nTa vare på e-posten. Med den samme lenken kan du fjerne konserten hvis den blir avlyst.\n\nVar det ikke du som sendte inn dette? Da kan du se bort fra e-posten, og ingenting blir lagt ut.\n\nHilsen Kjell Mersland\nSlow-Blues.com`,
        en: `Hi!\n\nThanks for sending this to Slow-Blues.com:\n\n${summary(row, lang)}\n\nOpen the link and press the button to publish it:\n${link}\n\nKeep this email. The same link lets you remove the concert if it is cancelled.\n\nWasn't it you who sent this? Then ignore this email, and nothing will be published.\n\nBest regards, Kjell Mersland\nSlow-Blues.com`,
        sv: `Hej!\n\nTack för att du skickade in det här till Slow-Blues.com:\n\n${summary(row, lang)}\n\nÖppna länken och tryck på knappen, så läggs det ut:\n${link}\n\nSpara mejlet. Med samma länk kan du ta bort konserten om den ställs in.\n\nVar det inte du som skickade in det här? Då kan du bortse från mejlet, och ingenting läggs ut.\n\nHälsningar Kjell Mersland\nSlow-Blues.com`,
        de: `Hallo!\n\nDanke, dass du das an Slow-Blues.com geschickt hast:\n\n${summary(row, lang)}\n\nÖffne den Link und drücke auf den Knopf, dann wird es veröffentlicht:\n${link}\n\nBewahre diese E-Mail auf. Mit demselben Link kannst du das Konzert entfernen, falls es abgesagt wird.\n\nWarst du das nicht? Dann ignoriere diese E-Mail, und es wird nichts veröffentlicht.\n\nViele Grüße, Kjell Mersland\nSlow-Blues.com`,
        pl: `Cześć!\n\nDziękuję za zgłoszenie do Slow-Blues.com:\n\n${summary(row, lang)}\n\nOtwórz link i naciśnij przycisk, aby opublikować:\n${link}\n\nZachowaj tę wiadomość. Tym samym linkiem usuniesz koncert, jeśli zostanie odwołany.\n\nTo nie Twoje zgłoszenie? Zignoruj tę wiadomość, a nic nie zostanie opublikowane.\n\nPozdrawiam, Kjell Mersland\nSlow-Blues.com`,
      }),
    });
  } catch (err) {
    console.error("concert confirmation email failed:", err);
    return false;
  }
}

const SENDER: Record<Sender, string> = { band: "band/artist", club: "klubb/arrangør", festival: "festival" };

export async function mailEditor(row: SubmissionRow): Promise<void> {
  const live = row.status === "published";
  const lines: (string | null)[] = [
    live ? "Denne ble lagt ut automatisk. Du trenger ikke gjøre noe." : `Denne venter på deg. ${row.reason ? REASON_TEXT[row.reason] : ""}`,
    "",
    summary(row, "no"),
    row.artist_name && `Artist: ${row.artist_name}`,
    `Nettside: ${row.source_url}`,
    row.ticket_url && `Billetter: ${row.ticket_url}`,
    `Sendt inn av: ${SENDER[row.sender]}`,
    row.note && `Melding: ${row.note}`,
    "",
    live ? `Se konserten: ${SITE}/concerts/${row.slug}` : null,
    `${live ? "Fjern den" : "Legg ut eller avvis"}: ${manageLink(row.editor_token, "no")}`,
    `Alle innsendte konserter: ${SITE}/admin/concerts`,
  ];
  try {
    await sendContactEmail({
      name: oneLine(row.contact_name),
      email: row.contact_email,
      subject: oneLine(`${live ? "Ny konsert lagt ut" : "Konsert venter på deg"}: ${row.title}, ${row.city} ${row.event_date}`),
      message: lines.filter((l) => l !== null).join("\n"),
    });
  } catch (err) {
    console.error("concert editor email failed:", err);
  }
}
