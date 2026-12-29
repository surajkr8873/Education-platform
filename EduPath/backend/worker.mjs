import { DurableObject } from "cloudflare:workers";
import { handleApi } from "./api.mjs";
import { initializeSchema } from "./schema.mjs";

export class EduPathDatabase extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    const { storage } = ctx;
    const sql = storage.sql;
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
      ),
    );
    this.database = {
      statement: (query) => ({
        get: (...args) => sql.exec(query, ...args).next().value,
        all: (...args) => sql.exec(query, ...args).toArray(),
        run: (...args) => ({ changes: sql.exec(query, ...args).rowsWritten }),
      }),
      transaction: (fn) => storage.transactionSync(fn),
      demoAuth: false,
    };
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
  fetch(request, env) {
    if (new URL(request.url).pathname.startsWith("/api/")) {
      // Account merges and certificate lookups share one transactional database.
      return env.DATABASE.getByName("edupath").fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};
