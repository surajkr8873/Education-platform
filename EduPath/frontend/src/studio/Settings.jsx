import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Bell,
  CheckCircle2,
  Database,
  Download,
  Keyboard,
  RotateCcw,
  Sliders,
  UserRound,
} from "lucide-react";
import { PageTitle } from "./Learning";
import { clearAllQuizProgress, readAllQuizProgress } from "./quizProgress";
import { clearTypingStats, readTypingStats } from "./TypingStudio";
import { clearVideoProgress, readAllVideoProgress } from "./SkillVideoLecture";
import { accountStorage, useSession } from "./session";

const TABS = [
  ["preferences", "Study Preferences", Sliders],
  ["profile", "Certificate Name", UserRound],
  ["data", "Backup & Data", Database],
];

export default function SettingsPage() {
  const {
    user,
    settings,
    updateSettings,
    updateDisplayName,
    clearCourseProgress,
  } = useSession();
  const [params, setParams] = useSearchParams();

  const initialTab = TABS.some(([id]) => id === params.get("tab"))
    ? params.get("tab")
    : "preferences";

  const [tab, setTab] = useState(initialTab);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState("");
  const [displayName, setDisplayName] = useState(user.name || "");
  const [confirmResetProgress, setConfirmResetProgress] = useState(false);

  useEffect(() => {
    setDisplayName(user.name || "");
  }, [user.name]);

  useEffect(() => {
    const urlTab = params.get("tab");
    if (urlTab && TABS.some(([id]) => id === urlTab)) {
      setTab(urlTab);
    }
  }, [params]);

  function switchTab(nextTab) {
    setTab(nextTab);
    setSuccess("");
    setParams({ tab: nextTab }, { replace: true });
  }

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

  function handleExportData() {
    const earnedRaw = accountStorage.getItem("edupath_earned_exams_v2");
    const payload = {
      exportedAt: new Date().toISOString(),
      displayName: user.name || "",
      progress: user.progress || {},
      videoProgress: readAllVideoProgress(),
      quizProgress: readAllQuizProgress(),
      typingStats: readTypingStats(),
      earnedCertificates: earnedRaw ? JSON.parse(earnedRaw) : {},
      settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `edupath-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSuccess("Backup JSON downloaded!");
  }

  return (
    <div className="page settings-page">
      <PageTitle label="WORKSPACE SETTINGS" title="Settings">
        Customize your study experience, optional certificate name, and device
        progress — no login or personal details required.
      </PageTitle>

      <div className="settings-shell">
        <aside
          className="settings-sidebar panel"
          aria-label="Settings sections"
        >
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
              </button>
            ))}
          </nav>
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

          {/* ==================== TAB 1: STUDY PREFERENCES ==================== */}
          {tab === "preferences" && (
            <>
              <div className="panel stack">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    LEARNING EXPERIENCE
                  </span>
                  <h2>Study &amp; Display Preferences</h2>
                </div>

                <div className="settings-form-grid">
                  <label>
                    Daily Study Goal
                    <select
                      value={settings.dailyGoalMinutes}
                      onChange={(e) => {
                        updateSettings({
                          dailyGoalMinutes: Number(e.target.value),
                        });
                        setSuccess("Daily study goal updated!");
                      }}
                    >
                      {[15, 30, 45, 60, 90, 120].map((m) => (
                        <option key={m} value={m}>
                          {m} minutes / day
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Default Practice Quiz Mode
                    <select
                      value={settings.defaultQuizMode}
                      onChange={(e) => {
                        updateSettings({ defaultQuizMode: e.target.value });
                        setSuccess("Default quiz mode updated!");
                      }}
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
                    Reading Text Size
                    <select
                      value={settings.fontSize}
                      onChange={(e) => {
                        updateSettings({ fontSize: e.target.value });
                        setSuccess("Text size updated!");
                      }}
                    >
                      <option value="normal">Normal (Default)</option>
                      <option value="large">Large (Easy reading)</option>
                    </select>
                  </label>

                  <label>
                    Workspace Density
                    <select
                      value={settings.density}
                      onChange={(e) => {
                        updateSettings({ density: e.target.value });
                        setSuccess("Layout density updated!");
                      }}
                    >
                      <option value="comfortable">Comfortable</option>
                      <option value="compact">Compact</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="panel stack">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    CONTROLS &amp; ALERTS
                  </span>
                  <h2>Keyboard &amp; Notifications</h2>
                </div>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <Keyboard size={15} /> Keyboard Shortcuts
                    </strong>
                    <small>
                      Use /, Ctrl+K, Alt+1–7, Delete popup arrows, and A–D in
                      quizzes.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.keyboardShortcuts)}
                    onChange={(e) => {
                      updateSettings({ keyboardShortcuts: e.target.checked });
                      setSuccess("Keyboard preference saved!");
                    }}
                  />
                </label>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <Bell size={15} /> Quiz &amp; Certificate Reminders
                    </strong>
                    <small>
                      Show reminders when you are ready to finish a quiz and
                      claim your certificate.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.examReminders)}
                    onChange={(e) => {
                      updateSettings({ examReminders: e.target.checked });
                      setSuccess("Reminder preference saved!");
                    }}
                  />
                </label>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <CheckCircle2 size={15} /> Certificate Alerts
                    </strong>
                    <small>
                      Highlight newly unlocked certificates right after passing.
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.certificateAlerts)}
                    onChange={(e) => {
                      updateSettings({ certificateAlerts: e.target.checked });
                      setSuccess("Alert preference saved!");
                    }}
                  />
                </label>
              </div>
            </>
          )}

          {/* ==================== TAB 2: CERTIFICATE NAME (OPTIONAL) ==================== */}
          {tab === "profile" && (
            <div className="panel stack">
              <div>
                <span className="eyebrow">
                  <span className="dash" />
                  OPTIONAL DISPLAY NAME
                </span>
                <h2>Name on Certificates (Optional)</h2>
                <p>
                  Leave this blank to use <strong>EduPath Learner</strong>, or
                  add your name if you want it pre-filled on certificates you
                  earn.
                </p>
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
                    disabled={busy || displayName.trim() === (user.name || "")}
                  >
                    {busy ? "Saving…" : "Save Name"}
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
                </div>
              </form>
            </div>
          )}

          {/* ==================== TAB 3: BACKUP & DATA ==================== */}
          {tab === "data" && (
            <>
              <div className="panel stack">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    BACKUP &amp; EXPORT
                  </span>
                  <h2>Export Your Learning Data</h2>
                  <p>
                    Download a JSON snapshot of your lesson progress, video
                    watch history, quiz attempts, earned certificates, and
                    settings.
                  </p>
                </div>
                <div className="actions">
                  <button
                    type="button"
                    className="primary"
                    onClick={handleExportData}
                  >
                    <Download size={15} /> Download Backup JSON
                  </button>
                </div>
              </div>

              <div className="panel danger-zone-card stack">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    RESET LOCAL PROGRESS
                  </span>
                  <h2>Reset Study Progress</h2>
                  <p>
                    Clears video, quiz, course, and typing progress saved on
                    this device. This cannot be undone.
                  </p>
                </div>

                {confirmResetProgress ? (
                  <div className="danger-confirm-box">
                    <strong>
                      Reset video, quiz, course, and typing progress on this
                      device?
                    </strong>
                    <div className="actions">
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => setConfirmResetProgress(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="danger-btn"
                        onClick={() => {
                          clearAllQuizProgress();
                          clearTypingStats();
                          clearVideoProgress();
                          clearCourseProgress();
                          setConfirmResetProgress(false);
                          setSuccess(
                            "Video, quiz, course, and typing progress reset.",
                          );
                        }}
                      >
                        Yes, Reset Progress
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="actions">
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => setConfirmResetProgress(true)}
                    >
                      <RotateCcw size={15} /> Reset Study Progress
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
