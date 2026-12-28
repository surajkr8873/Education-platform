import React, { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  HashRouter,
  Link,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronDown,
  Keyboard,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  NotebookPen,
  Settings as SettingsIcon,
  Shield,
  Sliders,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";
import { staticPreview } from "./utils/runtime";
import {
  Catalog,
  CurriculumSection,
  Dashboard,
  Home,
  Missing,
  Quiz,
  Reader,
} from "./studio/Learning";
import { Account, Certificates, Verify } from "./studio/Assessment";
import Notes from "./studio/Notes";
import SettingsPage from "./studio/Settings";
import {
  maskEmail,
  maskPhone,
  SessionProvider,
  useSession,
} from "./studio/session";
const Router = staticPreview ? HashRouter : BrowserRouter;
const workspace = [
  ["Dashboard", "/dashboard", LayoutDashboard],
  ["Course library", "/courses", BookOpen],
  ["Practice quizzes", "/quizzes", ListChecks],
  ["My notebook", "/notes", NotebookPen],
  ["Certificates", "/certificates", Award],
  ["Settings", "/settings", SettingsIcon],
];
function Logo() {
  return (
    <Link className="brand" to="/" aria-label="EduPath home">
      <span>
        <BookOpen size={21} strokeWidth={2.3} />
      </span>
      EduPath
    </Link>
  );
}
function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    el.isContentEditable
  );
}

