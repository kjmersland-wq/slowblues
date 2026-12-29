#!/usr/bin/env python3
"""Turn a reviewed concert list into the SQL that scripts/turso_apply.mjs runs.

    python3 scripts/concerts_sql.py content/concerts/nordic.tsv content/sql/concerts-nordic-2026-12-25.json

The list is tab separated, one concert per line (columns: see COLUMNS). Dates,
places and links come from the club's or the ticket seller's own page.
"""
import datetime
import json
import re
import sys
import unicodedata

COLUMNS = ["event_date", "start_time", "end_date", "event_type", "title", "artist_name", "artist_slug",
           "organiser", "venue", "city", "country", "ticket_url", "ticket_status", "source_url"]


def slugify(text: str) -> str:
    text = text.lower().translate(str.maketrans({"ø": "o", "æ": "ae", "ł": "l", "ß": "ss"}))
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", text.replace("'", "")).strip("-")


def quote(value: str | None) -> str:
    return "NULL" if not value else "'" + value.replace("'", "''") + "'"


def read(path: str) -> list[dict]:
    rows = []
    for n, line in enumerate(open(path, encoding="utf-8"), 1):
        line = line.rstrip("\n")
        if not line or line.startswith("#"):
            continue
        cells = line.split("\t")
        if len(cells) != len(COLUMNS):
            raise SystemExit(f"{path}:{n}: {len(cells)} columns, expected {len(COLUMNS)}")
        row = dict(zip(COLUMNS, cells))
        datetime.date.fromisoformat(row["event_date"])
        if row["end_date"] and row["end_date"] < row["event_date"]:
            raise SystemExit(f"{path}:{n}: ends before it starts")
        if row["start_time"] and not re.fullmatch(r"[0-2]\d:[0-5]\d", row["start_time"]):
            raise SystemExit(f"{path}:{n}: bad time {row['start_time']}")
        if row["ticket_status"] not in ("", "free", "sold_out", "door", "cancelled"):
            raise SystemExit(f"{path}:{n}: bad ticket status {row['ticket_status']}")
        for key in ("ticket_url", "source_url"):
            if row[key] and not re.match(r"https?://", row[key]):
                raise SystemExit(f"{path}:{n}: {key} is not a web address")
        if not row["ticket_url"] and not row["source_url"]:
            raise SystemExit(f"{path}:{n}: no link to where this comes from")
        name = row["artist_name"] or row["title"]
        row["event_type"] = row["event_type"] or "concert"
        by = row["organiser"] or row["venue"]
        if row["event_type"] != "festival":
            if row["artist_name"]:
                row["title"] = f"{row['title']}: {row['artist_name']}" if row["title"] else f"{name}, {by}"
        row["slug"] = slugify(f"{name[:60]} {by} {row['event_date']}")
        rows.append(row)
    slugs = [r["slug"] for r in rows]
    if len(set(slugs)) != len(slugs):
        raise SystemExit("Duplicate concerts: " + ", ".join(s for s in slugs if slugs.count(s) > 1))
    return rows


def insert(row: dict) -> str:
    # published_at stays empty: it is what puts a concert in the Updates feed,
    # and a whole season at once would drown everything else there.
    columns = ["id", "slug", "status", *COLUMNS]
    values = [f"concert-{row['slug']}", row["slug"], "published", *(row[c] for c in COLUMNS)]
    return f"INSERT INTO concerts ({', '.join(columns)}) VALUES ({', '.join(map(quote, values))})"


if __name__ == "__main__":
    source, target = sys.argv[1:]
    rows = read(source)
    with open(target, "w", encoding="utf-8") as f:
        json.dump([insert(r) for r in rows], f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"{len(rows)} concerts -> {target}")
