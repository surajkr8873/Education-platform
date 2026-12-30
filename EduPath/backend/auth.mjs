import { randomBytes, randomUUID, createHash } from "node:crypto";

const lifetime = 180 * 86400;

export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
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

function digest(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function visitorKey(req) {
  const token = req.headers.cookie?.match(
    /(?:^|;\s*)edu_visitor=([a-f0-9]{64})(?:;|$)/,
  )?.[1];
  return token && digest(token);
}

function setVisitorCookie(req, res, token) {
  const secure = req.socket?.encrypted || process.env.EDUPATH_HTTPS === "1";
  res.setHeader(
    "Set-Cookie",
    "edu_visitor=" +
      token +
      "; HttpOnly; SameSite=Lax; Path=/; Max-Age=" +
      lifetime +
      (secure ? "; Secure" : ""),
  );
}

export async function currentVisitor(req, statement) {
  const key = visitorKey(req);
  if (!key) return null;
  return statement(
    "SELECT u.id,u.name,u.provider,s.expires FROM users u JOIN sessions s ON u.id=s.owner WHERE s.token=? AND s.expires>?",
  ).get(key, Date.now());
}

export async function ensureVisitor(req, res, db) {
  const existing = await currentVisitor(req, db.statement);
  if (existing) return existing;

  const id = randomUUID();
  const token = randomBytes(32).toString("hex");
  const now = Date.now();
  const expires = now + 1000 * lifetime;
  const placeholderEmail = `${id}@guest.edupath.local`;
  const placeholderPhoneKey = `guest:${id}`;

  await db.transaction(function* (sql) {
    yield sql("DELETE FROM sessions WHERE expires<=?").run(now);
    yield sql(
      "INSERT INTO users(id,name,email,phone,phone_key,credential,provider,has_password) VALUES(?,?,?,?,?,?,'open',0)",
    ).run(id, "", placeholderEmail, "", placeholderPhoneKey, "");
    yield sql("INSERT INTO sessions(token,owner,expires) VALUES(?,?,?)").run(
      digest(token),
      id,
      expires,
    );
  });

  setVisitorCookie(req, res, token);
  return {
    id,
    name: "",
    provider: "open",
    expires,
  };
}

export async function updateProfile(db, user, name) {
  await db.statement("UPDATE users SET name=? WHERE id=?").run(name, user.id);
  return { ok: true, name };
}
