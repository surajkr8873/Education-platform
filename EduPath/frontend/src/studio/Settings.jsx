import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Bell,
  CheckCircle2,
  Database,
  Download,
  Eye,
  EyeOff,
  Keyboard,
  Lock,
  LogOut,
  Phone,
  RotateCcw,
  Shield,
  Sliders,
  Trash2,
  UserPlus,
  UserRound,
} from "lucide-react";
import { PageTitle } from "./Learning";
import { clearAllQuizProgress, readAllQuizProgress } from "./quizProgress";
import { clearTypingStats, readTypingStats } from "./TypingStudio";
import { clearVideoProgress, readAllVideoProgress } from "./SkillVideoLecture";
import {
  maskEmail,
  maskPhone,
  normalizePhoneInput,
  request,
  useSession,
} from "./session";

const COUNTRY_CODES = [
  ["+91", "IN +91"],
  ["+1", "US +1"],
  ["+44", "UK +44"],
  ["+61", "AU +61"],
  ["+971", "AE +971"],
];

function passwordStrength(pwd) {
  if (!pwd) return null;
  if (pwd.length < 6) return { label: "Too short (min 6 chars)", level: "weak" };
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 11) score++;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (score >= 4) return { label: "Strong password", level: "strong" };
  if (score >= 2) return { label: "Medium strength", level: "medium" };
  return { label: "Weak — add numbers or symbols", level: "weak" };
}

const TABS = [
  ["profile", "Profile & Account", UserRound],
  ["security", "Security & Password", Shield],
  ["preferences", "Study Preferences", Sliders],
  ["data", "Data & Account", Database],
];

