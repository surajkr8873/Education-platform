import pg from "pg";

// Use a dedicated schema so an existing project's users and sessions stay separate.
const schema = `
  CREATE SCHEMA IF NOT EXISTS edupath;
  SET LOCAL search_path TO edupath;
  CREATE TABLE IF NOT EXISTS users(
    id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL, phone_key TEXT NOT NULL UNIQUE, credential TEXT NOT NULL,
    provider TEXT, has_password INTEGER DEFAULT 1);
  CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), expires BIGINT);
  CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires);
  CREATE TABLE IF NOT EXISTS progress(owner TEXT REFERENCES users(id), course TEXT, lesson INTEGER, PRIMARY KEY(owner,course,lesson));
  CREATE TABLE IF NOT EXISTS notes(rowid BIGSERIAL, id TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), title TEXT, body TEXT, revision INTEGER DEFAULT 1);
  CREATE TABLE IF NOT EXISTS files(id TEXT PRIMARY KEY, note TEXT REFERENCES notes(id) ON DELETE CASCADE, name TEXT, data BYTEA);
  CREATE TABLE IF NOT EXISTS attempts(id BIGSERIAL PRIMARY KEY, owner TEXT REFERENCES users(id), course TEXT, objective INTEGER, practical INTEGER, passed INTEGER, issued TEXT);
  CREATE TABLE IF NOT EXISTS certificates(
    registration TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), course TEXT, name TEXT,
    title TEXT, issued TEXT, status TEXT DEFAULT 'ACTIVE', kind TEXT DEFAULT 'course',
    wpm INTEGER, accuracy INTEGER, raw_wpm INTEGER, duration INTEGER, score INTEGER,
    badge TEXT, seal_text TEXT, UNIQUE(owner,course));
  CREATE TABLE IF NOT EXISTS typing_tests(id BIGSERIAL PRIMARY KEY, owner TEXT REFERENCES users(id), wpm INTEGER, raw_wpm INTEGER, accuracy INTEGER, consistency INTEGER, duration INTEGER, mode TEXT, word_count INTEGER, passed INTEGER, registration TEXT, issued TEXT);
  CREATE INDEX IF NOT EXISTS note_owner ON notes(owner);
  CREATE INDEX IF NOT EXISTS file_note ON files(note);
  CREATE INDEX IF NOT EXISTS typing_owner ON typing_tests(owner);
`;

function statements(client) {
  return (sql) => {
    let index = 0;
    // Only application SQL goes through this adapter. Bind all user values separately.
    const query = sql
      .replace(/\?/g, () => "$" + ++index)
      .replace(
        /\b(FROM|JOIN|INTO|UPDATE) (users|sessions|progress|notes|files|attempts|certificates|typing_tests)\b/g,
        "$1 edupath.$2",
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

export function createPostgres(connectionString) {
  const isLocal = /@(localhost|127\.0\.0\.1|\[::1\])(?::|\/|$)/i.test(
    String(connectionString || ""),
  );
  const sslModeMatch = String(connectionString || "").match(
    /[?&]sslmode=([^&]+)/i,
  );
  const sslMode = sslModeMatch ? sslModeMatch[1].toLowerCase() : "";
  const needsRelaxedSsl =
    !isLocal &&
    sslMode !== "disable" &&
    sslMode !== "verify-ca" &&
    sslMode !== "verify-full";

  const pool = new pg.Pool({
    connectionString,
    ...(needsRelaxedSsl ? { ssl: { rejectUnauthorized: false } } : {}),
    max: 4,
    connectionTimeoutMillis: 10000,
    allowExitOnIdle: true,
  });
  pool.on("error", (err) =>
    console.error("Database connection dropped", err.code),
  );
  async function withTransaction(work) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const result = await work(client);
      await client.query("COMMIT");
      return result;
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }
  let ready;
  return {
    initialize() {
      return (ready ??= withTransaction(async (client) => {
        await client.query("SELECT pg_advisory_xact_lock(48120472)");
        await client.query(schema);
      }).catch((err) => {
        ready = null;
        throw err;
      }));
    },
    statement: statements(pool),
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
