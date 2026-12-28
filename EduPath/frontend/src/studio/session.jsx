import React, { createContext, useContext, useEffect, useState } from "react";
import { api as oldStore } from "../services/store";
export async function request(path, method = "GET", data) {
  let res;
  try {
    res = await fetch("/api/" + path, {
      method,
      headers: data ? { "Content-Type": "application/json" } : undefined,
      body: data ? JSON.stringify(data) : undefined,
      cache: "no-store",
    });
  } catch {
    throw Error(
      "Could not reach the server. Check your connection and try again.",
    );
  }
  if (!res.headers.get("Content-Type")?.includes("application/json"))
    throw Object.assign(
      Error("Open the running EduPath server to use this feature."),
      { staticHost: true },
    );
  const result = await res.json();
  if (!res.ok)
    throw Object.assign(Error(result.error || "Please try again."), {
      status: res.status,
    });
  return result;
}
export const uid = () =>
  crypto.randomUUID?.() ||
  Array.from(crypto.getRandomValues(new Uint32Array(4)), (n) =>
    n.toString(16),
  ).join("-");
const Context = createContext(null);
export const useSession = () => useContext(Context);
function legacyProgress() {
  const counts = oldStore.read("progress", {}),
    p = {};
  for (let id = 1; id <= 15; id++) {
    const rows = oldStore.read(
      "completed-" + id,
      Array.from(
        { length: Math.min(4, Math.max(0, Number(counts[id]) || 0)) },
        (_, i) => i,
      ),
    );
    if (Array.isArray(rows) && rows.length)
      p[id] = rows.filter((x) => Number.isInteger(x) && x >= 0 && x < 4);
  }
  return p;
}

const LEGACY_LOCAL_ACCOUNT_KEY = "edupath_local_account_v1";
const LOCAL_ACCOUNTS_KEY = "edupath_local_accounts_v2";
const LOCAL_ACTIVE_KEY = "edupath_local_active_email_v2";
const LOCAL_RESETS_KEY = "edupath_local_resets_v2";
const SETTINGS_KEY = "edupath_settings_v1";

export const DEFAULT_SETTINGS = {
  dailyGoalMinutes: 30,
  defaultQuizMode: "objective",
  fontSize: "normal", // normal | large
  density: "comfortable", // comfortable | compact
  keyboardShortcuts: true,
  examReminders: true,
  certificateAlerts: true,
  weeklySummary: false,
};

function readSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function applySettingsToDocument(s) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("ep-font-large", s.fontSize === "large");
  root.classList.toggle("ep-density-compact", s.density === "compact");
}

