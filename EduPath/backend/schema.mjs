import { phoneKey } from "./auth.mjs";
// Both runtimes use the same tables, including upgrades for existing Node databases.
export function initializeSchema(exec, columns, statement) {
  exec(`
    CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, name TEXT, email TEXT UNIQUE COLLATE NOCASE, credential TEXT);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), expires INTEGER);
    CREATE TABLE IF NOT EXISTS progress(owner TEXT REFERENCES users(id), course TEXT, lesson INTEGER, PRIMARY KEY(owner,course,lesson));
    CREATE TABLE IF NOT EXISTS notes(id TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), title TEXT, body TEXT, revision INTEGER DEFAULT 1);
    CREATE TABLE IF NOT EXISTS files(id TEXT PRIMARY KEY, note TEXT REFERENCES notes(id) ON DELETE CASCADE, name TEXT, data BLOB);
    CREATE TABLE IF NOT EXISTS attempts(id INTEGER PRIMARY KEY, owner TEXT REFERENCES users(id), course TEXT, objective INTEGER, practical INTEGER, passed INTEGER, issued TEXT);
    CREATE TABLE IF NOT EXISTS certificates(registration TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), course TEXT, name TEXT, title TEXT, issued TEXT, UNIQUE(owner,course));
    CREATE TABLE IF NOT EXISTS typing_tests(id INTEGER PRIMARY KEY, owner TEXT REFERENCES users(id), wpm INTEGER, raw_wpm INTEGER, accuracy INTEGER, consistency INTEGER, duration INTEGER, mode TEXT, word_count INTEGER, passed INTEGER, registration TEXT, issued TEXT);
    CREATE INDEX IF NOT EXISTS note_owner ON notes(owner);
    CREATE INDEX IF NOT EXISTS file_note ON files(note);
    CREATE INDEX IF NOT EXISTS typing_owner ON typing_tests(owner);`);
  const known = {
    users: columns("users"),
    certificates: columns("certificates"),
  };
  for (const [table, column] of [
    ["users", "phone TEXT"],
    ["users", "phone_key TEXT"],
    ["users", "provider TEXT"],
    ["users", "has_password INTEGER DEFAULT 1"],
    ["certificates", "status TEXT DEFAULT 'ACTIVE'"],
    ["certificates", "kind TEXT DEFAULT 'course'"],
    ["certificates", "wpm INTEGER"],
    ["certificates", "accuracy INTEGER"],
    ["certificates", "raw_wpm INTEGER"],
    ["certificates", "duration INTEGER"],
    ["certificates", "score INTEGER"],
    ["certificates", "badge TEXT"],
    ["certificates", "seal_text TEXT"],
  ]) {
    if (!known[table].has(column.split(" ")[0]))
      exec(`ALTER TABLE ${table} ADD COLUMN ${column}`);
  }
  if (!known.users.has("phone_key")) {
    // Keep duplicate legacy numbers for display. Login requires a single match.
    for (const row of statement(
      "SELECT id,phone FROM users WHERE phone IS NOT NULL",
    ).all()) {
      statement("UPDATE users SET phone_key=? WHERE id=?").run(
        phoneKey(row.phone),
        row.id,
      );
    }
    // Invalidate legacy guest and demo sessions at the authentication upgrade.
    exec("DELETE FROM sessions");
  }
  exec("CREATE INDEX IF NOT EXISTS user_phone ON users(phone_key)");
  exec("CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires)");
}

// SQLite and Durable Objects must finish all transaction steps synchronously.
// PostgreSQL runs the same statements on one client, awaiting each result.
export function syncSteps(steps, statement) {
  const iterator = steps(statement);
  let step = iterator.next();
  while (!step.done) step = iterator.next(step.value);
  return step.value;
}
