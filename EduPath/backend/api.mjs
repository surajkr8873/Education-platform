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
    CREATE TABLE IF NOT EXISTS password_resets(email TEXT PRIMARY KEY, code TEXT, expires INTEGER, attempts INTEGER DEFAULT 0);
    CREATE INDEX IF NOT EXISTS note_owner ON notes(owner);
    CREATE INDEX IF NOT EXISTS file_note ON files(note);`);
  try {
    database.exec("ALTER TABLE users ADD COLUMN phone TEXT");
  } catch {
    // column already exists
  }
  try {
    database.exec("ALTER TABLE users ADD COLUMN provider TEXT");
  } catch {
    // column already exists
  }
  try {
    database.exec("ALTER TABLE users ADD COLUMN has_password INTEGER DEFAULT 1");
  } catch {
    // column already exists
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
function awardList(id) {
  return statement(
    "SELECT registration,name,title,issued,course FROM certificates WHERE owner=? ORDER BY issued DESC",
  ).all(id);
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 8} ${size + 8}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="${cells.join("")}"/></svg>`;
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
      const record = statement(
        "SELECT registration,name,title,issued,course FROM certificates WHERE registration=?",
      ).get(id || "");
      if (!record)
        fail(404, "No certificate matches that registration number.");
      if (action === "qr") {
        res.writeHead(200, { "Content-Type": "image/svg+xml" });
        res.end(qrSvg(new URL("/verify/" + id, origin).href));
        return;
      }
      return send(res, record);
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
    if (resource === "certificates") {
      if (method === "GET") return send(res, awardList(owner));
      if (method === "POST") {
        await body(req);
        if (!user.name) fail(403, "Sign in to put your name on a certificate.");
        const passed = statement(
          "SELECT course,min(issued) issued FROM attempts WHERE owner=? AND passed=1 GROUP BY course",
        ).all(owner);
        transaction(() =>
          passed.forEach((a) => issue(owner, a.course, user.name, a.issued)),
        );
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
  statement("INSERT OR IGNORE INTO certificates VALUES(?,?,?,?,?,?)").run(
    registration,
    owner,
    course,
    name,
    exams.get(course).title,
    issued,
  );
}
