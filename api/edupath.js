import { Buffer } from "node:buffer";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handleApi } from "../EduPath/backend/api.mjs";
import { currentUser, sessionKey } from "../EduPath/backend/auth.mjs";
import { createPostgres } from "../EduPath/backend/postgres.mjs";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));

let db;

function error(res, status, message) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: message }));
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function resolvePrivateRoot(isPdf) {
  const candidates = isPdf
    ? [
        resolve(process.cwd(), "_vercel_private", "notes-pdf"),
        resolve(repoRoot, "_vercel_private", "notes-pdf"),
        resolve(repoRoot, "EduPath", "frontend", "_vercel_private", "notes-pdf"),
        resolve(process.cwd(), "assets"),
        resolve(repoRoot, "assets"),
      ]
    : [
        resolve(process.cwd(), "_vercel_private", "private"),
        resolve(repoRoot, "_vercel_private", "private"),
        resolve(repoRoot, "EduPath", "frontend", "_vercel_private", "private"),
        resolve(process.cwd(), "EduPath", "frontend", "dist", "private"),
        resolve(repoRoot, "EduPath", "frontend", "dist", "private"),
      ];
  return candidates.find((dir) => existsSync(dir)) || candidates[0];
}

async function privateFile(req, res, rawPath) {
  if (!["GET", "HEAD"].includes(req.method))
    return error(res, 405, "Method not allowed.");
  if (!(await currentUser(req, db.statement)))
    return error(res, 401, "Log in to access EduPath.");
  const cleaned = safeDecode(String(rawPath || "")).replace(/^\/+/, "");
  const isPdf = cleaned.startsWith("notes-pdf/");
  const isPrivateJs = cleaned.startsWith("private/");
  if (!isPdf && !isPrivateJs) return error(res, 404, "File not found.");
  const rel = cleaned.slice(cleaned.indexOf("/") + 1);
  const root = resolvePrivateRoot(isPdf);
  const file = resolve(root, rel);
  if (!file.startsWith(root + sep) || !file.endsWith(isPdf ? ".pdf" : ".js"))
    return error(res, 404, "File not found.");
  const content = await readFile(file);
  const baseName = rel.split("/").pop() || "study-notes.pdf";
  const headers = {
    "Content-Type": isPdf
      ? "application/pdf"
      : "text/javascript; charset=utf-8",
    "Content-Length": content.length,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if (isPdf) {
    headers["Content-Disposition"] =
      `inline; filename="${baseName.replace(/"/g, "")}"`;
  }
  res.writeHead(200, headers);
  res.end(req.method === "HEAD" ? undefined : content);
}

function resolveConnectionString() {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.POSTGRES_URL_NON_POOLING ||
    ""
  );
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  const forwardedHost = String(req.headers["x-forwarded-host"] || "")
    .split(",")[0]
    .trim();
  const host = forwardedHost || req.headers.host || "localhost";
  const forwardedProto = String(req.headers["x-forwarded-proto"] || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  const isHttps =
    forwardedProto === "https" ||
    !!req.socket?.encrypted ||
    process.env.VERCEL === "1";

  const url = new URL(req.url || "/", `${isHttps ? "https" : "http"}://${host}`);

  const fileParam = url.searchParams
    .getAll("file")
    .map((p) => p.trim())
    .filter(Boolean)
    .join("/");
  const file =
    fileParam ||
    (/^\/(private|notes-pdf)\//.test(url.pathname)
      ? safeDecode(url.pathname.slice(1))
      : "");

  const endpointParam = url.searchParams
    .getAll("endpoint")
    .map((p) => p.trim())
    .filter(Boolean)
    .join("/")
    .replace(/^\/+/, "");
  const pathEndpoint = url.pathname.startsWith("/api/")
    ? url.pathname.slice(5).replace(/^\/+/, "")
    : "";
  const endpoint =
    endpointParam || (pathEndpoint !== "edupath" ? pathEndpoint : "");

  if (req.method === "GET" && !file && (!endpoint || endpoint === "health")) {
    const privateDir = resolvePrivateRoot(false);
    const pdfDir = resolvePrivateRoot(true);
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        ok: true,
        runtime: "vercel",
        node: process.version,
        databaseConfigured: Boolean(resolveConnectionString()),
        privateChunksReady: existsSync(privateDir),
        pdfNotesReady: existsSync(pdfDir),
      }),
    );
    return;
  }

  if (!sessionKey(req) && (file || endpoint === "session"))
    return error(res, 401, "Log in to access EduPath.");

  const connection = resolveConnectionString();
  if (!connection)
    return error(
      res,
      503,
      "Connect a PostgreSQL database (DATABASE_URL or POSTGRES_URL) in Vercel Storage before logging in.",
    );

  try {
    db ??= createPostgres(connection);
    await db.initialize();

    // Clean internal rewrite query params before forwarding to handleApi
    const cleanParams = new URLSearchParams(url.searchParams);
    cleanParams.delete("endpoint");
    cleanParams.delete("file");
    const cleanSearch = cleanParams.toString()
      ? "?" + cleanParams.toString()
      : "";

    const normalizedHeaders = {
      ...req.headers,
      host,
    };
    const request = {
      url: endpoint ? "/api/" + endpoint + cleanSearch : req.url,
      method: req.method,
      headers: normalizedHeaders,
      socket: {
        encrypted: isHttps,
        remoteAddress:
          String(req.headers["x-forwarded-for"] || "")
            .split(",")[0]
            .trim() ||
          req.headers["x-real-ip"] ||
          req.socket?.remoteAddress ||
          "vercel",
      },
      async *[Symbol.asyncIterator]() {
        if (req.body !== undefined && req.body !== null) {
          if (Buffer.isBuffer(req.body)) {
            yield req.body;
          } else if (typeof req.body === "string") {
            yield Buffer.from(req.body);
          } else {
            yield Buffer.from(JSON.stringify(req.body));
          }
          return;
        }
        yield* req;
      },
    };

    if (file) return await privateFile(request, res, file);
    await handleApi(request, res, () => error(res, 404, "Not found."), db);
  } catch (err) {
    if (err?.code === "ENOENT") return error(res, 404, "File not found.");
    const code = String(err?.code || "");
    console.error(
      "EduPath Vercel request failed:",
      code || err?.message || err,
    );
    if (!res.headersSent) {
      if (
        [
          "ECONNREFUSED",
          "ENOTFOUND",
          "ETIMEDOUT",
          "ECONNRESET",
          "28P01",
          "28000",
          "3D000",
          "SELF_SIGNED_CERT_IN_CHAIN",
          "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
          "DEPTH_ZERO_SELF_SIGNED_CERT",
        ].includes(code)
      ) {
        error(
          res,
          503,
          `Could not connect to PostgreSQL (${code}). Verify DATABASE_URL in Vercel Environment Variables.`,
        );
      } else {
        error(
          res,
          503,
          "EduPath is temporarily unavailable. Please try again.",
        );
      }
    }
  }
}
