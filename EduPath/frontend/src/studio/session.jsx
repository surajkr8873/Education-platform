import React, { createContext, useContext, useEffect, useState } from "react";
let activeOwner = "";
export const accountStorage = {
  getItem: (key) => localStorage.getItem(activeOwner + ":" + key),
  setItem: (key, value) => localStorage.setItem(activeOwner + ":" + key, value),
  removeItem: (key) => localStorage.removeItem(activeOwner + ":" + key),
};
const sessionEvent = "edupath-session-changed";
function broadcast() {
  try {
    localStorage.setItem(sessionEvent, uid());
  } catch {
    /* Storage disabled */
  }
}

export async function request(path, method = "GET", data) {
  let res;
  try {
    res = await fetch("/api/" + path, {
      method,
      headers: {
        ...(data && { "Content-Type": "application/json" }),
        ...(activeOwner &&
          path !== "session" && { "X-EduPath-Owner": activeOwner }),
      },
      body: data ? JSON.stringify(data) : undefined,
      cache: "no-store",
    });
  } catch {
    throw Error(
      "Could not reach the server. Check your connection and try again.",
    );
  }
  const contentType = res.headers.get("Content-Type") || "";
  if (!contentType.includes("application/json")) {
    let snippet = "";
    try {
      snippet = (await res.text()).slice(0, 240);
    } catch {
      /* Ignore unreadable response body */
    }
    let message;
    if (res.status === 404) {
      message =
        "EduPath API (/api/" +
        path +
        ") was not found (HTTP 404). On Vercel, set Project Settings → General → Root Directory to empty (./ repo root), clear Build/Output overrides, and redeploy.";
    } else if (res.status >= 500) {
      const fnFailed =
        /FUNCTION_INVOCATION_FAILED|MIDDLEWARE_INVOCATION_FAILED/i.test(
          snippet,
        );
      message =
        "EduPath server error on /api/" +
        path +
        " (HTTP " +
        res.status +
        (fnFailed ? " — FUNCTION_INVOCATION_FAILED" : "") +
        "). Check Vercel → Deployments → Logs/Functions for details.";
    } else if (/<!doctype|<html/i.test(snippet)) {
      message =
        "EduPath API (/api/" +
        path +
        ") returned HTML instead of JSON (HTTP " +
        res.status +
        "). On Vercel, set Root Directory to empty (./ repo root) so api/edupath.mjs serves /api/* routes.";
    } else {
      message =
        "Open the running EduPath server to use this feature (HTTP " +
        res.status +
        " from /api/" +
        path +
        ").";
    }
    throw Object.assign(Error(message), {
      staticHost: true,
      status: res.status,
    });
  }
  const result = await res.json();
  if (res.status === 401 && activeOwner && path !== "session")
    window.dispatchEvent(new Event(sessionEvent));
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
    const raw = accountStorage.getItem(SETTINGS_KEY);
    return raw
      ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
      : { ...DEFAULT_SETTINGS };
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

export function maskEmail(email) {
  const clean = String(email || "").trim();
  if (!clean) return "";
  const atIndex = clean.indexOf("@");
  if (atIndex === -1) {
    if (clean.length <= 3) {
      const keep = clean.length > 1 ? 1 : 0;
      return (
        clean.slice(0, keep) + "*".repeat(Math.max(1, clean.length - keep))
      );
    }
    return clean.slice(0, 3) + "*".repeat(clean.length - 3);
  }
  const local = clean.slice(0, atIndex);
  const domain = clean.slice(atIndex);
  if (local.length <= 3) {
    const keep = local.length > 1 ? 1 : 0;
    return (
      local.slice(0, keep) +
      "*".repeat(Math.max(1, local.length - keep)) +
      domain
    );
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

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("loading");
  const [issue, setIssue] = useState("");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const version = React.useRef(0);

  function install(account) {
    const owner = account?.owner || "";
    if (owner !== activeOwner) {
      activeOwner = owner;
      setSettings(owner ? readSettings() : DEFAULT_SETTINGS);
    }
    setUser(account);
    setMode(owner ? "online" : "signed-out");
    setIssue("");
  }

  async function refresh() {
    const current = ++version.current;
    try {
      const account = await request("session");
      if (current === version.current) install(account);
      return account;
    } catch (err) {
      if (current !== version.current) return;
      install(null);
      if (err.staticHost || err.status !== 401) {
        setMode("error");
        setIssue(err.message);
      }
    }
  }

  useEffect(() => {
    refresh();
    function recheck(event) {
      if (event.type === "storage" && event.key !== sessionEvent) return;
      if (event.type === "pageshow" && !event.persisted) return;
      if (event.type === "visibilitychange" && document.hidden) return;
      refresh();
    }
    window.addEventListener("storage", recheck);
    window.addEventListener("pageshow", recheck);
    window.addEventListener(sessionEvent, recheck);
    document.addEventListener("visibilitychange", recheck);
    return () => {
      window.removeEventListener("storage", recheck);
      window.removeEventListener("pageshow", recheck);
      window.removeEventListener(sessionEvent, recheck);
      document.removeEventListener("visibilitychange", recheck);
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    const timer = setTimeout(
      refresh,
      Math.min(2_000_000_000, Math.max(1000, user.expires - Date.now())),
    );
    return () => clearTimeout(timer);
  }, [user]);

  useEffect(() => {
    applySettingsToDocument(settings);
  }, [settings]);

  function updateSettings(patch) {
    const next = { ...settings, ...patch };
    try {
      accountStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch {
      /* Storage disabled */
    }
    setSettings(next);
  }

  async function complete(course, lesson) {
    await request("progress", "POST", { course, lesson });
    setUser((previous) =>
      previous?.owner !== user.owner
        ? previous
        : {
            ...previous,
            progress: {
              ...previous.progress,
              [course]: [
                ...new Set([...(previous.progress[course] || []), lesson]),
              ],
            },
          },
    );
  }

  async function authenticate(path, data) {
    await request(path, "POST", data);
    if (!(await refresh()))
      throw Error("Please enable cookies and log in again.");
    broadcast();
  }

  async function signOut() {
    await request("logout", "POST", {});
    clearSession();
  }

  async function deleteAccount() {
    await request("account", "DELETE");
    clearSession();
  }

  function clearSession() {
    ++version.current;
    install(null);
    broadcast();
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
        deleteAccount,
        authenticate,
      }}
    >
      {issue ? (
        <main className="entry-status" role="alert">
          <div className="entry-status-card">
            <h1>EduPath server unavailable</h1>
            <p>{issue}</p>
            <div className="entry-status-actions">
              <button type="button" onClick={refresh}>
                Try again
              </button>
              <a
                className="entry-status-link"
                href="/api/health"
                target="_blank"
                rel="noreferrer"
              >
                Check /api/health
              </a>
            </div>
          </div>
        </main>
      ) : (
        children
      )}
    </Context.Provider>
  );
}
