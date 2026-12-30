import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Eye,
  Flame,
  Keyboard,
  LayoutDashboard,
  ListChecks,
  NotebookPen,
  Palette,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Target,
  Timer,
} from "lucide-react";
import { PageTitle } from "./Learning";
import CertificateArt from "./CertificateArt";
import { curriculum } from "./curriculum";
import { getQuizProgressSummary, loadEarnedCertificates } from "./quizProgress";
import { getVideoProgressSummary } from "./SkillVideoLecture";
import { readTypingStats } from "./TypingStudio";
import { accountStorage, useSession } from "./session";

const TABS = [
  ["appearance", "Appearance & Theme", Palette],
  ["study", "Study & Quiz", Sliders],
  ["focus", "Focus Timer & Goals", Timer],
  ["certificate", "Certificates", Award],
  ["shortcuts", "Shortcuts & Overview", Keyboard],
];

const LEGACY_TAB_MAP = {
  preferences: "study",
  profile: "certificate",
};

const ACCENT_THEMES = [
  { id: "lime", name: "EduPath Sage", tag: "Deep forest green", color: "#c8f68d", bg: "#07120a" },
  { id: "white", name: "Pure Black OLED", tag: "True #000000 black", color: "#ffffff", bg: "#000000" },
  { id: "silver", name: "Titanium Slate", tag: "Cool dark graphite", color: "#d4d4d8", bg: "#0d0f12" },
  { id: "sky", name: "Electric Cyan", tag: "Deep ocean cyan", color: "#38bdf8", bg: "#05131d" },
  { id: "ice", name: "Arctic Blue", tag: "Midnight sapphire", color: "#93c5fd", bg: "#071024" },
  { id: "cobalt", name: "Hyper Indigo", tag: "Royal deep indigo", color: "#818cf8", bg: "#0c0d26" },
  { id: "violet", name: "Neon Violet", tag: "Amethyst purple", color: "#c4b5fd", bg: "#140b24" },
  { id: "magenta", name: "Cyber Magenta", tag: "Velvet magenta", color: "#f472b6", bg: "#1c0817" },
  { id: "coral", name: "Warm Rose", tag: "Deep rose dark", color: "#fda4af", bg: "#1c0c11" },
  { id: "crimson", name: "Crimson Ruby", tag: "Dark ruby wine", color: "#fb7185", bg: "#1d070b" },
  { id: "orange", name: "Solar Orange", tag: "Espresso amber", color: "#fb923c", bg: "#1b0e05" },
  { id: "amber", name: "Luxury Gold", tag: "Obsidian gold", color: "#f6c96e", bg: "#181306" },
  { id: "yellow", name: "Volt Yellow", tag: "Dark volt olive", color: "#fde047", bg: "#161505" },
  { id: "emerald", name: "Mint Emerald", tag: "Deep jade emerald", color: "#34d399", bg: "#051711" },
  { id: "teal", name: "Aqua Teal", tag: "Lagoon dark teal", color: "#2dd4bf", bg: "#051618" },
  { id: "copper", name: "Champagne Sand", tag: "Warm mocha bronze", color: "#e7c8a0", bg: "#16110c" },
];

const FONT_SIZE_OPTIONS = [
  {
    id: "compact",
    label: "Compact",
    desc: "Fits more syllabus items and notes on screen (14.5px).",
  },
  {
    id: "normal",
    label: "Normal",
    desc: "Balanced default typography for everyday study (16px).",
  },
  {
    id: "large",
    label: "Large",
    desc: "Larger text for relaxed, strain-free reading (17.5px).",
  },
];

const DENSITY_OPTIONS = [
  {
    id: "comfortable",
    label: "Comfortable",
    desc: "Generous breathing room around panels and sections.",
  },
  {
    id: "compact",
    label: "Compact",
    desc: "Tighter card padding so more content fits above the fold.",
  },
];

const LEVEL_OPTIONS = [
  {
    id: "beginner",
    label: "Beginner",
    desc: "Starting from fundamentals with guided notes & easy drills.",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    desc: "Building real projects and strengthening core speed.",
  },
  {
    id: "advanced",
    label: "Advanced",
    desc: "Interview-ready architecture, hard quizzes & certifications.",
  },
];

const SKILL_OPEN_OPTIONS = [
  {
    id: "overview",
    label: "Overview Launchpad",
    desc: "Show the 3 launch cards (PDF, Hindi Video, Quiz) first.",
  },
  {
    id: "notes",
    label: "Auto-Open Study PDF",
    desc: "Jump straight into the downloadable PDF notes viewer.",
  },
  {
    id: "video",
    label: "Auto-Open Hindi Video",
    desc: "Open the curated Hindi YouTube lecture automatically.",
  },
];

