import pg from "pg";

function buildSchemaStatements(schemaName) {
  const q = schemaName;
  const stmts = [];
  if (q !== "public") {
    stmts.push(`CREATE SCHEMA IF NOT EXISTS ${q}`);
  }
  stmts.push(
    `CREATE TABLE IF NOT EXISTS ${q}.users(
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL DEFAULT '',
      email TEXT UNIQUE,
      phone TEXT DEFAULT '',
      phone_key TEXT UNIQUE,
      credential TEXT DEFAULT '',
      provider TEXT DEFAULT 'open',
      has_password INTEGER DEFAULT 0
    )`,
    `ALTER TABLE ${q}.users ADD COLUMN IF NOT EXISTS provider TEXT DEFAULT 'open'`,
    `ALTER TABLE ${q}.users ADD COLUMN IF NOT EXISTS has_password INTEGER DEFAULT 0`,
    `ALTER TABLE ${q}.users ALTER COLUMN email DROP NOT NULL`,
    `ALTER TABLE ${q}.users ALTER COLUMN phone DROP NOT NULL`,
    `ALTER TABLE ${q}.users ALTER COLUMN phone_key DROP NOT NULL`,
    `ALTER TABLE ${q}.users ALTER COLUMN credential DROP NOT NULL`,
    `CREATE TABLE IF NOT EXISTS ${q}.sessions(
      token TEXT PRIMARY KEY,
      owner TEXT REFERENCES ${q}.users(id),
      expires BIGINT
    )`,
    `CREATE INDEX IF NOT EXISTS session_expiry ON ${q}.sessions(expires)`,
    `CREATE TABLE IF NOT EXISTS ${q}.progress(
      owner TEXT REFERENCES ${q}.users(id),
      course TEXT,
      lesson INTEGER,
      PRIMARY KEY(owner,course,lesson)
    )`,
    `CREATE TABLE IF NOT EXISTS ${q}.notes(
      rowid BIGSERIAL,
      id TEXT PRIMARY KEY,
      owner TEXT REFERENCES ${q}.users(id),
      title TEXT,
      body TEXT,
      revision INTEGER DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS ${q}.files(
      id TEXT PRIMARY KEY,
      note TEXT REFERENCES ${q}.notes(id) ON DELETE CASCADE,
      name TEXT,
      data BYTEA
    )`,
    `CREATE TABLE IF NOT EXISTS ${q}.attempts(
      id BIGSERIAL PRIMARY KEY,
      owner TEXT REFERENCES ${q}.users(id),
      course TEXT,
      objective INTEGER,
      practical INTEGER,
      passed INTEGER,
      issued TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS ${q}.certificates(
      registration TEXT PRIMARY KEY,
      owner TEXT REFERENCES ${q}.users(id),
      course TEXT,
      name TEXT,
      title TEXT,
      issued TEXT,
      status TEXT DEFAULT 'ACTIVE',
      kind TEXT DEFAULT 'course',
      wpm INTEGER,
      accuracy INTEGER,
      raw_wpm INTEGER,
      duration INTEGER,
      score INTEGER,
      badge TEXT,
      seal_text TEXT,
      UNIQUE(owner,course)
    )`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'ACTIVE'`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS kind TEXT DEFAULT 'course'`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS wpm INTEGER`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS accuracy INTEGER`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS raw_wpm INTEGER`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS duration INTEGER`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS score INTEGER`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS badge TEXT`,
    `ALTER TABLE ${q}.certificates ADD COLUMN IF NOT EXISTS seal_text TEXT`,
    `CREATE TABLE IF NOT EXISTS ${q}.typing_tests(
      id BIGSERIAL PRIMARY KEY,
      owner TEXT REFERENCES ${q}.users(id),
      wpm INTEGER,
      raw_wpm INTEGER,
      accuracy INTEGER,
      consistency INTEGER,
      duration INTEGER,
      mode TEXT,
      word_count INTEGER,
      passed INTEGER,
      registration TEXT,
      issued TEXT
    )`,
    `CREATE INDEX IF NOT EXISTS note_owner ON ${q}.notes(owner)`,
    `CREATE INDEX IF NOT EXISTS file_note ON ${q}.files(note)`,
    `CREATE INDEX IF NOT EXISTS typing_owner ON ${q}.typing_tests(owner)`,
  );
  return stmts;
}

