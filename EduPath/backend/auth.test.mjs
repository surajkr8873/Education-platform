import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { handleApi } from "./api.mjs";
import { guardAssets } from "./assets.mjs";
import { sessionKey } from "./auth.mjs";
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
        if (data) yield Buffer.from(JSON.stringify(data));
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
        this.body = text ? JSON.parse(text) : null;
      },
    };
    const assets = guardAssets(db);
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
  const email = randomUUID() + "@example.org";
  const phone = "9" + String(Date.now()).slice(-9);
  const password = randomUUID();
  const profile = { name: "Test Learner", phone, email, password };
  const pdf = "/notes-pdf/lesson.pdf";
  for (const path of [
    "/api/session",
    "/api/notes",
    "/api/verify/ABC",
    "/api/exams/1",
    pdf,
    "/private/App-123.js",
  ]) {
    const result = await call(path);
    assert.equal(result.status, 401, path);
    assert.equal(result.cookie, undefined);
  }
  assert.equal((await call("/api/google-auth", { email })).status, 401);
  assert.equal(
    (await call("/api/register", { ...profile, phone: "" })).status,
    400,
  );
  assert.equal(
    (await call("/api/register", { ...profile, password: "short" })).status,
    400,
  );
  const signup = await call("/api/register", profile);
  assert.equal(signup.status, 200);
  assert.match(
    signup.headers["Set-Cookie"],
    /HttpOnly; SameSite=Lax; Path=\/; Max-Age=15552000; Secure/,
  );
  const first = signup.cookie;
  const session = await call("/api/session", null, first);
  assert.equal(session.body.email, email);
  assert.equal(session.body.phone, phone);
  assert.equal(session.body.name, profile.name);
  assert.equal(session.body.credential, undefined);
  const saved = await db
    .statement("SELECT credential FROM users WHERE email=?")
    .get(email);
  assert.match(saved.credential, /^[a-f0-9]{32}:[a-f0-9]{128}$/);
  assert.equal((await call(pdf, null, first)).status, 200);
  assert.equal(
    (
      await call("/api/register", {
        ...profile,
        email: "new-" + email,
        phone: "+91 " + phone,
      })
    ).status,
    409,
  );
  assert.equal(
    (
      await call("/api/register", {
        ...profile,
        email: email.toUpperCase(),
        phone: "8" + phone.slice(1),
      })
    ).status,
    409,
  );
  assert.equal(
    (await call("/api/login", { identifier: phone, password: "invalid" }))
      .status,
    401,
  );
  const second = await call("/api/login", {
    identifier: "+91-" + phone,
    password,
    remember: false,
  });
  assert.equal(second.status, 200);
  assert.doesNotMatch(second.headers["Set-Cookie"], /Max-Age/);
  assert.equal(
    (await call("/api/session", null, second.cookie)).body.owner,
    session.body.owner,
  );
  const note = { id: randomUUID(), title: "Test", body: "My draft" };
  assert.equal((await call("/api/notes", note, first)).status, 201);
  assert.equal(
    (await call("/api/notes", null, second.cookie)).body[0].body,
    note.body,
  );
  const certificate = await call(
    "/api/quiz/certify",
    { course: "sample", score: 84, title: "Study test" },
    first,
  );
  assert.equal(certificate.status, 201);
  const verifyPath = "/api/verify/" + certificate.body.registration;
  assert.equal((await call(verifyPath)).status, 401);
  assert.equal((await call(verifyPath, null, first)).body.name, profile.name);
  const other = await call("/api/register", {
    ...profile,
    email: "other-" + email,
    phone: "8" + phone.slice(1),
  });
  assert.equal(other.status, 200);
  assert.deepEqual((await call("/api/notes", null, other.cookie)).body, []);
  assert.equal(
    (await call("/api/profile", { phone }, other.cookie)).status,
    409,
  );
  assert.equal(
    (await call("/api/account", null, other.cookie, "DELETE")).status,
    200,
  );
  const next = randomUUID();
  const change = await call(
    "/api/password",
    { currentPassword: password, newPassword: next },
    first,
  );
  assert.equal(change.status, 200);
  assert.equal((await call("/api/session", null, second.cookie)).status, 401);
  assert.equal((await call("/api/logout", {}, change.cookie)).status, 200);
  assert.equal((await call(pdf, null, change.cookie)).status, 401);

  // Forgot Password via registered Email + Mobile Number (no OTP)
  const resetPw = randomUUID();
  assert.equal(
    (
      await call("/api/password/reset", {
        email,
        phone: "8" + phone.slice(1),
        newPassword: resetPw,
      })
    ).status,
    400,
  );
  const resetDone = await call("/api/password/reset", {
    email: email.toUpperCase(),
    phone: "+91 " + phone,
    newPassword: resetPw,
  });
  assert.equal(resetDone.status, 200);
  assert.equal(
    (await call("/api/login", { identifier: email, password: next })).status,
    401,
  );
  const login = await call("/api/login", {
    identifier: email.toUpperCase(),
    password: resetPw,
  });
  assert.equal(login.status, 200);
  const key = sessionKey({ headers: { cookie: login.cookie } });
  await db.statement("UPDATE sessions SET expires=0 WHERE token=?").run(key);
  assert.equal((await call("/api/session", null, login.cookie)).status, 401);
  const last = await call("/api/login", {
    identifier: phone,
    password: resetPw,
  });
  assert.equal(
    (await call("/api/account", null, last.cookie, "DELETE")).status,
    200,
  );
  assert.equal((await call("/api/session", null, last.cookie)).status, 401);
}

test("SQLite account lifecycle and protected content", () => exercise(sqlite));
const testUrl = process.env.EDUPATH_TEST_DATABASE_URL;
test(
  "PostgreSQL account lifecycle and protected content",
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
