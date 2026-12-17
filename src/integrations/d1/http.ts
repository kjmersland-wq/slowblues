// D1 over the Cloudflare REST API — used only when the app runs outside
// Cloudflare Workers (the Vercel build), where there is no `DB` binding.
// On Cloudflare the real binding is always used and this file is never called.
//
// Implements the subset of the D1Database API this codebase uses:
// prepare().bind().first()/all()/run()/raw(), and batch().
//
// Env (set in Vercel → Project → Settings → Environment Variables):
//   CLOUDFLARE_ACCOUNT_ID   — Cloudflare account id
//   CLOUDFLARE_D1_DATABASE_ID — the `database_id` from wrangler.jsonc
//   CLOUDFLARE_D1_API_TOKEN — API token with "D1 Read" (or "D1 Edit") permission
//   D1_ALLOW_WRITES         — "1" to allow INSERT/UPDATE/DELETE. Default: read-only,
//                             so a Vercel deploy can never change the production data.

type QueryResult = {
  results?: Record<string, unknown>[];
  success?: boolean;
  meta?: Record<string, unknown>;
};

type ApiResponse = {
  success: boolean;
  errors?: { code: number; message: string }[];
  result?: QueryResult[];
};

const READ_ONLY_SQL = /^\s*(?:--[^\n]*\n\s*)*(select|with|pragma\s+table_info|explain)\b/i;

export function d1HttpConfigured(): boolean {
  return Boolean(
    process.env.CLOUDFLARE_ACCOUNT_ID &&
    process.env.CLOUDFLARE_D1_DATABASE_ID &&
    process.env.CLOUDFLARE_D1_API_TOKEN,
  );
}

function writesAllowed(): boolean {
  return process.env.D1_ALLOW_WRITES === "1" || process.env.D1_ALLOW_WRITES === "true";
}

function normalizeParam(v: unknown): unknown {
  if (v === undefined) return null;
  if (typeof v === "boolean") return v ? 1 : 0;
  return v;
}

async function callApi(body: unknown): Promise<QueryResult[]> {
  const url = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/d1/database/${process.env.CLOUDFLARE_D1_DATABASE_ID}/query`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.CLOUDFLARE_D1_API_TOKEN}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
  let json: ApiResponse;
  try {
    json = (await res.json()) as ApiResponse;
  } catch {
    throw new Error(`D1 HTTP API: ${res.status} ${res.statusText}`);
  }
  if (!res.ok || !json.success) {
    const msg = json.errors?.map((e) => e.message).join("; ") || `${res.status} ${res.statusText}`;
    throw new Error(`D1_ERROR: ${msg}`);
  }
  return json.result ?? [];
}

function toD1Result<T>(r: QueryResult | undefined): D1Result<T> {
  return {
    results: (r?.results ?? []) as T[],
    success: r?.success ?? true,
    meta: (r?.meta ?? {}) as D1Result<T>["meta"],
  } as D1Result<T>;
}

class HttpPreparedStatement {
  constructor(
    readonly sql: string,
    readonly params: unknown[] = [],
  ) {}

  bind(...values: unknown[]): HttpPreparedStatement {
    return new HttpPreparedStatement(this.sql, values.map(normalizeParam));
  }

  assertAllowed(): void {
    if (!writesAllowed() && !READ_ONLY_SQL.test(this.sql)) {
      throw new Error(
        "D1 over HTTP is read-only on this deployment (set D1_ALLOW_WRITES=1 to allow writes). Blocked: " +
          this.sql.slice(0, 80),
      );
    }
  }

  toBody() {
    return this.params.length ? { sql: this.sql, params: this.params } : { sql: this.sql };
  }

  async all<T = Record<string, unknown>>(): Promise<D1Result<T>> {
    this.assertAllowed();
    const [r] = await callApi(this.toBody());
    return toD1Result<T>(r);
  }

  async run<T = Record<string, unknown>>(): Promise<D1Result<T>> {
    return this.all<T>();
  }

  async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
    const { results } = await this.all<Record<string, unknown>>();
    const row = results[0];
    if (!row) return null;
    return (colName ? row[colName] : row) as T;
  }

  async raw<T = unknown[]>(options?: { columnNames?: boolean }): Promise<T[]> {
    const { results } = await this.all<Record<string, unknown>>();
    const rows = results.map((r) => Object.values(r)) as T[];
    if (options?.columnNames) {
      return [Object.keys(results[0] ?? {}) as unknown as T, ...rows];
    }
    return rows;
  }
}

class HttpD1Database {
  prepare(sql: string): HttpPreparedStatement {
    return new HttpPreparedStatement(sql);
  }

  async batch<T = unknown>(statements: HttpPreparedStatement[]): Promise<D1Result<T>[]> {
    if (statements.length === 0) return [];
    statements.forEach((s) => s.assertAllowed());
    const results = await callApi({ batch: statements.map((s) => s.toBody()) });
    return statements.map((_, i) => toD1Result<T>(results[i]));
  }

  async exec(sql: string): Promise<D1ExecResult> {
    new HttpPreparedStatement(sql).assertAllowed();
    const results = await callApi({ sql });
    return { count: results.length, duration: 0 };
  }
}

let instance: D1Database | undefined;

export function getHttpD1(): D1Database {
  instance ??= new HttpD1Database() as unknown as D1Database;
  return instance;
}
