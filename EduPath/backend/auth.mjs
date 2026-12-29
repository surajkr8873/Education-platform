import {
  randomBytes,
  randomUUID,
  scrypt,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { Buffer } from "node:buffer";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const lifetime = 180 * 86400;
export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

function normalizeEmail(raw) {
  const email = typeof raw === "string" && raw.trim().toLowerCase();
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    fail(400, "Enter a valid email address.");
  return email;
}

export function phoneKey(raw) {
  if (
    typeof raw !== "string" ||
    raw.length > 28 ||
    !/^\+?[\d ()-]+$/.test(raw.trim())
  )
    return null;
  let digits = raw.replace(/\D/g, "");
  if (!raw.trim().startsWith("+")) {
    if (/^0\d{10}$/.test(digits)) digits = digits.slice(1);
    if (digits.length === 10) digits = "91" + digits;
    else if (!digits.startsWith("91")) return null;
  }
  return /^[1-9]\d{7,14}$/.test(digits) &&
    (!digits.startsWith("91") || digits.length === 12)
    ? digits
    : null;
}

function checkPhone(raw) {
  const key = phoneKey(raw);
  if (!key)
    fail(
      400,
      "Enter a 10-digit mobile number or include the country code, e.g. +44.",
    );
  return key;
}

async function hashPassword(password) {
  if (
    typeof password !== "string" ||
    password.trim().length < 8 ||
    password.length > 256
  )
    fail(400, "Use 8–256 characters for your password.");
  const salt = randomBytes(16).toString("hex");
  const hash = await derive(password, salt, 64);
  return salt + ":" + hash.toString("hex");
}

async function matches(password, account) {
  const [salt, expected] = (
    account?.credential || "placeholder:" + "00".repeat(64)
  ).split(":");
  const actual = await derive(password, salt, 64);
  return (
    timingSafeEqual(actual, Buffer.from(expected, "hex")) &&
    !!account?.has_password
  );
}

function digest(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function sessionKey(req) {
  const token = req.headers.cookie?.match(
    /(?:^|;\s*)edu_session=([a-f0-9]{64})(?:;|$)/,
  )?.[1];
  return token && digest(token);
}

function cookie(req, res, token, remember = true) {
  const secure = req.socket.encrypted || process.env.EDUPATH_HTTPS === "1";
  const age = token ? (remember ? "; Max-Age=" + lifetime : "") : "; Max-Age=0";
  res.setHeader(
    "Set-Cookie",
    "edu_session=" +
      token +
      "; HttpOnly; SameSite=Lax; Path=/" +
      age +
      (secure ? "; Secure" : ""),
  );
}

export async function currentUser(req, statement) {
  const token = sessionKey(req);
  if (!token) return null;
  return statement(
    "SELECT u.*,s.expires FROM users u JOIN sessions s ON u.id=s.owner WHERE s.token=? AND s.expires>? AND u.email IS NOT NULL AND u.has_password=1",
  ).get(token, Date.now());
}

function* saveSession(sql, id, token, remember) {
  const now = Date.now();
  yield sql("DELETE FROM sessions WHERE expires<=?").run(now);
  yield sql("INSERT INTO sessions(token,owner,expires) VALUES(?,?,?)").run(
    digest(token),
    id,
    now + 1000 * (remember ? lifetime : 86400),
  );
}

function* checkAvailable(sql, key, owner) {
  if (
    yield sql("SELECT id FROM users WHERE phone_key=? AND id<>?").get(
      key,
      owner,
    )
  )
    fail(409, "This phone number is already registered.");
}

export async function authenticate(req, res, db, data, register) {
  const { statement, transaction } = db;
  const token = randomBytes(32).toString("hex");
  const remember = data.remember !== false;
  if (register) {
    const name = typeof data.name === "string" && data.name.trim();
    const email = normalizeEmail(data.email);
    if (!name || name.length > 80)
      fail(400, "Enter your name (up to 80 characters).");
    const key = checkPhone(data.phone);
    const credential = await hashPassword(data.password);
    const id = randomUUID();
    await transaction(function* (sql) {
      yield* checkAvailable(sql, key, id);
      yield sql(
        "INSERT INTO users(id,name,email,phone,phone_key,credential,provider,has_password) VALUES(?,?,?,?,?,?,'email',1)",
      ).run(id, name, email, data.phone.trim(), key, credential);
      yield* saveSession(sql, id, token, remember);
    });
  } else {
    const raw = data.identifier ?? data.email ?? data.phone;
    const login = typeof raw === "string" && raw.trim().toLowerCase();
    if (
      !login ||
      login.length > 254 ||
      typeof data.password !== "string" ||
      !data.password ||
      data.password.length > 256
    )
      fail(400, "Enter your email or phone number and password.");
    const accounts = login.includes("@")
      ? await statement("SELECT * FROM users WHERE email=?").all(login)
      : await statement("SELECT * FROM users WHERE phone_key=? LIMIT 2").all(
          checkPhone(login),
        );
    const account = accounts.length === 1 ? accounts[0] : null;
    if (!(await matches(data.password, account)))
      fail(401, "Incorrect email, phone number or password.");
    await transaction(function* (sql) {
      if (
        !(yield sql("SELECT id FROM users WHERE id=? AND credential=?").get(
          account.id,
          account.credential,
        ))
      )
        fail(401, "Your account changed. Log in again.");
      yield* saveSession(sql, account.id, token, remember);
    });
  }
  cookie(req, res, token, remember);
}

export async function updatePassword(req, res, db, user, data) {
  if (
    typeof data.currentPassword !== "string" ||
    data.currentPassword.length > 256 ||
    !(await matches(data.currentPassword, user))
  )
    fail(400, "Current password is incorrect.");
  const credential = await hashPassword(data.newPassword);
  const token = randomBytes(32).toString("hex");
  await db.transaction(function* (sql) {
    const result = yield sql(
      "UPDATE users SET credential=? WHERE id=? AND credential=?",
    ).run(credential, user.id, user.credential);
    if (!result.changes) fail(401, "Log in again.");
    const current = sessionKey(req);
    yield sql("DELETE FROM sessions WHERE owner=? AND token<>?").run(
      user.id,
      current,
    );
    const rotated = yield sql("UPDATE sessions SET token=? WHERE token=?").run(
      digest(token),
      current,
    );
    if (!rotated.changes) fail(401, "Log in again.");
  });
  cookie(req, res, token, Number(user.expires) - Date.now() > 86400000);
}

export async function resetPassword(db, data) {
  const email = normalizeEmail(data?.email);
  const key = checkPhone(data?.phone);
  const credential = await hashPassword(data?.newPassword);
  const account = await db
    .statement("SELECT id,phone_key FROM users WHERE email=?")
    .get(email);
  if (!account || account.phone_key !== key)
    fail(400, "Email address and mobile number do not match any account.");
  await db.transaction(function* (sql) {
    const updated = yield sql(
      "UPDATE users SET credential=?, has_password=1 WHERE id=? AND phone_key=?",
    ).run(credential, account.id, key);
    if (!updated.changes)
      fail(400, "Email address and mobile number do not match any account.");
    yield sql("DELETE FROM sessions WHERE owner=?").run(account.id);
  });
  return {
    ok: true,
    message: "Your password has been reset. Log in with your new password.",
  };
}

export async function updateProfile(db, user, name, phone) {
  if (phone === undefined) {
    await db.statement("UPDATE users SET name=? WHERE id=?").run(name, user.id);
  } else {
    const key = checkPhone(phone);
    await db.transaction(function* (sql) {
      yield* checkAvailable(sql, key, user.id);
      yield sql("UPDATE users SET name=?,phone=?,phone_key=? WHERE id=?").run(
        name,
        phone.trim(),
        key,
        user.id,
      );
    });
  }
  return { ok: true, name, phone: phone?.trim() ?? user.phone };
}

export async function logout(req, res, db) {
  const key = sessionKey(req);
  if (key) await db.statement("DELETE FROM sessions WHERE token=?").run(key);
  cookie(req, res, "");
}
