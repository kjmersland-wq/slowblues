-- Concerts and festivals sent in by bands, clubs and festivals from
-- /concerts/submit. Nothing here is public: a published submission is copied to
-- `concerts`, without the sender's name, email and message.
-- src/lib/concertSubmissions.server.ts creates the same table the first time it
-- is needed, and deletes old rows.
--
-- unconfirmed: waiting for the sender to open the link in the email
-- pending:     confirmed, but something looked odd, so the editor decides
-- published:   on the site
-- rejected:    turned down or taken off the site by the editor
-- withdrawn:   taken back by the sender
CREATE TABLE IF NOT EXISTS concert_submissions (
  id            TEXT PRIMARY KEY,
  status        TEXT NOT NULL DEFAULT 'unconfirmed' CHECK (status IN ('unconfirmed', 'pending', 'published', 'rejected', 'withdrawn')),
  reason        TEXT,            -- why it is pending
  sender_token  TEXT NOT NULL,   -- in the sender's email
  editor_token  TEXT NOT NULL,   -- in the editor's email
  sender        TEXT NOT NULL CHECK (sender IN ('band', 'club', 'festival')),
  event_type    TEXT NOT NULL,
  title         TEXT NOT NULL,
  artist_name   TEXT,
  organiser     TEXT,
  venue         TEXT,
  city          TEXT NOT NULL,
  country       TEXT NOT NULL,
  event_date    TEXT NOT NULL,
  end_date      TEXT,
  start_time    TEXT,
  ticket_url    TEXT,
  ticket_status TEXT,
  source_url    TEXT NOT NULL,
  contact_name  TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  note          TEXT,
  locale        TEXT NOT NULL,
  slug          TEXT,            -- the concert it became
  created_at    TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
