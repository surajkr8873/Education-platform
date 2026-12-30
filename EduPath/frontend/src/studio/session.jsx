import React, { createContext, useContext, useEffect, useState } from "react";

const STORAGE_NAMESPACE = "edupath";
const DISPLAY_NAME_KEY = "edupath_display_name_v1";
const COURSE_PROGRESS_KEY = "edupath_course_progress_v1";
const SETTINGS_KEY = "edupath_settings_v1";

export const accountStorage = {
  getItem: (key) => {
    try {
      return localStorage.getItem(STORAGE_NAMESPACE + ":" + key);
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(STORAGE_NAMESPACE + ":" + key, value);
    } catch {
      /* Storage disabled */
    }
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(STORAGE_NAMESPACE + ":" + key);
    } catch {
      /* Storage disabled */
    }
  },
};

export async function request(path, method = "GET", data) {
  let res;
  try {
    res = await fetch("/api/" + path, {
      method,
      headers: {
        ...(data && { "Content-Type": "application/json" }),
      },
      body: data ? JSON.stringify(data) : undefined,
      cache: "no-store",
    });
  } catch {
    throw Object.assign(
      Error("Could not reach the server. Working in local mode."),
      { staticHost: true, status: 0 },
    );
  }
  const contentType = res.headers.get("Content-Type") || "";
  if (!contentType.includes("application/json")) {
    throw Object.assign(
      Error("Server API unavailable (HTTP " + res.status + ")."),
      { staticHost: true, status: res.status },
    );
  }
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

export const DEFAULT_SETTINGS = {
  accentTheme: "lime", // lime | sky | amber | emerald | violet | coral
  dailyGoalMinutes: 30,
  defaultQuizMode: "objective",
  defaultQuizDifficulty: "all", // all | easy | moderate | hard
  showQuizExplanations: true,
  defaultSkillOpen: "overview", // overview | notes | video
  focusTrackId: "",
  experienceLevel: "beginner", // beginner | intermediate | advanced
  typingTargetWpm: 60,
  pomodoroMinutes: 25,
  breakMinutes: 5,
  timerSound: true,
  fontSize: "normal", // compact | normal | large
  density: "comfortable", // comfortable | compact
  reducedMotion: false,
  highContrast: true,
  highContrastDefaultV2: true,
  keyboardShortcuts: true,
  examReminders: true,
  certificateAlerts: true,
  weeklySummary: false,
};

function readSettings() {
  try {
    const raw = accountStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    // Upgrade older stored prefs once so High Contrast Mode is ON by default
    // unless the user explicitly turns it off after this update.
    if (!parsed.highContrastDefaultV2) {
      const upgraded = {
        ...DEFAULT_SETTINGS,
        ...parsed,
        highContrast: true,
        highContrastDefaultV2: true,
      };
      accountStorage.setItem(SETTINGS_KEY, JSON.stringify(upgraded));
      return upgraded;
    }
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function readLocalDisplayName() {
  return String(accountStorage.getItem(DISPLAY_NAME_KEY) || "").trim();
}

function readLocalProgress() {
  try {
    const raw = accountStorage.getItem(COURSE_PROGRESS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function mergeProgress(localProg, serverProg) {
  const merged = { ...(localProg || {}) };
  for (const [course, lessons] of Object.entries(serverProg || {})) {
    merged[course] = [
      ...new Set([...(merged[course] || []), ...(lessons || [])]),
    ].sort((a, b) => a - b);
  }
  return merged;
}

const THEME_BG_COLORS = {
  lime: "#07120a",
  white: "#000000",
  silver: "#0d0f12",
  sky: "#05131d",
  ice: "#071024",
  cobalt: "#0c0d26",
  violet: "#140b24",
  magenta: "#1c0817",
  coral: "#1c0c11",
  crimson: "#1d070b",
  orange: "#1b0e05",
  amber: "#181306",
  yellow: "#161505",
  emerald: "#051711",
  teal: "#051618",
  copper: "#16110c",
};

function applySettingsToDocument(s) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const themeId = s.accentTheme || "lime";
  root.dataset.uiAccent = themeId;
  root.classList.toggle("ep-font-compact", s.fontSize === "compact");
  root.classList.toggle("ep-font-large", s.fontSize === "large");
  root.classList.toggle("ep-density-compact", s.density === "compact");
  root.classList.toggle("ep-reduce-motion", Boolean(s.reducedMotion));
  root.classList.toggle("ep-high-contrast", Boolean(s.highContrast));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_BG_COLORS[themeId] || "#07120a");
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(() => ({
    owner: "local",
    name: readLocalDisplayName(),
    progress: readLocalProgress(),
    certificates: [],
  }));
  const [mode, setMode] = useState("loading");
  const [settings, setSettings] = useState(() => readSettings());
  const version = React.useRef(0);

  async function refresh() {
    const current = ++version.current;
    try {
      const account = await request("session");
      if (current !== version.current) return null;
      if (!account || account.mode === "local") {
        setMode("local");
        return null;
      }
      const localName = readLocalDisplayName();
      const resolvedName = (account.name || localName || "").trim();
      if (resolvedName && resolvedName !== localName) {
        accountStorage.setItem(DISPLAY_NAME_KEY, resolvedName);
      }
      const mergedProgress = mergeProgress(
        readLocalProgress(),
        account.progress,
      );
      accountStorage.setItem(
        COURSE_PROGRESS_KEY,
        JSON.stringify(mergedProgress),
      );
      setUser({
        owner: account.owner || "local",
        name: resolvedName,
        progress: mergedProgress,
        certificates: Array.isArray(account.certificates)
          ? account.certificates
          : [],
      });
      setMode("online");
      return account;
    } catch {
      if (current !== version.current) return null;
      setMode("local");
      return null;
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    applySettingsToDocument(settings);
  }, [settings]);

  function updateSettings(patch) {
    setSettings((previous) => {
      const next = { ...previous, ...patch };
      accountStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      return next;
    });
  }

  function resetSettings() {
    const fresh = { ...DEFAULT_SETTINGS };
    accountStorage.setItem(SETTINGS_KEY, JSON.stringify(fresh));
    setSettings(fresh);
  }

  async function updateDisplayName(rawName) {
    const clean = String(rawName || "").trim().slice(0, 80);
    if (clean) {
      accountStorage.setItem(DISPLAY_NAME_KEY, clean);
    } else {
      accountStorage.removeItem(DISPLAY_NAME_KEY);
    }
    setUser((previous) => ({ ...previous, name: clean }));
    if (mode === "online") {
      try {
        await request("profile", "POST", { name: clean });
      } catch {
        /* Saved locally even if server is unavailable */
      }
    }
    return clean;
  }

  async function complete(course, lesson) {
    let nextProgress;
    setUser((previous) => {
      nextProgress = {
        ...previous.progress,
        [course]: [
          ...new Set([...(previous.progress[course] || []), lesson]),
        ].sort((a, b) => a - b),
      };
      accountStorage.setItem(
        COURSE_PROGRESS_KEY,
        JSON.stringify(nextProgress),
      );
      return {
        ...previous,
        progress: nextProgress,
      };
    });
    if (mode === "online") {
      try {
        await request("progress", "POST", { course, lesson });
      } catch {
        /* Progress is already saved locally */
      }
    }
  }

  function clearCourseProgress() {
    accountStorage.removeItem(COURSE_PROGRESS_KEY);
    setUser((previous) => ({ ...previous, progress: {} }));
  }

  return (
    <Context.Provider
      value={{
        user,
        mode,
        settings,
        updateSettings,
        resetSettings,
        updateDisplayName,
        clearCourseProgress,
        refresh,
        complete,
      }}
    >
      {children}
    </Context.Provider>
  );
}
