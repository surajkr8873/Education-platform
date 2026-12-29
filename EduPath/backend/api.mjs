import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import QRCode from "./vendor/QRCode/index.js";
import { exams, publicExam, grade } from "./assessments.mjs";

const derive = promisify(scrypt);
let database;
function db() {
  if (database) return database;
  const file =
    process.env.EDUPATH_DB ||
    fileURLToPath(new URL("./data/learning.sqlite", import.meta.url));
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  database = new DatabaseSync(file);
  database.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, name TEXT, email TEXT UNIQUE COLLATE NOCASE, credential TEXT);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), expires INTEGER);
    CREATE TABLE IF NOT EXISTS progress(owner TEXT REFERENCES users(id), course TEXT, lesson INTEGER, PRIMARY KEY(owner,course,lesson));
    CREATE TABLE IF NOT EXISTS notes(id TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), title TEXT, body TEXT, revision INTEGER DEFAULT 1);
    CREATE TABLE IF NOT EXISTS files(id TEXT PRIMARY KEY, note TEXT REFERENCES notes(id) ON DELETE CASCADE, name TEXT, data BLOB);
    CREATE TABLE IF NOT EXISTS attempts(id INTEGER PRIMARY KEY, owner TEXT REFERENCES users(id), course TEXT, objective INTEGER, practical INTEGER, passed INTEGER, issued TEXT);
    CREATE TABLE IF NOT EXISTS certificates(registration TEXT PRIMARY KEY, owner TEXT REFERENCES users(id), course TEXT, name TEXT, title TEXT, issued TEXT, UNIQUE(owner,course));
    CREATE TABLE IF NOT EXISTS typing_tests(id INTEGER PRIMARY KEY, owner TEXT REFERENCES users(id), wpm INTEGER, raw_wpm INTEGER, accuracy INTEGER, consistency INTEGER, duration INTEGER, mode TEXT, word_count INTEGER, passed INTEGER, registration TEXT, issued TEXT);
    CREATE TABLE IF NOT EXISTS password_resets(email TEXT PRIMARY KEY, code TEXT, expires INTEGER, attempts INTEGER DEFAULT 0);
    CREATE INDEX IF NOT EXISTS note_owner ON notes(owner);
    CREATE INDEX IF NOT EXISTS file_note ON files(note);
    CREATE INDEX IF NOT EXISTS typing_owner ON typing_tests(owner);`);
  for (const colSql of [
    "ALTER TABLE users ADD COLUMN phone TEXT",
    "ALTER TABLE users ADD COLUMN provider TEXT",
    "ALTER TABLE users ADD COLUMN has_password INTEGER DEFAULT 1",
    "ALTER TABLE certificates ADD COLUMN status TEXT DEFAULT 'ACTIVE'",
    "ALTER TABLE certificates ADD COLUMN kind TEXT DEFAULT 'course'",
    "ALTER TABLE certificates ADD COLUMN wpm INTEGER",
    "ALTER TABLE certificates ADD COLUMN accuracy INTEGER",
    "ALTER TABLE certificates ADD COLUMN raw_wpm INTEGER",
    "ALTER TABLE certificates ADD COLUMN duration INTEGER",
    "ALTER TABLE certificates ADD COLUMN score INTEGER",
    "ALTER TABLE certificates ADD COLUMN badge TEXT",
    "ALTER TABLE certificates ADD COLUMN seal_text TEXT",
  ]) {
    try {
      database.exec(colSql);
    } catch {
      // column already exists
    }
  }
  return database;
}
const statement = (sql) => db().prepare(sql);
function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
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
const textValue = (s, max, title) => {
  if (typeof s !== "string" || !s.trim() || s.length > max)
    fail(400, "Check " + title + " and try again.");
  return s.trim();
};
function session(user, res, req) {
  const token = randomBytes(32).toString("hex"),
    seconds = 60 * 60 * 24 * 180;
  statement("INSERT INTO sessions VALUES(?,?,?)").run(
    token,
    user,
    Date.now() + seconds * 1000,
  );
  const secure = req.socket.encrypted || process.env.EDUPATH_HTTPS === "1";
  res.setHeader(
    "Set-Cookie",
    `edu_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${seconds}${secure ? "; Secure" : ""}`,
  );
}
function send(res, data, status = 200) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}
async function body(req, limit = 160000) {
  if (!req.headers["content-type"]?.startsWith("application/json"))
    fail(415, "Send JSON.");
  const parts = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > limit) fail(413, "This file or note is too large.");
    parts.push(chunk);
  }
  try {
    const parsed = JSON.parse(Buffer.concat(parts));
    if (!parsed || Array.isArray(parsed) || typeof parsed !== "object")
      throw Error();
    return parsed;
  } catch {
    fail(400, "Invalid request.");
  }
}
const limits = new Map();
function limit(key, max = 30) {
  const now = Date.now();
  if (limits.size > 5000)
    for (const [k, v] of limits) if (v.until <= now) limits.delete(k);
  let entry = limits.get(key);
  if (!entry || entry.until <= now) {
    entry = { n: 0, until: now + 600000 };
    limits.set(key, entry);
  }
  if (++entry.n > max)
    fail(429, "Please wait a few minutes before trying again.");
}
function formatCertRow(row) {
  if (!row) return null;
  return {
    registration: row.registration,
    course: row.course,
    name: row.name,
    title: row.title,
    issued: row.issued,
    status: row.status || "ACTIVE",
    kind: row.kind || (row.course === "english-typing" ? "typing" : "course"),
    wpm: row.wpm ?? null,
    accuracy: row.accuracy ?? null,
    rawWpm: row.raw_wpm ?? null,
    duration: row.duration ?? null,
    score: row.score ?? null,
    badge: row.badge || "",
    sealText: row.seal_text || "",
    qrUrl: "/api/verify/" + encodeURIComponent(row.registration) + "/qr",
    verifyPath: "/verify/" + encodeURIComponent(row.registration),
  };
}
function awardList(id) {
  return statement(
    "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE owner=? ORDER BY issued DESC",
  )
    .all(id)
    .map(formatCertRow);
}
function generateRegistration(prefix = "EP-2026") {
  for (let i = 0; i < 12; i++) {
    const code = `${prefix}-${randomBytes(3).toString("hex").toUpperCase()}`;
    const exists = statement(
      "SELECT 1 FROM certificates WHERE registration=?",
    ).get(code);
    if (!exists) return code;
  }
  return `${prefix}-${randomBytes(5).toString("hex").toUpperCase()}`;
}
function qrSvg(value) {
  const qr = new QRCode(-1, 0);
  qr.addData(value);
  qr.make();
  const size = qr.getModuleCount();
  const cells = [];
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++)
      if (qr.isDark(r, c)) cells.push(`M${c + 4} ${r + 4}h1v1h-1z`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 8} ${size + 8}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fbf9ef"/><path fill="#15130b" d="${cells.join("")}"/></svg>`;
}
export async function api(req, res, next) {
  const path = (req.url || "/").split("?")[0];
  if (!path.startsWith("/api/")) return next();
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  try {
    const method = req.method;
    const origin =
      process.env.EDUPATH_ORIGIN ||
      (req.socket.encrypted || process.env.EDUPATH_HTTPS === "1"
        ? "https://"
        : "http://") + req.headers.host;
    if (method !== "GET" && req.headers.origin && req.headers.origin !== origin)
      fail(403, "Please submit this form from EduPath.");
    const [, , resource, id, action] = path.split("/");
    if (resource === "verify" && method === "GET") {
      const lookupCode = decodeURIComponent(id || "").trim().toUpperCase();
      const rawRecord = statement(
        "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE upper(registration)=?",
      ).get(lookupCode);
      if (!rawRecord)
        fail(404, "No active certificate matches that registration number.");
      const record = formatCertRow(rawRecord);
      const verifyUrl = new URL(
        "/verify/" + encodeURIComponent(record.registration),
        origin,
      ).href;
      if (action === "qr") {
        const parsedUrl = new URL(req.url || "/", origin);
        const isDownload = parsedUrl.searchParams.get("download") === "1";
        const headers = {
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
        };
        if (isDownload) {
          headers["Content-Disposition"] =
            `attachment; filename="EduPath_QR_${record.registration}.svg"`;
        }
        res.writeHead(200, headers);
        res.end(qrSvg(verifyUrl));
        return;
      }
      return send(res, {
        ...record,
        verifyUrl,
        qrSvg: qrSvg(verifyUrl),
      });
    }
    const token =
      (req.headers.cookie || "")
        .split("; ")
        .find((x) => x.startsWith("edu_session="))
        ?.slice(12) || "";
    let user = statement(
      "SELECT u.* FROM users u JOIN sessions s ON u.id=s.owner WHERE s.token=? AND s.expires>?",
    ).get(token, Date.now());
    if (!user && resource === "session" && method === "GET") {
      limit("guest:" + req.socket.remoteAddress, 240);
      const uid = randomUUID();
      transaction(() => {
        statement("INSERT INTO users(id) VALUES(?)").run(uid);
        session(uid, res, req);
      });
      user = { id: uid };
    }
    if (!user) fail(401, "Reopen the workspace to start a session.");
    const owner = user.id;
    if (resource === "session" && method === "GET") {
      const progress = {};
      for (const row of statement(
        "SELECT course,lesson FROM progress WHERE owner=? ORDER BY lesson",
      ).all(owner))
        (progress[row.course] ??= []).push(row.lesson);
      return send(res, {
        owner,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        provider: user.provider || "email",
        hasPassword: user.has_password !== 0,
        progress,
        certificates: awardList(owner),
      });
    }
    if (["register", "login"].includes(resource) && method === "POST") {
      if (user.email) fail(409, "Sign out before changing accounts.");
      limit("auth:" + req.socket.remoteAddress);
      const data = await body(req);
      const email = textValue(data.email, 254, "email").toLowerCase();
      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof data.password !== "string" ||
        data.password.length > 256
      )
        fail(400, "Enter a valid email and password.");
      let needsPhone = true;
      if (resource === "register") {
        const name = textValue(data.name, 80, "your name");
        if (data.password.length < 6)
          fail(400, "Use at least 6 characters for the password.");
        const salt = randomBytes(16).toString("hex"),
          hash = await derive(data.password, salt, 64);
        transaction(() => {
          if (
            !statement("SELECT id FROM users WHERE id=? AND email IS NULL").get(
              owner,
            )
          )
            fail(409, "This session changed. Reload before continuing.");
          if (statement("SELECT id FROM users WHERE email=?").get(email))
            fail(409, "This email is already registered.");
          statement(
            "UPDATE users SET name=?,email=?,credential=?,provider='email',has_password=1 WHERE id=?",
          ).run(name, email, salt + ":" + hash.toString("hex"), owner);
          statement("DELETE FROM sessions WHERE owner=?").run(owner);
          session(owner, res, req);
        });
      } else {
        const account = statement("SELECT * FROM users WHERE email=?").get(
          email,
        );
        const [salt, expected] = (
          account?.credential || "placeholder:" + "00".repeat(64)
        ).split(":");
        const hash = await derive(data.password, salt, 64);
        if (!account || !timingSafeEqual(hash, Buffer.from(expected, "hex")))
          fail(401, "Email or password is incorrect.");
        needsPhone = !account.phone;
        transaction(() => {
          if (
            !statement("SELECT id FROM users WHERE id=? AND email IS NULL").get(
              owner,
            )
          )
            fail(409, "This session changed. Reload before continuing.");
          statement("UPDATE notes SET owner=? WHERE owner=?").run(
            account.id,
            owner,
          );
          statement(
            "INSERT OR IGNORE INTO progress SELECT ?,course,lesson FROM progress WHERE owner=?",
          ).run(account.id, owner);
          statement("DELETE FROM progress WHERE owner=?").run(owner);
          statement("UPDATE attempts SET owner=? WHERE owner=?").run(
            account.id,
            owner,
          );
          statement("UPDATE OR IGNORE certificates SET owner=? WHERE owner=?").run(
            account.id,
            owner,
          );
          statement("DELETE FROM certificates WHERE owner=?").run(owner);
          statement("UPDATE typing_tests SET owner=? WHERE owner=?").run(
            account.id,
            owner,
          );
          statement("DELETE FROM sessions WHERE owner=?").run(owner);
          statement("DELETE FROM users WHERE id=?").run(owner);
          session(account.id, res, req);
        });
      }
      return send(res, { ok: true, needsPhone });
    }
    if (resource === "google-auth" && method === "POST") {
      if (user.email) fail(409, "Sign out before changing accounts.");
      limit("auth:" + req.socket.remoteAddress);
      const data = await body(req);
      const email = textValue(data.email, 254, "Google email").toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        fail(400, "Enter a valid Google email address.");
      const name = textValue(data.name || email.split("@")[0], 80, "your name");
      const existing = statement("SELECT * FROM users WHERE email=?").get(email);
      let needsPhone = true;
      if (existing) {
        needsPhone = !existing.phone;
        transaction(() => {
          statement("UPDATE notes SET owner=? WHERE owner=?").run(
            existing.id,
            owner,
          );
          statement(
            "INSERT OR IGNORE INTO progress SELECT ?,course,lesson FROM progress WHERE owner=?",
          ).run(existing.id, owner);
          statement("DELETE FROM progress WHERE owner=?").run(owner);
          statement("UPDATE attempts SET owner=? WHERE owner=?").run(
            existing.id,
            owner,
          );
          statement("UPDATE OR IGNORE certificates SET owner=? WHERE owner=?").run(
            existing.id,
            owner,
          );
          statement("DELETE FROM certificates WHERE owner=?").run(owner);
          statement("UPDATE typing_tests SET owner=? WHERE owner=?").run(
            existing.id,
            owner,
          );
          statement("DELETE FROM sessions WHERE owner=?").run(owner);
          statement("DELETE FROM users WHERE id=?").run(owner);
          session(existing.id, res, req);
        });
      } else {
        const chosenPassword =
          typeof data.password === "string" && data.password.trim()
            ? data.password
            : "";
        if (chosenPassword && chosenPassword.length < 6)
          fail(400, "Use at least 6 characters for your password.");
        const randSalt = randomBytes(16).toString("hex");
        const randHash = await derive(
          chosenPassword || randomBytes(24).toString("hex"),
          randSalt,
          64,
        );
        transaction(() => {
          statement(
            "UPDATE users SET name=?,email=?,credential=?,provider='google',has_password=? WHERE id=?",
          ).run(
            name,
            email,
            randSalt + ":" + randHash.toString("hex"),
            chosenPassword ? 1 : 0,
            owner,
          );
          statement("DELETE FROM sessions WHERE owner=?").run(owner);
          session(owner, res, req);
        });
      }
      return send(res, { ok: true, needsPhone });
    }
    if (resource === "phone" && method === "POST") {
      const data = await body(req);
      const phone = textValue(data.phone, 28, "phone number");
      const digits = phone.replace(/[^\d]/g, "");
      if (digits.length < 8 || digits.length > 15)
        fail(400, "Enter a valid mobile number (8–15 digits).");
      statement("UPDATE users SET phone=? WHERE id=?").run(phone, owner);
      return send(res, { ok: true, phone });
    }
    if (resource === "profile" && method === "POST") {
      if (!user.email) fail(401, "Sign in to update your profile.");
      const data = await body(req);
      const name =
        data.name !== undefined
          ? textValue(data.name, 80, "your name")
          : user.name;
      let phone = user.phone || "";
      if (data.phone !== undefined) {
        const cleanPhone = textValue(data.phone, 28, "phone number");
        const digits = cleanPhone.replace(/[^\d]/g, "");
        if (digits.length < 8 || digits.length > 15)
          fail(400, "Enter a valid mobile number (8–15 digits).");
        phone = cleanPhone;
      }
      statement("UPDATE users SET name=?,phone=? WHERE id=?").run(
        name,
        phone,
        owner,
      );
      return send(res, { ok: true, name, phone });
    }
    if (resource === "account" && method === "DELETE") {
      if (!user.email) fail(401, "Sign in first.");
      transaction(() => {
        statement("DELETE FROM sessions WHERE owner=?").run(owner);
        statement("DELETE FROM progress WHERE owner=?").run(owner);
        statement("DELETE FROM notes WHERE owner=?").run(owner);
        statement("DELETE FROM attempts WHERE owner=?").run(owner);
        statement("DELETE FROM certificates WHERE owner=?").run(owner);
        statement("DELETE FROM typing_tests WHERE owner=?").run(owner);
        statement("DELETE FROM password_resets WHERE email=?").run(
          user.email.toLowerCase(),
        );
        statement("DELETE FROM users WHERE id=?").run(owner);
      });
      res.setHeader(
        "Set-Cookie",
        "edu_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0",
      );
      return send(res, { ok: true, deleted: true });
    }
    if (resource === "password" && method === "POST") {
      if (!user.email) fail(401, "Sign in to update your password.");
      limit("auth:" + req.socket.remoteAddress);
      const data = await body(req);
      const newPassword =
        typeof data.newPassword === "string" ? data.newPassword : "";
      if (newPassword.length < 6 || newPassword.length > 256)
        fail(400, "Use at least 6 characters for your new password.");
      if (user.has_password !== 0) {
        const current =
          typeof data.currentPassword === "string" ? data.currentPassword : "";
        const [salt, expected] = (
          user.credential || "placeholder:" + "00".repeat(64)
        ).split(":");
        const hash = await derive(current, salt, 64);
        if (!timingSafeEqual(hash, Buffer.from(expected, "hex")))
          fail(401, "Current password is incorrect.");
      }
      const nextSalt = randomBytes(16).toString("hex");
      const nextHash = await derive(newPassword, nextSalt, 64);
      statement(
        "UPDATE users SET credential=?,has_password=1 WHERE id=?",
      ).run(nextSalt + ":" + nextHash.toString("hex"), owner);
      return send(res, { ok: true });
    }
    if (resource === "forgot-password" && method === "POST") {
      limit("reset:" + req.socket.remoteAddress, 15);
      const data = await body(req);
      const rawId = textValue(data.identifier, 254, "email or mobile number");
      const lower = rawId.toLowerCase();
      let account = statement("SELECT * FROM users WHERE email=?").get(lower);
      if (!account) {
        const digits = rawId.replace(/[^\d]/g, "");
        if (digits.length >= 8) {
          const allWithPhone = statement(
            "SELECT * FROM users WHERE phone IS NOT NULL AND phone != ''",
          ).all();
          account = allWithPhone.find((u) => {
            const uDigits = String(u.phone || "").replace(/[^\d]/g, "");
            return (
              uDigits === digits ||
              (digits.length >= 10 && uDigits.endsWith(digits.slice(-10)))
            );
          });
        }
      }
      if (!account || !account.email)
        fail(404, "No account found with that email or mobile number.");
      const code = String(100000 + (randomBytes(4).readUInt32BE(0) % 900000));
      const expires = Date.now() + 10 * 60 * 1000;
      statement(
        "INSERT INTO password_resets(email,code,expires,attempts) VALUES(?,?,?,0) ON CONFLICT(email) DO UPDATE SET code=excluded.code,expires=excluded.expires,attempts=0",
      ).run(account.email.toLowerCase(), code, expires);
      const [localPart, domain] = account.email.split("@");
      const keep = localPart.length <= 3 ? (localPart.length > 1 ? 1 : 0) : 3;
      const maskedEmail =
        localPart.slice(0, keep) +
        "*".repeat(Math.max(1, localPart.length - keep)) +
        "@" +
        (domain || "email");
      return send(res, {
        ok: true,
        email: account.email,
        maskedEmail,
        demoCode: code,
      });
    }
    if (resource === "reset-password" && method === "POST") {
      limit("reset:" + req.socket.remoteAddress, 20);
      const data = await body(req);
      const email = textValue(data.email, 254, "email").toLowerCase();
      const code = textValue(data.code, 12, "verification code").replace(
        /\s+/g,
        "",
      );
      const password = typeof data.password === "string" ? data.password : "";
      if (password.length < 6 || password.length > 256)
        fail(400, "Use at least 6 characters for your new password.");
      const record = statement(
        "SELECT * FROM password_resets WHERE email=?",
      ).get(email);
      if (!record || record.expires < Date.now())
        fail(400, "Reset code expired or not found. Request a new code.");
      if ((record.attempts || 0) >= 5) {
        statement("DELETE FROM password_resets WHERE email=?").run(email);
        fail(429, "Too many wrong attempts. Request a new reset code.");
      }
      const expectedBuf = Buffer.from(String(record.code));
      const givenBuf = Buffer.from(code);
      if (
        expectedBuf.length !== givenBuf.length ||
        !timingSafeEqual(expectedBuf, givenBuf)
      ) {
        statement(
          "UPDATE password_resets SET attempts=attempts+1 WHERE email=?",
        ).run(email);
        fail(400, "Invalid verification code. Please check and try again.");
      }
      const account = statement("SELECT id FROM users WHERE email=?").get(
        email,
      );
      if (!account) fail(404, "Account not found.");
      const nextSalt = randomBytes(16).toString("hex");
      const nextHash = await derive(password, nextSalt, 64);
      transaction(() => {
        statement(
          "UPDATE users SET credential=?,has_password=1 WHERE id=?",
        ).run(nextSalt + ":" + nextHash.toString("hex"), account.id);
        statement("DELETE FROM password_resets WHERE email=?").run(email);
        statement("DELETE FROM sessions WHERE owner=?").run(account.id);
      });
      return send(res, { ok: true });
    }
    if (resource === "logout" && method === "POST") {
      await body(req);
      statement("DELETE FROM sessions WHERE token=?").run(token);
      res.setHeader(
        "Set-Cookie",
        "edu_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0",
      );
      return send(res, { ok: true });
    }
    if (resource === "progress" && method === "POST") {
      const { course, lesson } = await body(req);
      if (
        !exams.has(course) ||
        !Number.isInteger(lesson) ||
        lesson < 0 ||
        lesson > 3
      )
        fail(400, "Unknown lesson.");
      statement("INSERT OR IGNORE INTO progress VALUES(?,?,?)").run(
        owner,
        course,
        lesson,
      );
      return send(res, { ok: true });
    }
    if (resource === "notes") {
      if (method === "GET") {
        const notes = statement(
          "SELECT id,title,body,revision FROM notes WHERE owner=? ORDER BY rowid DESC",
        ).all(owner);
        const files = statement(
          "SELECT f.id,f.note,f.name,length(f.data) AS size FROM files f JOIN notes n ON f.note=n.id WHERE n.owner=?",
        ).all(owner);
        return send(
          res,
          notes.map((n) => ({
            ...n,
            files: files.filter((f) => f.note === n.id),
          })),
        );
      }
      if (method === "DELETE" && id && !action) {
        const result = statement(
          "DELETE FROM notes WHERE owner=? AND id=?",
        ).run(owner, id);
        if (!result.changes) fail(404, "Note not found.");
        return send(res, { deleted: true });
      }
      const data = await body(req, action === "files" ? 7100000 : 160000);
      if (method === "POST" && !id) {
        const nid = textValue(data.id, 100, "note id");
        if (
          statement("SELECT count(*) n FROM notes WHERE owner=?").get(owner)
            .n >= 300
        )
          fail(409, "Your notebook has reached 300 notes.");
        const title = textValue(
          data.title || "Untitled note",
          160,
          "note title",
        );
        if (typeof data.body !== "string" || data.body.length > 30000)
          fail(400, "Keep each note under 30,000 characters.");
        statement("INSERT INTO notes(id,owner,title,body) VALUES(?,?,?,?)").run(
          nid,
          owner,
          title,
          data.body,
        );
        return send(
          res,
          { id: nid, title, body: data.body, revision: 1, files: [] },
          201,
        );
      }
      const note = statement(
        "SELECT id,revision FROM notes WHERE owner=? AND id=?",
      ).get(owner, id || "");
      if (!note) fail(404, "Note not found.");
      if (method === "PUT") {
        if (
          typeof data.title !== "string" ||
          data.title.length > 160 ||
          typeof data.body !== "string" ||
          data.body.length > 30000
        )
          fail(400, "This note is too long.");
        const result = statement(
          "UPDATE notes SET title=?,body=?,revision=revision+1 WHERE id=? AND revision=?",
        ).run(data.title, data.body, id, Number(data.revision) || 0);
        if (!result.changes)
          fail(
            409,
            "This note changed in another tab. Save your draft as a new note.",
          );
        return send(res, { revision: note.revision + 1 });
      }
      if (method === "POST" && action === "files") {
        const name = textValue(data.name, 220, "file name");
        if (typeof data.content !== "string") fail(400, "Choose a file.");
        const bytes = Buffer.from(data.content, "base64");
        if (bytes.length > 5 * 1024 * 1024)
          fail(413, "Choose a file up to 5 MB.");
        const used = statement(
          "SELECT coalesce(sum(length(data)),0) n FROM files JOIN notes ON files.note=notes.id WHERE notes.owner=?",
        ).get(owner).n;
        if (used + bytes.length > 50 * 1024 * 1024)
          fail(413, "Your notebook file limit is 50 MB.");
        const fid = randomUUID();
        statement("INSERT INTO files VALUES(?,?,?,?)").run(
          fid,
          id,
          name,
          bytes,
        );
        return send(res, { id: fid, name, size: bytes.length }, 201);
      }
    }
    if (resource === "files" && method === "GET") {
      const file = statement(
        "SELECT name,data FROM files JOIN notes ON files.note=notes.id WHERE files.id=? AND notes.owner=?",
      ).get(id || "", owner);
      if (!file) fail(404, "File not found.");
      res.writeHead(200, {
        "Content-Type": "application/octet-stream",
        "Content-Disposition":
          "attachment; filename*=UTF-8''" + encodeURIComponent(file.name),
      });
      return res.end(Buffer.from(file.data));
    }
    if (resource === "exams" && exams.has(id)) {
      const exam = exams.get(id);
      if (method === "GET") return send(res, publicExam(exam));
      if (method === "POST") {
        limit("exam:" + owner, 100);
        const { choices, fields } = await body(req);
        if (
          !Array.isArray(choices) ||
          choices.length !== 3 ||
          !Array.isArray(fields) ||
          fields.length !== exam.keys.length ||
          ![...fields, ...choices].every(
            (v) => typeof v === "string" && v.trim() && v.length <= 200,
          )
        )
          fail(400, "Complete both parts before submitting.");
        const result = grade(exam, choices, fields),
          issued = new Date().toISOString();
        transaction(() => {
          statement(
            "INSERT INTO attempts(owner,course,objective,practical,passed,issued) VALUES(?,?,?,?,?,?)",
          ).run(
            owner,
            id,
            result.objective,
            result.practical,
            Number(result.passed),
            issued,
          );
          if (user.name && result.passed) issue(owner, id, user.name, issued);
        });
        return send(res, result);
      }
    }
    if (resource === "typing") {
      if (method === "GET" && id === "stats") {
        const runs = statement(
          "SELECT wpm,raw_wpm AS rawWpm,accuracy,consistency,duration,mode,word_count AS wordCount,passed,registration,issued FROM typing_tests WHERE owner=? ORDER BY id DESC LIMIT 25",
        ).all(owner);
        const certRow = statement(
          "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE owner=? AND course='english-typing'",
        ).get(owner);
        const certificate = formatCertRow(certRow);
        return send(res, {
          runs,
          certificate: certificate
            ? {
                ...certificate,
                verifyUrl: new URL(certificate.verifyPath, origin).href,
                qrSvg: qrSvg(new URL(certificate.verifyPath, origin).href),
              }
            : null,
        });
      }
      if (method === "POST" && id === "record") {
        limit("typing:" + owner, 120);
        const data = await body(req);
        const wpm = Math.max(0, Math.min(300, Math.round(Number(data.wpm) || 0)));
        const rawWpm = Math.max(0, Math.min(350, Math.round(Number(data.rawWpm) || wpm)));
        const accuracy = Math.max(0, Math.min(100, Math.round(Number(data.accuracy) || 0)));
        const consistency = Math.max(0, Math.min(100, Math.round(Number(data.consistency) || 0)));
        const duration = Math.max(1, Math.min(3600, Math.round(Number(data.duration) || 1)));
        const wordCount = Math.max(0, Math.min(2000, Math.round(Number(data.wordCount) || 0)));
        const testMode = ["time", "words", "passage"].includes(data.mode)
          ? data.mode
          : "time";
        const issued = new Date().toISOString();
        statement(
          "INSERT INTO typing_tests(owner,wpm,raw_wpm,accuracy,consistency,duration,mode,word_count,passed,registration,issued) VALUES(?,?,?,?,?,?,?,?,0,NULL,?)",
        ).run(
          owner,
          wpm,
          rawWpm,
          accuracy,
          consistency,
          duration,
          testMode,
          wordCount,
          issued,
        );
        return send(res, { ok: true, recorded: true });
      }
      if (method === "POST" && id === "certify") {
        limit("typing-cert:" + owner, 60);
        const data = await body(req);
        const wpm = Math.round(Number(data.wpm) || 0);
        const rawWpm = Math.max(wpm, Math.round(Number(data.rawWpm) || wpm));
        const accuracy = Math.round(Number(data.accuracy) || 0);
        const consistency = Math.max(
          0,
          Math.min(100, Math.round(Number(data.consistency) || 0)),
        );
        const duration = Math.round(Number(data.duration) || 0);
        const wordCount = Math.round(Number(data.wordCount) || 0);
        const testMode = ["time", "words", "passage"].includes(data.mode)
          ? data.mode
          : "time";
        const holderName = textValue(
          data.name || user.name || "EduPath Learner",
          80,
          "your name",
        );

        if (wpm < 60 || wpm > 300) {
          fail(
            400,
            "Minimum 60 WPM net typing speed is required to activate your official Typing Certificate.",
          );
        }
        if (accuracy < 60 || accuracy > 100) {
          fail(
            400,
            "Minimum 60% accuracy is required along with 60+ WPM to activate your Typing Certificate.",
          );
        }
        if (duration < 10 && wordCount < 10) {
          fail(
            400,
            "Complete at least a 10-second or 10-word typing test to activate your official certificate.",
          );
        }

        const issued = new Date().toISOString();
        const year = new Date().getFullYear();
        const sealText = wpm >= 80 ? "80+ WPM ELITE" : "60+ WPM PRO";
        const badge = "ENGLISH TYPING CERTIFICATION";
        const title = "English Touch Typing Mastery";

        let registration;
        let upgraded = false;
        const savedRow = transaction(() => {
          const existing = statement(
            "SELECT * FROM certificates WHERE owner=? AND course='english-typing'",
          ).get(owner);
          if (existing) {
            registration = existing.registration;
            const prevWpm = Number(existing.wpm) || 0;
            const bestWpm = Math.max(prevWpm, wpm);
            const bestAcc = wpm >= prevWpm ? accuracy : existing.accuracy || accuracy;
            const bestRaw = wpm >= prevWpm ? rawWpm : existing.raw_wpm || rawWpm;
            const bestDur = wpm >= prevWpm ? duration : existing.duration || duration;
            upgraded = wpm > prevWpm;
            statement(
              "UPDATE certificates SET name=?,title=?,issued=?,status='ACTIVE',kind='typing',wpm=?,accuracy=?,raw_wpm=?,duration=?,score=?,badge=?,seal_text=? WHERE registration=?",
            ).run(
              holderName,
              title,
              issued,
              bestWpm,
              bestAcc,
              bestRaw,
              bestDur,
              bestWpm,
              badge,
              bestWpm >= 80 ? "80+ WPM ELITE" : "60+ WPM PRO",
              registration,
            );
          } else {
            registration = generateRegistration(`EP-TYP-${year}`);
            statement(
              "INSERT INTO certificates(registration,owner,course,name,title,issued,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text) VALUES(?,?,?,?,?,?,'ACTIVE','typing',?,?,?,?,?,?,?)",
            ).run(
              registration,
              owner,
              "english-typing",
              holderName,
              title,
              issued,
              wpm,
              accuracy,
              rawWpm,
              duration,
              wpm,
              badge,
              sealText,
            );
          }
          statement(
            "INSERT INTO typing_tests(owner,wpm,raw_wpm,accuracy,consistency,duration,mode,word_count,passed,registration,issued) VALUES(?,?,?,?,?,?,?,?,1,?,?)",
          ).run(
            owner,
            wpm,
            rawWpm,
            accuracy,
            consistency,
            duration,
            testMode,
            wordCount,
            registration,
            issued,
          );
          return statement(
            "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE registration=?",
          ).get(registration);
        });

        const certificate = formatCertRow(savedRow);
        const verifyUrl = new URL(certificate.verifyPath, origin).href;
        const svg = qrSvg(verifyUrl);

        return send(
          res,
          {
            ok: true,
            activated: true,
            upgraded,
            status: "ACTIVE",
            registration: certificate.registration,
            verifyPath: certificate.verifyPath,
            verifyUrl,
            qrUrl: certificate.qrUrl,
            qrSvg: svg,
            certificate,
          },
          201,
        );
      }
    }
    if (resource === "quiz" && id === "certify" && method === "POST") {
      limit("quiz-cert:" + owner, 60);
      const data = await body(req);
      const course = textValue(data.course, 100, "course id");
      const title = textValue(data.title, 140, "certificate title");
      const holderName = textValue(
        data.name || user.name || "EduPath Learner",
        80,
        "your name",
      );
      const score = Math.round(Number(data.score) || 0);
      if (score < 60 || score > 100) {
        fail(400, "Score 60% or higher to activate your quiz certificate.");
      }
      const badge =
        typeof data.badge === "string" ? data.badge.trim().slice(0, 80) : "";
      const sealText =
        typeof data.sealText === "string"
          ? data.sealText.trim().slice(0, 40)
          : "CERTIFIED";
      const prefixClean =
        typeof data.prefix === "string" && /^[A-Z0-9]{2,4}$/.test(data.prefix)
          ? data.prefix
          : "QZ";
      const issued = new Date().toISOString();
      const year = new Date().getFullYear();

      const savedRow = transaction(() => {
        const existing = statement(
          "SELECT * FROM certificates WHERE owner=? AND course=?",
        ).get(owner, course);
        if (existing) {
          const bestScore = Math.max(Number(existing.score) || 0, score);
          statement(
            "UPDATE certificates SET name=?,title=?,issued=?,status='ACTIVE',kind='quiz',score=?,badge=?,seal_text=? WHERE registration=?",
          ).run(
            holderName,
            title,
            issued,
            bestScore,
            badge || existing.badge || "",
            sealText || existing.seal_text || "CERTIFIED",
            existing.registration,
          );
          return statement(
            "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE registration=?",
          ).get(existing.registration);
        }
        const registration = generateRegistration(`EP-${prefixClean}-${year}`);
        statement(
          "INSERT INTO certificates(registration,owner,course,name,title,issued,status,kind,score,badge,seal_text) VALUES(?,?,?,?,?,?,'ACTIVE','quiz',?,?,?)",
        ).run(
          registration,
          owner,
          course,
          holderName,
          title,
          issued,
          score,
          badge,
          sealText,
        );
        return statement(
          "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE registration=?",
        ).get(registration);
      });

      const certificate = formatCertRow(savedRow);
      const verifyUrl = new URL(certificate.verifyPath, origin).href;
      const svg = qrSvg(verifyUrl);
      return send(
        res,
        {
          ok: true,
          activated: true,
          status: "ACTIVE",
          registration: certificate.registration,
          verifyPath: certificate.verifyPath,
          verifyUrl,
          qrUrl: certificate.qrUrl,
          qrSvg: svg,
          certificate,
        },
        201,
      );
    }
    if (resource === "certificates") {
      if (method === "GET") return send(res, awardList(owner));
      if (method === "POST") {
        await body(req);
        if (user.name) {
          const passed = statement(
            "SELECT course,min(issued) issued FROM attempts WHERE owner=? AND passed=1 GROUP BY course",
          ).all(owner);
          transaction(() =>
            passed.forEach((a) => issue(owner, a.course, user.name, a.issued)),
          );
        }
        return send(res, awardList(owner));
      }
    }
    fail(404, "Page not found.");
  } catch (e) {
    if (!e.status) console.error(e.message);
    if (!res.headersSent)
      send(
        res,
        {
          error: e.status
            ? e.message
            : "Could not complete this request. Please try again.",
        },
        e.status || 500,
      );
  }
}
function issue(owner, course, name, issued) {
  const registration = "EP-" + randomBytes(8).toString("hex").toUpperCase();
  statement(
    "INSERT OR IGNORE INTO certificates(registration,owner,course,name,title,issued,status,kind) VALUES(?,?,?,?,?,?,'ACTIVE','course')",
  ).run(
    registration,
    owner,
    course,
    name,
    exams.get(course).title,
    issued,
  );
}
