import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  Layers,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PageTitle } from "./Learning";
import { accountStorage } from "./session";

/* ==========================================================================
   1. STUDY PLANNER (/planner) — Daily Tasks + Weekly Routine
   ========================================================================== */
const PLANNER_TASKS_KEY = "edupath_planner_tasks_v1";
const PLANNER_WEEK_KEY = "edupath_planner_week_v1";

const DEFAULT_TASKS = [
  { id: "t1", title: "Watch 1 Hindi video lecture & note key points", tag: "Video", done: false },
  { id: "t2", title: "Revise downloadable study PDF chapter", tag: "PDF Notes", done: false },
  { id: "t3", title: "Practice 25 MCQs in Quiz Arena", tag: "Quiz", done: false },
  { id: "t4", title: "Complete a 5-minute English Typing speed drill", tag: "Typing", done: false },
];

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DEFAULT_WEEK = {
  Mon: "Core Concept Video + PDF",
  Tue: "Hands-on Practice & Notes",
  Wed: "50-Question Quiz Sprint",
  Thu: "New Skill Deep Dive",
  Fri: "Project / Coding Exercise",
  Sat: "Mock Quiz & Typing Test",
  Sun: "Light Revision & Break Arcade",
};

const TASK_TAGS = ["Study", "Video", "PDF Notes", "Quiz", "Project", "Revision"];

