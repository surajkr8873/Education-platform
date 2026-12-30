import React, { useEffect, useState } from "react";
import {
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
  Award,
  BookOpen,
  Keyboard,
  LayoutDashboard,
  ListChecks,
  Menu,
  NotebookPen,
  Settings as SettingsIcon,
  X,
} from "lucide-react";
import {
  Catalog,
  CurriculumSection,
  Dashboard,
  Home,
  Missing,
  Quiz,
  Reader,
} from "./studio/Learning";
import { Certificates, Verify } from "./studio/Assessment";
import Notes from "./studio/Notes";
import SettingsPage from "./studio/Settings";
import { useSession } from "./studio/session";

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
    { settings } = useSession(),
    [open, setOpen] = useState(false),
    [showKeys, setShowKeys] = useState(false);

  const inWorkspace =
    workspace.some(([, path]) => path === pathname) ||
    pathname.startsWith("/classroom/") ||
    pathname.startsWith("/courses/") ||
    pathname === "/learning" ||
    pathname === "/account";

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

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
      if (e.key === "Escape") {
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

      if (e.altKey && !e.ctrlKey && !e.metaKey && /^[1-7]$/.test(e.key)) {
        e.preventDefault();
        navigate(routes[Number(e.key) - 1]);
        return;
      }

      if (e.key === "?" && !isTypingTarget(e.target)) {
        e.preventDefault();
        setShowKeys((v) => !v);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, showKeys, settings]);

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
            <Link
              to="/settings"
              className="nav-account-btn"
              aria-label="Settings"
            >
              <SettingsIcon size={15} />
              <span className="sign-name">Settings</span>
            </Link>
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
          <nav
            className="mobile-links"
            aria-label="Mobile navigation"
            onClick={() => setOpen(false)}
          >
            <Link to="/">Home</Link>
            {workspace.map(([n, p]) => (
              <Link key={p} to={p}>
                {n}
              </Link>
            ))}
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
                [
                  "Enter (in search)",
                  "Open top matching course / skill / note",
                ],
                ["↑ / ↓ (in search)", "Move through search matches"],
                [
                  "Alt + 1 … 7",
                  "Jump: Home, Courses, Dashboard, Quizzes, Notes, Certs, Settings",
                ],
                [
                  "Delete / Alt+Del",
                  "Delete selected note (← / → + Enter to confirm)",
                ],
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
  const { id } = useParams();
  return <Reader key={id} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/index.html" element={<Home />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/register" element={<Navigate to="/" replace />} />
        <Route path="/forgot-password" element={<Navigate to="/" replace />} />
        {["courses", "all-courses", "learning"].map((p) => (
          <Route key={p} path={p} element={<Catalog />} />
        ))}
        <Route
          path="/courses/section/:sectionId/:topicId?"
          element={<CurriculumSection />}
        />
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
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  );
}
