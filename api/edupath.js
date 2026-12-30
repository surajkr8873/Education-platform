import { Buffer } from "node:buffer";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handleApi } from "../EduPath/backend/api.mjs";
import { createPostgres } from "../EduPath/backend/postgres.mjs";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));

let db;
let dbConnectionKey = "";

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function error(res, status, message) {
  sendJson(res, status, { error: message });
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function resolvePdfRoot() {
  const candidates = [
    resolve(process.cwd(), "dist-vercel", "notes-pdf"),
    resolve(repoRoot, "dist-vercel", "notes-pdf"),
    resolve(repoRoot, "EduPath", "frontend", "dist", "notes-pdf"),
    resolve(process.cwd(), "assets"),
    resolve(repoRoot, "assets"),
  ];
  return candidates.find((dir) => existsSync(dir)) || candidates[0];
}

function isPostgresUri(value) {
  return /^postgres(?:ql)?:\/\//i.test(String(value || "").trim());
}

function isPrismaAccelerateUri(value) {
  return /^prisma\+postgres(?:ql)?:\/\//i.test(String(value || "").trim());
}

export function resolveDatabaseConfig(env = process.env) {
  const exactPriority = [
    "DATABASE_URL",
    "POSTGRES_URL",
    "POSTGRES_PRISMA_URL",
    "DATABASE_URL_UNPOOLED",
    "POSTGRES_URL_NON_POOLING",
    "DIRECT_URL",
    "NEON_DATABASE_URL",
    "SUPABASE_POSTGRES_URL",
    "POSTGRES_URL_NO_SSL",
  ];

  const entries = Object.entries(env || {});
  const dbEnvCandidatesFound = entries
    .map(([key]) => key)
    .filter((key) =>
      /(DATABASE|POSTGRES|NEON|SUPA|PRISMA|PGHOST|PGDATABASE|PGUSER)/i.test(key),
    )
    .sort();

  for (const key of exactPriority) {
    const val = String(env?.[key] || "").trim();
    if (isPostgresUri(val)) {
      return { url: val, envVar: key, prismaOnly: false, dbEnvCandidatesFound };
    }
  }

  const suffixPriority = [
    "_DATABASE_URL",
    "_POSTGRES_URL",
    "_POSTGRES_PRISMA_URL",
    "_DATABASE_URL_UNPOOLED",
    "_POSTGRES_URL_NON_POOLING",
    "_DIRECT_URL",
    "_POSTGRES_URL_NO_SSL",
  ];
  for (const suffix of suffixPriority) {
    for (const [key, rawVal] of entries) {
      if (key.endsWith(suffix) && isPostgresUri(rawVal)) {
        return {
          url: String(rawVal).trim(),
          envVar: key,
          prismaOnly: false,
          dbEnvCandidatesFound,
        };
      }
    }
  }

  for (const [key, rawVal] of entries) {
    if (isPostgresUri(rawVal)) {
      return {
        url: String(rawVal).trim(),
        envVar: key,
        prismaOnly: false,
        dbEnvCandidatesFound,
      };
    }
  }

  const prefixes = [""];
  for (const [key] of entries) {
    const m = key.match(/^([A-Z0-9_]+_)(?:PGHOST|POSTGRES_HOST)$/);
    if (m && !prefixes.includes(m[1])) prefixes.push(m[1]);
  }
  for (const prefix of prefixes) {
    const host = String(
      env?.[prefix + "PGHOST"] || env?.[prefix + "POSTGRES_HOST"] || "",
    ).trim();
    const user = String(
      env?.[prefix + "PGUSER"] || env?.[prefix + "POSTGRES_USER"] || "",
    ).trim();
    const password = String(
      env?.[prefix + "PGPASSWORD"] || env?.[prefix + "POSTGRES_PASSWORD"] || "",
    ).trim();
    const database = String(
      env?.[prefix + "PGDATABASE"] || env?.[prefix + "POSTGRES_DATABASE"] || "",
    ).trim();
    const port = String(
      env?.[prefix + "PGPORT"] || env?.[prefix + "POSTGRES_PORT"] || "5432",
    ).trim();
    if (host && user && password && database) {
      const url = `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${encodeURIComponent(database)}?sslmode=require`;
      return {
        url,
        envVar: prefix + (env?.[prefix + "PGHOST"] ? "PGHOST" : "POSTGRES_HOST"),
        prismaOnly: false,
        dbEnvCandidatesFound,
      };
    }
  }

  const prismaKey = entries.find(([, rawVal]) => isPrismaAccelerateUri(rawVal))?.[0];
  return {
    url: "",
    envVar: prismaKey || null,
    prismaOnly: Boolean(prismaKey),
    dbEnvCandidatesFound,
  };
}

function getDatabase(connection) {
  if (!db || dbConnectionKey !== connection) {
    db = createPostgres(connection);
    dbConnectionKey = connection;
  }
  return db;
}

function formatDatabaseError(err) {
  const code = String(err?.code || "");
  if (code === "28P01" || code === "28000") {
    return `PostgreSQL authentication failed (${code}).`;
  }
  if (code === "3D000") {
    return `PostgreSQL database name does not exist (${code}).`;
  }
  if (
    ["ECONNREFUSED", "ENOTFOUND", "ETIMEDOUT", "ECONNRESET", "EAI_AGAIN"].includes(
      code,
    )
  ) {
    return `Could not reach PostgreSQL host (${code}).`;
  }
  if (
    [
      "SELF_SIGNED_CERT_IN_CHAIN",
      "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
      "DEPTH_ZERO_SELF_SIGNED_CERT",
    ].includes(code)
  ) {
    return `PostgreSQL SSL handshake failed (${code}).`;
  }
  if (code === "42501") {
    return `PostgreSQL permission denied (${code}).`;
  }
  return null;
}

async function publicPdfFile(req, res, rawPath) {
  if (!["GET", "HEAD"].includes(req.method))
    return error(res, 405, "Method not allowed.");
  const cleaned = safeDecode(String(rawPath || "")).replace(/^\/+/, "");
  if (!cleaned.startsWith("notes-pdf/")) return error(res, 404, "File not found.");
  const rel = cleaned.slice("notes-pdf/".length);
  const root = resolvePdfRoot();
  const file = resolve(root, rel);
  if (!file.startsWith(root + sep) || !file.endsWith(".pdf"))
    return error(res, 404, "File not found.");
  const content = await readFile(file);
  const baseName = rel.split("/").pop() || "study-notes.pdf";
  res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Length": content.length,
    "Content-Disposition": `inline; filename="${baseName.replace(/"/g, "")}"`,
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(req.method === "HEAD" ? undefined : content);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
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
    (/^\/notes-pdf\//.test(url.pathname) ? safeDecode(url.pathname.slice(1)) : "");

  if (file) {
    try {
      return await publicPdfFile(req, res, file);
    } catch (err) {
      if (err?.code === "ENOENT") return error(res, 404, "File not found.");
      return error(res, 500, "Could not load file.");
    }
  }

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

  const dbConfig = resolveDatabaseConfig(process.env);

  if (req.method === "GET" && (!endpoint || endpoint === "health")) {
    const pdfDir = resolvePdfRoot();
    let databaseConnected = false;
    let databaseError = null;
    if (dbConfig.url) {
      try {
        const database = getDatabase(dbConfig.url);
        databaseConnected = await database.ping();
      } catch (err) {
        db = null;
        databaseError =
          formatDatabaseError(err) ||
          `${err?.code || err?.name || "DB_ERROR"}: ${String(err?.message || "Connection failed").slice(0, 140)}`;
      }
    }
    return sendJson(res, 200, {
      ok: true,
      runtime: "vercel",
      mode: databaseConnected ? "online" : "local",
      node: process.version,
      databaseConfigured: Boolean(dbConfig.url),
      databaseEnvVar: dbConfig.envVar,
      databaseConnected,
      databaseError,
      pdfNotesReady: existsSync(pdfDir),
    });
  }

  if (!dbConfig.url) {
    // Allow EduPath to run seamlessly in local browser mode without requiring a database
    if (req.method === "GET" && endpoint === "session") {
      return sendJson(res, 200, {
        mode: "local",
        owner: "local",
        name: "",
        progress: {},
        certificates: [],
      });
    }
    return error(
      res,
      503,
      "Cloud sync database is not configured; using local browser storage.",
    );
  }

  try {
    const database = getDatabase(dbConfig.url);
    await database.initialize();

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

    await handleApi(request, res, () => error(res, 404, "Not found."), database);
  } catch (err) {
    if (err?.code === "ENOENT") return error(res, 404, "File not found.");
    const friendlyDbErr = formatDatabaseError(err);
    if (friendlyDbErr) db = null;
    console.error(
      "EduPath Vercel request failed:",
      err?.code || err?.message || err,
    );
    if (!res.headersSent) {
      if (req.method === "GET" && endpoint === "session") {
        return sendJson(res, 200, {
          mode: "local",
          owner: "local",
          name: "",
          progress: {},
          certificates: [],
        });
      }
      error(
        res,
        503,
        friendlyDbErr || "EduPath database temporarily unavailable.",
      );
    }
  }
}