function readJson(key, fallback) {
  try {
    const raw = accountStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StudyPlanner() {
  const [tasks, setTasks] = useState(() => readJson(PLANNER_TASKS_KEY, DEFAULT_TASKS));
  const [weekPlan, setWeekPlan] = useState(() => readJson(PLANNER_WEEK_KEY, DEFAULT_WEEK));
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("Study");
  const [filter, setFilter] = useState("all"); // all | active | done

  useEffect(() => {
    accountStorage.setItem(PLANNER_TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    accountStorage.setItem(PLANNER_WEEK_KEY, JSON.stringify(weekPlan));
  }, [weekPlan]);

  const completedCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const visibleTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  function addTask(e) {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    setTasks((prev) => [
      { id: String(Date.now()), title: clean, tag, done: false },
      ...prev,
    ]);
    setTitle("");
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  const todayShort = new Date().toLocaleDateString("en-US", { weekday: "short" });

  return (
    <div className="page study-tool-page">
      <PageTitle label="STUDY PLANNER" title="Daily Planner & Routine">
        Organize your daily study checklist and weekly focus plan — saved
        automatically in your browser with zero login.
      </PageTitle>

      <div className="planner-grid">
        <section className="panel stack">
          <div className="settings-section-head">
            <div>
              <span className="eyebrow">
                <span className="dash" />
                TODAY&apos;S CHECKLIST
              </span>
              <h2>Study Tasks</h2>
            </div>
            <span className="planner-pct-pill">
              {completedCount}/{tasks.length} done ({pct}%)
            </span>
          </div>

          <div className="focus-timer-bar" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </div>

          <form className="planner-add-form" onSubmit={addTask}>
            <input
              value={title}
              maxLength={140}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add a study task (e.g. Finish Python loops PDF + 20 MCQs)…"
              aria-label="New study task"
            />
            <select
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              aria-label="Task category"
            >
              {TASK_TAGS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button type="submit" className="primary">
              <Plus size={15} /> Add
            </button>
          </form>

          <div className="planner-filter-bar">
            <div className="settings-pill-row">
              {[
                ["all", `All (${tasks.length})`],
                ["active", `Pending (${tasks.length - completedCount})`],
                ["done", `Done (${completedCount})`],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={
                    filter === id ? "settings-pill-btn is-selected" : "settings-pill-btn"
                  }
                  onClick={() => setFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={clearCompleted}
              >
                Clear Done
              </button>
            )}
          </div>

          <div className="planner-task-list">
            {visibleTasks.length ? (
              visibleTasks.map((task) => (
                <div
                  key={task.id}
                  className={
                    task.done ? "planner-task-row is-done" : "planner-task-row"
                  }
                >
                  <button
                    type="button"
                    className="planner-check-btn"
                    aria-label={task.done ? "Mark pending" : "Mark completed"}
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.done && <Check size={13} strokeWidth={3} />}
                  </button>
                  <div className="planner-task-body">
                    <span>{task.title}</span>
                    <small>{task.tag}</small>
                  </div>
                  <button
                    type="button"
                    className="planner-del-btn"
                    aria-label="Delete task"
                    onClick={() => removeTask(task.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            ) : (
              <div className="planner-empty">
                No tasks in this view. Add your next study goal above!
              </div>
            )}
          </div>
        </section>

        <aside className="panel stack">
          <div>
            <span className="eyebrow">
              <span className="dash" />
              WEEKLY ROUTINE
            </span>
            <h2>7-Day Study Map</h2>
            <p>Tap any day to edit your focus topic for that weekday.</p>
          </div>

          <div className="planner-week-list">
            {WEEK_DAYS.map((day) => {
              const isToday = todayShort.toLowerCase().startsWith(day.toLowerCase());
              return (
                <label
                  key={day}
                  className={
                    isToday ? "planner-day-card is-today" : "planner-day-card"
                  }
                >
                  <div className="planner-day-head">
                    <strong>{day}</strong>
                    {isToday && <span className="planner-today-tag">Today</span>}
                  </div>
                  <input
                    value={weekPlan[day] || ""}
                    maxLength={80}
                    onChange={(e) =>
                      setWeekPlan((prev) => ({ ...prev, [day]: e.target.value }))
                    }
                    placeholder="Rest or revision…"
                  />
                </label>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ==========================================================================
   2. FLASHCARDS STUDIO (/flashcards) — Active Recall Flip Cards
   ========================================================================== */
const CUSTOM_CARDS_KEY = "edupath_custom_flashcards_v1";
const MASTERED_CARDS_KEY = "edupath_mastered_flashcards_v1";
const REMOVED_CARDS_KEY = "edupath_removed_flashcards_v1";

const BUILTIN_FLASHCARDS = [
  { id: "fc-py-1", deck: "Python", q: "Difference between a List and a Tuple in Python?", a: "Lists ([]) are mutable (can add/edit/remove items); Tuples (()) are immutable, faster, and hashable when containing immutable elements." },
  { id: "fc-py-2", deck: "Python", q: "What does a list comprehension do?", a: "Creates a new list concisely in one line: [x * 2 for x in nums if x > 0], replacing verbose for-loops." },
  { id: "fc-py-3", deck: "Python", q: "What is *args vs **kwargs?", a: "*args collects extra positional arguments as a tuple; **kwargs collects extra keyword arguments as a dictionary." },
  { id: "fc-dsa-1", deck: "DSA", q: "Time complexity of Binary Search?", a: "O(log n) — halves the search space each step. Requires the array to be sorted." },
  { id: "fc-dsa-2", deck: "DSA", q: "Stack vs Queue ordering principle?", a: "Stack uses LIFO (Last-In, First-Out — push/pop). Queue uses FIFO (First-In, First-Out — enqueue/dequeue)." },
  { id: "fc-dsa-3", deck: "DSA", q: "Average lookup time of a Hash Map?", a: "O(1) average time for insert, lookup, and delete; O(n) worst case on heavy hash collisions." },
  { id: "fc-web-1", deck: "Web Dev", q: "Difference between let, const, and var in JS?", a: "let and const are block-scoped (const cannot be reassigned); var is function-scoped and hoisted with undefined." },
  { id: "fc-web-2", deck: "Web Dev", q: "What does CSS Flexbox justify-content vs align-items control?", a: "justify-content aligns items along the main axis (horizontal in row); align-items aligns along the cross axis (vertical in row)." },
  { id: "fc-web-3", deck: "Web Dev", q: "What are HTTP status 200, 401, 404, and 500?", a: "200 OK, 401 Unauthorized (auth needed), 404 Not Found, 500 Internal Server Error." },
  { id: "fc-sql-1", deck: "DBMS & SQL", q: "INNER JOIN vs LEFT JOIN?", a: "INNER JOIN returns only matching rows in both tables; LEFT JOIN returns all left-table rows plus matched right-table rows (NULL if no match)." },
  { id: "fc-sql-2", deck: "DBMS & SQL", q: "What does ACID stand for in databases?", a: "Atomicity, Consistency, Isolation, Durability — guarantees reliable transaction processing." },
  { id: "fc-sql-3", deck: "DBMS & SQL", q: "WHERE vs HAVING in SQL?", a: "WHERE filters individual rows before grouping; HAVING filters grouped aggregates after GROUP BY." },
  { id: "fc-ai-1", deck: "AI & ML", q: "What is Overfitting in Machine Learning?", a: "When a model memorizes training data (very low train error) but performs poorly on unseen test data. Fix with regularization, dropout, or more data." },
  { id: "fc-ai-2", deck: "AI & ML", q: "Supervised vs Unsupervised Learning?", a: "Supervised learns from labeled input-output pairs (classification/regression); Unsupervised finds hidden structure/clusters in unlabeled data." },
  { id: "fc-sec-1", deck: "Cybersecurity", q: "What is SQL Injection (SQLi) and how do you prevent it?", a: "Injecting malicious SQL via untrusted input. Prevent using parameterized queries / prepared statements instead of string concatenation." },
  { id: "fc-sec-2", deck: "Cybersecurity", q: "Symmetric vs Asymmetric Encryption?", a: "Symmetric uses one shared secret key (AES — fast); Asymmetric uses a public/private key pair (RSA/ECC — great for key exchange & signatures)." },
  { id: "fc-cloud-1", deck: "Cloud & DevOps", q: "Docker Image vs Docker Container?", a: "An Image is a read-only blueprint (code + runtime + libs); a Container is a live running instance created from that image." },
  { id: "fc-cloud-2", deck: "Cloud & DevOps", q: "What is CI/CD?", a: "Continuous Integration automatically builds & tests every commit; Continuous Delivery/Deployment automates safe releases to production." },
];

export function FlashcardsStudio() {
  const [customCards, setCustomCards] = useState(() =>
    readJson(CUSTOM_CARDS_KEY, []),
  );
  const [mastered, setMastered] = useState(() =>
    readJson(MASTERED_CARDS_KEY, []),
  );
  const [removedIds, setRemovedIds] = useState(() =>
    readJson(REMOVED_CARDS_KEY, []),
  );
  const [deck, setDeck] = useState("All");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [newDeck, setNewDeck] = useState("My Cards");
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");

  useEffect(() => {
    accountStorage.setItem(CUSTOM_CARDS_KEY, JSON.stringify(customCards));
  }, [customCards]);

  useEffect(() => {
    accountStorage.setItem(MASTERED_CARDS_KEY, JSON.stringify(mastered));
  }, [mastered]);

  useEffect(() => {
    accountStorage.setItem(REMOVED_CARDS_KEY, JSON.stringify(removedIds));
  }, [removedIds]);

  const allCards = useMemo(
    () => [
      ...customCards,
      ...BUILTIN_FLASHCARDS.filter((c) => !removedIds.includes(c.id)),
    ],
    [customCards, removedIds],
  );
  const decks = useMemo(
    () => ["All", ...Array.from(new Set(allCards.map((c) => c.deck)))],
    [allCards],
  );
  const cards = useMemo(
    () => (deck === "All" ? allCards : allCards.filter((c) => c.deck === deck)),
    [allCards, deck],
  );

  const safeIdx = Math.min(index, Math.max(0, cards.length - 1));
  const current = cards[safeIdx];
  const isMastered = current ? mastered.includes(current.id) : false;

  useEffect(() => {
    function onKey(e) {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setFlipped(false);
        setIndex((i) => (i + 1) % Math.max(1, cards.length));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setFlipped(false);
        setIndex((i) => (i - 1 + Math.max(1, cards.length)) % Math.max(1, cards.length));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cards.length]);

  function toggleMastered(id) {
    setMastered((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function removeCard(card) {
    if (!card) return;
    if (card.custom) {
      setCustomCards((prev) => prev.filter((c) => c.id !== card.id));
    } else {
      setRemovedIds((prev) =>
        prev.includes(card.id) ? prev : [...prev, card.id],
      );
    }
    setMastered((prev) => prev.filter((id) => id !== card.id));
    setFlipped(false);
    if (cards.length <= 1 && deck !== "All") {
      setDeck("All");
      setIndex(0);
    } else {
      setIndex((i) => Math.max(0, Math.min(i, cards.length - 2)));
    }
  }

  function restoreDefaultCards() {
    setRemovedIds([]);
    setDeck("All");
    setIndex(0);
    setFlipped(false);
  }

  function addCustomCard(e) {
    e.preventDefault();
    if (!newQ.trim() || !newA.trim()) return;
    const created = {
      id: `custom-${Date.now()}`,
      deck: newDeck.trim() || "My Cards",
      q: newQ.trim(),
      a: newA.trim(),
      custom: true,
    };
    setCustomCards((prev) => [created, ...prev]);
    setNewQ("");
    setNewA("");
    setDeck("All");
    setIndex(0);
    setFlipped(false);
  }

  return (
    <div className="page study-tool-page">
      <PageTitle label="ACTIVE RECALL" title="Study Flashcards">
        Flip rapid revision cards across core tech subjects or create your own
        custom deck — press <kbd>Space</kbd> to flip and <kbd>←</kbd> /{" "}
        <kbd>→</kbd> to move.
      </PageTitle>

      <div className="settings-pill-row">
        {decks.map((d) => (
          <button
            key={d}
            type="button"
            className={
              deck === d ? "settings-pill-btn is-selected" : "settings-pill-btn"
            }
            onClick={() => {
              setDeck(d);
              setIndex(0);
              setFlipped(false);
            }}
          >
            {d}
          </button>
        ))}
      </div>

      {current ? (
        <div className="panel stack flashcard-stage">
          <div className="flashcard-meta">
            <span className="settings-mini-chip">
              <Layers size={12} /> {current.deck}
            </span>
            <small>
              Card {safeIdx + 1} / {cards.length} · {mastered.length} mastered
            </small>
          </div>

          <button
            type="button"
            className={flipped ? "flashcard-box is-flipped" : "flashcard-box"}
            onClick={() => setFlipped((f) => !f)}
          >
            <span className="flashcard-side-label">
              {flipped ? "ANSWER · CLICK TO SEE QUESTION" : "QUESTION · CLICK TO REVEAL ANSWER"}
            </span>
            <p className="flashcard-text">{flipped ? current.a : current.q}</p>
          </button>

          <div className="flashcard-actions">
            <button
              type="button"
              className="secondary"
              disabled={cards.length <= 1}
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i - 1 + cards.length) % cards.length);
              }}
            >
              Previous
            </button>
            <button
              type="button"
              className={isMastered ? "primary" : "secondary"}
              onClick={() => toggleMastered(current.id)}
            >
              <CheckCircle2 size={15} />
              {isMastered ? "Mastered" : "Mark Mastered"}
            </button>
            <button
              type="button"
              className="secondary flashcard-remove-btn"
              onClick={() => removeCard(current)}
            >
              <Trash2 size={14} /> Remove Card
            </button>
            <button
              type="button"
              className="primary"
              disabled={cards.length <= 1}
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i + 1) % cards.length);
              }}
            >
              Next Card
            </button>
          </div>
        </div>
      ) : (
        <div className="panel stack" style={{ textAlign: "center" }}>
          <p>No flashcards left in this deck.</p>
          {removedIds.length > 0 && (
            <div className="actions" style={{ justifyContent: "center" }}>
              <button
                type="button"
                className="primary"
                onClick={restoreDefaultCards}
              >
                <RotateCcw size={14} /> Restore Built-in Cards
              </button>
            </div>
          )}
        </div>
      )}

      <div className="panel stack">
        <div>
          <span className="eyebrow">
            <span className="dash" />
            CUSTOM DECK
          </span>
          <h2>Add or Manage Flashcards</h2>
        </div>
        <form className="stack" onSubmit={addCustomCard}>
          <div className="settings-form-grid">
            <label>
              Deck / Subject
              <input
                value={newDeck}
                maxLength={40}
                onChange={(e) => setNewDeck(e.target.value)}
                placeholder="e.g. Python, OS, Interview"
              />
            </label>
            <label>
              Question (Front)
              <input
                value={newQ}
                maxLength={220}
                onChange={(e) => setNewQ(e.target.value)}
                placeholder="Type your question…"
              />
            </label>
          </div>
          <label>
            Answer (Back)
            <textarea
              rows={2}
              value={newA}
              maxLength={450}
              onChange={(e) => setNewA(e.target.value)}
              placeholder="Write a short, memorable answer…"
            />
          </label>
          <div className="actions">
            <button type="submit" className="primary">
              <Sparkles size={15} /> Save Flashcard
            </button>
            {mastered.length > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={() => setMastered([])}
              >
                <RotateCcw size={14} /> Reset Mastery
              </button>
            )}
            {removedIds.length > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={restoreDefaultCards}
              >
                <RotateCcw size={14} /> Restore Removed ({removedIds.length})
              </button>
            )}
          </div>
        </form>

        {customCards.length > 0 && (
          <div className="flashcard-custom-list">
            <div className="settings-field-label">
              <span>Your Added Flashcards ({customCards.length})</span>
              <small>Click Remove to delete any card</small>
            </div>
            {customCards.map((card) => (
              <div key={card.id} className="flashcard-custom-row">
                <div className="flashcard-custom-copy">
                  <small>{card.deck}</small>
                  <strong>{card.q}</strong>
                </div>
                <button
                  type="button"
                  className="secondary flashcard-remove-btn"
                  onClick={() => removeCard(card)}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   3. QUICK CHEAT SHEETS (/cheatsheets) — Copyable Reference Snippets
   ========================================================================== */
const CHEAT_SHEETS = [
  {
    category: "Python",
    items: [
      { title: "List Comprehension", code: "squares = [x * x for x in range(10) if x % 2 == 0]", note: "Build filtered lists in one readable expression." },
      { title: "Safe Dict Lookup", code: "val = user.get('role', 'student')", note: "Returns default value instead of throwing KeyError." },
      { title: "Read File Cleanly", code: "with open('notes.txt', 'r', encoding='utf-8') as f:\n    text = f.read()", note: "Context manager auto-closes the file handle." },
      { title: "Sort by Custom Key", code: "items.sort(key=lambda item: item['score'], reverse=True)", note: "Sort dictionaries/objects descending by any field." },
    ],
  },
  {
    category: "JavaScript",
    items: [
      { title: "Array Map / Filter / Reduce", code: "const total = prices.filter(p => p > 0).reduce((a, b) => a + b, 0);", note: "Chain pure array transforms cleanly." },
      { title: "Async Fetch JSON", code: "const res = await fetch('/api/data');\nif (!res.ok) throw new Error(res.status);\nconst data = await res.json();", note: "Always verify res.ok before parsing JSON." },
      { title: "Destructuring & Spread", code: "const { name, ...rest } = user;\nconst updated = { ...user, active: true };", note: "Clone and update objects immutably." },
    ],
  },
  {
    category: "SQL & DBMS",
    items: [
      { title: "Top N with Group By", code: "SELECT dept, COUNT(*) AS total\nFROM employees\nGROUP BY dept\nHAVING COUNT(*) >= 5\nORDER BY total DESC;", note: "Filter groups with HAVING after aggregation." },
      { title: "LEFT JOIN Pattern", code: "SELECT s.name, c.title\nFROM students s\nLEFT JOIN enrollments e ON s.id = e.student_id\nLEFT JOIN courses c ON e.course_id = c.id;", note: "Keep all students even if they have 0 courses." },
      { title: "Create Index", code: "CREATE INDEX idx_users_email ON users(email);", note: "Accelerates WHERE / JOIN lookups on large tables." },
    ],
  },
  {
    category: "DSA Patterns",
    items: [
      { title: "Binary Search Template", code: "let l = 0, r = arr.length - 1;\nwhile (l <= r) {\n  const m = l + ((r - l) >> 1);\n  if (arr[m] === target) return m;\n  arr[m] < target ? (l = m + 1) : (r = m - 1);\n}", note: "O(log n) overflow-safe midpoint calculation." },
      { title: "Big-O Quick Order", code: "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)", note: "Aim for O(n) or O(n log n) for n ≤ 10⁵." },
      { title: "Sliding Window", code: "let left = 0;\nfor (let right = 0; right < arr.length; right++) {\n  // expand window[right], shrink while invalid: left++\n}", note: "Turns O(n²) subarray scans into O(n)." },
    ],
  },
  {
    category: "Git & Linux",
    items: [
      { title: "Git Daily Flow", code: "git status\ngit add -A\ngit commit -m \"feat: clear message\"\ngit push origin main", note: "Stage, commit, and push changes safely." },
      { title: "Undo Last Local Commit", code: "git reset --soft HEAD~1", note: "Keeps all file edits staged while undoing commit." },
      { title: "Linux Useful Inspection", code: "ls -la          # list all files\ngrep -rn \"text\" . # search text recursively\ndf -h           # disk usage", note: "Core daily terminal commands." },
    ],
  },
  {
    category: "HTML & CSS",
    items: [
      { title: "Center Anything (Grid)", code: ".center { display: grid; place-items: center; }", note: "2 lines to center horizontally & vertically." },
      { title: "Responsive Auto Grid", code: ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}", note: "Zero media queries needed for fluid cards." },
    ],
  },
];

export function CheatSheets() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState("");

  const categories = ["All", ...CHEAT_SHEETS.map((c) => c.category)];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEAT_SHEETS.filter(
      (sec) => category === "All" || sec.category === category,
    )
      .map((sec) => ({
        ...sec,
        items: sec.items.filter(
          (item) =>
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.code.toLowerCase().includes(q) ||
            item.note.toLowerCase().includes(q) ||
            sec.category.toLowerCase().includes(q),
        ),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [category, query]);

  function copySnippet(key, code) {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(""), 1400);
  }

  return (
    <div className="page study-tool-page">
      <PageTitle label="QUICK REFERENCE" title="Study Cheat Sheets">
        High-signal syntax, commands, SQL patterns, and DSA templates with
        one-click copy.
      </PageTitle>

      <div className="cheatsheet-toolbar">
        <label className="search cheatsheet-search">
          <Search size={15} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Python, SQL JOIN, Binary Search, Git, Grid…"
            aria-label="Search cheat sheets"
          />
        </label>
        <div className="settings-pill-row">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                category === cat
                  ? "settings-pill-btn is-selected"
                  : "settings-pill-btn"
              }
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length ? (
        filtered.map((sec) => (
          <section key={sec.category} className="panel stack">
            <div className="settings-section-head">
              <div>
                <span className="eyebrow">
                  <span className="dash" />
                  {sec.category.toUpperCase()}
                </span>
                <h2>{sec.category} Essentials</h2>
              </div>
              <span className="settings-mini-chip">
                <FileCode2 size={12} /> {sec.items.length} snippets
              </span>
            </div>

            <div className="cheatsheet-grid">
              {sec.items.map((item) => {
                const key = `${sec.category}:${item.title}`;
                const copied = copiedKey === key;
                return (
                  <div key={key} className="cheatsheet-card">
                    <div className="cheatsheet-card-head">
                      <strong>{item.title}</strong>
                      <button
                        type="button"
                        className="secondary cheatsheet-copy-btn"
                        onClick={() => copySnippet(key, item.code)}
                      >
                        {copied ? <Check size={13} /> : <Copy size={13} />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre className="cheatsheet-code">
                      <code>{item.code}</code>
                    </pre>
                    <small>{item.note}</small>
                  </div>
                );
              })}
            </div>
          </section>
        ))
      ) : (
        <div className="panel">
          No snippets match &ldquo;{query}&rdquo;. Try Python, SQL, Git, or
          Flexbox.
        </div>
      )}
    </div>
  );
}