const CERT_PREVIEW_SAMPLES = [
  {
    id: "python",
    label: "Python",
    theme: "python",
    badge: "PYTHON CERTIFICATION",
    title: "Python Programming",
    code: "EP-2026-PY-4092",
    sealText: "PYTHON PRO",
  },
  {
    id: "webdev",
    label: "Web Dev",
    theme: "webdev",
    badge: "FULL STACK CERTIFICATION",
    title: "Full Stack Web Development",
    code: "EP-2026-FS-5120",
    sealText: "FULL STACK",
  },
  {
    id: "aiml",
    label: "AI & ML",
    theme: "aiml",
    badge: "AI & ML CERTIFICATION",
    title: "Machine Learning Foundations",
    code: "EP-2026-AI-7734",
    sealText: "AI READY",
  },
  {
    id: "cyber",
    label: "Cybersecurity",
    theme: "cyber",
    badge: "CYBERSECURITY CERTIFICATION",
    title: "Ethical Hacking & Security",
    code: "EP-2026-CY-3189",
    sealText: "SECURED",
  },
  {
    id: "uiux",
    label: "UI/UX",
    theme: "uiux",
    badge: "UI/UX DESIGN CERTIFICATION",
    title: "UI/UX Product Design",
    code: "EP-2026-UX-6401",
    sealText: "DESIGN PRO",
  },
  {
    id: "typing",
    label: "Typing",
    theme: "typing",
    badge: "ENGLISH TYPING CERTIFICATION",
    title: "English Touch Typing (60+ WPM)",
    code: "EP-2026-TY-8821",
    sealText: "60+ WPM",
  },
];

const SHORTCUT_GROUPS = [
  {
    title: "Navigation & Quick Search",
    items: [
      ["Ctrl + K or /", "Open Quick Search (16 tracks & 217 skills)"],
      ["↑ / ↓ then Enter", "Move & open top search match"],
      ["Alt + 1 … 7", "Jump across Home, Courses, Dashboard, Quizzes, Notes, Certs, Settings"],
      ["?", "Open keyboard shortcut overlay anywhere"],
      ["Esc", "Close active popup or search bar"],
    ],
  },
  {
    title: "Practice Quizzes & Courses",
    items: [
      ["A–D or 1–4", "Pick an MCQ option immediately"],
      ["← / → or Enter", "Move to Previous / Next question"],
      ["Ctrl + Enter", "Check subjective / manual code answer"],
      ["← / → (Skill page)", "Jump to previous or next skill in track"],
    ],
  },
  {
    title: "Study Notebook",
    items: [
      ["Alt + N", "Create a brand-new study note"],
      ["Ctrl + S", "Save active note immediately"],
      ["Delete / Alt + Del", "Delete selected note with ← / → confirm"],
    ],
  },
  {
    title: "Built-in Study Tools",
    items: [
      ["216 Study PDFs", "Downloadable notes across all 16 career tracks"],
      ["Hindi Lectures", "Curated YouTube playlists & full courses"],
      ["21,600+ Quiz Qs", "PDF & video aligned practice + free certificates"],
    ],
  },
];