export default function SettingsPage() {
  const {
    user,
    mode,
    settings,
    updateSettings,
    refresh,
    signOut,
    patchUser,
    saveLocalAccount,
    listLocalAccounts,
    localSwitchAccount,
    localDeleteAccount,
    localChangePassword,
    resetLocalProgress,
  } = useSession();
  const [params, setParams] = useSearchParams();
  const nav = useNavigate();

  const initialTab = TABS.some(([id]) => id === params.get("tab"))
    ? params.get("tab")
    : user.name
      ? "profile"
      : "preferences";

  const [tab, setTab] = useState(initialTab);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Profile fields
  const [displayName, setDisplayName] = useState(user.name || "");
  const [nameNote, setNameNote] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [phoneNote, setPhoneNote] = useState("");
  const [phoneErr, setPhoneErr] = useState("");

  // Password fields
  const [currPwd, setCurrPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  // Confirmations
  const [confirmResetProgress, setConfirmResetProgress] = useState(false);
  const [confirmDeleteAcc, setConfirmDeleteAcc] = useState(false);

  const savedAccounts = mode === "local" ? listLocalAccounts() : [];
  const otherAccounts = savedAccounts.filter((a) => a.email !== user.email);
  const strength = passwordStrength(newPwd);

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
    setError("");
    setSuccess("");
    setNameNote("");
    setPhoneNote("");
    setPhoneErr("");
    setParams({ tab: nextTab }, { replace: true });
  }

  async function saveProfileName(e) {
    e.preventDefault();
    const clean = displayName.trim();
    if (!clean) {
      setError("Enter your full name.");
      return;
    }
    setBusy(true);
    setError("");
    setSuccess("");
    setNameNote("");
    try {
      if (mode === "online") {
        await request("profile", "POST", { name: clean });
        patchUser({ name: clean });
        await refresh();
      } else {
        saveLocalAccount({ name: clean });
      }
      setNameNote("Profile name saved!");
      setSuccess("Profile name updated!");
    } catch (err) {
      if (err.staticHost) {
        saveLocalAccount({ name: clean });
        setNameNote("Profile name saved!");
        setSuccess("Profile name updated!");
      } else {
        setError(err.message);
      }
    } finally {
      setBusy(false);
    }
  }

  async function saveMobile(e) {
    e.preventDefault();
    const digits = normalizePhoneInput(countryCode, phoneDigits);
    if (digits.length < 8 || digits.length > 15) {
      const msg = "Enter a valid mobile number (8–15 digits).";
      setPhoneErr(msg);
      setError(msg);
      return;
    }
    const formatted = `${countryCode} ${digits}`;
    setBusy(true);
    setError("");
    setSuccess("");
    setPhoneErr("");
    setPhoneNote("");
    try {
      if (mode === "online") {
        await request("phone", "POST", { phone: formatted });
        patchUser({ phone: formatted });
        await refresh();
      } else {
        saveLocalAccount({ phone: formatted });
      }
      setPhoneDigits("");
      const savedText = `Mobile number saved (${maskPhone(formatted)})`;
      setPhoneNote(savedText);
      setSuccess(savedText);
    } catch (err) {
      if (err.staticHost) {
        saveLocalAccount({ phone: formatted });
        setPhoneDigits("");
        const savedText = `Mobile number saved (${maskPhone(formatted)})`;
        setPhoneNote(savedText);
        setSuccess(savedText);
      } else {
        setPhoneErr(err.message);
        setError(err.message);
      }
    } finally {
      setBusy(false);
    }
  }

  async function savePassword(e) {
    e.preventDefault();
    if (newPwd.length < 6) {
      setError("Use at least 6 characters for your new password.");
      return;
    }
    if (newPwd !== confirmPwd) {
      setError("New passwords do not match.");
      return;
    }
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      if (mode === "online") {
        await request("password", "POST", {
          currentPassword: currPwd,
          newPassword: newPwd,
        });
        await refresh();
      } else {
        localChangePassword({ currentPassword: currPwd, newPassword: newPwd });
      }
      setCurrPwd("");
      setNewPwd("");
      setConfirmPwd("");
      setSuccess("Password updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut(redirectTo = "/") {
    setBusy(true);
    setError("");
    try {
      await signOut();
      nav(redirectTo);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteAccount() {
    setBusy(true);
    setError("");
    try {
      if (mode === "online") {
        await request("account", "DELETE");
        await refresh();
      } else {
        localDeleteAccount();
      }
      setConfirmDeleteAcc(false);
      nav("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function handleExportData() {
    const earnedRaw = localStorage.getItem("edupath_earned_exams_v2");
    const payload = {
      exportedAt: new Date().toISOString(),
      account: {
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        provider: user.provider || "",
      },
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

  const initials = (user.name || "G")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  return (
    <div className="page settings-page">
      <PageTitle
        eyebrow="ACCOUNT & SETTINGS"
        title="Settings"
        lead="Manage your profile, password, study preferences, and account actions in one place."
      />

      <div className="settings-shell">
        <aside className="settings-sidebar panel" aria-label="Settings sections">
          {user.name && (
            <div className="settings-user-card">
              <div className="nav-avatar nav-avatar-lg">{initials}</div>
              <div className="settings-user-meta">
                <strong>{user.name}</strong>
                <span>{user.email ? maskEmail(user.email) : "Local workspace"}</span>
                {user.phone && <span>{maskPhone(user.phone)}</span>}
                <small className="level-pill">
                  {user.provider === "google" ? "Google Account" : "Email Account"}
                </small>
              </div>
            </div>
          )}

          <nav className="settings-tab-list" role="tablist">
            {TABS.map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={tab === id ? "settings-tab is-active" : "settings-tab"}
                onClick={() => switchTab(id)}
              >
                <Icon size={16} />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {user.name && (
            <div className="settings-quick-actions">
              <button
                type="button"
                className="secondary"
                disabled={busy}
                onClick={() => handleSignOut("/register")}
              >
                <UserPlus size={15} /> Create new account
              </button>
              <button
                type="button"
                className="secondary settings-signout-btn"
                disabled={busy}
                onClick={() => handleSignOut("/")}
              >
                <LogOut size={15} /> Sign out
              </button>
            </div>
          )}
        </aside>

        <section className="settings-content stack">
          {success && (
            <div className="auth-success-pill" role="status" style={{ marginBottom: 0 }}>
              <CheckCircle2 size={15} />
              <span>{success}</span>
            </div>
          )}
          {error && (
            <p className="notice" role="alert">
              {error}
            </p>
          )}

          {/* ==================== TAB 1: PROFILE & ACCOUNT ==================== */}
          {tab === "profile" && (
            <>
              {!user.name ? (
                <div className="panel stack">
                  <h2>Not signed in yet</h2>
                  <p>
                    Sign in or create an account to save your profile name,
                    mobile number, certificates, and password settings.
                  </p>
                  <div className="actions">
                    <Link className="primary" to="/login">
                      Sign in
                    </Link>
                    <Link className="secondary" to="/register">
                      Create account
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="panel stack">
                    <div>
                      <span className="eyebrow">
                        <span className="dash" />
                        PROFILE DETAILS
                      </span>
                      <h2>Personal Information</h2>
                    </div>

                    <form className="stack" onSubmit={saveProfileName}>
                      <label>
                        Full Name (shown on certificates)
                        <input
                          required
                          maxLength={80}
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          placeholder="Your full name"
                        />
                      </label>
                      <label>
                        Email Address
                        <input
                          value={user.email ? maskEmail(user.email) : ""}
                          disabled
                        />
                      </label>
                      <div className="actions">
                        <button
                          type="submit"
                          className="primary"
                          disabled={busy || displayName.trim() === user.name}
                        >
                          {busy ? "Saving…" : "Save Name"}
                        </button>
                      </div>
                      {nameNote && (
                        <small className="good" role="status">
                          {nameNote}
                        </small>
                      )}
                    </form>
                  </div>

                  <div className="panel stack">
                    <div>
                      <span className="eyebrow">
                        <span className="dash" />
                        CONTACT & RECOVERY
                      </span>
                      <h2>Mobile Number</h2>
                      <p>
                        Current mobile number:{" "}
                        <strong>
                          {user.phone ? maskPhone(user.phone) : "Not added yet"}
                        </strong>
                      </p>
                    </div>

                    <form className="stack" onSubmit={saveMobile}>
                      <label>
                        {user.phone ? "Update mobile number" : "Add mobile number"}
                        <div className="phone-input-row">
                          <select
                            aria-label="Country code"
                            className="phone-code-select"
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                          >
                            {COUNTRY_CODES.map(([code, label]) => (
                              <option key={code} value={code}>
                                {label}
                              </option>
                            ))}
                          </select>
                          <input
                            type="tel"
                            inputMode="numeric"
                            required
                            maxLength={20}
                            placeholder="9876543210"
                            value={phoneDigits}
                            onChange={(e) => {
                              setPhoneDigits(e.target.value);
                              if (phoneErr) setPhoneErr("");
                            }}
                          />
                        </div>
                      </label>
                      <div className="actions">
                        <button type="submit" className="primary" disabled={busy}>
                          <Phone size={15} />
                          {busy ? "Saving…" : user.phone ? "Update Number" : "Save Number"}
                        </button>
                      </div>
                      {phoneNote && (
                        <small className="good" role="status">
                          {phoneNote}
                        </small>
                      )}
                      {phoneErr && (
                        <p className="notice" role="alert">
                          {phoneErr}
                        </p>
                      )}
                    </form>
                  </div>

                  <div className="panel stack">
                    <div>
                      <span className="eyebrow">
                        <span className="dash" />
                        ACCOUNTS ON THIS DEVICE
                      </span>
                      <h2>Switch or Create Another Account</h2>
                      <p>
                        Need a separate student profile? Create a new account or
                        sign out cleanly below.
                      </p>
                    </div>

                    {otherAccounts.length > 0 && (
                      <div className="saved-accounts-list">
                        {otherAccounts.map((acc) => (
                          <div className="saved-account-row" key={acc.email}>
                            <div>
                              <strong>{acc.name}</strong>
                              <small>{maskEmail(acc.email)}</small>
                            </div>
                            <button
                              type="button"
                              className="secondary"
                              onClick={() => {
                                localSwitchAccount(acc.email);
                                setSuccess(`Switched to ${acc.name}`);
                              }}
                            >
                              Switch
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="actions">
                      <button
                        type="button"
                        className="secondary"
                        disabled={busy}
                        onClick={() => handleSignOut("/register")}
                      >
                        <UserPlus size={15} /> Create new account
                      </button>
                      <button
                        type="button"
                        className="secondary settings-signout-btn"
                        disabled={busy}
                        onClick={() => handleSignOut("/")}
                      >
                        <LogOut size={15} /> Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {/* ==================== TAB 2: SECURITY & PASSWORD ==================== */}
          {tab === "security" && (
            <>
              {!user.name ? (
                <div className="panel stack">
                  <h2>Sign in to manage password & security</h2>
                  <p>
                    Sign in to change your password, or use Forgot Password on
                    the Sign in screen to recover an existing account.
                  </p>
                  <div className="actions">
                    <Link className="primary" to="/login">
                      Go to Sign in
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="panel stack">
                  <div>
                    <span className="eyebrow">
                      <span className="dash" />
                      LOGIN SECURITY
                    </span>
                    <h2>
                      {user.hasPassword
                        ? "Change Password"
                        : "Set Account Password"}
                    </h2>
                    <p>
                      Status:{" "}
                      <strong>
                        {user.hasPassword
                          ? "Password set · Email + Password login active"
                          : "No password set yet (Google sign-in only)"}
                      </strong>
                    </p>
                  </div>

                  <form className="stack" onSubmit={savePassword}>
                    {user.hasPassword && (
                      <label>
                        Current Password
                        <input
                          type={showPwd ? "text" : "password"}
                          required
                          autoComplete="current-password"
                          placeholder="Enter your current password"
                          value={currPwd}
                          onChange={(e) => setCurrPwd(e.target.value)}
                        />
                      </label>
                    )}

                    <label>
                      New Password
                      <div className="password-field-wrap">
                        <input
                          type={showPwd ? "text" : "password"}
                          required
                          minLength={6}
                          maxLength={256}
                          autoComplete="new-password"
                          placeholder="Create a new password (min 6 chars)"
                          value={newPwd}
                          onChange={(e) => setNewPwd(e.target.value)}
                        />
                        <button
                          type="button"
                          className="pwd-toggle-btn"
                          aria-label={showPwd ? "Hide password" : "Show password"}
                          onClick={() => setShowPwd((v) => !v)}
                        >
                          {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </label>

                    {strength && (
                      <div className={`pwd-strength is-${strength.level}`}>
                        <span className="pwd-strength-bar" />
                        <small>{strength.label}</small>
                      </div>
                    )}

                    <label>
                      Confirm New Password
                      <input
                        type={showPwd ? "text" : "password"}
                        required
                        minLength={6}
                        maxLength={256}
                        autoComplete="new-password"
                        placeholder="Re-enter your new password"
                        value={confirmPwd}
                        onChange={(e) => setConfirmPwd(e.target.value)}
                      />
                    </label>
                    {confirmPwd && (
                      <small>
                        {newPwd === confirmPwd ? (
                          <span className="good">Passwords match</span>
                        ) : (
                          <span className="try">Passwords do not match</span>
                        )}
                      </small>
                    )}

                    <div className="actions">
                      <button type="submit" className="primary" disabled={busy}>
                        <Lock size={15} />
                        {busy
                          ? "Updating…"
                          : user.hasPassword
                            ? "Update Password"
                            : "Set Password"}
                      </button>
                      <button
                        type="button"
                        className="secondary"
                        disabled={busy}
                        onClick={() => handleSignOut("/login")}
                      >
                        Forgot current password? Sign out to reset
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </>
          )}

          {/* ==================== TAB 3: STUDY PREFERENCES ==================== */}
          {tab === "preferences" && (
            <>
              <div className="panel stack">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    LEARNING EXPERIENCE
                  </span>
                  <h2>Study & Display Preferences</h2>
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
                    CONTROLS & ALERTS
                  </span>
                  <h2>Keyboard & Notifications</h2>
                </div>

                <label className="setting-toggle-row">
                  <div>
                    <strong>
                      <Keyboard size={15} /> Keyboard Shortcuts
                    </strong>
                    <small>
                      Use /, Ctrl+K, Alt+1–8, Delete popup arrows, and A–D in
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
                      Show reminders when you are ready to finish a quiz and claim your certificate.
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

          {/* ==================== TAB 4: DATA & DANGER ZONE ==================== */}
          {tab === "data" && (
            <>
              <div className="panel stack">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    BACKUP & EXPORT
                  </span>
                  <h2>Export Your Learning Data</h2>
                  <p>
                    Download a JSON snapshot of your account info, lesson
                    progress, earned certificates, and settings.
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
                    DANGER ZONE
                  </span>
                  <h2>Reset Progress or Delete Account</h2>
                  <p>
                    Be careful — these actions clear local or saved account data
                    and cannot be undone.
                  </p>
                </div>

                {confirmResetProgress ? (
                  <div className="danger-confirm-box">
                    <strong>Reset all lesson progress on this device?</strong>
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
                          resetLocalProgress();
                          clearAllQuizProgress();
                          clearTypingStats();
                          clearVideoProgress();
                          setConfirmResetProgress(false);
                          setSuccess(
                            "Video, quiz, and typing progress reset.",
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
                    {user.name && !confirmDeleteAcc && (
                      <button
                        type="button"
                        className="danger-btn"
                        onClick={() => setConfirmDeleteAcc(true)}
                      >
                        <Trash2 size={15} /> Delete Account
                      </button>
                    )}
                  </div>
                )}

                {confirmDeleteAcc && user.name && (
                  <div className="danger-confirm-box">
                    <strong>
                      Permanently delete account (
                      {user.email ? maskEmail(user.email) : user.name})?
                    </strong>
                    <div className="actions">
                      <button
                        type="button"
                        className="secondary"
                        disabled={busy}
                        onClick={() => setConfirmDeleteAcc(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="danger-btn"
                        disabled={busy}
                        onClick={handleDeleteAccount}
                      >
                        {busy ? "Deleting…" : "Yes, Delete Account"}
                      </button>
                    </div>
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
