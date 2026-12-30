import React, { useEffect, useMemo, useRef, useState } from "react";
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
  ArrowRight,
  Award,
  BookOpen,
  CheckSquare,
  FileCode2,
  FileText,
  Gamepad2,
  Keyboard,
  Layers,
  LayoutDashboard,
  ListChecks,
  Menu,
  NotebookPen,
  PlayCircle,
  Search,
  Settings as SettingsIcon,
  ShieldCheck,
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
import BreakArcade from "./studio/BreakArcade";
import { CheatSheets, FlashcardsStudio, StudyPlanner } from "./studio/StudyTools";
import { useSession } from "./studio/session";
import { curriculum, curriculumSlug } from "./studio/curriculum";
import edupathLogo from "./assets/edupath-logo.png";

const workspace = [
  ["Dashboard", "/dashboard", LayoutDashboard],
  ["Course library", "/courses", BookOpen],
  ["Practice quizzes", "/quizzes", ListChecks],
  ["My notebook", "/notes", NotebookPen],
  ["Study planner", "/planner", CheckSquare],
  ["Flashcards", "/flashcards", Layers],
  ["Cheat sheets", "/cheatsheets", FileCode2],
  ["Break arcade", "/games", Gamepad2],
  ["Settings", "/settings", SettingsIcon],
];

const QUICK_TOOLS = [
  {
    id: "tool-games",
    kind: "Tool",
    title: "Mind & Focus Laptop (Brain Games)",
    subtitle: "Play Chess, Math Sprint, Tic-Tac-Toe & 3D Memory Flip",
    to: "/games",
    icon: Gamepad2,
  },
  {
    id: "tool-planner",
    kind: "Tool",
    title: "Daily Study Planner",
    subtitle: "Checklist tasks and 7-day study routine map",
    to: "/planner",
    icon: CheckSquare,
  },
  {
    id: "tool-flashcards",
    kind: "Tool",
    title: "Active Recall Flashcards",
    subtitle: "Flip revision cards across Python, DSA, SQL, Web, AI & custom cards",
    to: "/flashcards",
    icon: Layers,
  },
  {
    id: "tool-cheatsheets",
    kind: "Tool",
    title: "Quick Cheat Sheets",
    subtitle: "Copyable Python, JS, SQL, DSA, Git & CSS reference snippets",
    to: "/cheatsheets",
    icon: FileCode2,
  },
  {
    id: "tool-typing",
    kind: "Tool",
    title: "English Typing Studio",
    subtitle: "Live WPM test, accuracy chart & 60+ WPM certificate",
    to: "/courses/section/computer-fundamentals/english-typing",
    icon: Keyboard,
  },
  {
    id: "tool-quizzes",
    kind: "Tool",
    title: "Practice Quiz Arena",
    subtitle: "21,600 PDF & video aligned questions across 16 tracks",
    to: "/quizzes",
    icon: ListChecks,
  },
  {
    id: "tool-notes",
    kind: "Tool",
    title: "My Study Notebook",
    subtitle: "Write and save clean study notes right in your browser",
    to: "/notes",
    icon: NotebookPen,
  },
  {
    id: "tool-certs",
    kind: "Tool",
    title: "Certificates & Credentials",
    subtitle: "View, download, and print your earned certificates",
    to: "/certificates",
    icon: Award,
  },
  {
    id: "tool-verify",
    kind: "Tool",
    title: "Verify Certificate",
    subtitle: "Check any EduPath certificate ID or QR code publicly",
    to: "/verify",
    icon: ShieldCheck,
  },
];

const ALL_SEARCH_ITEMS = (() => {
  const items = [];
  for (const sec of curriculum) {
    items.push({
      id: `sec-${sec.id}`,
      kind: "Track",
      title: sec.title,
      subtitle: `${sec.topics.length} skills · ${sec.category} · ${sec.level}`,
      to: `/courses/section/${sec.id}`,
      sectionId: sec.id,
      searchText: `${sec.title} ${sec.category} ${sec.tagline}`.toLowerCase(),
    });
    for (const topic of sec.topics) {
      const slug = curriculumSlug(topic);
      items.push({
        id: `skill-${sec.id}-${slug}`,
        kind: "Skill",
        title: topic,
        subtitle: `${sec.title} · Section ${sec.number}`,
        to: `/courses/section/${sec.id}/${slug}`,
        sectionId: sec.id,
        skillSlug: slug,
        isTyping: slug === "english-typing",
        searchText: `${topic} ${sec.title} ${sec.category}`.toLowerCase(),
      });
    }
  }
  return items;
})();

