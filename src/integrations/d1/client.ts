// Database accessor: Turso (libSQL) over HTTP.
//
// The site used to read a Cloudflare D1 binding binding. On Vercel there
// are no bindings, so this module talks to the Turso copy of the same SQLite
// database through @libsql/client. To avoid touching ~70 query call sites, it
// exposes the small slice of the D1 API those call sites use:
//
//   db.prepare(sql).bind(...args).first<T>()  -> row | null
//   db.prepare(sql).bind(...args).all<T>()    -> { results: T[], success, meta }
//   db.prepare(sql).bind(...args).run()       -> { success, meta: { changes, last_row_id } }
//
// API differences handled here, so call sites don't have to:
// - libSQL returns Row objects (array + column getters); D1 returns plain
//   objects. Rows are converted to plain `{ column: value }` objects.
// - libSQL takes `args` as an array; D1 takes varargs via .bind().
// - D1 converts booleans to 0/1; libSQL accepts booleans the same way.
// - D1 rejects `undefined` binds; so does this wrapper, with a clear error.
// - first(column) returns that column's value, like D1.
//
// Env vars (set in Vercel, never in the repo): TURSO_DATABASE_URL, TURSO_AUTH_TOKEN.
import { createClient, type Client, type InValue, type ResultSet } from "@libsql/client/web";

export type QueryMeta = { changes: number; last_row_id: number | null; rows_read: number; duration: number };
export type QueryResult<T> = { results: T[]; success: true; meta: QueryMeta };
export type RunResult = { results: []; success: true; meta: QueryMeta };

export interface PreparedStatement {
  bind(...values: unknown[]): PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  first<T = unknown>(column: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<QueryResult<T>>;
  run(): Promise<RunResult>;
}

export interface Database {
  prepare(sql: string): PreparedStatement;
  batch(statements: PreparedStatement[]): Promise<QueryResult<Record<string, unknown>>[]>;
}

function toPlainRows<T>(rs: ResultSet): T[] {
  return rs.rows.map((row) => {
    const obj: Record<string, unknown> = {};
    rs.columns.forEach((col, i) => {
      obj[col] = row[i];
    });
    return obj as T;
  });
}

function toMeta(rs: ResultSet, started: number): QueryMeta {
  return {
    changes: rs.rowsAffected,
    last_row_id: rs.lastInsertRowid === undefined ? null : Number(rs.lastInsertRowid),
    rows_read: rs.rows.length,
    duration: Date.now() - started,
  };
}

function toArg(value: unknown, index: number, sql: string): InValue {
  if (value === undefined) {
    throw new Error(`Bind parameter ${index + 1} is undefined in: ${sql.slice(0, 120)}`);
  }
  if (value === null || typeof value === "string" || typeof value === "number" || typeof value === "bigint" || typeof value === "boolean") {
    return value;
  }
  if (value instanceof ArrayBuffer) return value;
  if (value instanceof Uint8Array) return value;
  if (value instanceof Date) return value;
  throw new Error(`Unsupported bind type ${typeof value} for parameter ${index + 1} in: ${sql.slice(0, 120)}`);
}

class LibsqlStatement implements PreparedStatement {
  constructor(
    private readonly client: Client,
    readonly sql: string,
    readonly args: InValue[] = [],
  ) {}

  bind(...values: unknown[]): PreparedStatement {
    return new LibsqlStatement(
      this.client,
      this.sql,
      values.map((v, i) => toArg(v, i, this.sql)),
    );
  }

  async first<T>(column?: string): Promise<T | null> {
    const rs = await this.client.execute({ sql: this.sql, args: this.args });
    const row = toPlainRows<Record<string, unknown>>(rs)[0];
    if (!row) return null;
    if (column !== undefined) {
      if (!(column in row)) throw new Error(`first(): column '${column}' not in result`);
      return (row[column] ?? null) as T | null;
    }
    return row as T;
  }

  async all<T>(): Promise<QueryResult<T>> {
    const started = Date.now();
    const rs = await this.client.execute({ sql: this.sql, args: this.args });
    return { results: toPlainRows<T>(rs), success: true, meta: toMeta(rs, started) };
  }

  async run(): Promise<RunResult> {
    const started = Date.now();
    const rs = await this.client.execute({ sql: this.sql, args: this.args });
    return { results: [], success: true, meta: toMeta(rs, started) };
  }
}

class LibsqlDatabase implements Database {
  constructor(private readonly client: Client) {}

  prepare(sql: string): PreparedStatement {
    return new LibsqlStatement(this.client, sql);
  }

  // Runs all statements in one transaction, like D1's batch().
  async batch(statements: PreparedStatement[]): Promise<QueryResult<Record<string, unknown>>[]> {
    const started = Date.now();
    const results = await this.client.batch(
      statements.map((s) => {
        const st = s as LibsqlStatement;
        return { sql: st.sql, args: st.args };
      }),
      "write",
    );
    return results.map((rs) => ({ results: toPlainRows(rs), success: true as const, meta: toMeta(rs, started) }));
  }
}

let cached: Database | undefined;

export function getDB(): Database {
  if (cached) return cached;
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;
  if (!url) {
    throw new Error("TURSO_DATABASE_URL is not set. Add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN as environment variables (Vercel project settings, or .env.local for local dev).");
  }
  cached = new LibsqlDatabase(createClient({ url, authToken }));
  return cached;
}

// Parses the JSON-string columns (text[]/jsonb equivalents) that schema.sql
// stores as TEXT back into arrays/objects. Falls back to `fallback` on null,
// missing, or malformed input instead of throwing.
export function parseJsonColumn<T>(value: unknown, fallback: T): T {
  if (typeof value !== "string" || value.length === 0) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}
