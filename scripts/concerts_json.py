#!/usr/bin/env python3
"""Turn content/concerts/listings.tsv into src/data/concertListings.json, which the site reads.

    python3 scripts/concerts_json.py

New concerts and blues jams go in listings.tsv (columns: see concerts_sql.py) and are
published by merging to main; no database is involved. A line whose concert is already in
the database (same name, organiser or venue, and date) replaces the database's details, and
ticket_status "cancelled" takes that concert off the site.
"""
import json
import pathlib

from concerts_sql import COLUMNS, read

ROOT = pathlib.Path(__file__).resolve().parent.parent
TARGET = ROOT / "src/data/concertListings.json"

if __name__ == "__main__":
    rows = read(str(ROOT / "content/concerts/listings.tsv"))
    out = [{"slug": r["slug"], **{c: r[c] or None for c in COLUMNS}} for r in rows]
    TARGET.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(out)} concerts -> {TARGET.relative_to(ROOT)}")