const TOTAL_SKILLS_COUNT = curriculum.reduce(
  (sum, sec) => sum + sec.topics.length,
  0,
);

function Logo() {
  return (
    <Link className="brand" to="/" aria-label="EduPath home">
      <span className="brand-mark">
        <img src={edupathLogo} alt="" className="brand-logo-img" />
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

function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...QUICK_TOOLS,
        ...ALL_SEARCH_ITEMS.filter((i) => i.kind === "Track").slice(0, 6),
      ];
    }
    const toolHits = QUICK_TOOLS.filter((t) =>
      `${t.title} ${t.subtitle}`.toLowerCase().includes(q),
    );
    const exactTitle = [];
    const partial = [];
    for (const item of ALL_SEARCH_ITEMS) {
      if (item.title.toLowerCase().startsWith(q)) {
        exactTitle.push(item);
      } else if (item.searchText.includes(q)) {
        partial.push(item);
      }
    }
    return [...exactTitle, ...toolHits, ...partial].slice(0, 12);
  }, [query]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  if (!open) return null;

  function openItem(item, suffix = "") {
    if (!item) return;
    onClose();
    navigate(item.to + suffix);
  }

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search EduPath"
      onClick={onClose}
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-bar">
          <Search size={17} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${curriculum.length} tracks, ${TOTAL_SKILLS_COUNT} skills, PDFs, or tools...`}
            aria-label="Search tracks, skills, and tools"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                onClose();
              } else if (e.key === "ArrowDown" && results.length) {
                e.preventDefault();
                setCursor((c) => (c + 1) % results.length);
              } else if (e.key === "ArrowUp" && results.length) {
                e.preventDefault();
                setCursor((c) => (c - 1 + results.length) % results.length);
              } else if (e.key === "Enter" && results.length) {
                e.preventDefault();
                openItem(results[Math.min(cursor, results.length - 1)]);
              }
            }}
          />
          <button
            type="button"
            className="cmd-esc-btn"
            onClick={onClose}
            aria-label="Close quick search"
          >
            Esc
          </button>
        </div>

        <div className="cmd-results" role="listbox">
          {!query.trim() && (
            <div className="cmd-section-label">QUICK JUMP &amp; TRACKS</div>
          )}
          {results.length ? (
            results.map((item, idx) => {
              const isActive = idx === Math.min(cursor, results.length - 1);
              return (
                <div
                  key={item.id}
                  role="option"
                  aria-selected={isActive}
                  className={isActive ? "cmd-item is-active" : "cmd-item"}
                  onMouseEnter={() => setCursor(idx)}
                  onClick={() => openItem(item)}
                >
                  <div className="cmd-item-main">
                    <span className="cmd-kind-pill" data-kind={item.kind}>
                      {item.kind}
                    </span>
                    <div className="cmd-item-text">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </div>
                  </div>
                  <div className="cmd-item-actions">
                    {item.kind === "Skill" && !item.isTyping && (
                      <>
                        <button
                          type="button"
                          className="cmd-mini-chip"
                          title="Open Study Notes PDF"
                          onClick={(e) => {
                            e.stopPropagation();
                            openItem(item, "?notes=1");
                          }}
                        >
                          <FileText size={12} /> PDF
                        </button>
                        <button
                          type="button"
                          className="cmd-mini-chip"
                          title="Watch Hindi Video Lecture"
                          onClick={(e) => {
                            e.stopPropagation();
                            openItem(item, "?video=1");
                          }}
                        >
                          <PlayCircle size={12} /> Video
                        </button>
                      </>
                    )}
                    <ArrowRight size={14} className="cmd-arrow" />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="cmd-empty">
              No tracks or skills match &ldquo;{query}&rdquo;. Try Python,
              React, Figma, AWS, SEO, or Spoken English.
            </div>
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>Enter</kbd> Open
          </span>
          <span>
            <kbd>Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}

function SiteFooter({ onOpenKeys, onOpenSearch }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Logo />
          <p>
            A calm, zero-login learning studio with Hindi video courses, 216
            downloadable study PDFs, 21,600+ practice questions, and free
            QR-verified certificates.
          </p>
          <div className="site-footer-badges">
            <span>100% Free</span>
            <span>No Login</span>
            <span>216 PDFs</span>
          </div>
        </div>

        <div className="site-footer-col">
          <h4>Study Space</h4>
          <Link to="/courses">All 16 Course Tracks</Link>
          <Link to="/dashboard">Study Dashboard</Link>
          <Link to="/quizzes">Practice Quiz Arena</Link>
          <Link to="/notes">Personal Notebook</Link>
          <Link to="/settings">Workspace Settings</Link>
        </div>

        <div className="site-footer-col">
          <h4>Popular Tracks</h4>
          <Link to="/courses/section/web-development">Web Development</Link>
          <Link to="/courses/section/data-structures-and-algorithms">
            DSA &amp; Algorithms
          </Link>
          <Link to="/courses/section/artificial-intelligence-and-machine-learning">
            AI &amp; Machine Learning
          </Link>
          <Link to="/courses/section/cybersecurity-and-ethical-hacking">
            Cybersecurity
          </Link>
          <Link to="/courses/section/cloud-computing-and-devops">
            Cloud &amp; DevOps
          </Link>
          <Link to="/courses/section/ui-ux-and-graphic-design">
            UI/UX &amp; Design
          </Link>
        </div>

        <div className="site-footer-col">
          <h4>Built-in Tools</h4>
          <Link to="/courses/section/computer-fundamentals/english-typing">
            English Typing Studio
          </Link>
          <Link to="/certificates">My Certificates</Link>
          <Link to="/verify">Verify Certificate</Link>
          <button
            type="button"
            className="footer-link-btn"
            onClick={onOpenSearch}
          >
            Quick Search (Ctrl+K)
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={onOpenKeys}
          >
            Keyboard Shortcuts (?)
          </button>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>
          EduPath Open Learning Library · Curated by Suraj Kumar
        </span>
        <span>
          16 Tracks · {TOTAL_SKILLS_COUNT} Skills · Local-first, zero-account
          access
        </span>
      </div>
    </footer>
  );
}

function Layout() {
  const { pathname } = useLocation(),
    navigate = useNavigate(),
    { settings } = useSession(),
    [open, setOpen] = useState(false),
    [showKeys, setShowKeys] = useState(false),
    [showSearch, setShowSearch] = useState(false);

  const inWorkspace =
    workspace.some(([, path]) => path === pathname) ||
    pathname.startsWith("/classroom/") ||
    pathname.startsWith("/courses/") ||
    pathname === "/learning" ||
    pathname === "/certificates" ||
    pathname === "/account";

  useEffect(() => {
    setOpen(false);
    setShowSearch(false);
    if (window.scrollY > 0) window.scrollTo(0, 0);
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
        if (showSearch) {
          setShowSearch(false);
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

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShowSearch((v) => !v);
        return;
      }

      if (e.key === "/" && !isTypingTarget(e.target)) {
        e.preventDefault();
        const searchInput = document.querySelector(
          'main .search input, main input[type="search"]',
        );
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        } else {
          setShowSearch(true);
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
  }, [navigate, showKeys, showSearch, settings]);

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
            <NavLink to="/quizzes">Quizzes</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className="nav-search-trigger"
              onClick={() => setShowSearch(true)}
              aria-label="Quick search skills and courses (Ctrl+K)"
            >
              <Search size={14} aria-hidden="true" />
              <span className="nav-search-label">Search 217 skills...</span>
              <kbd>⌘K</kbd>
            </button>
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
      <div className={inWorkspace ? "workspace-shell" : "public-shell"}>
        <div className={inWorkspace ? "frame workspace" : "frame public"}>
          {inWorkspace && (
            <aside className="workspace-nav" aria-label="Study space navigation">
              <div className="eyebrow">STUDY SPACE</div>
              {workspace.map(([n, p, Icon]) => (
                <NavLink key={p} to={p}>
                  <Icon size={17} />
                  <span>{n}</span>
                </NavLink>
              ))}
            </aside>
          )}
          <main className="main-content" tabIndex="-1" id="main-content">
            <div key={pathname} className="route-smooth-stage">
              <Outlet />
            </div>
          </main>
        </div>
        <SiteFooter
          onOpenKeys={() => setShowKeys(true)}
          onOpenSearch={() => setShowSearch(true)}
        />
      </div>
      <CommandPalette open={showSearch} onClose={() => setShowSearch(false)} />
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
                ["Ctrl+K or /", "Open Quick Search across 16 tracks & 217 skills"],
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
        <Route path="/planner" element={<StudyPlanner />} />
        <Route path="/flashcards" element={<FlashcardsStudio />} />
        <Route path="/cheatsheets" element={<CheatSheets />} />
        <Route path="/games" element={<BreakArcade />} />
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