function normalizePoolConfig(rawConnectionString) {
  const raw = String(rawConnectionString || "").trim();
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return { connectionString: raw };
  }
  const hostname = (parsed.hostname || "").toLowerCase();
  const isLocal =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname === "[::1]";
  const sslMode = (parsed.searchParams.get("sslmode") || "").toLowerCase();

  if (isLocal || sslMode === "disable") {
    return { connectionString: raw };
  }
  if (sslMode === "verify-ca" || sslMode === "verify-full") {
    return { connectionString: raw };
  }

  // Strip sslmode/uselibpqcompat so pg-connection-string does not override our
  // explicit SSL object or emit v8 sslmode warnings on Neon/Supabase/Vercel Postgres.
  parsed.searchParams.delete("sslmode");
  parsed.searchParams.delete("uselibpqcompat");
  return {
    connectionString: parsed.toString(),
    ssl: { rejectUnauthorized: false },
  };
}

export function createPostgres(connectionString) {
  const poolConfig = normalizePoolConfig(connectionString);
  const pool = new pg.Pool({
    ...poolConfig,
    max: 4,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 20000,
    allowExitOnIdle: true,
  });
  pool.on("error", (err) =>
    console.error("Database connection dropped", err.code || err.message),
  );

  let activeSchema = "edupath";

  function statements(client) {
    return (sql) => {
      let index = 0;
      const schemaPrefix = activeSchema;
      // Only application SQL goes through this adapter. Bind all user values separately.
      const query = sql
        .replace(/\?/g, () => "$" + ++index)
        .replace(
          /\b(FROM|JOIN|INTO|UPDATE) (users|sessions|progress|notes|files|attempts|certificates|typing_tests)\b/g,
          `$1 ${schemaPrefix}.$2`,
        );
      return {
        async get(...args) {
          return (await client.query(query, args)).rows[0];
        },
        async all(...args) {
          return (await client.query(query, args)).rows;
        },
        async run(...args) {
          return { changes: (await client.query(query, args)).rowCount };
        },
      };
    };
  }

  async function withTransaction(work) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const result = await work(client);
      await client.query("COMMIT");
      return result;
    } catch (err) {
      try {
        await client.query("ROLLBACK");
      } catch {
        /* Connection already closed */
      }
      throw err;
    } finally {
      client.release();
    }
  }

  async function runInit(schemaName) {
    await withTransaction(async (client) => {
      try {
        await client.query("SAVEPOINT ep_lock");
        await client.query("SELECT pg_advisory_xact_lock(48120472)");
        await client.query("RELEASE SAVEPOINT ep_lock");
      } catch {
        try {
          await client.query("ROLLBACK TO SAVEPOINT ep_lock");
        } catch {
          /* Ignore lock failure on restricted poolers */
        }
      }
      for (const stmt of buildSchemaStatements(schemaName)) {
        await client.query(stmt);
      }
    });
  }

  let ready;
  return {
    initialize() {
      return (ready ??= runInit("edupath")
        .then(() => {
          activeSchema = "edupath";
        })
        .catch(async (err) => {
          // Some managed Postgres roles disallow CREATE SCHEMA; fall back to public.
          if (err?.code === "42501") {
            await runInit("public");
            activeSchema = "public";
            return;
          }
          ready = null;
          throw err;
        }));
    },
    async ping() {
      await this.initialize();
      const res = await pool.query("SELECT 1 AS ok");
      return res.rows[0]?.ok === 1;
    },
    statement: (sql) => statements(pool)(sql),
    transaction(steps) {
      return withTransaction(async (client) => {
        const iterator = steps(statements(client));
        let step = iterator.next();
        while (!step.done) step = iterator.next(await step.value);
        return step.value;
      });
    },
    close: () => pool.end(),
  };
}
