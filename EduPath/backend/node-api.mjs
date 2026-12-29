import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { handleApi } from "./api.mjs";
import { initializeSchema, syncSteps } from "./schema.mjs";

let database;
function db() {
  if (database) return database;
  const file =
    process.env.EDUPATH_DB ||
    fileURLToPath(new URL("./data/learning.sqlite", import.meta.url));
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  database = new DatabaseSync(file);
  database.exec(
    `PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;`,
  );
  transaction(() =>
    initializeSchema(
      (sql) => database.exec(sql),
      (table) =>
        new Set(
          database
            .prepare(`PRAGMA table_info(${table})`)
            .all()
            .map((row) => row.name),
        ),
      statement,
    ),
  );
  return database;
}
const statement = (sql) => db().prepare(sql);
function transaction(fn) {
  db().exec("BEGIN IMMEDIATE");
  try {
    const v = fn();
    db().exec("COMMIT");
    return v;
  } catch (e) {
    db().exec("ROLLBACK");
    throw e;
  }
}

export const sqlite = {
  statement,
  transaction: (steps) => transaction(() => syncSteps(steps, statement)),
};

export function api(req, res, next) {
  return handleApi(req, res, next, sqlite);
}
