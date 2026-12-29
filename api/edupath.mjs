import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { handleApi } from "../EduPath/backend/api.mjs";
import { currentUser, sessionKey } from "../EduPath/backend/auth.mjs";
import { createPostgres } from "../EduPath/backend/postgres.mjs";

let db;
function error(res, status, message) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: message }));
}

async function privateFile(req, res, path) {
  if (!["GET", "HEAD"].includes(req.method))
    return error(res, 405, "Method not allowed.");
  if (!(await currentUser(req, db.statement)))
    return error(res, 401, "Log in to access EduPath.");
  const pdf = path.startsWith("notes-pdf/");
  const root = resolve(pdf ? "assets" : "EduPath/frontend/dist/private");
  const file = resolve(root, path.slice(path.indexOf("/") + 1));
  if (!file.startsWith(root + sep) || !file.endsWith(pdf ? ".pdf" : ".js"))
    return error(res, 404, "File not found.");
  const content = await readFile(file);
  res.writeHead(200, {
    "Content-Type": pdf ? "application/pdf" : "text/javascript; charset=utf-8",
    "Content-Length": content.length,
  });
  res.end(req.method === "HEAD" ? undefined : content);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const url = new URL(req.url, "https://localhost");
  const file =
    url.searchParams.get("file") ||
    (/^\/(private|notes-pdf)\//.test(url.pathname) &&
      decodeURIComponent(url.pathname.slice(1)));
  const endpoint = url.searchParams.get("endpoint") || url.pathname.slice(5);
  if (!sessionKey(req) && (file || endpoint === "session"))
    return error(res, 401, "Log in to access EduPath.");
  const connection = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!connection)
    return error(
      res,
      503,
      "Connect a PostgreSQL database to EduPath before logging in.",
    );
  try {
    db ??= createPostgres(connection);
    await db.initialize();
    // Vercel terminates HTTPS before invoking the function.
    const request = {
      url: endpoint ? "/api/" + endpoint + url.search : req.url,
      method: req.method,
      headers: req.headers,
      socket: {
        encrypted:
          req.headers["x-forwarded-proto"] === "https" ||
          !!req.socket.encrypted,
        remoteAddress: req.headers["x-real-ip"] || req.socket.remoteAddress,
      },
      async *[Symbol.asyncIterator]() {
        if (req.readableEnded && req.body) {
          yield Buffer.from(
            typeof req.body === "string" ? req.body : JSON.stringify(req.body),
          );
        } else yield* req;
      },
    };
    if (file) return await privateFile(request, res, file);
    await handleApi(request, res, () => error(res, 404, "Not found."), db);
  } catch (err) {
    if (err.code === "ENOENT") return error(res, 404, "File not found.");
    console.error("EduPath request failed", err.code || err.name);
    if (!res.headersSent)
      error(res, 503, "EduPath is temporarily unavailable. Please try again.");
  }
}
