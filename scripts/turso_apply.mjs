#!/usr/bin/env node
// Apply a reviewed SQL file to Turso as one atomic batch, with row counts before and after.
//   node --env-file=.env.turso scripts/turso_apply.mjs content/new-artists/sql/insert-2026-12-24.sql          # counts only
//   node --env-file=.env.turso scripts/turso_apply.mjs content/new-artists/sql/insert-2026-12-24.sql --apply
// The file must hold one statement per line, optionally wrapped in BEGIN; / COMMIT;.
import { readFileSync } from "node:fs";
import { createClient } from "@libsql/client";

const [file, flag] = process.argv.slice(2);
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
const statements = readFileSync(file, "utf8")
  .split(/\r?\n/)
  .map((s) => s.trim())
  .filter((s) => s && s !== "BEGIN;" && s !== "COMMIT;");

const bad = statements.filter((s) => !/^(INSERT INTO|UPDATE) (artists|youtube_videos|quiz_questions) /.test(s));
if (bad.length) throw new Error(`Refusing: ${bad.length} statement(s) are not INSERT/UPDATE on the expected tables`);

async function counts() {
  const out = {};
  for (const t of ["artists", "youtube_videos", "quiz_questions"]) {
    out[t] = Number((await db.execute(`SELECT COUNT(*) AS n FROM ${t}`)).rows[0].n);
  }
  return out;
}

console.log("statements:", statements.length, "before:", await counts());
if (flag === "--apply") {
  const results = await db.batch(statements, "write");
  console.log("rows affected:", results.reduce((n, r) => n + r.rowsAffected, 0), "after:", await counts());
}
