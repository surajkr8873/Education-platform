import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Layers,
  Loader2,
  LockKeyhole,
  Mail,
  Phone,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { request, useSession } from "./studio/session";

function Field({ icon: Icon, label, action, children, ...props }) {
  return (
    <div className="entry-field">
      <div className="entry-field-head">
        <label htmlFor={props.name}>{label}</label>
        {action}
      </div>
      <div className="entry-control">
        <span className="entry-control-icon" aria-hidden="true">
          <Icon size={17} strokeWidth={2} />
        </span>
        <input id={props.name} required {...props} />
        {children}
      </div>
    </div>
  );
}

function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: "", tone: "" };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) score += 1;
  if (pw.length < 8)
    return { score: 1, label: "Too short (min 8)", tone: "weak" };
  if (score <= 1) return { score: 1, label: "Weak", tone: "weak" };
  if (score === 2) return { score: 2, label: "Fair", tone: "fair" };
  if (score === 3) return { score: 3, label: "Good", tone: "good" };
  return { score: 4, label: "Strong", tone: "strong" };
}

const HIGHLIGHTS = [
  { value: "16", label: "Tech Tracks", icon: Layers },
  { value: "217", label: "Guided Skills", icon: Sparkles },
  { value: "102+", label: "Study PDFs", icon: FileText },
  { value: "QR", label: "Verified Certs", icon: Award },
];

const TRACK_CHIPS = [
  "Web Development",
  "DSA",
  "Cybersecurity",
  "App Development",
  "Programming",
  "60+ WPM Typing",
];

