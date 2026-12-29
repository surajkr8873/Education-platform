import { DurableObject } from "cloudflare:workers";
import { handleApi } from "./api.mjs";
import { isProtectedFile } from "./assets.mjs";
import { currentUser } from "./auth.mjs";
import { initializeSchema, syncSteps } from "./schema.mjs";

export class EduPathDatabase extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    const { storage } = ctx;
    const sql = storage.sql;
    this.database = {
      statement: (query) => ({
        get: (...args) => sql.exec(query, ...args).next().value,
        all: (...args) => sql.exec(query, ...args).toArray(),
        run: (...args) => ({ changes: sql.exec(query, ...args).rowsWritten }),
      }),
      transaction: (steps) =>
        storage.transactionSync(() =>
          syncSteps(steps, this.database.statement),
        ),
    };
    storage.transactionSync(() =>
      initializeSchema(
        (query) => sql.exec(query),
        (table) =>
          new Set(
            sql
              .exec(`PRAGMA table_info(${table})`)
              .toArray()
              .map((row) => row.name),
          ),
        this.database.statement,
      ),
    );
  }

  async fetch(request) {
    const url = new URL(request.url);
    const req = {
      method: request.method,
      url: url.pathname + url.search,
      headers: { ...Object.fromEntries(request.headers), host: url.host },
      socket: {
        encrypted: url.protocol === "https:",
        remoteAddress: request.headers.get("cf-connecting-ip") || "local",
      },
      async *[Symbol.asyncIterator]() {
        if (request.body) yield* request.body;
      },
    };
    if (!url.pathname.startsWith("/api/")) {
      const valid = await currentUser(req, this.database.statement);
      return new Response(null, { status: valid ? 204 : 401 });
    }
    const headers = new Headers();
    let response;
    const res = {
      setHeader: (key, value) => headers.set(key, value),
      writeHead(status, values) {
        this.status = status;
        for (const [key, value] of Object.entries(values))
          headers.set(key, value);
        this.headersSent = true;
      },
      end(body) {
        response = new Response(body, { status: this.status, headers });
      },
    };
    await handleApi(req, res, () => res.end(), this.database);
    return response;
  }
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    const db = env.DATABASE.getByName("edupath");
    if (path.startsWith("/api/")) return db.fetch(request);
    if (!isProtectedFile(decodeURIComponent(path)))
      return env.ASSETS.fetch(request);
    const auth = await db.fetch(request);
    if (!auth.ok) return auth;
    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  },
};
