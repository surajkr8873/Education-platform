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
let dbConnectionKey = "";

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

  // 1. Exact standard Vercel / Neon / Supabase / Railway env names
  for (const key of exactPriority) {
    const val = String(env?.[key] || "").trim();
    if (isPostgresUri(val)) {
      return { url: val, envVar: key, prismaOnly: false, dbEnvCandidatesFound };
    }
  }

  // 2. Custom-prefixed Vercel Storage env vars (e.g. STORAGE_DATABASE_URL, EDUPATH_POSTGRES_URL)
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

  // 3. Any env var holding a postgres:// or postgresql:// URI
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

  // 4. Discrete PGHOST/PGUSER/PGPASSWORD/PGDATABASE (or prefixed *_POSTGRES_HOST / *_PGHOST)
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

  // 5. Detect Prisma Accelerate URL (prisma+postgres://) which cannot be used by node-postgres directly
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
    return `PostgreSQL authentication failed (${code}). Re-check your DATABASE_URL password in Vercel Environment Variables.`;
  }
  if (code === "3D000") {
    return `PostgreSQL database name does not exist (${code}). Verify your DATABASE_URL in Vercel Environment Variables.`;
  }
  if (
    ["ECONNREFUSED", "ENOTFOUND", "ETIMEDOUT", "ECONNRESET", "EAI_AGAIN"].includes(
      code,
    )
  ) {
    return `Could not reach PostgreSQL host (${code}). Check DATABASE_URL in Vercel Environment Variables and ensure the database is active.`;
  }
  if (
    [
      "SELF_SIGNED_CERT_IN_CHAIN",
      "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
      "DEPTH_ZERO_SELF_SIGNED_CERT",
    ].includes(code)
  ) {
    return `PostgreSQL SSL handshake failed (${code}). Check your SSL mode in DATABASE_URL.`;
  }
  if (code === "42501") {
    return `PostgreSQL permission denied (${code}). Use the database owner connection string in DATABASE_URL.`;
  }
  return null;
}

async function privateFile(req, res, rawPath, database) {
  if (!["GET", "HEAD"].includes(req.method))
    return error(res, 405, "Method not allowed.");
  if (!(await currentUser(req, database.statement)))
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

  const dbConfig = resolveDatabaseConfig(process.env);

  if (req.method === "GET" && !file && (!endpoint || endpoint === "health")) {
    const privateDir = resolvePrivateRoot(false);
    const pdfDir = resolvePrivateRoot(true);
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
    } else if (dbConfig.prismaOnly) {
      databaseError =
        "Only a prisma+postgres:// Accelerate URL was found. Add a direct postgresql:// URL (e.g. Neon or Supabase POSTGRES_URL / DATABASE_URL) in Vercel Storage and redeploy.";
    }
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        ok: true,
        runtime: "vercel",
        node: process.version,
        databaseConfigured: Boolean(dbConfig.url),
        databaseEnvVar: dbConfig.envVar,
        databaseConnected,
        databaseError,
        dbEnvCandidatesFound: dbConfig.dbEnvCandidatesFound,
        privateChunksReady: existsSync(privateDir),
        pdfNotesReady: existsSync(pdfDir),
      }),
    );
    return;
  }

  if (!sessionKey(req) && (file || endpoint === "session"))
    return error(res, 401, "Log in to access EduPath.");

  if (!dbConfig.url) {
    if (dbConfig.prismaOnly) {
      return error(
        res,
        503,
        "Found a prisma+postgres:// URL, but EduPath requires a direct postgresql:// connection string. Connect Neon or Supabase in Vercel Storage (or add a direct DATABASE_URL) and redeploy.",
      );
    }
    return error(
      res,
      503,
      "No PostgreSQL database connected yet. Open Vercel → Storage → Create Database → Neon (Free) → Connect to Project, then click Deployments → Redeploy.",
    );
  }

  try {
    const database = getDatabase(dbConfig.url);
    await database.initialize();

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

    if (file) return await privateFile(request, res, file, database);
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
      error(
        res,
        503,
        friendlyDbErr ||
          "EduPath database error (" +
            (err?.code || "503") +
            "). Open /api/health to inspect connection status.",
      );
    }
  }
}
