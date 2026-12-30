import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { handleApi } from "./api.mjs";
import { guardAssets } from "./assets.mjs";
import { sqlite } from "./node-api.mjs";
import { createPostgres } from "./postgres.mjs";

process.env.EDUPATH_DB = ":memory:";
const origin = "https://edu.example.org";

function client(db) {
  return async function call(
    path,
    data,
    cookie,
    method = data ? "POST" : "GET",
  ) {
    const headers = {};
    const req = {
      url: path,
      method,
      headers: {
        host: "edu.example.org",
        origin,
        cookie,
        "content-type": "application/json",
      },
      socket: { encrypted: true, remoteAddress: "test" },
      async *[Symbol.asyncIterator]() {
        if (data !== undefined && data !== null)
          yield Buffer.from(JSON.stringify(data));
      },
    };
    const res = {
      setHeader(key, value) {
        headers[key] = value;
      },
      writeHead(status, values) {
        this.status = status;
        Object.assign(headers, values);
      },
      end(text) {
        this.raw = text;
        if (!text) {
          this.body = null;
          return;
        }
        try {
          this.body = JSON.parse(text);
        } catch {
          this.body = text;
        }
      },
    };
    const assets = guardAssets();
    await handleApi(
      req,
      res,
      () => assets(req, res, () => res.writeHead(200)),
      db,
    );
    return {
      status: res.status,
      body: res.body,
      cookie: headers["Set-Cookie"]?.split(";")[0],
      headers,
    };
  };
}

async function exercise(db) {
  const call = client(db);

  // 1. Public assets, health, and exams work immediately with no login
  assert.equal((await call("/api/health")).status, 200);
  assert.equal((await call("/notes-pdf/lesson.pdf")).status, 200);
  assert.equal((await call("/notes-pdf/../secret.pdf")).status, 400);
  assert.equal((await call("/api/exams/1")).status, 200);

  // 2. Old login/register/password endpoints are removed
  for (const removed of [
    "/api/login",
    "/api/register",
    "/api/logout",
    "/api/password",
    "/api/password/reset",
  ]) {
    assert.equal((await call(removed, {})).status, 404, removed);
  }

  // 3. First visit automatically receives an anonymous visitor session with zero details
  const firstSession = await call("/api/session");
  assert.equal(firstSession.status, 200);
  assert.equal(firstSession.body.mode, "online");
  assert.equal(firstSession.body.name, "");
  assert.deepEqual(firstSession.body.progress, {});
  assert.deepEqual(firstSession.body.certificates, []);
  assert.match(
    firstSession.headers["Set-Cookie"],
    /^edu_visitor=[a-f0-9]{64}; HttpOnly; SameSite=Lax; Path=\/; Max-Age=15552000; Secure$/,
  );
  const visitorA = firstSession.cookie;

  // 4. Progress & notes work immediately for Visitor A and stay isolated from Visitor B
  assert.equal(
    (await call("/api/progress", { course: "1", lesson: 0 }, visitorA)).status,
    200,
  );
  const note = { id: randomUUID(), title: "Study Plan", body: "Start with HTML" };
  assert.equal((await call("/api/notes", note, visitorA)).status, 201);
  assert.equal((await call("/api/notes", null, visitorA)).body[0].body, note.body);

  const visitorBNotes = await call("/api/notes");
  assert.equal(visitorBNotes.status, 200);
  assert.deepEqual(visitorBNotes.body, []);
  assert.ok(visitorBNotes.cookie && visitorBNotes.cookie !== visitorA);

  // 5. Quiz and typing certificates activate with zero personal details and are publicly verifiable
  const quizCert = await call(
    "/api/quiz/certify",
    { course: "python", score: 86, title: "Python Programming" },
    visitorA,
  );
  assert.equal(quizCert.status, 201);
  assert.equal(quizCert.body.certificate.name, "EduPath Learner");

  const verifyPath = "/api/verify/" + quizCert.body.registration;
  const publicVerify = await call(verifyPath);
  assert.equal(publicVerify.status, 200);
  assert.equal(publicVerify.body.name, "EduPath Learner");
  assert.equal(publicVerify.body.status, "ACTIVE");

  const publicQr = await call(verifyPath + "/qr");
  assert.equal(publicQr.status, 200);
  assert.match(String(publicQr.body), /^<svg /);

  const typingCert = await call(
    "/api/typing/certify",
    { wpm: 68, rawWpm: 72, accuracy: 96, duration: 60, wordCount: 70, mode: "time" },
    visitorA,
  );
  assert.equal(typingCert.status, 201);
  assert.equal(typingCert.body.certificate.name, "EduPath Learner");

  // 6. Optional display name can be set or cleared without any account details
  assert.equal(
    (await call("/api/profile", { name: "Open Learner" }, visitorA)).status,
    200,
  );
  assert.equal(
    (await call("/api/session", null, visitorA)).body.name,
    "Open Learner",
  );
  assert.equal(
    (await call("/api/profile", { name: "" }, visitorA)).status,
    200,
  );
  assert.equal((await call("/api/session", null, visitorA)).body.name, "");
}

test("SQLite open access workspace and public verification", () =>
  exercise(sqlite));
const testUrl = process.env.EDUPATH_TEST_DATABASE_URL;
test(
  "PostgreSQL open access workspace and public verification",
  { skip: !testUrl },
  async () => {
    const db = createPostgres(testUrl);
    try {
      await db.initialize();
      await exercise(db);
    } finally {
      await db.close();
    }
  },
);