export default function Account({ mode = "login", register: legacyRegister }) {
  const activeMode = mode || (legacyRegister ? "register" : "login");
  const isLogin = activeMode === "login";
  const isRegister = activeMode === "register";
  const isForgot = activeMode === "forgot";

  const { authenticate } = useSession();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(() => state?.prefillEmail || "");
  const [identifier, setIdentifier] = useState(() => state?.prefillEmail || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [visible, setVisible] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(() =>
    isLogin && state?.resetSuccess
      ? "Password updated successfully! Sign in with your new password."
      : "",
  );

  const strength = useMemo(
    () => (isRegister || isForgot ? getPasswordStrength(password) : null),
    [isRegister, isForgot, password],
  );

  async function handleLoginSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await authenticate("login", {
        identifier: identifier.trim(),
        password,
        remember,
      });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    if (busy) return;
    if (password.trim().length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await authenticate("register", {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        password,
        remember,
      });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  async function handleForgotSubmit(e) {
    e.preventDefault();
    if (busy) return;
    if (password.trim().length < 8) {
      setError("Use at least 8 characters for your new password.");
      return;
    }
    if (password !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await request("password/reset", "POST", {
        email: email.trim(),
        phone: phone.trim(),
        newPassword: password,
      });
      navigate("/login", {
        replace: true,
        state: {
          ...(state || {}),
          resetSuccess: true,
          prefillEmail: email.trim(),
        },
      });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const cardHeading = isLogin
    ? "Welcome back"
    : isRegister
      ? "Create account"
      : "Reset password";

  const cardSubtitle = isLogin
    ? "Sign in to pick up right where you left off."
    : isRegister
      ? "Set up your personal EduPath learning workspace."
      : "Enter your registered email & mobile number to set a new password.";

  return (
    <main className="entry">
      <div className="entry-bg" aria-hidden="true">
        <span className="entry-orb entry-orb-a" />
        <span className="entry-orb entry-orb-b" />
        <span className="entry-grid" />
      </div>

      <div className="entry-shell">
        {/* LEFT SHOWCASE PANEL */}
        <section className="entry-showcase" aria-label="EduPath Studio overview">
          <header className="entry-top-brand">
            <div className="brand">
              <span>
                <BookOpen size={22} strokeWidth={2.3} />
              </span>
              EduPath
            </div>
            <span className="entry-studio-pill">
              <span className="entry-pulse-dot" />
              LEARNING STUDIO
            </span>
          </header>

          <div className="entry-hero-copy">
            <span className="entry-eyebrow">LEARN · PRACTICE · GET CERTIFIED</span>
            <h2>
              Master <em>real tech skills</em> in one focused workspace.
            </h2>
            <p>
              Watch curated lectures, read official PDF study notes, practice
              100-question skill quizzes, and unlock QR-verified certificates.
            </p>
          </div>

          <div className="entry-preview-stack" aria-hidden="true">
            <div className="entry-metrics-row">
              {HIGHLIGHTS.map(({ value, label, icon: Icon }) => (
                <div className="entry-metric-tile" key={label}>
                  <div className="entry-metric-top">
                    <Icon size={14} />
                    <strong>{value}</strong>
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="entry-mock-card">
              <div className="entry-mock-head">
                <div className="entry-mock-title">
                  <span className="entry-mock-badge">ACTIVE TRACK</span>
                  <strong>Full Stack Web &amp; Cybersecurity</strong>
                </div>
                <span className="entry-mock-pct">84%</span>
              </div>

              <div className="entry-mock-bar">
                <span style={{ width: "84%" }} />
              </div>

              <div className="entry-mock-items">
                <div className="entry-mock-row">
                  <PlayCircle size={15} className="is-lime" />
                  <span>Video Lecture Progress</span>
                  <em>Synced</em>
                </div>
                <div className="entry-mock-row">
                  <FileText size={15} className="is-teal" />
                  <span>Official Study Notes (PDF)</span>
                  <em>102+ Ready</em>
                </div>
                <div className="entry-mock-row">
                  <CheckCircle2 size={15} className="is-gold" />
                  <span>Skill Quiz &amp; QR Certificate</span>
                  <em>Instant Unlock</em>
                </div>
              </div>
            </div>

            <div className="entry-cert-strip">
              <div className="entry-cert-seal">
                <Award size={18} />
              </div>
              <div className="entry-cert-copy">
                <strong>Obsidian &amp; Gold Verified Certificates</strong>
                <span>Complete skill quizzes or hit 60+ WPM typing to unlock</span>
              </div>
              <span className="entry-cert-tag">QR VERIFIED</span>
            </div>

            <div className="entry-track-chips">
              {TRACK_CHIPS.map((track) => (
                <span key={track}>{track}</span>
              ))}
            </div>
          </div>

          <footer className="entry-showcase-foot">
            <span>
              <ShieldCheck size={15} /> Private account &amp; synced progress
            </span>
            <span>Keyboard-first workspace</span>
          </footer>
        </section>

        {/* RIGHT AUTH CARD PANEL */}
        <section className="entry-panel" aria-label={cardHeading}>
          <div className="entry-card">
            {!isForgot ? (
              <div
                className="entry-mode-tabs"
                role="tablist"
                aria-label="Account mode"
              >
                <Link
                  to="/login"
                  state={state}
                  replace
                  role="tab"
                  aria-selected={isLogin}
                  className={
                    isLogin ? "entry-mode-tab is-active" : "entry-mode-tab"
                  }
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  state={state}
                  replace
                  role="tab"
                  aria-selected={isRegister}
                  className={
                    isRegister ? "entry-mode-tab is-active" : "entry-mode-tab"
                  }
                >
                  Create account
                </Link>
              </div>
            ) : (
              <div className="entry-back-row">
                <Link
                  to="/login"
                  state={state}
                  replace
                  className="entry-back-link"
                >
                  <ArrowLeft size={15} /> Back to Log in
                </Link>
              </div>
            )}

            <div className="entry-card-head">
              <span className="entry-card-icon" aria-hidden="true">
                {isRegister ? <Sparkles size={19} /> : <KeyRound size={19} />}
              </span>
              <div>
                <h1>{cardHeading}</h1>
                <p>{cardSubtitle}</p>
              </div>
            </div>

            {notice && (
              <div className="entry-notice" role="status">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{notice}</span>
              </div>
            )}

            {/* === LOGIN FORM === */}
            {isLogin && (
              <form
                className="entry-form"
                onSubmit={handleLoginSubmit}
                onInput={() => setError("")}
              >
                <Field
                  label="Email or phone number"
                  name="identifier"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Enter your email or 10-digit mobile"
                  icon={Mail}
                  maxLength={254}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />

                <Field
                  label="Password"
                  name="password"
                  icon={LockKeyhole}
                  type={visible ? "text" : "password"}
                  placeholder="Enter your password"
                  maxLength={256}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  action={
                    <Link
                      to="/forgot-password"
                      state={{
                        ...(state || {}),
                        prefillEmail: identifier.includes("@")
                          ? identifier.trim()
                          : "",
                      }}
                      className="entry-forgot-link"
                    >
                      Forgot password?
                    </Link>
                  }
                >
                  <button
                    type="button"
                    className="entry-eye-btn"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? "Hide password" : "Show password"}
                    title={visible ? "Hide password" : "Show password"}
                  >
                    {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </Field>

                <div className="entry-meta-row">
                  <label className="entry-remember">
                    <input
                      type="checkbox"
                      name="remember"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <Check aria-hidden="true" size={12} strokeWidth={3.2} />
                    <span>Keep me logged in</span>
                  </label>
                  <span className="entry-secure-chip">
                    <ShieldCheck size={13} /> Protected
                  </span>
                </div>

                {error && (
                  <div className="entry-error" role="alert">
                    <AlertCircle size={17} aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" className="entry-submit" disabled={busy}>
                  {busy ? (
                    <>
                      <Loader2 size={18} className="entry-spin" aria-hidden="true" />
                      <span>Signing you in…</span>
                    </>
                  ) : (
                    <>
                      <span>Sign in to EduPath</span>
                      <ArrowRight size={18} className="entry-submit-arrow" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* === CREATE ACCOUNT FORM (DIRECT — NO OTP) === */}
            {isRegister && (
              <form
                className="entry-form"
                onSubmit={handleRegisterSubmit}
                onInput={() => setError("")}
              >
                <div className="entry-row-2">
                  <Field
                    label="Full name"
                    name="name"
                    autoComplete="name"
                    placeholder="Suraj Kumar"
                    icon={UserRound}
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Field
                    label="Mobile number"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="10 digits or +91..."
                    icon={Phone}
                    maxLength={28}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <Field
                  label="Email address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  icon={Mail}
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <Field
                  label="Password"
                  name="password"
                  icon={LockKeyhole}
                  type={visible ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  action={<span className="entry-field-hint">8+ chars</span>}
                  minLength={8}
                  maxLength={256}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                >
                  <button
                    type="button"
                    className="entry-eye-btn"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? "Hide password" : "Show password"}
                    title={visible ? "Hide password" : "Show password"}
                  >
                    {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </Field>

                {strength && strength.score > 0 && (
                  <div
                    className={`entry-strength is-${strength.tone}`}
                    aria-live="polite"
                  >
                    <div className="entry-strength-bars">
                      {[1, 2, 3, 4].map((n) => (
                        <span
                          key={n}
                          className={n <= strength.score ? "is-lit" : ""}
                        />
                      ))}
                    </div>
                    <small>{strength.label}</small>
                  </div>
                )}

                <div className="entry-meta-row">
                  <label className="entry-remember">
                    <input
                      type="checkbox"
                      name="remember"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <Check aria-hidden="true" size={12} strokeWidth={3.2} />
                    <span>Keep me logged in</span>
                  </label>
                  <span className="entry-secure-chip">
                    <ShieldCheck size={13} /> Protected
                  </span>
                </div>

                {error && (
                  <div className="entry-error" role="alert">
                    <AlertCircle size={17} aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" className="entry-submit" disabled={busy}>
                  {busy ? (
                    <>
                      <Loader2 size={18} className="entry-spin" aria-hidden="true" />
                      <span>Creating your workspace…</span>
                    </>
                  ) : (
                    <>
                      <span>Create free account</span>
                      <ArrowRight size={18} className="entry-submit-arrow" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* === FORGOT PASSWORD FORM (EMAIL + MOBILE VERIFICATION, NO OTP) === */}
            {isForgot && (
              <form
                className="entry-form"
                onSubmit={handleForgotSubmit}
                onInput={() => setError("")}
              >
                <Field
                  label="Registered email address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  icon={Mail}
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <Field
                  label="Registered mobile number"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="10 digits or +91..."
                  icon={Phone}
                  maxLength={28}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />

                <Field
                  label="New password"
                  name="newPassword"
                  icon={LockKeyhole}
                  type={visible ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  action={<span className="entry-field-hint">8+ chars</span>}
                  minLength={8}
                  maxLength={256}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                >
                  <button
                    type="button"
                    className="entry-eye-btn"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? "Hide password" : "Show password"}
                    title={visible ? "Hide password" : "Show password"}
                  >
                    {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </Field>

                {strength && strength.score > 0 && (
                  <div
                    className={`entry-strength is-${strength.tone}`}
                    aria-live="polite"
                  >
                    <div className="entry-strength-bars">
                      {[1, 2, 3, 4].map((n) => (
                        <span
                          key={n}
                          className={n <= strength.score ? "is-lit" : ""}
                        />
                      ))}
                    </div>
                    <small>{strength.label}</small>
                  </div>
                )}

                <Field
                  label="Confirm new password"
                  name="confirmPassword"
                  icon={ShieldCheck}
                  type={visible ? "text" : "password"}
                  placeholder="Re-enter your new password"
                  minLength={8}
                  maxLength={256}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {error && (
                  <div className="entry-error" role="alert">
                    <AlertCircle size={17} aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" className="entry-submit" disabled={busy}>
                  {busy ? (
                    <>
                      <Loader2 size={18} className="entry-spin" aria-hidden="true" />
                      <span>Updating password…</span>
                    </>
                  ) : (
                    <>
                      <span>Reset Password</span>
                      <ArrowRight size={18} className="entry-submit-arrow" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}

            <div className="entry-card-foot">
              <p className="entry-switch">
                {isRegister ? "Already have an account?" : "New to EduPath?"}{" "}
                <Link
                  to={isRegister ? "/login" : "/register"}
                  state={state}
                  replace
                >
                  {isRegister ? "Log in" : "Create an account"}
                </Link>
              </p>
              <p className="entry-trust-note">
                <LockKeyhole size={12} aria-hidden="true" />
                Salted password hashing &amp; secure HttpOnly session cookies
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
