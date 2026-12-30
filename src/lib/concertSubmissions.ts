import { z } from "zod";
import { SUPPORTED_LOCALES, type ArtistLocale } from "@/lib/locale";
import { addDays, localNow } from "@/lib/concerts";

/** The countries the concert list covers, as they are stored. */
export const SUBMISSION_COUNTRIES = [
  "Norway",
  "Sweden",
  "Denmark",
  "Finland",
  "Iceland",
  "Germany",
  "Poland",
  "United Kingdom",
  "Ireland",
  "Austria",
  "Switzerland",
] as const;

export const SENDERS = ["band", "club", "festival"] as const;
export type Sender = (typeof SENDERS)[number];

const text = (max: number) => z.string().trim().max(max);
const optional = (max: number) => text(max).transform((v) => v || null);
const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((d) => !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d));

function isWebAddress(value: string): boolean {
  try {
    const url = new URL(value);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".");
  } catch {
    return false;
  }
}

/** "bluesklubb.no" is fine to type; it is stored with https://. */
export function withProtocol(value: string): string {
  const v = value.trim();
  return !v || /^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`;
}

const link = z.string().max(500).transform(withProtocol);

const HAS_LINK = /https?:|www\.|\S@\S|\.(?:com|net|org|info|ru|xyz|top)\b/i;
/** Names go into an email to the address in the form, so they can't carry links. */
const name = (max: number) => text(max).refine((v) => !HAS_LINK.test(v));
const optionalName = (max: number) => name(max).transform((v) => v || null);

/** What is shown on the site. */
const event = z.object({
  event_type: z.enum(["concert", "jam", "festival"]),
  title: text(150).min(1).refine((v) => !HAS_LINK.test(v)),
  artist_name: optionalName(200),
  organiser: optionalName(120),
  venue: optionalName(120),
  city: text(80).min(1).refine((v) => !HAS_LINK.test(v)),
  country: z.enum(SUBMISSION_COUNTRIES),
  event_date: day,
  end_date: z.union([day, z.literal("").transform(() => null), z.null()]),
  start_time: z.union([z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/), z.literal("").transform(() => null), z.null()]),
  ticket_url: link.refine((v) => !v || isWebAddress(v)).transform((v) => v || null),
  ticket_status: z.enum(["free"]).nullable(),
  source_url: link.refine(isWebAddress),
});

type Days = { event_date: string; end_date: string | null; country: string };
export const isUpcoming = (e: Days) => {
  const today = localNow(e.country).date;
  return (e.end_date ?? e.event_date) >= today && e.event_date <= addDays(today, 730);
};
const inOrder = (e: Days) => !e.end_date || (e.end_date >= e.event_date && e.end_date <= addDays(e.event_date, 31));

export const submissionSchema = event
  .extend({
    sender: z.enum(SENDERS),
    contact_name: text(100).min(1).refine((v) => !HAS_LINK.test(v)),
    contact_email: text(255).pipe(z.string().email()),
    note: optional(1000),
    locale: z.enum(SUPPORTED_LOCALES),
    /** Sent again after the warning that the concert is already listed. */
    confirmed: z.boolean(),
    // Never stored: a field people don't see, and the time it took to fill in the form.
    website: z.string().max(500),
    elapsed_ms: z.number(),
  })
  .refine(isUpcoming, { path: ["event_date"] })
  .refine(inOrder, { path: ["end_date"] });

export type EventFields = z.output<typeof event>;
export type SubmissionInput = z.input<typeof submissionSchema>;

export type SubmissionStatus = "unconfirmed" | "pending" | "published" | "rejected" | "withdrawn";
export type Reason = "duplicate" | "words" | "link" | "note" | "many" | "sender" | "no_email";

/** Why a submission waits, in words for the editor. */
export const REASON_TEXT: Record<Reason, string> = {
  duplicate: "Den ligner på en konsert som allerede ligger ute.",
  words: "Teksten har ord som ofte går igjen i søppelpost.",
  link: "Lenken er forkortet eller ser uvanlig ut.",
  note: "Innsenderen har skrevet en melding til deg.",
  many: "Innsenderen har lagt ut mange konserter det siste døgnet.",
  sender: "Du har fjernet en konsert fra denne innsenderen før.",
  no_email: "Bekreftelsen på e-post kunne ikke sendes til innsenderen.",
};

export type SubmissionRow = EventFields & {
  id: string;
  sender_token: string;
  editor_token: string;
  status: SubmissionStatus;
  reason: Reason | null;
  sender: Sender;
  contact_name: string;
  contact_email: string;
  note: string | null;
  locale: ArtistLocale;
  slug: string | null;
  created_at: string;
};

const plain = (s: string | null | undefined) =>
  (s ?? "")
    .toLowerCase()
    .replace(/ø/g, "o")
    .replace(/æ/g, "ae")
    .replace(/ł/g, "l")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const squash = (s: string | null | undefined) => plain(s).replace(/[^a-z0-9]+/g, "");

type Comparable = {
  title: string;
  artist_name?: string | null;
  city?: string | null;
  event_type?: string | null;
  event_date?: string | null;
};

/** Is this most likely the same event? Festivals are compared by year, the rest by day and town. */
export function sameEvent(a: Comparable, b: Comparable): boolean {
  if (!a.event_date || !b.event_date) return false;
  const names = (c: Comparable) => [squash(c.title), squash(c.artist_name)].filter((n) => n.length > 3);
  const alike = names(a).some((x) => names(b).some((y) => x.includes(y) || y.includes(x)));
  if (!alike) return false;
  if (a.event_type === "festival" && b.event_type === "festival") return a.event_date.slice(0, 4) === b.event_date.slice(0, 4);
  return a.event_date === b.event_date && squash(a.city) === squash(b.city);
}

/** "Nashville 58", "Bar 1016", "2027-01-30" -> "nashville-58-bar-1016-2027-01-30" */
export function submissionSlug(e: Pick<EventFields, "title" | "artist_name" | "venue" | "city" | "event_date" | "event_type">): string {
  const name = e.event_type === "concert" ? (e.artist_name ?? e.title) : e.title;
  const base = plain(`${name} ${e.venue ?? e.city}`)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80)
    .replace(/-$/, "");
  return `${base || "concert"}-${e.event_date}`;
}

const SPAM_WORDS =
  /\b(?:casino|kasino|betting|poker|slots?|jackpot|bitcoin|crypto|forex|viagra|cialis|porn|xxx|escort|sex|loan|payday|seo|backlinks?|followers|telegram|whatsapp)\b/i;
const SHORTENERS = /^(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|rb\.gy|t\.me|wa\.me|shorturl\.at)$/;

function oddLink(value: string | null): boolean {
  if (!value) return false;
  const { hostname, username, port } = new URL(value);
  return !!username || !!port || SHORTENERS.test(hostname) || /^[\d.]+$/.test(hostname);
}

/** Anything in the text itself that the editor should look at before it goes on the site. */
export function oddText(s: EventFields & { contact_name: string; note: string | null }): Reason | null {
  if (SPAM_WORDS.test([s.title, s.artist_name, s.organiser, s.venue, s.city, s.contact_name, s.note, s.source_url, s.ticket_url].join(" ")))
    return "words";
  if (oddLink(s.source_url) || oddLink(s.ticket_url)) return "link";
  // A message to the editor is meant to be read before the concert is published.
  if (s.note) return "note";
  return null;
}