const SPRINT_STORAGE_KEY = "edupath_focus_sprints_v1";

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function readTodaySprints() {
  try {
    const raw = accountStorage.getItem(SPRINT_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return parsed?.date === getTodayKey() ? Number(parsed.count) || 0 : 0;
  } catch {
    return 0;
  }
}

function saveTodaySprints(count) {
  accountStorage.setItem(
    SPRINT_STORAGE_KEY,
    JSON.stringify({ date: getTodayKey(), count }),
  );
}

function formatCountdown(totalSec) {
  const safe = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatWatchDuration(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  if (s < 60) return `${s}s`;
  const mins = Math.floor(s / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem ? `${hrs}h ${rem}m` : `${hrs}h`;
}

export default function SettingsPage() {
  const { user, settings, updateSettings, resetSettings, updateDisplayName } =
    useSession();
  const [params, setParams] = useSearchParams();

  const resolveTab = (raw) => {
    const mapped = LEGACY_TAB_MAP[raw] || raw;
    return TABS.some(([id]) => id === mapped) ? mapped : "appearance";
  };

  const [tab, setTab] = useState(() => resolveTab(params.get("tab")));
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState("");
  const [displayName, setDisplayName] = useState(user.name || "");
  const [certPreviewId, setCertPreviewId] = useState("python");
  const [themePickerOpen, setThemePickerOpen] = useState(false);

  // Live Date, Day & Clock for the minimalistic timer header
  const [nowDate, setNowDate] = useState(() => new Date());

  // Built-in Focus Timer (Countdown + Manual Minutes + Open Free-Study Stopwatch)
  const [timerMode, setTimerMode] = useState("focus"); // "focus" | "break" | "free"
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(
    () => (settings.pomodoroMinutes || 25) * 60,
  );
  const [freeSeconds, setFreeSeconds] = useState(0);
  const [manualMinutes, setManualMinutes] = useState(() =>
    String(settings.pomodoroMinutes || 25),
  );
  const [sprintsToday, setSprintsToday] = useState(() => readTodaySprints());

  useEffect(() => {
    setDisplayName(user.name || "");
  }, [user.name]);

  useEffect(() => {
    const urlTab = params.get("tab");
    if (urlTab) {
      setTab(resolveTab(urlTab));
    }
  }, [params]);

  useEffect(() => {
    const clockId = window.setInterval(() => setNowDate(new Date()), 1000);
    return () => window.clearInterval(clockId);
  }, []);

  // Sync timer duration when presets change while idle
  useEffect(() => {
    if (timerRunning || timerMode === "free") return;
    const mins =
      timerMode === "focus"
        ? settings.pomodoroMinutes || 25
        : settings.breakMinutes || 5;
    setSecondsLeft(mins * 60);
    setManualMinutes(String(mins));
  }, [settings.pomodoroMinutes, settings.breakMinutes, timerMode]);

  // Countdown / Open Stopwatch tick
  useEffect(() => {
    if (!timerRunning) return undefined;
    if (timerMode === "free") {
      const id = window.setInterval(() => {
        setFreeSeconds((prev) => prev + 1);
      }, 1000);
      return () => window.clearInterval(id);
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (timerMode === "focus") {
            setSprintsToday((count) => {
              const next = count + 1;
              saveTodaySprints(next);
              return next;
            });
            setSuccess("Focus sprint complete! Take a short break.");
          } else {
            setSuccess("Break complete! Ready for your next focus sprint.");
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerMode]);

  const videoSummary = useMemo(() => getVideoProgressSummary(), [tab]);
  const quizSummary = useMemo(
    () => getQuizProgressSummary(user.certificates),
    [user.certificates, tab],
  );
  const typingStats = useMemo(() => readTypingStats(), [tab]);
  const earnedList = useMemo(() => {
    const map = loadEarnedCertificates();
    return Object.values(map || {});
  }, [tab]);

  const activeTrack = useMemo(
    () => curriculum.find((sec) => sec.id === settings.focusTrackId) || null,
    [settings.focusTrackId],
  );

  const activeAccent =
    ACCENT_THEMES.find((t) => t.id === (settings.accentTheme || "lime")) ||
    ACCENT_THEMES[0];

  const certSample =
    CERT_PREVIEW_SAMPLES.find((c) => c.id === certPreviewId) ||
    CERT_PREVIEW_SAMPLES[0];

  const totalTimerSec =
    (timerMode === "focus"
      ? settings.pomodoroMinutes || 25
      : settings.breakMinutes || 5) * 60;
  const timerProgressPct = Math.min(
    100,
    Math.max(
      0,
      Math.round(((totalTimerSec - secondsLeft) / Math.max(1, totalTimerSec)) * 100),
    ),
  );

  const dailyMinutes = Number(settings.dailyGoalMinutes) || 30;
  const weeklyHours = ((dailyMinutes * 7) / 60).toFixed(1).replace(/\.0$/, "");
  const estSkillsPerWeek = Math.max(1, Math.round((dailyMinutes * 7) / 90));

  function switchTab(nextTab) {
    setTab(nextTab);
    setSuccess("");
    setParams({ tab: nextTab }, { replace: true });
  }

  function applyPatch(patch, message) {
    updateSettings(patch);
    if (message) setSuccess(message);
  }

  function switchTimerMode(nextMode) {
    setTimerRunning(false);
    setTimerMode(nextMode);
    if (nextMode === "free") return;
    const mins =
      nextMode === "focus"
        ? settings.pomodoroMinutes || 25
        : settings.breakMinutes || 5;
    setSecondsLeft(mins * 60);
    setManualMinutes(String(mins));
  }

  function resetTimer() {
    setTimerRunning(false);
    if (timerMode === "free") {
      setFreeSeconds(0);
      return;
    }
    const mins =
      timerMode === "focus"
        ? settings.pomodoroMinutes || 25
        : settings.breakMinutes || 5;
    setSecondsLeft(mins * 60);
  }

  function handleApplyManualMinutes(e) {
    e.preventDefault();
    const parsed = Math.max(1, Math.min(360, Math.round(Number(manualMinutes) || 0)));
    setManualMinutes(String(parsed));
    setTimerRunning(false);
    if (timerMode === "break") {
      applyPatch({ breakMinutes: parsed }, `Break timer set to ${parsed} minutes.`);
    } else {
      setTimerMode("focus");
      applyPatch({ pomodoroMinutes: parsed }, `Focus timer set to ${parsed} minutes.`);
    }
    setSecondsLeft(parsed * 60);
  }

  function handleLogFreeSession() {
    if (freeSeconds < 10) {
      setSuccess("Run Free Study for at least 10 seconds before logging.");
      return;
    }
    setTimerRunning(false);
    setSprintsToday((count) => {
      const next = count + 1;
      saveTodaySprints(next);
      return next;
    });
    const mins = Math.max(1, Math.round(freeSeconds / 60));
    setFreeSeconds(0);
    setSuccess(`Logged ${mins}m Free Study session!`);
  }

  const dayName = nowDate.toLocaleDateString("en-US", { weekday: "long" });
  const dateLabel = nowDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const liveClockLabel = nowDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  async function saveProfileName(e) {
    e.preventDefault();
    setBusy(true);
    setSuccess("");
    try {
      const saved = await updateDisplayName(displayName);
      setDisplayName(saved);
      setSuccess(
        saved
          ? "Certificate name saved!"
          : "Certificate name cleared (using EduPath Learner).",
      );
    } finally {
      setBusy(false);
    }
  }

  async function clearProfileName() {
    setBusy(true);
    setSuccess("");
    try {
      await updateDisplayName("");
      setDisplayName("");
      setSuccess("Certificate name cleared.");
    } finally {
      setBusy(false);
    }
  }

  const previewRecipient = displayName.trim() || user.name || "EduPath Learner";
  const initialLetter = previewRecipient.charAt(0).toUpperCase() || "E";

  return (
    <div className="page settings-page">
      <PageTitle label="WORKSPACE SETTINGS" title="Settings">
        Personalize your theme, reading comfort, focus timer, learning defaults,
        and certificate name — everything updates live with zero login.
      </PageTitle>

      <div className="settings-shell">
        <aside
          className="settings-sidebar panel"
          aria-label="Settings sections"
        >
          <div className="settings-sidebar-summary">
            <div className="settings-sidebar-identity">
              <span className="settings-accent-orb" aria-hidden="true">
                {initialLetter}
              </span>
              <div style={{ minWidth: 0 }}>
                <strong>{user.name || "EduPath Learner"}</strong>
                <small>
                  {activeTrack ? activeTrack.title : "All 16 Career Tracks"}
                </small>
              </div>
            </div>
            <div className="settings-sidebar-chips">
              <span className="settings-mini-chip">
                <span className="dot" />
                {activeAccent.name}
              </span>
              <span className="settings-mini-chip">
                {dailyMinutes}m / day
              </span>
            </div>
          </div>

          <nav className="settings-tab-list" role="tablist">
            {TABS.map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={
                  tab === id ? "settings-tab is-active" : "settings-tab"
                }
                onClick={() => switchTab(id)}
              >
                <Icon size={16} />
                <span>{label}</span>
                {id === "focus" && timerRunning && (
                  <span className="settings-tab-badge">
                    {formatCountdown(
                      timerMode === "free" ? freeSeconds : secondsLeft,
                    )}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="settings-sidebar-foot">
            <button
              type="button"
              className="settings-reset-btn"
              onClick={() => {
                resetSettings();
                setSuccess("All UI preferences restored to defaults.");
              }}
            >
              <RotateCcw size={14} /> Reset UI Defaults
            </button>
          </div>
        </aside>

        <section className="settings-content stack">
          {success && (
            <div
              className="auth-success-pill"
              role="status"
              style={{ marginBottom: 0 }}
            >
              <CheckCircle2 size={15} />
              <span>{success}</span>
            </div>
          )}

          {/* ==================== TAB 1: APPEARANCE & THEME ==================== */}
          {tab === "appearance" && (
            <>
              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      ACCENT COLOR
                    </span>
                    <h2>Workspace Background &amp; Theme</h2>
                    <p>
                      Pick any of the 16 themes — smoothly transforms the full
                      page background, panels, navbar, cards, and accent colors
                      across all pages live.
                    </p>
                  </div>
                </div>

                <div className="theme-picker-wrap">
                  <button
                    type="button"
                    className={
                      themePickerOpen
                        ? "theme-picker-trigger is-open"
                        : "theme-picker-trigger"
                    }
                    aria-expanded={themePickerOpen}
                    aria-controls="edupath-accent-theme-drawer"
                    onClick={() => setThemePickerOpen((open) => !open)}
                  >
                    <span className="theme-picker-trigger-left">
                      <span
                        className="accent-swatch-dot"
                        style={{ "--swatch-color": activeAccent.color }}
                        aria-hidden="true"
                      />
                      <span className="theme-picker-trigger-copy">
                        <strong>
                          Theme: {activeAccent.name}
                        </strong>
                        <small>
                          {themePickerOpen
                            ? "Click any theme below to change background & accent live"
                            : `${activeAccent.tag} · Click to choose from ${ACCENT_THEMES.length} full themes`}
                        </small>
                      </span>
                    </span>
                    <span className="theme-picker-trigger-right">
                      <span className="theme-picker-count">
                        {ACCENT_THEMES.length} Colors
                      </span>
                      <ChevronDown
                        size={17}
                        className={
                          themePickerOpen
                            ? "theme-picker-chevron is-open"
                            : "theme-picker-chevron"
                        }
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {themePickerOpen && (
                    <div
                      id="edupath-accent-theme-drawer"
                      className="theme-picker-drawer"
                      role="region"
                      aria-label="Accent color theme options"
                    >
                      <div className="theme-picker-drawer-head">
                        <span>
                          Choose Background &amp; Accent Theme (
                          {ACCENT_THEMES.length} options)
                        </span>
                        <button
                          type="button"
                          className="secondary theme-picker-close"
                          onClick={() => setThemePickerOpen(false)}
                        >
                          Done
                        </button>
                      </div>

                      <div className="accent-swatch-grid">
                        {ACCENT_THEMES.map((theme) => {
                          const selected =
                            (settings.accentTheme || "lime") === theme.id;
                          return (
                            <button
                              key={theme.id}
                              type="button"
                              className={
                                selected
                                  ? "accent-swatch-card is-selected"
                                  : "accent-swatch-card"
                              }
                              style={{
                                "--swatch-color": theme.color,
                                background: theme.bg,
                              }}
                              onClick={() =>
                                applyPatch(
                                  { accentTheme: theme.id },
                                  `Theme switched to ${theme.name}!`,
                                )
                              }
                            >
                              <span
                                className="accent-swatch-dot"
                                aria-hidden="true"
                              >
                                {selected && (
                                  <Check size={13} strokeWidth={3} />
                                )}
                              </span>
                              <span className="accent-swatch-copy">
                                <strong>{theme.name}</strong>
                                <small>{theme.tag}</small>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="theme-live-preview" aria-label="Live theme preview">
                  <div className="theme-live-preview-top">
                    <span className="theme-preview-badge">
                      <Sparkles size={12} /> Live Preview · {activeAccent.name}
                    </span>
                    <small>
                      Text: {settings.fontSize || "normal"} · Layout:{" "}
                      {settings.density || "comfortable"}
                    </small>
                  </div>
                  <div className="theme-preview-bar" aria-hidden="true">
                    <span />
                  </div>
                  <div className="theme-live-preview-foot">
                    <p style={{ fontSize: "13.5px" }}>
                      Study PDFs, Hindi lectures, and 100-question quizzes adapt
                      automatically to your style.
                    </p>
                    <Link to="/courses" className="primary">
                      Explore Courses <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      READING &amp; LAYOUT
                    </span>
                    <h2>Typography &amp; Comfort</h2>
                  </div>
                </div>

                <div className="settings-field-group">
                  <div className="settings-field-label">
                    <span>Reading Text Size</span>
                    <small>Applies to all notes, quizzes, and dashboards</small>
                  </div>
                  <div className="choice-card-grid">
                    {FONT_SIZE_OPTIONS.map((opt) => {
                      const active = (settings.fontSize || "normal") === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={
                            active ? "choice-card is-selected" : "choice-card"
                          }
                          onClick={() =>
                            applyPatch(
                              { fontSize: opt.id },
                              `Reading text size set to ${opt.label}.`,
                            )
                          }
                        >
                          <span className="choice-card-top">
                            <strong>{opt.label}</strong>
                            {active && <Check size={14} />}
                          </span>
                          <small>{opt.desc}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="settings-field-group">
                  <div className="settings-field-label">
                    <span>Workspace Density</span>
                    <small>Controls card padding and vertical spacing</small>
                  </div>
                  <div className="choice-card-grid cols-2">
                    {DENSITY_OPTIONS.map((opt) => {
                      const active =
                        (settings.density || "comfortable") === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={
                            active ? "choice-card is-selected" : "choice-card"
                          }
                          onClick={() =>
                            applyPatch(
                              { density: opt.id },
                              `Workspace density set to ${opt.label}.`,
                            )
                          }
                        >
                          <span className="choice-card-top">
                            <strong>{opt.label}</strong>
                            {active && <Check size={14} />}
                          </span>
                          <small>{opt.desc}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <Eye size={15} /> High Contrast Mode
                    </strong>
                    <small>
                      Increases border clarity and muted text brightness for
                      easier reading.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.highContrast)}
                    onChange={(e) =>
                      applyPatch(
                        { highContrast: e.target.checked },
                        e.target.checked
                          ? "High contrast mode enabled."
                          : "High contrast mode disabled.",
                      )
                    }
                  />
                </label>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <Sparkles size={15} /> Reduce Motion
                    </strong>
                    <small>
                      Minimizes hover transitions and animations across the
                      platform.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.reducedMotion)}
                    onChange={(e) =>
                      applyPatch(
                        { reducedMotion: e.target.checked },
                        e.target.checked
                          ? "Reduced motion enabled."
                          : "Standard motion restored.",
                      )
                    }
                  />
                </label>
              </div>
            </>
          )}

          {/* ==================== TAB 2: STUDY & QUIZ ==================== */}
          {tab === "study" && (
            <>
              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      LEARNING PATH
                    </span>
                    <h2>Career Focus &amp; Skill Defaults</h2>
                    <p>
                      Choose your primary track and what opens automatically
                      whenever you click any of the 216 skills.
                    </p>
                  </div>
                </div>

                <div className="settings-field-group">
                  <div className="settings-field-label">
                    <span>Primary Focus Track</span>
                    <small>Used as your default Dashboard shortcut</small>
                  </div>
                  <div className="settings-track-row">
                    <select
                      aria-label="Primary Focus Track"
                      value={settings.focusTrackId || ""}
                      onChange={(e) =>
                        applyPatch(
                          { focusTrackId: e.target.value },
                          e.target.value
                            ? "Primary focus track updated!"
                            : "Focus track cleared (showing all tracks).",
                        )
                      }
                    >
                      <option value="">All 16 Career Tracks (No filter)</option>
                      {curriculum.map((sec) => (
                        <option key={sec.id} value={sec.id}>
                          {sec.number}. {sec.title} ({sec.topics.length} skills)
                        </option>
                      ))}
                    </select>
                    {activeTrack && (
                      <Link
                        className="secondary"
                        to={`/courses/section/${activeTrack.id}`}
                      >
                        <Compass size={15} /> Open Track{" "}
                        <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="settings-field-group">
                  <div className="settings-field-label">
                    <span>Your Current Skill Level</span>
                  </div>
                  <div className="choice-card-grid">
                    {LEVEL_OPTIONS.map((opt) => {
                      const active =
                        (settings.experienceLevel || "beginner") === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={
                            active ? "choice-card is-selected" : "choice-card"
                          }
                          onClick={() =>
                            applyPatch(
                              { experienceLevel: opt.id },
                              `Learning level set to ${opt.label}.`,
                            )
                          }
                        >
                          <span className="choice-card-top">
                            <strong>{opt.label}</strong>
                            {active && <Check size={14} />}
                          </span>
                          <small>{opt.desc}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="settings-field-group">
                  <div className="settings-field-label">
                    <span>When Opening a Skill Page</span>
                    <small>Works live on all 216 skill pages</small>
                  </div>
                  <div className="choice-card-grid">
                    {SKILL_OPEN_OPTIONS.map((opt) => {
                      const active =
                        (settings.defaultSkillOpen || "overview") === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={
                            active ? "choice-card is-selected" : "choice-card"
                          }
                          onClick={() =>
                            applyPatch(
                              { defaultSkillOpen: opt.id },
                              `Default skill view set to ${opt.label}.`,
                            )
                          }
                        >
                          <span className="choice-card-top">
                            <strong>{opt.label}</strong>
                            {active && <Check size={14} />}
                          </span>
                          <small>{opt.desc}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      QUIZ &amp; TYPING STUDIO
                    </span>
                    <h2>Practice Quiz &amp; Speed Settings</h2>
                  </div>
                </div>

                <div className="settings-form-grid">
                  <label>
                    Default Practice Quiz Mode
                    <select
                      value={settings.defaultQuizMode || "objective"}
                      onChange={(e) =>
                        applyPatch(
                          { defaultQuizMode: e.target.value },
                          "Default quiz mode updated!",
                        )
                      }
                    >
                      <option value="objective">
                        Objective First (65 MCQs)
                      </option>
                      <option value="subjective">
                        Subjective / Manual Code (35 Qs)
                      </option>
                    </select>
                  </label>

                  <label>
                    Default Quiz Difficulty Filter
                    <select
                      value={settings.defaultQuizDifficulty || "all"}
                      onChange={(e) =>
                        applyPatch(
                          { defaultQuizDifficulty: e.target.value },
                          "Default quiz difficulty updated!",
                        )
                      }
                    >
                      <option value="all">All Questions (Easy + Mod + Hard)</option>
                      <option value="easy">Easy (PDF &amp; Video Core)</option>
                      <option value="moderate">Moderate (Applied)</option>
                      <option value="hard">Hard (Mastery &amp; Edge Cases)</option>
                    </select>
                  </label>
                </div>

                <div className="settings-field-group">
                  <div className="settings-field-label">
                    <span>English Typing Target Speed</span>
                    <small>Tracked on your Study Dashboard</small>
                  </div>
                  <div className="settings-pill-row">
                    {[
                      [40, "40 WPM · Starter"],
                      [60, "60 WPM · Cert Level"],
                      [80, "80 WPM · Fast Pro"],
                      [100, "100 WPM · Elite"],
                    ].map(([wpm, label]) => {
                      const active =
                        (Number(settings.typingTargetWpm) || 60) === wpm;
                      return (
                        <button
                          key={wpm}
                          type="button"
                          className={
                            active
                              ? "settings-pill-btn is-selected"
                              : "settings-pill-btn"
                          }
                          onClick={() =>
                            applyPatch(
                              { typingTargetWpm: wpm },
                              `Typing speed goal set to ${wpm} WPM.`,
                            )
                          }
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <ListChecks size={15} /> Show Instant MCQ Explanations
                    </strong>
                    <small>
                      Display why an option is right or wrong immediately after
                      answering (turn off for exam simulation).
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.showQuizExplanations !== false}
                    onChange={(e) =>
                      applyPatch(
                        { showQuizExplanations: e.target.checked },
                        "Quiz explanation preference saved!",
                      )
                    }
                  />
                </label>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <Bell size={15} /> Quiz &amp; Certificate Reminders
                    </strong>
                    <small>
                      Show helpful prompts when you are close to finishing a
                      quiz and unlocking a certificate.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.examReminders)}
                    onChange={(e) =>
                      applyPatch(
                        { examReminders: e.target.checked },
                        "Reminder preference saved!",
                      )
                    }
                  />
                </label>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <CheckCircle2 size={15} /> Certificate Unlock Alerts
                    </strong>
                    <small>
                      Highlight newly earned certificates immediately after
                      passing 60%+ on any skill quiz.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.certificateAlerts)}
                    onChange={(e) =>
                      applyPatch(
                        { certificateAlerts: e.target.checked },
                        "Certificate alert preference saved!",
                      )
                    }
                  />
                </label>
              </div>
            </>
          )}

          {/* ==================== TAB 3: FOCUS TIMER & GOALS ==================== */}
          {tab === "focus" && (
            <>
              <div className="panel stack">
                <div className="focus-date-strip" aria-label="Today's date and time">
                  <div className="focus-date-left">
                    <span className="focus-date-icon" aria-hidden="true">
                      <Calendar size={16} />
                    </span>
                    <div>
                      <strong>{dayName}</strong>
                      <small>{dateLabel}</small>
                    </div>
                  </div>
                  <div className="focus-date-clock">
                    <Clock size={14} aria-hidden="true" />
                    <span>{liveClockLabel}</span>
                  </div>
                </div>

                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      STUDY TIMER
                    </span>
                    <h2>Focus Timer &amp; Manual Study Clock</h2>
                    <p>
                      Use quick presets, type any custom duration, or switch to
                      Free Study to study as long as you want.
                    </p>
                  </div>
                </div>

                <div className="focus-timer-shell">
                  <div className="focus-timer-display">
                    <div className="focus-mode-tabs" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={timerMode === "focus"}
                        className={timerMode === "focus" ? "is-active" : ""}
                        onClick={() => switchTimerMode("focus")}
                      >
                        Focus ({settings.pomodoroMinutes || 25}m)
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={timerMode === "break"}
                        className={timerMode === "break" ? "is-active" : ""}
                        onClick={() => switchTimerMode("break")}
                      >
                        Break ({settings.breakMinutes || 5}m)
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={timerMode === "free"}
                        className={timerMode === "free" ? "is-active" : ""}
                        onClick={() => switchTimerMode("free")}
                      >
                        Free Study
                      </button>
                    </div>

                    <div
                      className={
                        timerRunning
                          ? "focus-timer-clock is-running"
                          : "focus-timer-clock"
                      }
                      aria-live="polite"
                    >
                      {timerMode === "free"
                        ? formatCountdown(freeSeconds)
                        : formatCountdown(secondsLeft)}
                    </div>

                    {timerMode === "free" ? (
                      <small className="focus-free-caption">
                        Open stopwatch · No time limit — study at your own pace
                      </small>
                    ) : (
                      <div className="focus-timer-bar" aria-hidden="true">
                        <span style={{ width: `${timerProgressPct}%` }} />
                      </div>
                    )}

                    <div className="focus-timer-controls">
                      <button
                        type="button"
                        className="primary"
                        onClick={() => {
                          if (timerMode !== "free" && secondsLeft === 0) {
                            resetTimer();
                          }
                          setTimerRunning((r) => !r);
                        }}
                      >
                        {timerRunning ? (
                          <>
                            <Pause size={15} /> Pause
                          </>
                        ) : (
                          <>
                            <Play size={15} />{" "}
                            {timerMode === "free"
                              ? freeSeconds > 0
                                ? "Resume"
                                : "Start Free Study"
                              : secondsLeft < totalTimerSec && secondsLeft > 0
                                ? "Resume"
                                : "Start Timer"}
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="secondary"
                        onClick={resetTimer}
                      >
                        <RotateCcw size={15} /> Reset
                      </button>
                      {timerMode === "free" && freeSeconds >= 10 && (
                        <button
                          type="button"
                          className="secondary"
                          onClick={handleLogFreeSession}
                        >
                          <CheckCircle2 size={15} /> Finish &amp; Log
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="focus-timer-meta">
                    <div className="focus-sprint-badge">
                      <div>
                        <small>TODAY&apos;S STUDY SESSIONS</small>
                        <strong>{sprintsToday}</strong>
                      </div>
                      <Flame size={22} style={{ color: "var(--lime)" }} />
                    </div>

                    <form
                      className="settings-field-group"
                      onSubmit={handleApplyManualMinutes}
                    >
                      <div className="settings-field-label">
                        <span>Manual Timing (Minutes)</span>
                        <small>1 – 360 min</small>
                      </div>
                      <div className="focus-manual-row">
                        <input
                          type="number"
                          min={1}
                          max={360}
                          value={manualMinutes}
                          onChange={(e) => setManualMinutes(e.target.value)}
                          aria-label="Custom study minutes"
                          placeholder="e.g. 40"
                        />
                        <button type="submit" className="secondary">
                          Set
                        </button>
                      </div>
                    </form>

                    <div className="settings-field-group">
                      <div className="settings-field-label">
                        <span>Quick Focus Presets</span>
                      </div>
                      <div className="settings-pill-row">
                        {[15, 25, 45, 60, 90].map((m) => (
                          <button
                            key={m}
                            type="button"
                            className={
                              timerMode === "focus" &&
                              (settings.pomodoroMinutes || 25) === m
                                ? "settings-pill-btn is-selected"
                                : "settings-pill-btn"
                            }
                            onClick={() => {
                              setTimerMode("focus");
                              setTimerRunning(false);
                              setManualMinutes(String(m));
                              setSecondsLeft(m * 60);
                              applyPatch(
                                { pomodoroMinutes: m },
                                `Focus timer set to ${m} minutes.`,
                              );
                            }}
                          >
                            {m}m
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="settings-field-group">
                      <div className="settings-field-label">
                        <span>Short Break</span>
                      </div>
                      <div className="settings-pill-row">
                        {[5, 10, 15].map((m) => (
                          <button
                            key={m}
                            type="button"
                            className={
                              timerMode === "break" &&
                              (settings.breakMinutes || 5) === m
                                ? "settings-pill-btn is-selected"
                                : "settings-pill-btn"
                            }
                            onClick={() => {
                              setTimerMode("break");
                              setTimerRunning(false);
                              setManualMinutes(String(m));
                              setSecondsLeft(m * 60);
                              applyPatch(
                                { breakMinutes: m },
                                `Break duration set to ${m} minutes.`,
                              );
                            }}
                          >
                            {m}m
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      DAILY STUDY GOAL
                    </span>
                    <h2>Study Pace &amp; Weekly Target</h2>
                    <p>
                      Set a realistic daily target — shown directly on your
                      Study Dashboard progress ring.
                    </p>
                  </div>
                </div>

                <div className="settings-pill-row">
                  {[15, 30, 45, 60, 90, 120].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={
                        dailyMinutes === m
                          ? "settings-pill-btn is-selected"
                          : "settings-pill-btn"
                      }
                      onClick={() =>
                        applyPatch(
                          { dailyGoalMinutes: m },
                          `Daily study goal set to ${m} minutes/day!`,
                        )
                      }
                    >
                      {m} min / day
                    </button>
                  ))}
                </div>

                <div className="goal-summary-strip">
                  <div className="goal-summary-card">
                    <small>WEEKLY COMMITMENT</small>
                    <strong>{weeklyHours} hrs / week</strong>
                  </div>
                  <div className="goal-summary-card">
                    <small>EST. SKILLS PER WEEK</small>
                    <strong>~{estSkillsPerWeek} skill{estSkillsPerWeek > 1 ? "s" : ""}</strong>
                  </div>
                  <div className="goal-summary-card">
                    <small>DAILY SPRINTS NEEDED</small>
                    <strong>
                      {Math.max(
                        1,
                        Math.ceil(dailyMinutes / (settings.pomodoroMinutes || 25)),
                      )}{" "}
                      session
                      {Math.ceil(dailyMinutes / (settings.pomodoroMinutes || 25)) >
                      1
                        ? "s"
                        : ""}
                    </strong>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ==================== TAB 4: CERTIFICATE & IDENTITY ==================== */}
          {tab === "certificate" && (
            <>
              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      OPTIONAL CERTIFICATE NAME
                    </span>
                    <h2>Your Name on Certificates</h2>
                    <p>
                      Leave blank to print <strong>EduPath Learner</strong>, or
                      enter your name to auto-fill every certificate you earn.
                    </p>
                  </div>
                </div>

                <form className="stack" onSubmit={saveProfileName}>
                  <label>
                    Display Name (optional)
                    <input
                      maxLength={80}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="EduPath Learner"
                    />
                  </label>
                  <div className="actions">
                    <button
                      type="submit"
                      className="primary"
                      disabled={
                        busy || displayName.trim() === (user.name || "")
                      }
                    >
                      {busy ? "Saving…" : "Save Certificate Name"}
                    </button>
                    {user.name && (
                      <button
                        type="button"
                        className="secondary"
                        disabled={busy}
                        onClick={clearProfileName}
                      >
                        Clear Name
                      </button>
                    )}
                    <Link className="secondary" to="/certificates">
                      <Award size={15} /> All Certificates ({earnedList.length}{" "}
                      earned)
                    </Link>
                    <Link className="secondary" to="/verify">
                      <ShieldCheck size={15} /> Verify ID
                    </Link>
                  </div>
                </form>

                {earnedList.length > 0 && (
                  <div className="settings-earned-certs">
                    <div className="settings-field-label">
                      <span>Your Earned Certificates</span>
                      <small>{earnedList.length} unlocked</small>
                    </div>
                    <div className="settings-earned-grid">
                      {earnedList.slice(0, 6).map((cert) => (
                        <Link
                          key={cert.code || cert.title}
                          to="/certificates"
                          className="settings-earned-item"
                        >
                          <strong>{cert.title}</strong>
                          <small>
                            {cert.code} · {cert.date}
                          </small>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      LIVE PREVIEW
                    </span>
                    <h2>Certificate Preview</h2>
                    <p>
                      Updates in real time as you type above. Switch sample
                      tracks to see how your certificate looks.
                    </p>
                  </div>
                </div>

                <div className="settings-cert-preview-shell">
                  <div className="settings-pill-row">
                    {CERT_PREVIEW_SAMPLES.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        className={
                          certPreviewId === sample.id
                            ? "settings-pill-btn is-selected"
                            : "settings-pill-btn"
                        }
                        onClick={() => setCertPreviewId(sample.id)}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>

                  <div className="settings-cert-frame">
                    <CertificateArt
                      compact
                      theme={certSample.theme}
                      badge={certSample.badge}
                      title={certSample.title}
                      recipient={previewRecipient}
                      code={certSample.code}
                      sealText={certSample.sealText}
                      date={new Date().toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ==================== TAB 5: SHORTCUTS & OVERVIEW ==================== */}
          {tab === "shortcuts" && (
            <>
              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      STUDY SNAPSHOT
                    </span>
                    <h2>Your Learning Space</h2>
                    <p>
                      Live overview of your activity across Hindi lectures,
                      practice quizzes, typing, and certificates.
                    </p>
                  </div>
                </div>

                <div className="settings-overview-grid">
                  <div className="settings-overview-card">
                    <span>
                      <PlayCircle size={14} /> Videos Watched
                    </span>
                    <strong>{videoSummary.skillsWatched}</strong>
                    <small>
                      {videoSummary.videosCompleted} done ·{" "}
                      {formatWatchDuration(videoSummary.totalWatchSeconds)}
                    </small>
                  </div>

                  <div className="settings-overview-card">
                    <span>
                      <ListChecks size={14} /> Quiz Answers
                    </span>
                    <strong>{quizSummary.totalAttempted}</strong>
                    <small>
                      {quizSummary.overallAccuracy}% acc ·{" "}
                      {quizSummary.skillsPracticed} skills
                    </small>
                  </div>

                  <div className="settings-overview-card">
                    <span>
                      <Award size={14} /> Certificates
                    </span>
                    <strong>{quizSummary.earnedCertificates}</strong>
                    <small>Free QR-verified credentials</small>
                  </div>

                  <div className="settings-overview-card">
                    <span>
                      <Target size={14} /> Best Typing
                    </span>
                    <strong>{typingStats.bestWpm} WPM</strong>
                    <small>
                      Goal: {settings.typingTargetWpm || 60} WPM ·{" "}
                      {typingStats.testsCompleted} tests
                    </small>
                  </div>
                </div>

                <div className="actions">
                  <Link className="primary" to="/dashboard">
                    <LayoutDashboard size={15} /> Open Dashboard
                  </Link>
                  <Link className="secondary" to="/courses">
                    <BookOpen size={15} /> 16 Tracks · 216 PDFs
                  </Link>
                  <Link className="secondary" to="/notes">
                    <NotebookPen size={15} /> My Notebook
                  </Link>
                  <Link className="secondary" to="/quizzes">
                    <ListChecks size={15} /> Practice Quizzes
                  </Link>
                </div>
              </div>

              <div className="panel stack">
                <div className="settings-section-head">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      KEYBOARD FIRST
                    </span>
                    <h2>Keyboard Shortcuts Reference</h2>
                  </div>
                </div>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <Keyboard size={15} /> Enable Keyboard Shortcuts
                    </strong>
                    <small>
                      Master switch for Ctrl+K, /, Alt+1–7 navigation, and A–D
                      quiz controls.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.keyboardShortcuts)}
                    onChange={(e) =>
                      applyPatch(
                        { keyboardShortcuts: e.target.checked },
                        e.target.checked
                          ? "Keyboard shortcuts enabled!"
                          : "Keyboard shortcuts paused.",
                      )
                    }
                  />
                </label>

                <div className="settings-shortcut-groups">
                  {SHORTCUT_GROUPS.map((group) => (
                    <div className="settings-shortcut-group" key={group.title}>
                      <h3>{group.title}</h3>
                      {group.items.map(([keyCombo, desc]) => (
                        <div className="settings-shortcut-row" key={keyCombo}>
                          <span>{desc}</span>
                          <kbd>{keyCombo}</kbd>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
