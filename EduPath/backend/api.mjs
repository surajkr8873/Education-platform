import { Buffer } from "node:buffer";
import { randomBytes, randomUUID } from "node:crypto";
import {
  authenticate,
  currentUser,
  logout,
  resetPassword,
  updatePassword,
  updateProfile,
  fail,
} from "./auth.mjs";
import QRCode from "./vendor/QRCode/index.mjs";
import { exams, publicExam, grade } from "./assessments.mjs";

const textValue = (s, max, title) => {
  if (typeof s !== "string" || !s.trim() || s.length > max)
    fail(400, "Check " + title + " and try again.");
  return s.trim();
};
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
async function awardList(statement, id) {
  return (
    await statement(
      "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE owner=? ORDER BY issued DESC",
    ).all(id)
  ).map(formatCertRow);
}
function* generateRegistration(statement, prefix = "EP-2026") {
  for (let i = 0; i < 12; i++) {
    const code = `${prefix}-${randomBytes(3).toString("hex").toUpperCase()}`;
    const exists = yield statement(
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
export async function handleApi(req, res, next, db) {
  const { statement, transaction } = db;
  const path = (req.url || "/").split("?")[0];
  if (!path.startsWith("/api/")) return next();
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  try {
    const method = req.method;
    const proto =
      String(req.headers["x-forwarded-proto"] || "")
        .split(",")[0]
        .trim()
        .toLowerCase() === "https" ||
      req.socket?.encrypted ||
      process.env.EDUPATH_HTTPS === "1"
        ? "https://"
        : "http://";
    const forwardedHost = String(req.headers["x-forwarded-host"] || "")
      .split(",")[0]
      .trim();
    const primaryHost = forwardedHost || req.headers.host;
    const origin = process.env.EDUPATH_ORIGIN || proto + primaryHost;
    const allowedOrigins = new Set(
      [
        process.env.EDUPATH_ORIGIN,
        req.headers.host && proto + req.headers.host,
        forwardedHost && proto + forwardedHost,
      ].filter(Boolean),
    );
    if (
      method !== "GET" &&
      req.headers.origin &&
      !allowedOrigins.has(req.headers.origin)
    )
      fail(403, "Please submit this form from EduPath.");
    const [, , resource, id, action] = path.split("/");
    if (method === "GET" && path === "/api/health") {
      return send(res, { ok: true, service: "edupath" });
    }
    if (method === "POST" && path === "/api/logout") {
      await body(req);
      await logout(req, res, db);
      return send(res, { ok: true });
    }
    const user = await currentUser(req, statement);
    if (method === "POST" && path === "/api/password/reset") {
      if (user) fail(409, "Sign out or use Settings to change your password.");
      limit("auth:" + req.socket.remoteAddress);
      return send(res, await resetPassword(db, await body(req, 4096)));
    }
    if (method === "POST" && ["/api/register", "/api/login"].includes(path)) {
      if (user) fail(409, "Sign out before changing accounts.");
      limit("auth:" + req.socket.remoteAddress);
      await authenticate(
        req,
        res,
        db,
        await body(req, 4096),
        resource === "register",
      );
      return send(res, { ok: true });
    }
    if (!user) fail(401, "Log in to access EduPath.");
    const owner = user.id;
    if (
      req.headers["x-edupath-owner"] &&
      req.headers["x-edupath-owner"] !== owner
    )
      fail(401, "Your account changed. Please reload.");
    if (resource === "verify" && method === "GET") {
      const lookupCode = decodeURIComponent(id || "")
        .trim()
        .toUpperCase();
      const rawRecord = await statement(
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
          "Cache-Control": "private, no-store",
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
    if (resource === "session" && method === "GET") {
      const progress = {};
      for (const row of await statement(
        "SELECT course,lesson FROM progress WHERE owner=? ORDER BY lesson",
      ).all(owner))
        (progress[row.course] ??= []).push(row.lesson);
      return send(res, {
        owner,
        expires: Number(user.expires),
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        provider: user.provider || "email",
        hasPassword: user.has_password !== 0,
        progress,
        certificates: await awardList(statement, owner),
      });
    }
    if ((resource === "profile" || resource === "phone") && method === "POST") {
      const data = await body(req);
      const name =
        data.name === undefined
          ? user.name
          : textValue(data.name, 80, "your name");
      const phone =
        data.phone !== undefined || resource === "phone"
          ? textValue(data.phone, 28, "phone number")
          : undefined;
      return send(res, await updateProfile(db, user, name, phone));
    }
    if (resource === "account" && method === "DELETE") {
      await transaction(function* (sql) {
        for (const table of [
          "sessions",
          "progress",
          "notes",
          "attempts",
          "certificates",
          "typing_tests",
        ])
          yield sql("DELETE FROM " + table + " WHERE owner=?").run(owner);
        yield sql("DELETE FROM users WHERE id=?").run(owner);
      });
      await logout(req, res, db);
      return send(res, { ok: true, deleted: true });
    }
    if (resource === "password" && method === "POST") {
      limit("auth:" + req.socket.remoteAddress);
      await updatePassword(req, res, db, user, await body(req, 4096));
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
      await statement(
        "INSERT INTO progress VALUES(?,?,?) ON CONFLICT DO NOTHING",
      ).run(owner, course, lesson);
      return send(res, { ok: true });
    }
    if (resource === "notes") {
      if (method === "GET") {
        const notes = await statement(
          "SELECT id,title,body,revision FROM notes WHERE owner=? ORDER BY rowid DESC",
        ).all(owner);
        const files = await statement(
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
        const result = await statement(
          "DELETE FROM notes WHERE owner=? AND id=?",
        ).run(owner, id);
        if (!result.changes) fail(404, "Note not found.");
        return send(res, { deleted: true });
      }
      const data = await body(req, action === "files" ? 7100000 : 160000);
      if (method === "POST" && !id) {
        const nid = textValue(data.id, 100, "note id");
        if (
          (
            await statement("SELECT count(*) n FROM notes WHERE owner=?").get(
              owner,
            )
          ).n >= 300
        )
          fail(409, "Your notebook has reached 300 notes.");
        const title = textValue(
          data.title || "Untitled note",
          160,
          "note title",
        );
        if (typeof data.body !== "string" || data.body.length > 30000)
          fail(400, "Keep each note under 30,000 characters.");
        await statement(
          "INSERT INTO notes(id,owner,title,body) VALUES(?,?,?,?)",
        ).run(nid, owner, title, data.body);
        return send(
          res,
          { id: nid, title, body: data.body, revision: 1, files: [] },
          201,
        );
      }
      const note = await statement(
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
        const result = await statement(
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
        const used = (
          await statement(
            "SELECT coalesce(sum(length(data)),0) n FROM files JOIN notes ON files.note=notes.id WHERE notes.owner=?",
          ).get(owner)
        ).n;
        if (Number(used) + bytes.length > 50 * 1024 * 1024)
          fail(413, "Your notebook file limit is 50 MB.");
        const fid = randomUUID();
        await statement("INSERT INTO files VALUES(?,?,?,?)").run(
          fid,
          id,
          name,
          bytes,
        );
        return send(res, { id: fid, name, size: bytes.length }, 201);
      }
    }
    if (resource === "files" && method === "GET") {
      const file = await statement(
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
        await transaction(function* (statement) {
          yield statement(
            "INSERT INTO attempts(owner,course,objective,practical,passed,issued) VALUES(?,?,?,?,?,?)",
          ).run(
            owner,
            id,
            result.objective,
            result.practical,
            Number(result.passed),
            issued,
          );
          if (user.name && result.passed)
            yield* issue(statement, owner, id, user.name, issued);
        });
        return send(res, result);
      }
    }
    if (resource === "typing") {
      if (method === "GET" && id === "stats") {
        const runs = await statement(
          'SELECT wpm,raw_wpm AS "rawWpm",accuracy,consistency,duration,mode,word_count AS "wordCount",passed,registration,issued FROM typing_tests WHERE owner=? ORDER BY id DESC LIMIT 25',
        ).all(owner);
        const certRow = await statement(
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
        const wpm = Math.max(
          0,
          Math.min(300, Math.round(Number(data.wpm) || 0)),
        );
        const rawWpm = Math.max(
          0,
          Math.min(350, Math.round(Number(data.rawWpm) || wpm)),
        );
        const accuracy = Math.max(
          0,
          Math.min(100, Math.round(Number(data.accuracy) || 0)),
        );
        const consistency = Math.max(
          0,
          Math.min(100, Math.round(Number(data.consistency) || 0)),
        );
        const duration = Math.max(
          1,
          Math.min(3600, Math.round(Number(data.duration) || 1)),
        );
        const wordCount = Math.max(
          0,
          Math.min(2000, Math.round(Number(data.wordCount) || 0)),
        );
        const testMode = ["time", "words", "passage"].includes(data.mode)
          ? data.mode
          : "time";
        const issued = new Date().toISOString();
        await statement(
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
        const savedRow = await transaction(function* (statement) {
          const existing = yield statement(
            "SELECT * FROM certificates WHERE owner=? AND course='english-typing'",
          ).get(owner);
          if (existing) {
            registration = existing.registration;
            const prevWpm = Number(existing.wpm) || 0;
            const bestWpm = Math.max(prevWpm, wpm);
            const bestAcc =
              wpm >= prevWpm ? accuracy : existing.accuracy || accuracy;
            const bestRaw =
              wpm >= prevWpm ? rawWpm : existing.raw_wpm || rawWpm;
            const bestDur =
              wpm >= prevWpm ? duration : existing.duration || duration;
            upgraded = wpm > prevWpm;
            yield statement(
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
            registration = yield* generateRegistration(
              statement,
              `EP-TYP-${year}`,
            );
            yield statement(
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
          yield statement(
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
          return yield statement(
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

      const savedRow = await transaction(function* (statement) {
        const existing = yield statement(
          "SELECT * FROM certificates WHERE owner=? AND course=?",
        ).get(owner, course);
        if (existing) {
          const bestScore = Math.max(Number(existing.score) || 0, score);
          yield statement(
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
          return yield statement(
            "SELECT registration,name,title,issued,course,status,kind,wpm,accuracy,raw_wpm,duration,score,badge,seal_text FROM certificates WHERE registration=?",
          ).get(existing.registration);
        }
        const registration = yield* generateRegistration(
          statement,
          `EP-${prefixClean}-${year}`,
        );
        yield statement(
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
        return yield statement(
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
      if (method === "GET") return send(res, await awardList(statement, owner));
      if (method === "POST") {
        await body(req);
        if (user.name) {
          const passed = await statement(
            "SELECT course,min(issued) issued FROM attempts WHERE owner=? AND passed=1 GROUP BY course",
          ).all(owner);
          await transaction(function* (statement) {
            for (const a of passed)
              yield* issue(statement, owner, a.course, user.name, a.issued);
          });
        }
        return send(res, await awardList(statement, owner));
      }
    }
    fail(404, "Page not found.");
  } catch (e) {
    if (
      e.code === "23505" ||
      e.errcode === 2067 ||
      e.message?.includes("UNIQUE constraint failed: users.")
    )
      return send(
        res,
        { error: "This email or phone number is already registered." },
        409,
      );
    if (!e.status) console.error(e.code || e.name);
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
function* issue(statement, owner, course, name, issued) {
  const registration = "EP-" + randomBytes(8).toString("hex").toUpperCase();
  yield statement(
    "INSERT INTO certificates(registration,owner,course,name,title,issued,status,kind) VALUES(?,?,?,?,?,?,'ACTIVE','course') ON CONFLICT DO NOTHING",
  ).run(registration, owner, course, name, exams.get(course).title, issued);
}