// Works reliably on both http(s):// and file:// static preview (where crypto.subtle may be absent)
function hashLocalPassword(email, password) {
  const input = `ep_v2::${String(email || "").toLowerCase()}::${String(password || "")}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let round = 0; round < 16; round++) {
    for (let i = 0; i < input.length; i++) {
      const c = input.charCodeAt(i);
      h1 ^= c + round;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= (c << 3) ^ (h1 >>> 5);
      h2 = Math.imul(h2, 0x85ebca6b);
    }
  }
  return (
    (h1 >>> 0).toString(16).padStart(8, "0") +
    (h2 >>> 0).toString(16).padStart(8, "0")
  );
}

function readLocalAccounts() {
  try {
    const raw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    const map = raw ? JSON.parse(raw) : {};
    const legacyRaw = localStorage.getItem(LEGACY_LOCAL_ACCOUNT_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      const email = String(legacy?.email || "").trim().toLowerCase();
      if (email && !map[email]) {
        map[email] = {
          name: legacy.name || email.split("@")[0],
          email,
          phone: legacy.phone || "",
          provider: legacy.provider || "email",
          hasPassword: Boolean(legacy.hasPassword),
          passwordHash: "",
        };
        localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(map));
        if (!localStorage.getItem(LOCAL_ACTIVE_KEY)) {
          localStorage.setItem(LOCAL_ACTIVE_KEY, email);
        }
      }
      localStorage.removeItem(LEGACY_LOCAL_ACCOUNT_KEY);
    }
    return map;
  } catch {
    return {};
  }
}

function writeLocalAccounts(map) {
  try {
    localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function readActiveLocalAccount() {
  try {
    const map = readLocalAccounts();
    const activeEmail = localStorage.getItem(LOCAL_ACTIVE_KEY);
    if (!activeEmail) return null;
    return map[activeEmail.toLowerCase()] || null;
  } catch {
    return null;
  }
}

function setActiveLocalEmail(email) {
  try {
    if (email) localStorage.setItem(LOCAL_ACTIVE_KEY, email.toLowerCase());
    else localStorage.removeItem(LOCAL_ACTIVE_KEY);
  } catch {
    // ignore
  }
}

export function maskEmail(email) {
  const clean = String(email || "").trim();
  if (!clean) return "";
  const atIndex = clean.indexOf("@");
  if (atIndex === -1) {
    if (clean.length <= 3) {
      const keep = clean.length > 1 ? 1 : 0;
      return clean.slice(0, keep) + "*".repeat(Math.max(1, clean.length - keep));
    }
    return clean.slice(0, 3) + "*".repeat(clean.length - 3);
  }
  const local = clean.slice(0, atIndex);
  const domain = clean.slice(atIndex);
  if (local.length <= 3) {
    const keep = local.length > 1 ? 1 : 0;
    return local.slice(0, keep) + "*".repeat(Math.max(1, local.length - keep)) + domain;
  }
  return local.slice(0, 3) + "*".repeat(local.length - 3) + domain;
}

export function maskPhone(phone) {
  const clean = String(phone || "").trim();
  if (!clean) return "";
  const match = clean.match(/^(\+\d{1,4}[\s-]*)(.+)$/);
  const prefix = match ? match[1].trim() + " " : "";
  const rawRest = match ? match[2] : clean;
  const digits = rawRest.replace(/[^\d]/g, "");
  if (digits.length <= 4) {
    return prefix + "*".repeat(digits.length);
  }
  const hiddenCount = digits.length - 4;
  return `${prefix}${digits.slice(0, 2)}${"*".repeat(hiddenCount)}${digits.slice(-2)}`;
}

export function normalizePhoneInput(countryCode, rawInput) {
  let digits = String(rawInput || "").replace(/[^\d]/g, "");
  const ccDigits = String(countryCode || "").replace(/[^\d]/g, "");
  if (ccDigits && digits.length > 10 && digits.startsWith(ccDigits)) {
    digits = digits.slice(ccDigits.length);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

function maskEmailAddress(email) {
  return maskEmail(email);
}

function localSession() {
  const saved = readActiveLocalAccount();
  return {
    owner: "local",
    name: saved?.name || "",
    email: saved?.email || "",
    phone: saved?.phone || "",
    provider: saved?.provider || "",
    hasPassword: Boolean(saved?.hasPassword),
    progress: oldStore.read("studio-progress", legacyProgress()),
    certificates: [],
  };
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState({
      owner: "",
      name: "",
      progress: {},
      certificates: [],
    }),
    [mode, setMode] = useState("loading"),
    [issue, setIssue] = useState(""),
    [settings, setSettings] = useState(readSettings);

  useEffect(() => {
    applySettingsToDocument(settings);
  }, [settings]);

  function updateSettings(patch) {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      applySettingsToDocument(next);
      return next;
    });
  }

  async function refresh() {
    if (location.protocol === "file:") {
      setMode("local");
      setUser(localSession());
      return;
    }
    try {
      const s = await request("session");
      if (!oldStore.read("studio-progress-imported", false)) {
        const previous = oldStore.read("studio-progress", legacyProgress());
        for (const [course, rows] of Object.entries(previous)) {
          if (!Array.isArray(rows) || !/^(?:[1-9]|1[0-5])$/.test(course))
            continue;
          for (const lesson of rows) {
            if (
              !Number.isInteger(lesson) ||
              lesson < 0 ||
              lesson > 3 ||
              s.progress[course]?.includes(lesson)
            )
              continue;
            await request("progress", "POST", { course, lesson });
            (s.progress[course] ??= []).push(lesson);
          }
        }
        oldStore.write("studio-progress-imported", true);
      }
      setUser(s);
      setMode("online");
      setIssue("");
    } catch (e) {
      if (e.staticHost) {
        setUser(localSession());
        setMode("local");
      } else {
        setIssue(e.message);
        setMode("error");
      }
    }
  }
  useEffect(() => {
    refresh();
  }, []);
  async function complete(course, lesson) {
    if (mode === "online")
      await request("progress", "POST", { course, lesson });
    else if (mode !== "local")
      throw Error("Wait for your workspace to connect.");
    setUser((previous) => {
      const values =
        mode === "local" ? localSession().progress : previous.progress;
      const progress = {
        ...values,
        [course]: [...new Set([...(values[course] || []), lesson])],
      };
      if (mode === "local") oldStore.write("studio-progress", progress);
      return { ...previous, progress };
    });
  }

  function syncActiveUser(account) {
    setUser((prev) => ({
      ...prev,
      name: account?.name || "",
      email: account?.email || "",
      phone: account?.phone || "",
      provider: account?.provider || "",
      hasPassword: Boolean(account?.hasPassword),
    }));
  }

  function patchUser(patch) {
    setUser((prev) => ({ ...prev, ...patch }));
  }

  function saveLocalAccount(patch) {
    const accounts = readLocalAccounts();
    const active = readActiveLocalAccount();
    const email = String(
      patch.email || active?.email || user.email || "local@edupath.app",
    )
      .trim()
      .toLowerCase();
    const base = accounts[email] || {
      name: user.name || "",
      email,
      phone: user.phone || "",
      provider: user.provider || "email",
      hasPassword: Boolean(user.hasPassword),
      passwordHash: "",
    };
    const next = { ...base, ...patch, email };
    accounts[email] = next;
    writeLocalAccounts(accounts);
    setActiveLocalEmail(email);
    syncActiveUser(next);
    return next;
  }

  function listLocalAccounts() {
    return Object.values(readLocalAccounts()).map(
      ({ name, email, phone, provider, hasPassword }) => ({
        name,
        email,
        phone,
        provider,
        hasPassword: Boolean(hasPassword),
      }),
    );
  }

  function localSwitchAccount(email) {
    const clean = String(email || "").trim().toLowerCase();
    const accounts = readLocalAccounts();
    const acc = accounts[clean];
    if (!acc) throw Error("Account not found on this device.");
    setActiveLocalEmail(clean);
    syncActiveUser(acc);
    return acc;
  }

  function localDeleteAccount() {
    const active = readActiveLocalAccount();
    if (!active) return;
    const accounts = readLocalAccounts();
    delete accounts[active.email];
    writeLocalAccounts(accounts);
    setActiveLocalEmail("");
    syncActiveUser(null);
  }

  function resetLocalProgress() {
    oldStore.write("studio-progress", {});
    setUser((prev) => ({ ...prev, progress: {} }));
  }

  function localRegister({ name, email, password }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(name || "").trim() || cleanEmail.split("@")[0];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail))
      throw Error("Enter a valid email address.");
    if (!password || password.length < 6)
      throw Error("Use at least 6 characters for your password.");
    const accounts = readLocalAccounts();
    if (accounts[cleanEmail])
      throw Error(
        "This email is already registered. Sign in or use Forgot password?",
      );
    const acc = {
      name: cleanName,
      email: cleanEmail,
      phone: "",
      provider: "email",
      hasPassword: true,
      passwordHash: hashLocalPassword(cleanEmail, password),
    };
    accounts[cleanEmail] = acc;
    writeLocalAccounts(accounts);
    setActiveLocalEmail(cleanEmail);
    syncActiveUser(acc);
    return { needsPhone: true, account: acc };
  }

  function localLogin({ email, password }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const accounts = readLocalAccounts();
    const acc = accounts[cleanEmail];
    if (!acc)
      throw Error(
        "No account found with this email. Switch to Create account first.",
      );
    if (!acc.hasPassword || !acc.passwordHash)
      throw Error(
        "This account does not have a password yet. Sign in with Google or click Forgot password? to create one.",
      );
    if (hashLocalPassword(cleanEmail, password) !== acc.passwordHash)
      throw Error(
        "Incorrect password. Try again or use Forgot password? to reset it.",
      );
    setActiveLocalEmail(cleanEmail);
    syncActiveUser(acc);
    return { needsPhone: !acc.phone, account: acc };
  }

  function localGoogleAuth({ name, email, password }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(name || "").trim() || cleanEmail.split("@")[0];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail))
      throw Error("Enter a valid Google email address.");
    const accounts = readLocalAccounts();
    const existing = accounts[cleanEmail];
    if (existing) {
      setActiveLocalEmail(cleanEmail);
      syncActiveUser(existing);
      return { needsPhone: !existing.phone, account: existing };
    }
    const chosenPassword =
      typeof password === "string" && password.trim() ? password : "";
    if (chosenPassword && chosenPassword.length < 6)
      throw Error("Use at least 6 characters for your password.");
    const acc = {
      name: cleanName,
      email: cleanEmail,
      phone: "",
      provider: "google",
      hasPassword: Boolean(chosenPassword),
      passwordHash: chosenPassword
        ? hashLocalPassword(cleanEmail, chosenPassword)
        : "",
    };
    accounts[cleanEmail] = acc;
    writeLocalAccounts(accounts);
    setActiveLocalEmail(cleanEmail);
    syncActiveUser(acc);
    return { needsPhone: true, account: acc };
  }

  function localChangePassword({ currentPassword, newPassword }) {
    const active = readActiveLocalAccount();
    if (!active) throw Error("Sign in first to update your password.");
    if (!newPassword || newPassword.length < 6)
      throw Error("Use at least 6 characters for your new password.");
    if (active.hasPassword && active.passwordHash) {
      if (
        hashLocalPassword(active.email, currentPassword || "") !==
        active.passwordHash
      ) {
        throw Error("Current password is incorrect.");
      }
    }
    const accounts = readLocalAccounts();
    const updated = {
      ...active,
      hasPassword: true,
      passwordHash: hashLocalPassword(active.email, newPassword),
    };
    accounts[active.email] = updated;
    writeLocalAccounts(accounts);
    syncActiveUser(updated);
    return updated;
  }

  function localRequestReset(identifier) {
    const raw = String(identifier || "").trim();
    if (!raw) throw Error("Enter your registered email or mobile number.");
    const lower = raw.toLowerCase();
    const accounts = readLocalAccounts();
    let acc = accounts[lower];
    if (!acc) {
      const digits = raw.replace(/[^\d]/g, "");
      if (digits.length >= 8) {
        acc = Object.values(accounts).find((a) => {
          const aDigits = String(a.phone || "").replace(/[^\d]/g, "");
          return (
            aDigits === digits ||
            (digits.length >= 10 && aDigits.endsWith(digits.slice(-10)))
          );
        });
      }
    }
    if (!acc)
      throw Error(
        "No account found with that email or mobile number on this device.",
      );
    const code = String(Math.floor(100000 + Math.random() * 900000));
    try {
      const resets = JSON.parse(localStorage.getItem(LOCAL_RESETS_KEY) || "{}");
      resets[acc.email] = { code, expires: Date.now() + 10 * 60 * 1000 };
      localStorage.setItem(LOCAL_RESETS_KEY, JSON.stringify(resets));
    } catch {
      // ignore
    }
    return {
      email: acc.email,
      maskedEmail: maskEmailAddress(acc.email),
      demoCode: code,
    };
  }

  function localResetPassword({ email, code, newPassword }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanCode = String(code || "").replace(/\s+/g, "");
    if (!newPassword || newPassword.length < 6)
      throw Error("Use at least 6 characters for your new password.");
    let resets = {};
    try {
      resets = JSON.parse(localStorage.getItem(LOCAL_RESETS_KEY) || "{}");
    } catch {
      resets = {};
    }
    const rec = resets[cleanEmail];
    if (!rec || rec.expires < Date.now())
      throw Error("Reset code expired. Please request a new code.");
    if (rec.code !== cleanCode)
      throw Error("Invalid verification code. Please check and try again.");
    const accounts = readLocalAccounts();
    if (!accounts[cleanEmail]) throw Error("Account not found.");
    accounts[cleanEmail] = {
      ...accounts[cleanEmail],
      hasPassword: true,
      passwordHash: hashLocalPassword(cleanEmail, newPassword),
    };
    writeLocalAccounts(accounts);
    delete resets[cleanEmail];
    try {
      localStorage.setItem(LOCAL_RESETS_KEY, JSON.stringify(resets));
    } catch {
      // ignore
    }
    return { ok: true };
  }

  function clearLocalAccount() {
    setActiveLocalEmail("");
    syncActiveUser(null);
  }

  async function signOut() {
    if (mode === "online") {
      await request("logout", "POST", {});
      await refresh();
    } else {
      clearLocalAccount();
    }
  }

  return (
    <Context.Provider
      value={{
        user,
        mode,
        settings,
        updateSettings,
        refresh,
        complete,
        signOut,
        patchUser,
        saveLocalAccount,
        clearLocalAccount,
        listLocalAccounts,
        localSwitchAccount,
        localDeleteAccount,
        resetLocalProgress,
        localRegister,
        localLogin,
        localGoogleAuth,
        localChangePassword,
        localRequestReset,
        localResetPassword,
      }}
    >
      {issue && (
        <div className="connection" role="alert">
          {issue} <button onClick={refresh}>Reconnect</button>
        </div>
      )}
      {children}
    </Context.Provider>
  );
}
export function ServerNotice() {
  return (
    <div className="notice">
      This file preview includes the readings, quizzes and a notebook on this
      device. Open the hosted EduPath site for accounts, online exams and
      certificate verification.
    </div>
  );
}