function Layout() {
  const { pathname } = useLocation(),
    navigate = useNavigate(),
    { user, settings, signOut } = useSession(),
    [open, setOpen] = useState(false),
    [menuOpen, setMenuOpen] = useState(false),
    [showKeys, setShowKeys] = useState(false),
    menuRef = useRef(null);
  const inWorkspace =
    workspace.some(([, path]) => path === pathname) ||
    pathname.startsWith("/classroom/") ||
    pathname.startsWith("/courses/") ||
    pathname === "/learning" ||
    pathname === "/account";
  const initials = (user.name || "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function onOutsideClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    window.addEventListener("mousedown", onOutsideClick);
    return () => window.removeEventListener("mousedown", onOutsideClick);
  }, [menuOpen]);

  useEffect(() => {
    const routes = [
      "/",
      "/courses",
      "/dashboard",
      "/quizzes",
      "/notes",
      "/certificates",
      "/settings",
    ];
    function onKeyDown(e) {
      // Esc closes dropdown, shortcuts modal, or blurs active search box
      if (e.key === "Escape") {
        if (menuOpen) {
          setMenuOpen(false);
          return;
        }
        if (showKeys) {
          setShowKeys(false);
          return;
        }
        if (document.activeElement?.tagName === "INPUT") {
          document.activeElement.blur();
        }
        return;
      }

      if (settings?.keyboardShortcuts === false) return;

      // Ctrl+K / Cmd+K or "/" focuses the page search input (or jumps to /courses search)
      if (
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") ||
        (e.key === "/" && !isTypingTarget(e.target))
      ) {
        e.preventDefault();
        const searchInput = document.querySelector(
          'main .search input, main input[type="search"]',
        );
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        } else {
          navigate("/courses");
          setTimeout(() => {
            document.querySelector("main .search input")?.focus();
          }, 90);
        }
        return;
      }

      // Alt + 1..7 switches sections instantly with keyboard
      if (e.altKey && !e.ctrlKey && !e.metaKey && /^[1-7]$/.test(e.key)) {
        e.preventDefault();
        navigate(routes[Number(e.key) - 1]);
        return;
      }

      // "?" opens Keyboard Shortcuts cheat sheet when not typing
      if (e.key === "?" && !isTypingTarget(e.target)) {
        e.preventDefault();
        setShowKeys((v) => !v);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, showKeys, menuOpen, settings]);
  return (
    <>
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
        className="skip"
      >
        Skip to content
      </a>
      <header className="site-nav">
        <nav className="nav-inner" aria-label="Main navigation">
          <Logo />
          <div className="top-links">
            <NavLink
              end
              to="/"
              className={pathname === "/home" ? "active" : undefined}
            >
              Home
            </NavLink>
            <NavLink to="/courses">Courses</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className="keys-btn"
              onClick={() => setShowKeys(true)}
              title="Keyboard shortcuts (?)"
              aria-label="Keyboard shortcuts"
            >
              <Keyboard size={15} />
              <span className="keys-hint">?</span>
            </button>
            {user.name ? (
              <div className="nav-account-wrap" ref={menuRef}>
                <button
                  type="button"
                  className="nav-account-btn"
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  onClick={() => setMenuOpen((v) => !v)}
                >
                  <span className="nav-avatar">{initials || "U"}</span>
                  <span className="sign-name">{user.name.split(" ")[0]}</span>
                  <ChevronDown size={14} />
                </button>
                {menuOpen && (
                  <div className="nav-account-menu" role="menu">
                    <div className="nav-menu-head">
                      <strong>{user.name}</strong>
                      {user.email && <small>{maskEmail(user.email)}</small>}
                      {user.phone && <small>{maskPhone(user.phone)}</small>}
                    </div>
                    <Link
                      role="menuitem"
                      className="nav-menu-item"
                      to="/settings?tab=profile"
                      onClick={() => setMenuOpen(false)}
                    >
                      <SettingsIcon size={15} />
                      <span>Account & Settings</span>
                    </Link>
                    <Link
                      role="menuitem"
                      className="nav-menu-item"
                      to="/settings?tab=security"
                      onClick={() => setMenuOpen(false)}
                    >
                      <Shield size={15} />
                      <span>Password & Security</span>
                    </Link>
                    <Link
                      role="menuitem"
                      className="nav-menu-item"
                      to="/settings?tab=preferences"
                      onClick={() => setMenuOpen(false)}
                    >
                      <Sliders size={15} />
                      <span>Study Preferences</span>
                    </Link>
                    <div className="nav-menu-sep" />
                    <button
                      type="button"
                      role="menuitem"
                      className="nav-menu-item"
                      onClick={async () => {
                        setMenuOpen(false);
                        await signOut();
                        navigate("/register");
                      }}
                    >
                      <UserPlus size={15} />
                      <span>Create new account</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="nav-menu-item nav-menu-danger"
                      onClick={async () => {
                        setMenuOpen(false);
                        await signOut();
                        navigate("/");
                      }}
                    >
                      <LogOut size={15} />
                      <span>Sign out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link className="sign-link" to="/login">
                <UserRound size={15} />
                <span className="sign-name">Sign in</span>
                <ArrowUpRight size={13} />
              </Link>
            )}
            <button
              className="mobile-menu"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
        {open && (
          <nav className="mobile-links" aria-label="Mobile navigation" onClick={() => setOpen(false)}>
            <Link to="/">Home</Link>
            {workspace.map(([n, p]) => (
              <Link key={p} to={p}>
                {n}
              </Link>
            ))}
            {!user.name && <Link to="/login">Sign in / Create account</Link>}
          </nav>
        )}
      </header>
      <div className={inWorkspace ? "frame workspace" : "frame public"}>
        {inWorkspace && (
          <aside className="workspace-nav">
            <div className="eyebrow">STUDY SPACE</div>
            {workspace.map(([n, p, Icon]) => (
              <NavLink key={p} to={p}>
                <Icon size={17} />
                {n}
              </NavLink>
            ))}
          </aside>
        )}
        <main className="main-content" tabIndex="-1" id="main-content">
          <Outlet />
        </main>
      </div>
      {showKeys && (
        <div
          className="kbd-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={() => setShowKeys(false)}
        >
          <div className="kbd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kbd-modal-head">
              <div>
                <span className="eyebrow">
                  <span className="dash" />
                  KEYBOARD FIRST
                </span>
                <h3>Keyboard Shortcuts</h3>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                aria-label="Close shortcuts"
                onClick={() => setShowKeys(false)}
              >
                <X size={17} />
              </button>
            </div>
            <div className="kbd-grid">
              {[
                ["/ or Ctrl+K", "Focus search bar"],
                ["Enter (in search)", "Open top matching course / skill / note"],
                ["↑ / ↓ (in search)", "Move through search matches"],
                ["Alt + 1 … 7", "Jump: Home, Courses, Dashboard, Quizzes, Notes, Certs, Settings"],
                ["Delete / Alt+Del", "Delete selected note (← / → + Enter to confirm)"],
                ["Ctrl + S", "Save note immediately"],
                ["Alt + N", "Create new note in Notebook"],
                ["A–D or 1–4", "Pick quiz option (← / → or Enter for Next)"],
                ["Ctrl + Enter", "Check manual subjective code answer"],
                ["Esc", "Close popup or exit search"],
              ].map(([keyLabel, desc]) => (
                <div className="kbd-row" key={keyLabel}>
                  <kbd>{keyLabel}</kbd>
                  <span>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
function RoutedReader() {
  const { id } = useParams(),
    { mode } = useSession();
  return mode === "loading" ? <p>Opening lessons…</p> : <Reader key={id} />;
}
export default function App() {
  return (
    <Router>
      <SessionProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/index.html" element={<Home />} />
            {["courses", "all-courses", "learning"].map((p) => (
              <Route key={p} path={p} element={<Catalog />} />
            ))}
            <Route path="/courses/section/:sectionId/:topicId?" element={<CurriculumSection />} />
            <Route path="/courses/:id" element={<RoutedReader />} />
            <Route path="/classroom/:id" element={<RoutedReader />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/quizzes" element={<Quiz />} />
            <Route path="/exams" element={<Navigate to="/quizzes" replace />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/account" element={<SettingsPage />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/verify/:code" element={<Verify />} />
            <Route path="/login" element={<Account key="login" />} />
            <Route
              path="/register"
              element={<Account key="register" register />}
            />
            <Route path="*" element={<Missing />} />
          </Route>
        </Routes>
      </SessionProvider>
    </Router>
  );
}
