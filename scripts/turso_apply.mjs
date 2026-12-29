#!/usr/bin/env node
// Apply a reviewed list of SQL statements to Turso as one atomic batch, with row counts before and after.
//   node --env-file=.env.turso scripts/turso_apply.mjs content/sql/new-artists-2026-12-24.json          # counts only
//   node --env-file=.env.turso scripts/turso_apply.mjs content/sql/new-artists-2026-12-24.json --apply
// The file is a JSON array with one statement per element.
import { readFileSync } from "node:fs";
import { createClient } from "@libsql/client";

const [file, flag] = process.argv.slice(2);
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
const statements = JSON.parse(readFileSync(file, "utf8"));

const bad = statements.filter((s) => !/^((INSERT INTO|UPDATE) (artists|youtube_videos|quiz_questions|concerts) |UPDATE blues_reviews |ALTER TABLE concerts ADD COLUMN )/.test(s));
if (bad.length) throw new Error(`Refusing: ${bad.length} statement(s) are not INSERT/UPDATE (or a new concerts column) on the expected tables`);

async function counts() {
  const out = {};
  for (const t of ["artists", "youtube_videos", "quiz_questions", "concerts", "blues_reviews"]) {
    out[t] = Number((await db.execute(`SELECT COUNT(*) AS n FROM ${t}`)).rows[0].n);
  }
  return out;
}

console.log("statements:", statements.length, "before:", await counts());
if (flag === "--apply") {
  const results = await db.batch(statements, "write");
  console.log("rows affected:", results.reduce((n, r) => n + r.rowsAffected, 0), "after:", await counts());
}
