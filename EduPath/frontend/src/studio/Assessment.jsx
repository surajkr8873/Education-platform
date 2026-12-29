import React, { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  KeyRound,
  ListChecks,
  Phone,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { PageTitle } from "./Learning";
import SettingsPage from "./Settings";
import {
  maskEmail,
  normalizePhoneInput,
  request,
  ServerNotice,
  useSession,
} from "./session";
import {
  CERTIFICATE_CATALOG,
  EXAM_CATEGORIES,
  EXAMS,
  gradeExamAttempt,
} from "./examCatalog";
import CertificateArt from "./CertificateArt";
import {
  loadEarnedCertificates,
  quizRouteForCertificate,
} from "./quizProgress";

const EARNED_STORAGE_KEY = "edupath_earned_exams_v2";
const EXAM_ATTEMPTS_KEY = "edupath_exam_attempts_v1";
const QUESTIONS_PER_PAGE = 10;

function saveExamAttemptHistory(exam, res) {
  try {
    const raw = localStorage.getItem(EXAM_ATTEMPTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const entry = {
      examId: exam.id,
      title: exam.title,
      category: exam.category,
      accent: exam.accent || "lime",
      score: res.percent,
      correct: res.totalCorrect,
      total: res.totalQuestions,
      passed: Boolean(res.passed),
      date: new Date().toISOString(),
    };
    const next = [entry, ...list.filter((x) => x.examId !== exam.id)].slice(
      0,
      30,
    );
    localStorage.setItem(EXAM_ATTEMPTS_KEY, JSON.stringify(next));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore storage quota errors
  }
}

function loadEarnedExams() {
  try {
    const raw = localStorage.getItem(EARNED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveEarnedExam(exam, recipientName, percent) {
  const all = loadEarnedExams();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  const issuedDate = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const record = {
    examId: exam.id,
    theme: exam.certTheme,
    sealText: exam.certSeal,
    badge: exam.certBadge,
    title: exam.certTitle,
    recipient: recipientName.trim() || "EduPath Learner",
    code: `EP-2026-${exam.certPrefix}-${suffix}`,
    date: issuedDate,
    score: percent,
  };
  all[exam.id] = record;
  try {
    localStorage.setItem(EARNED_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // ignore storage quota errors
  }
  return record;
}

// ============================================================================
// EXAMS PAGE (/exams): 27 Separate Exams, 100 Unique Questions Each
// ============================================================================

export function Exam() {
  const [params, setParams] = useSearchParams();
  const { user } = useSession();

  const activeExamId = params.get("exam");
  const activeExam = EXAMS.find((e) => e.id === activeExamId) || null;

  const [category, setCategory] = useState("All");
  const [modeFilter, setModeFilter] = useState("all"); // all | objective-only | objective-practical
  const [search, setSearch] = useState("");
  const [examCursor, setExamCursor] = useState(0);
  const [earned, setEarned] = useState(() => loadEarnedExams());
  const [previewCert, setPreviewCert] = useState(null);

  function openExam(id) {
    setParams({ exam: id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeExam() {
    setParams({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (activeExam) {
    return (
      <ExamRunner
        key={activeExam.id}
        exam={activeExam}
        defaultName={user.name || "Suraj Kumar"}
        onBack={closeExam}
        onPassed={() => setEarned(loadEarnedExams())}
      />
    );
  }

  const term = search.trim().toLowerCase();
  const filteredExams = EXAMS.filter((ex) => {
    const matchCat = category === "All" || ex.category === category;
    const matchMode = modeFilter === "all" || ex.examMode === modeFilter;
    const matchTerm =
      !term ||
      ex.title.toLowerCase().includes(term) ||
      ex.category.toLowerCase().includes(term) ||
      ex.certTitle.toLowerCase().includes(term);
    return matchCat && matchMode && matchTerm;
  });

  const earnedCount = Object.keys(earned).length;

  return (
    <div className="exams-page">
      <div className="exams-head-row">
        <PageTitle label="EXAMINATIONS" title="Exams">
          Every language and skill track has its own 100-question exam (separate
          from practice quizzes). Conceptual tracks are Objective-Only; coding
          tracks include Objective + Practical questions.
        </PageTitle>

        <div className="exams-head-actions">
          <span className="quiz-stat-pill">
            Passed{" "}
            <strong>
              {earnedCount}/{EXAMS.length}
            </strong>
          </span>
          <Link className="secondary" to="/certificates">
            <Award size={15} /> See Your Certificates <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Category + Format Filter Bar */}
      <div className="exams-toolbar">
        <div
          className="filter-row catalog-filters"
          role="tablist"
          aria-label="Exam category"
        >
          {EXAM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={category === cat ? "selected" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="search exams-search">
          <Search size={16} />
          <input
            aria-label="Search exams"
            placeholder="Search exam & press Enter..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setExamCursor(0);
            }}
            onKeyDown={(e) => {
              if (!filteredExams.length) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setExamCursor((i) => (i + 1) % filteredExams.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setExamCursor(
                  (i) => (i - 1 + filteredExams.length) % filteredExams.length,
                );
              } else if (e.key === "Enter") {
                e.preventDefault();
                const target =
                  filteredExams[Math.min(examCursor, filteredExams.length - 1)];
                if (target) openExam(target.id);
              }
            }}
          />
        </label>
      </div>

      <div className="exam-mode-filter-row" aria-label="Filter by exam format">
        {[
          ["all", `All Exams (${EXAMS.length})`],
          [
            "objective-only",
            `Objective-Only (${EXAMS.filter((e) => e.examMode === "objective-only").length})`,
          ],
          [
            "objective-practical",
            `Objective + Practical (${EXAMS.filter((e) => e.examMode === "objective-practical").length})`,
          ],
        ].map(([val, label]) => (
          <button
            key={val}
            type="button"
            className={
              modeFilter === val ? "lang-pill is-selected" : "lang-pill"
            }
            onClick={() => setModeFilter(val)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Separate Exam Cards Grid */}
      <div className="exams-grid">
        {filteredExams.map((ex, idx) => {
          const isPassed = Boolean(earned[ex.id]);
          const isObjOnly = ex.examMode === "objective-only";
          const isMatch =
            Boolean(term) &&
            idx === Math.min(examCursor, filteredExams.length - 1);
          return (
            <article
              key={ex.id}
              className={isMatch ? "exam-card is-search-match" : "exam-card"}
              data-accent={ex.accent}
            >
              <div className="exam-card-top">
                <span className="exam-cat-pill">{ex.category}</span>
                {isPassed ? (
                  <span className="exam-passed-badge">
                    <CheckCircle2 size={13} /> Passed
                  </span>
                ) : (
                  <span className="level-pill">{ex.level}</span>
                )}
              </div>

              <h3>{ex.title} Exam</h3>

              <div className="exam-meta-line">
                <span>
                  <Clock size={13} aria-hidden="true" /> {ex.duration}
                </span>
                <span>
                  {isObjOnly
                    ? "100 Objective MCQs"
                    : "75 MCQs + 25 Practical (100 Qs)"}
                </span>
              </div>

              <div className="exam-cert-tag">
                <Award size={14} aria-hidden="true" />
                <span>{ex.certNote}</span>
              </div>

              <div className="exam-card-actions">
                <button
                  type="button"
                  className="primary exam-start-btn"
                  onClick={() => openExam(ex.id)}
                >
                  {isPassed ? "Retake Exam" : "Start Exam"}{" "}
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="quiz-subtle-btn"
                  onClick={() =>
                    setPreviewCert({
                      theme: ex.certTheme,
                      title: ex.certTitle,
                      sealText: ex.certSeal,
                      code: `EP-2026-${ex.certPrefix}-4092`,
                      badge: ex.certBadge,
                      subtitle: ex.certNote,
                      recipient: user.name || "Suraj Kumar",
                    })
                  }
                  title="Preview certificate"
                >
                  <Eye size={14} /> Cert
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {!filteredExams.length && (
        <div className="panel empty-filter">
          <h3>No matching exams</h3>
          <p>Reset your search or filters to see all {EXAMS.length} exams.</p>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setCategory("All");
              setModeFilter("all");
              setSearch("");
            }}
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Certificate Zoom Modal */}
      {previewCert && (
        <CertificateModal
          cert={previewCert}
          onClose={() => setPreviewCert(null)}
        />
      )}
    </div>
  );
}

// ============================================================================
// 100-QUESTION EXAM RUNNER (Smooth 10-per-page pagination, Objective-Only & Practical)
// ============================================================================

function ExamRunner({ exam, defaultName, onBack, onPassed }) {
  const isObjOnly = exam.examMode === "objective-only";
  const [recipientName, setRecipientName] = useState(defaultName);
  const [activeTab, setActiveTab] = useState("objective"); // objective | practical
  const [objPage, setObjPage] = useState(0);
  const [pracPage, setPracPage] = useState(0);
  const [selected, setSelected] = useState({});
  const [practicalInputs, setPracticalInputs] = useState({});
  const [hintsOpen, setHintsOpen] = useState({});
  const [result, setResult] = useState(null);
  const [awardedCert, setAwardedCert] = useState(null);

  const objTotalPages = Math.ceil(exam.objective.length / QUESTIONS_PER_PAGE);
  const pracTotalPages = Math.ceil(exam.practical.length / QUESTIONS_PER_PAGE);

  const objSlice = exam.objective.slice(
    objPage * QUESTIONS_PER_PAGE,
    (objPage + 1) * QUESTIONS_PER_PAGE,
  );
  const pracSlice = exam.practical.slice(
    pracPage * QUESTIONS_PER_PAGE,
    (pracPage + 1) * QUESTIONS_PER_PAGE,
  );

  const answeredObj = Object.keys(selected).length;
  const answeredPrac = Object.values(practicalInputs).filter((v) =>
    v.trim(),
  ).length;
  const totalAnswered = answeredObj + answeredPrac;

  // Alt+ArrowLeft / Alt+ArrowRight flips exam pages cleanly
  useEffect(() => {
    if (result) return;
    function onExamNav(e) {
      if (!e.altKey) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (isObjOnly || activeTab === "objective") {
          setObjPage((p) => Math.min(objTotalPages - 1, p + 1));
        } else {
          setPracPage((p) => Math.min(pracTotalPages - 1, p + 1));
        }
        window.scrollTo({ top: 180, behavior: "smooth" });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (isObjOnly || activeTab === "objective") {
          setObjPage((p) => Math.max(0, p - 1));
        } else {
          setPracPage((p) => Math.max(0, p - 1));
        }
        window.scrollTo({ top: 180, behavior: "smooth" });
      }
    }
    window.addEventListener("keydown", onExamNav);
    return () => window.removeEventListener("keydown", onExamNav);
  }, [result, isObjOnly, activeTab, objTotalPages, pracTotalPages]);

  function handleSubmit(e) {
    e.preventDefault();
    const res = gradeExamAttempt(exam, selected, practicalInputs);
    saveExamAttemptHistory(exam, res);
    setResult(res);
    if (res.passed) {
      const record = saveEarnedExam(exam, recipientName, res.percent);
      setAwardedCert(record);
      onPassed(record);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleRetake() {
    setSelected({});
    setPracticalInputs({});
    setHintsOpen({});
    setObjPage(0);
    setPracPage(0);
    setActiveTab("objective");
    setResult(null);
    setAwardedCert(null);
  }

  return (
    <div className="exam-runner">
      <button type="button" className="back-inline-btn" onClick={onBack}>
        <ArrowLeft size={15} /> Back to all exams
      </button>

      <div className="exam-runner-hero" data-accent={exam.accent}>
        <div>
          <div className="section-hero-tags">
            <span className="hero-tag-pill">{exam.category.toUpperCase()}</span>
            <span className="hero-tag-muted">
              {isObjOnly
                ? "OBJECTIVE-ONLY · 100 MCQs"
                : "75 OBJECTIVE + 25 PRACTICAL = 100 Qs"}
            </span>
            <span className="hero-tag-muted">{exam.duration}</span>
          </div>
          <h1>{exam.title} Exam</h1>
          <p>
            Total <strong>100 questions</strong> (exclusive exam set, separate
            from practice quizzes). Score at least <strong>60%</strong> to earn
            your <strong>{exam.certTitle}</strong> certificate.
          </p>
        </div>
      </div>

      {result ? (
        <div className="exam-result-stack">
          <div className="panel exam-result-card">
            <Award size={30} className="accent" />
            <h2>
              {result.passed
                ? `Passed! You earned your ${exam.certTitle} Certificate`
                : "Score below 60% — Keep practising!"}
            </h2>
            <p>
              Total Score:{" "}
              <strong>
                {result.totalCorrect} / {result.totalQuestions} ({result.percent}
                %)
              </strong>{" "}
              · Objective:{" "}
              <strong>
                {result.objectiveCorrect}/{result.objectiveTotal}
              </strong>
              {!isObjOnly && (
                <>
                  {" "}
                  · Practical:{" "}
                  <strong>
                    {result.practicalCorrect}/{result.practicalTotal}
                  </strong>
                </>
              )}
            </p>
            <div className="actions">
              <button
                type="button"
                className="secondary"
                onClick={handleRetake}
              >
                <RotateCcw size={15} /> Retake Exam
              </button>
              <button type="button" className="secondary" onClick={onBack}>
                Choose another exam
              </button>
              {result.passed && (
                <>
                  <Link className="secondary" to="/certificates">
                    <Award size={15} /> Open My Certificates
                  </Link>
                  <button
                    type="button"
                    className="primary print-btn"
                    onClick={() => window.print()}
                  >
                    <Printer size={15} /> Print / Save PDF
                  </button>
                </>
              )}
            </div>
          </div>

          {awardedCert && (
            <div className="earned-cert-showcase">
              <CertificateArt
                theme={awardedCert.theme}
                title={awardedCert.title}
                recipient={awardedCert.recipient}
                code={awardedCert.code}
                sealText={awardedCert.sealText}
                date={awardedCert.date}
              />
            </div>
          )}
        </div>
      ) : (
        <form className="stack" onSubmit={handleSubmit}>
          <section className="panel exam-status-panel">
            <label className="exam-name-input">
              Name on Certificate
              <input
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                required
                maxLength={80}
                placeholder="Enter your full name"
              />
            </label>
            <div className="exam-live-progress">
              <span>
                Answered:{" "}
                <strong>
                  {totalAnswered} / {exam.totalQuestions}
                </strong>
              </span>
              <div className="quiz-bar-track" style={{ minWidth: "160px" }}>
                <div
                  className="quiz-bar-fill"
                  style={{
                    width: `${(totalAnswered / exam.totalQuestions) * 100}%`,
                  }}
                />
              </div>
            </div>
          </section>

          {/* Part Switcher for Objective + Practical Exams */}
          {!isObjOnly && (
            <div
              className="quiz-mode-switch"
              role="tablist"
              aria-label="Exam section"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "objective"}
                className={
                  activeTab === "objective" ? "mode-tab is-active" : "mode-tab"
                }
                onClick={() => setActiveTab("objective")}
              >
                <ListChecks size={17} />
                <span>
                  <strong>Part 1: Objective MCQs</strong>
                  <small>
                    {answeredObj} / {exam.objective.length} answered
                  </small>
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "practical"}
                className={
                  activeTab === "practical" ? "mode-tab is-active" : "mode-tab"
                }
                onClick={() => setActiveTab("practical")}
              >
                <Terminal size={17} />
                <span>
                  <strong>Part 2: Practical Code / Short Answers</strong>
                  <small>
                    {answeredPrac} / {exam.practical.length} answered
                  </small>
                </span>
              </button>
            </div>
          )}

          {/* Objective Questions Page (10 per page) */}
          {(isObjOnly || activeTab === "objective") && (
            <section className="panel exam-questions-panel">
              <div className="exam-page-header">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    OBJECTIVE QUESTIONS · PAGE {objPage + 1} OF {objTotalPages}
                  </span>
                  <h2>
                    Questions {objPage * QUESTIONS_PER_PAGE + 1} –{" "}
                    {Math.min(
                      (objPage + 1) * QUESTIONS_PER_PAGE,
                      exam.objective.length,
                    )}{" "}
                    of {exam.objective.length}
                  </h2>
                </div>
                <div className="exam-page-pills" aria-label="Jump to page">
                  {Array.from({ length: objTotalPages }, (_, p) => (
                    <button
                      key={p}
                      type="button"
                      className={
                        objPage === p ? "page-pill is-current" : "page-pill"
                      }
                      onClick={() => {
                        setObjPage(p);
                        window.scrollTo({ top: 180, behavior: "smooth" });
                      }}
                    >
                      {p + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="exam-q-list">
                {objSlice.map((item, idx) => {
                  const globalNum = objPage * QUESTIONS_PER_PAGE + idx + 1;
                  return (
                    <fieldset key={item.id} className="exam-q-item">
                      <legend className="exam-q-legend">
                        <span className={`diff-badge diff-${item.difficulty}`}>
                          {item.difficulty}
                        </span>
                        <span>
                          Q{globalNum}. {item.q}
                        </span>
                      </legend>
                      <div className="exam-opt-grid">
                        {item.options.map((opt, oIdx) => (
                          <label
                            key={opt}
                            className={
                              selected[item.id] === oIdx
                                ? "exam-opt-label is-picked"
                                : "exam-opt-label"
                            }
                          >
                            <input
                              type="radio"
                              name={item.id}
                              checked={selected[item.id] === oIdx}
                              onChange={() =>
                                setSelected((prev) => ({
                                  ...prev,
                                  [item.id]: oIdx,
                                }))
                              }
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  );
                })}
              </div>

              <div className="quiz-nav-row" style={{ marginTop: "18px" }}>
                <button
                  type="button"
                  className="secondary"
                  disabled={objPage === 0}
                  onClick={() => {
                    setObjPage((p) => Math.max(0, p - 1));
                    window.scrollTo({ top: 180, behavior: "smooth" });
                  }}
                >
                  <ArrowLeft size={15} /> Previous 10
                </button>
                {objPage < objTotalPages - 1 ? (
                  <button
                    type="button"
                    className="primary"
                    onClick={() => {
                      setObjPage((p) => Math.min(objTotalPages - 1, p + 1));
                      window.scrollTo({ top: 180, behavior: "smooth" });
                    }}
                  >
                    Next 10 Questions <ArrowRight size={15} />
                  </button>
                ) : !isObjOnly ? (
                  <button
                    type="button"
                    className="primary"
                    onClick={() => {
                      setActiveTab("practical");
                      window.scrollTo({ top: 180, behavior: "smooth" });
                    }}
                  >
                    Continue to Practical (25 Qs) <ArrowRight size={15} />
                  </button>
                ) : null}
              </div>
            </section>
          )}

          {/* Practical Questions Page (10 per page) for Coding/Technical Exams */}
          {!isObjOnly && activeTab === "practical" && (
            <section className="panel exam-questions-panel">
              <div className="exam-page-header">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    PRACTICAL QUESTIONS · PAGE {pracPage + 1} OF{" "}
                    {pracTotalPages}
                  </span>
                  <h2>
                    Practical Q{pracPage * QUESTIONS_PER_PAGE + 1} –{" "}
                    {Math.min(
                      (pracPage + 1) * QUESTIONS_PER_PAGE,
                      exam.practical.length,
                    )}{" "}
                    of {exam.practical.length}
                  </h2>
                </div>
                <div className="exam-page-pills">
                  {Array.from({ length: pracTotalPages }, (_, p) => (
                    <button
                      key={p}
                      type="button"
                      className={
                        pracPage === p ? "page-pill is-current" : "page-pill"
                      }
                      onClick={() => {
                        setPracPage(p);
                        window.scrollTo({ top: 180, behavior: "smooth" });
                      }}
                    >
                      {p + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="exam-q-list">
                {pracSlice.map((pItem, idx) => {
                  const globalNum =
                    exam.objective.length +
                    pracPage * QUESTIONS_PER_PAGE +
                    idx +
                    1;
                  return (
                    <div key={pItem.id} className="exam-practical-item">
                      <div className="exam-q-legend">
                        <span className={`diff-badge diff-${pItem.difficulty}`}>
                          {pItem.difficulty}
                        </span>
                        <span>
                          Q{globalNum}. {pItem.prompt}
                        </span>
                      </div>
                      <input
                        className="exam-prac-input"
                        spellCheck={false}
                        placeholder="Type syntax, keyword, or short code..."
                        value={practicalInputs[pItem.id] || ""}
                        onChange={(e) =>
                          setPracticalInputs((prev) => ({
                            ...prev,
                            [pItem.id]: e.target.value,
                          }))
                        }
                      />
                      <div className="exam-prac-hint-row">
                        <button
                          type="button"
                          className="quiz-subtle-btn"
                          onClick={() =>
                            setHintsOpen((prev) => ({
                              ...prev,
                              [pItem.id]: !prev[pItem.id],
                            }))
                          }
                        >
                          <HelpCircle size={13} />
                          {hintsOpen[pItem.id] ? "Hide Hint" : "Hint"}
                        </button>
                        {hintsOpen[pItem.id] && (
                          <code className="exam-hint-code">{pItem.hint}</code>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="quiz-nav-row" style={{ marginTop: "18px" }}>
                <button
                  type="button"
                  className="secondary"
                  disabled={pracPage === 0}
                  onClick={() => {
                    setPracPage((p) => Math.max(0, p - 1));
                    window.scrollTo({ top: 180, behavior: "smooth" });
                  }}
                >
                  <ArrowLeft size={15} /> Previous
                </button>
                {pracPage < pracTotalPages - 1 && (
                  <button
                    type="button"
                    className="primary"
                    onClick={() => {
                      setPracPage((p) => Math.min(pracTotalPages - 1, p + 1));
                      window.scrollTo({ top: 180, behavior: "smooth" });
                    }}
                  >
                    Next Practical Questions <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </section>
          )}

          {/* Persistent Submit Bar */}
          <div className="exam-submit-bar">
            <div className="exam-cert-preview-mini">
              <Award size={18} className="accent" />
              <span>
                Answered{" "}
                <strong>
                  {totalAnswered}/{exam.totalQuestions}
                </strong>{" "}
                · Pass (60%+) to earn <strong>{exam.certTitle}</strong>
              </span>
            </div>
            <button
              type="submit"
              className="primary"
              disabled={totalAnswered === 0}
            >
              Submit {exam.title} Exam <ArrowRight size={16} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div
      className="cert-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Certificate Preview"
      onClick={onClose}
    >
      <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="cert-modal-head">
          <div>
            <span className="cert-showcase-badge">{cert.badge}</span>
            <h3>{cert.title} — Certificate Preview</h3>
          </div>
          <button
            type="button"
            className="cert-modal-close"
            aria-label="Close preview"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <CertificateArt
          theme={cert.theme}
          badge={cert.badge}
          title={cert.title}
          recipient={cert.recipient}
          code={cert.code}
          sealText={cert.sealText}
        />
        <p className="cert-modal-note">{cert.subtitle}</p>
      </div>
    </div>
  );
}

function Certificate({ record, verified = false }) {
  const date = new Date(record.issued).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <article className="certificate">
      <div className="cert-brand">
        <BookOpen size={23} /> EduPath{" "}
        <span>
          <ShieldCheck size={16} />
          {verified ? "Verified record" : "Course credential"}
        </span>
      </div>
      <div className="cert-heading">
        <Award size={40} />
        <h2>Certificate of Completion</h2>
        <p>Awarded to</p>
        <h3>{record.name}</h3>
        <p>for passing the objective and practical examination in</p>
        <h4>{record.title}</h4>
      </div>
      <div className="cert-bottom">
        <div>
          <small>REGISTRATION NUMBER</small>
          <strong>{record.registration}</strong>
          <small>ISSUED ON</small>
          <span>{date}</span>
        </div>
        <Link to={"/verify/" + record.registration}>
          <img
            width="90"
            height="90"
            src={"/api/verify/" + record.registration + "/qr"}
            alt={"Verify certificate " + record.registration}
          />
        </Link>
      </div>
    </article>
  );
}

// ============================================================================
// CERTIFICATES SECTION (/certificates):
// Includes "See Your Certificate" Button + All Individual Language & Domain Options
// + Earned Certificates List
// ============================================================================

export function Certificates() {
  const { mode, user } = useSession();
  const [records, setRecords] = useState([]);
  const [localCerts, setLocalCerts] = useState(() =>
    Object.values(loadEarnedCertificates()),
  );
  const [error, setError] = useState("");

  // "See Your Certificate" Explorer inside Certificates Section
  const [showExplorer, setShowExplorer] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [previewName, setPreviewName] = useState(user.name || "Suraj Kumar");
  const [modalCert, setModalCert] = useState(null);

  useEffect(() => {
    const syncCerts = () =>
      setLocalCerts(Object.values(loadEarnedCertificates()));
    window.addEventListener("edupath-progress-updated", syncCerts);
    window.addEventListener("storage", syncCerts);
    return () => {
      window.removeEventListener("edupath-progress-updated", syncCerts);
      window.removeEventListener("storage", syncCerts);
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (mode === "online")
      request("certificates", "GET")
        .then((rows) => {
          if (active) setRecords(Array.isArray(rows) ? rows : []);
        })
        .catch((e) => {
          if (active) setError(e.message);
        });
    return () => {
      active = false;
    };
  }, [mode, user.owner, user.name]);

  // Group all distinct certificates cleanly
  const groupOrder = [
    "Programming Languages",
    "Web Development",
    "DSA, Security & Core CS",
    "Cloud & DevOps",
    "Design, Data & Core Tracks",
  ];
  const groupedCatalog = groupOrder
    .map((group) => ({
      group,
      items: CERTIFICATE_CATALOG.filter((c) => c.group === group),
    }))
    .filter((g) => g.items.length > 0);

  // Merge database records + local certificates without duplicates
  const mergedEarned = [];
  const seenCodes = new Set();
  for (const r of records) {
    const reg = r.registration;
    if (!reg || seenCodes.has(reg)) continue;
    seenCodes.add(reg);
    const localMatch = localCerts.find(
      (lc) => lc.code === reg || lc.examId === r.course,
    );
    const isTyping = r.kind === "typing" || r.course === "english-typing";
    const formattedDate = r.issued
      ? new Date(r.issued).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : localMatch?.date || "";
    mergedEarned.push({
      code: reg,
      title: r.title || localMatch?.title || "EduPath Certification",
      recipient: r.name || localMatch?.recipient || "EduPath Learner",
      badge:
        r.badge ||
        localMatch?.badge ||
        (isTyping ? "ENGLISH TYPING CERTIFICATION" : ""),
      sealText:
        r.sealText ||
        localMatch?.sealText ||
        (isTyping ? "60+ WPM PRO" : "CERTIFIED"),
      theme: isTyping ? "typing" : localMatch?.theme || "javascript",
      date: formattedDate,
      status: r.status || "ACTIVE",
      kind: isTyping ? "typing" : r.kind || "quiz",
      wpm: r.wpm ?? localMatch?.wpm ?? null,
      accuracy: r.accuracy ?? localMatch?.accuracy ?? null,
      score: r.score ?? localMatch?.score ?? null,
      qrUrl: r.qrUrl || `/api/verify/${encodeURIComponent(reg)}/qr`,
      qrSvg: localMatch?.qrSvg || "",
      verifyPath: r.verifyPath || `/verify/${encodeURIComponent(reg)}`,
      dbActivated: true,
    });
  }
  for (const lc of localCerts) {
    if (!lc?.code || seenCodes.has(lc.code)) continue;
    seenCodes.add(lc.code);
    mergedEarned.push(lc);
  }
  const hasAny = mergedEarned.length > 0;

  return (
    <div className="certificates-page">
      <PageTitle label="CREDENTIALS" title="Certificates">
        Preview any official EduPath certificate below, or view &amp; verify
        your earned certificates after passing a 100-question Practice Quiz
        (60%+) or reaching 60+ WPM in English Typing.
      </PageTitle>

      {/* ==================== SEE YOUR CERTIFICATE EXPLORER ==================== */}
      <section
        className="cert-explorer-section"
        aria-label="See Your Certificate"
      >
        <div className="cert-trigger-banner">
          <div className="cert-trigger-copy">
            <span className="eyebrow">
              <span className="dash" />
              SEE YOUR CERTIFICATE
            </span>
            <h2>Preview any language or course certificate</h2>
            <p>
              Click the button to choose from all{" "}
              <strong>{CERTIFICATE_CATALOG.length} individual certificates</strong>{" "}
              (Python, Flutter, JavaScript, C++, Java, Kotlin, Swift, Ruby, PHP,
              DSA, Ethical Hacking, Cloud, DevOps, UI/UX &amp; more).
            </p>
          </div>

          <button
            type="button"
            className="primary cert-trigger-btn"
            aria-expanded={showExplorer}
            onClick={() => setShowExplorer((v) => !v)}
          >
            <Award size={17} aria-hidden="true" />
            {showExplorer ? "Hide Certificate Options" : "See Your Certificate"}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        {showExplorer && (
          <div className="cert-explorer-panel">
            <div className="cert-explorer-top">
              <div>
                <h3>Select any certificate to preview</h3>
                <p>
                  Every programming language and skill domain has its own
                  official certificate in EduPath&apos;s unified gold edition
                  (HTML &amp; CSS share one combined certificate).
                </p>
              </div>
              <label className="cert-name-preview-field">
                <span>Your name on certificate</span>
                <input
                  value={previewName}
                  onChange={(e) => setPreviewName(e.target.value)}
                  maxLength={60}
                  placeholder="Enter your name"
                />
              </label>
            </div>

            <div className="cert-option-groups">
              {groupedCatalog.map((grp) => (
                <div key={grp.group} className="cert-option-group">
                  <span className="cert-option-group-label">{grp.group}</span>
                  <div className="cert-option-pills">
                    {grp.items.map((opt) => {
                      const active = selectedCert?.id === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={
                            active
                              ? "cert-choice-pill is-selected"
                              : "cert-choice-pill"
                          }
                          onClick={() => setSelectedCert(opt)}
                        >
                          <Award size={14} aria-hidden="true" />
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {selectedCert ? (
              <div className="cert-stage-preview">
                <div className="cert-stage-header">
                  <div>
                    <span className="cert-showcase-badge">
                      {selectedCert.badge}
                    </span>
                    <h3>{selectedCert.title}</h3>
                    <p>{selectedCert.subtitle}</p>
                  </div>
                  <div className="cert-stage-actions">
                    <button
                      type="button"
                      className="secondary"
                      onClick={() =>
                        setModalCert({
                          theme: selectedCert.theme,
                          title: selectedCert.title,
                          sealText: selectedCert.sealText,
                          code: selectedCert.code,
                          badge: selectedCert.badge,
                          subtitle: selectedCert.subtitle,
                          recipient: previewName.trim() || "Suraj Kumar",
                        })
                      }
                    >
                      <Eye size={15} /> Full Screen
                    </button>
                    <Link
                      className="primary"
                      to={quizRouteForCertificate(selectedCert.id)}
                    >
                      {selectedCert.id === "english-typing"
                        ? "Take English Typing Test (60+ WPM)"
                        : `Take ${selectedCert.label} Quiz`}{" "}
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

                <div className="cert-stage-canvas">
                  <CertificateArt
                    theme={selectedCert.theme}
                    badge={selectedCert.badge}
                    title={selectedCert.title}
                    recipient={previewName.trim() || "Suraj Kumar"}
                    code={selectedCert.code}
                    sealText={selectedCert.sealText}
                  />
                </div>
              </div>
            ) : (
              <div className="cert-pick-prompt">
                <Award size={22} className="accent" />
                <span>
                  Click any language or course option above to view its
                  individual certificate right here.
                </span>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ==================== EARNED CERTIFICATES ==================== */}
      <section className="earned-section" aria-label="My Earned Certificates">
        <div className="section-heading" style={{ marginBottom: "14px" }}>
          <div>
            <div className="eyebrow">
              <span className="dash" />
              YOUR EARNED CREDENTIALS
            </div>
            <h2>My Earned Certificates</h2>
          </div>
          <Link className="text-link" to="/quizzes">
            Go to Practice Quizzes <ArrowRight size={15} />
          </Link>
        </div>

        {error && <p role="alert">{error}</p>}

        {mergedEarned.length > 0 && (
          <div className="stack" style={{ marginBottom: "24px" }}>
            {mergedEarned.map((cert) => {
              const isTyping =
                cert.kind === "typing" || cert.examId === "english-typing";
              return (
                <div key={cert.code} className="earned-cert-showcase">
                  <CertificateArt
                    theme={cert.theme}
                    badge={cert.badge}
                    title={cert.title}
                    recipient={cert.recipient}
                    code={cert.code}
                    sealText={cert.sealText}
                    date={cert.date}
                    subtitleLine={
                      isTyping && cert.wpm
                        ? `for achieving an official verified English typing speed of ${cert.wpm} WPM (${cert.accuracy || 100}% accuracy) in`
                        : ""
                    }
                    metricsLine={
                      isTyping && cert.wpm
                        ? `VERIFIED SPEED: ${cert.wpm} WPM · ACCURACY: ${cert.accuracy || 100}% · STATUS: ${cert.status || "ACTIVE"}`
                        : cert.dbActivated && cert.score
                          ? `QUIZ SCORE: ${cert.score}% · DATABASE STATUS: ${cert.status || "ACTIVE"}`
                          : ""
                    }
                    qrSvg={cert.qrSvg}
                    qrUrl={cert.dbActivated ? cert.qrUrl : ""}
                    verifyPath={cert.verifyPath || `/verify/${cert.code}`}
                  />
                  <div
                    className="actions earned-cert-bar"
                    style={{ marginTop: "12px" }}
                  >
                    <button
                      type="button"
                      className="secondary print-btn"
                      onClick={() => window.print()}
                    >
                      <Printer size={15} /> Print or save PDF
                    </button>
                    {cert.dbActivated && cert.qrUrl && (
                      <a
                        className="secondary"
                        href={`${cert.qrUrl}?download=1`}
                        download={`EduPath_QR_${cert.code}.svg`}
                      >
                        <Download size={15} /> Download QR
                      </a>
                    )}
                    <Link
                      className="secondary"
                      to={cert.verifyPath || `/verify/${cert.code}`}
                    >
                      <ShieldCheck size={15} /> Verify ({cert.code})
                    </Link>
                    {isTyping && cert.wpm ? (
                      <span className="passed-pill">
                        <ShieldCheck size={12} /> {cert.wpm} WPM ·{" "}
                        {cert.accuracy || 100}% Acc · {cert.status || "ACTIVE"}
                      </span>
                    ) : (
                      cert.score && (
                        <span className="muted">
                          Quiz Score: {cert.score}%
                          {cert.dbActivated ? " · Active in DB" : ""}
                        </span>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!hasAny && (
          <div className="panel empty">
            <GraduationCap />
            <h3>No earned certificates yet</h3>
            <p>
              Complete any 100-question Practice Quiz (60%+) or score 60+ WPM in
              English Typing — your certificate &amp; Registration QR will
              activate and appear here automatically.
            </p>
            <div className="actions">
              <Link className="primary" to="/quizzes">
                Start a Practice Quiz <ArrowRight size={16} />
              </Link>
              <Link
                className="secondary"
                to="/courses/section/computer-fundamentals/english-typing"
              >
                English Typing Test (60+ WPM)
              </Link>
              {mode === "online" && !user.name && (
                <Link className="secondary" to="/login?next=certificates">
                  Sign in
                </Link>
              )}
            </div>
          </div>
        )}
      </section>

      <Link className="text-link" to="/verify">
        <ShieldCheck size={16} />
        Verify a registration number
      </Link>

      {modalCert && (
        <CertificateModal cert={modalCert} onClose={() => setModalCert(null)} />
      )}
    </div>
  );
}

export function Verify() {
  const { code } = useParams(),
    [input, setInput] = useState(code || ""),
    [record, setRecord] = useState(null),
    [source, setSource] = useState("db"),
    [error, setError] = useState(""),
    [loading, L] = useState(false),
    [copied, setCopied] = useState(false),
    nav = useNavigate();

  useEffect(() => {
    let active = true;
    setRecord(null);
    setError("");
    setInput(code || "");
    L(!!code);
    if (code) {
      const normalized = code.trim().toUpperCase();
      request("verify/" + encodeURIComponent(normalized))
        .then((r) => {
          if (active) {
            setSource("db");
            setRecord(r);
          }
        })
        .catch((e) => {
          if (!active) return;
          // Local device fallback if server is unavailable or certificate was earned offline
          const localMatch = Object.values(loadEarnedCertificates()).find(
            (c) => String(c.code || "").toUpperCase() === normalized,
          );
          if (localMatch) {
            setSource("local");
            setRecord({
              registration: localMatch.code,
              name: localMatch.recipient,
              title: localMatch.title,
              issued: localMatch.date,
              course: localMatch.examId || localMatch.skillSlug,
              status: localMatch.status || "ACTIVE",
              kind: localMatch.kind || localMatch.source || "quiz",
              wpm: localMatch.wpm ?? null,
              accuracy: localMatch.accuracy ?? null,
              rawWpm: localMatch.rawWpm ?? null,
              duration: localMatch.duration ?? null,
              score: localMatch.score ?? null,
              badge: localMatch.badge || "",
              sealText: localMatch.sealText || "CERTIFIED",
              qrSvg: localMatch.qrSvg || "",
              qrUrl: localMatch.dbActivated ? localMatch.qrUrl : "",
            });
          } else {
            setError(e.message);
          }
        })
        .finally(() => {
          if (active) L(false);
        });
    }
    return () => {
      active = false;
    };
  }, [code]);

  const isTyping =
    record?.kind === "typing" || record?.course === "english-typing";
  const formattedDate = record?.issued
    ? Number.isNaN(Date.parse(record.issued))
      ? record.issued
      : new Date(record.issued).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
    : "";

  return (
    <div className="verify-page">
      <PageTitle label="PUBLIC REGISTRY" title="Verify a certificate">
        Enter the registration number printed on the certificate or scan its
        official Registration QR code to confirm active status in our database.
      </PageTitle>
      <form
        className="verify-form input-line"
        onSubmit={(e) => {
          e.preventDefault();
          nav("/verify/" + encodeURIComponent(input.trim().toUpperCase()));
        }}
      >
        <input
          aria-label="Registration number"
          required
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="EP-TYP-2026-…"
          maxLength={60}
        />
        <button className="primary">Verify</button>
      </form>
      {loading && <p role="status">Checking database registry…</p>}
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      {record && (
        <div className="verify-result-wrap stack">
          <div className="panel verify-status-card">
            <div className="verify-status-top">
              <span className="mt-cert-active-badge is-lg">
                <ShieldCheck size={16} />
                {source === "db"
                  ? `ACTIVE · VERIFIED IN DATABASE`
                  : "ACTIVE · LOCAL DEVICE RECORD"}
              </span>
              <span className="mt-reg-mono">{record.registration}</span>
            </div>

            <div className="mt-qr-meta-grid">
              <div>
                <small>CANDIDATE NAME</small>
                <strong>{record.name}</strong>
              </div>
              <div>
                <small>CERTIFICATION</small>
                <strong>{record.title}</strong>
              </div>
              {isTyping && record.wpm ? (
                <>
                  <div>
                    <small>VERIFIED SPEED</small>
                    <strong>
                      {record.wpm} WPM ({record.accuracy || 100}% acc)
                    </strong>
                  </div>
                  <div>
                    <small>RAW SPEED / TEST</small>
                    <strong>
                      {record.rawWpm || record.wpm} Raw ·{" "}
                      {record.duration || 60}s
                    </strong>
                  </div>
                </>
              ) : (
                record.score && (
                  <div>
                    <small>VERIFIED SCORE</small>
                    <strong>{record.score}%</strong>
                  </div>
                )
              )}
              <div>
                <small>ISSUED ON</small>
                <strong>{formattedDate}</strong>
              </div>
              <div>
                <small>REGISTRY STATUS</small>
                <strong className="good">{record.status || "ACTIVE"}</strong>
              </div>
            </div>
          </div>

          <CertificateArt
            theme={isTyping ? "typing" : "javascript"}
            badge={
              record.badge ||
              (isTyping ? "ENGLISH TYPING CERTIFICATION" : "")
            }
            title={record.title}
            recipient={record.name}
            code={record.registration}
            sealText={
              record.sealText || (isTyping ? "60+ WPM PRO" : "CERTIFIED")
            }
            date={formattedDate}
            subtitleLine={
              isTyping && record.wpm
                ? `for achieving an official verified English typing speed of ${record.wpm} WPM (${record.accuracy || 100}% accuracy) in`
                : ""
            }
            metricsLine={
              isTyping && record.wpm
                ? `VERIFIED SPEED: ${record.wpm} WPM · ACCURACY: ${record.accuracy || 100}% · STATUS: ${record.status || "ACTIVE"}`
                : record.score
                  ? `VERIFIED SCORE: ${record.score}% · STATUS: ${record.status || "ACTIVE"}`
                  : ""
            }
            qrSvg={record.qrSvg}
            qrUrl={source === "db" ? record.qrUrl : ""}
          />

          <div className="actions">
            <button
              type="button"
              className="primary print-btn"
              onClick={() => window.print()}
            >
              <Printer size={16} />
              Print or save as PDF
            </button>
            {source === "db" && record.qrUrl && (
              <a
                className="secondary"
                href={`${record.qrUrl}?download=1`}
                download={`EduPath_QR_${record.registration}.svg`}
              >
                <Download size={16} />
                Download Registration QR (.svg)
              </a>
            )}
            <button
              type="button"
              className="secondary"
              onClick={() => {
                navigator.clipboard
                  ?.writeText(window.location.href)
                  .catch(() => {});
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied Verify Link" : "Copy Verification Link"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function GoogleLogoSvg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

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

export function Account({ register = false }) {
  const demoAuth = import.meta.env.MODE !== "cloudflare";
  const {
      mode,
      user,
      refresh,
      patchUser,
      saveLocalAccount,
      localRegister,
      localLogin,
      localGoogleAuth,
      localRequestReset,
      localResetPassword,
    } = useSession(),
    [busy, B] = useState(false),
    [error, E] = useState(""),
    [infoMsg, setInfoMsg] = useState(""),
    [step, setStep] = useState("form"), // form | google | phone | forgot
    [authSource, setAuthSource] = useState(""), // google | email
    // Email form fields
    [emailName, setEmailName] = useState(""),
    [emailInput, setEmailInput] = useState(""),
    [emailPassword, setEmailPassword] = useState(""),
    [emailConfirm, setEmailConfirm] = useState(""),
    [showEmailPwd, setShowEmailPwd] = useState(false),
    // Google form fields
    [googleName, setGoogleName] = useState(""),
    [googleEmail, setGoogleEmail] = useState(""),
    [googlePassword, setGooglePassword] = useState(""),
    [googleConfirm, setGoogleConfirm] = useState(""),
    [googleSkipPwd, setGoogleSkipPwd] = useState(false),
    [showGooglePwd, setShowGooglePwd] = useState(false),
    // Phone onboarding
    [countryCode, setCountryCode] = useState("+91"),
    [phoneDigits, setPhoneDigits] = useState(""),
    // Forgot password flow
    [resetStage, setResetStage] = useState("request"), // request | verify
    [resetIdentifier, setResetIdentifier] = useState(""),
    [resetEmail, setResetEmail] = useState(""),
    [resetMasked, setResetMasked] = useState(""),
    [resetDemoCode, setResetDemoCode] = useState(""),
    [resetCodeInput, setResetCodeInput] = useState(""),
    [resetNewPwd, setResetNewPwd] = useState(""),
    [resetConfirmPwd, setResetConfirmPwd] = useState(""),
    [showResetPwd, setShowResetPwd] = useState(false),
    [params] = useSearchParams(),
    nav = useNavigate();

  const next =
      params.get("next") === "certificates" ? "/certificates" : "/dashboard",
    suffix = next === "/certificates" ? "?next=certificates" : "";

  const emailStrength = register ? passwordStrength(emailPassword) : null;
  const googleStrength = passwordStrength(googlePassword);
  const resetStrength = passwordStrength(resetNewPwd);

  async function submitEmailAuth(e) {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();
    const cleanName = emailName.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      E("Please enter a valid email address.");
      return;
    }
    if (register) {
      if (emailPassword.length < 6) {
        E("Use at least 6 characters for your new password.");
        return;
      }
      if (emailPassword !== emailConfirm) {
        E("Passwords do not match. Please re-enter carefully.");
        return;
      }
    } else if (!emailPassword) {
      E("Enter your password to sign in.");
      return;
    }
    B(true);
    E("");
    setInfoMsg("");
    try {
      if (mode === "online") {
        const payload = register
          ? { name: cleanName, email: cleanEmail, password: emailPassword }
          : { email: cleanEmail, password: emailPassword };
        const res = await request(
          register ? "register" : "login",
          "POST",
          payload,
        );
        await request("certificates", "POST", {});
        await refresh();
        if (register || res?.needsPhone) {
          setAuthSource("email");
          setStep("phone");
        } else {
          nav(next, { replace: true });
        }
      } else {
        const res = register
          ? localRegister({
              name: cleanName,
              email: cleanEmail,
              password: emailPassword,
            })
          : localLogin({ email: cleanEmail, password: emailPassword });
        if (register || res?.needsPhone) {
          setAuthSource("email");
          setStep("phone");
        } else {
          nav(next, { replace: true });
        }
      }
    } catch (err) {
      E(err.message);
    } finally {
      B(false);
    }
  }

  async function submitGoogleAuth(e) {
    e.preventDefault();
    const cleanEmail = googleEmail.trim().toLowerCase();
    const cleanName = googleName.trim() || cleanEmail.split("@")[0];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      E("Please enter a valid Google email address.");
      return;
    }
    const wantPwd = register ? !googleSkipPwd : Boolean(googlePassword);
    if (wantPwd) {
      if (googlePassword.length < 6) {
        E("Use at least 6 characters for your new password.");
        return;
      }
      if (googlePassword !== googleConfirm) {
        E("Passwords do not match. Please check both fields.");
        return;
      }
    }
    const chosenPassword = wantPwd ? googlePassword : "";
    B(true);
    E("");
    setInfoMsg("");
    try {
      if (mode === "online") {
        const res = await request("google-auth", "POST", {
          name: cleanName,
          email: cleanEmail,
          password: chosenPassword || undefined,
        });
        await request("certificates", "POST", {});
        await refresh();
        if (res?.needsPhone) {
          setAuthSource("google");
          setStep("phone");
        } else {
          nav(next, { replace: true });
        }
      } else {
        const res = localGoogleAuth({
          name: cleanName,
          email: cleanEmail,
          password: chosenPassword,
        });
        if (res?.needsPhone) {
          setAuthSource("google");
          setStep("phone");
        } else {
          nav(next, { replace: true });
        }
      }
    } catch (err) {
      E(err.message);
    } finally {
      B(false);
    }
  }

  async function submitPhoneNumber(e) {
    e.preventDefault();
    const digitsOnly = normalizePhoneInput(countryCode, phoneDigits);
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      E("Please enter a valid mobile number (8–15 digits).");
      return;
    }
    const formatted = `${countryCode} ${digitsOnly}`;
    B(true);
    E("");
    try {
      if (mode === "online") {
        await request("phone", "POST", { phone: formatted });
        patchUser({ phone: formatted });
        await refresh();
      } else {
        saveLocalAccount({ phone: formatted });
      }
      nav(next, { replace: true });
    } catch (err) {
      if (err.staticHost) {
        saveLocalAccount({ phone: formatted });
        nav(next, { replace: true });
      } else {
        E(err.message);
      }
    } finally {
      B(false);
    }
  }

  async function submitForgotRequest(e) {
    e.preventDefault();
    const id = resetIdentifier.trim();
    if (!id) {
      E("Enter your registered email address or mobile number.");
      return;
    }
    B(true);
    E("");
    try {
      const res =
        mode === "online"
          ? await request("forgot-password", "POST", { identifier: id })
          : localRequestReset(id);
      setResetEmail(res.email);
      setResetMasked(res.maskedEmail || maskEmail(res.email));
      setResetDemoCode(res.demoCode || "");
      setResetCodeInput("");
      setResetNewPwd("");
      setResetConfirmPwd("");
      setResetStage("verify");
    } catch (err) {
      E(err.message);
    } finally {
      B(false);
    }
  }

  async function submitResetPassword(e) {
    e.preventDefault();
    if (!resetCodeInput.trim()) {
      E("Enter the 6-digit verification code.");
      return;
    }
    if (resetNewPwd.length < 6) {
      E("Use at least 6 characters for your new password.");
      return;
    }
    if (resetNewPwd !== resetConfirmPwd) {
      E("New passwords do not match.");
      return;
    }
    B(true);
    E("");
    try {
      if (mode === "online") {
        await request("reset-password", "POST", {
          email: resetEmail,
          code: resetCodeInput.trim(),
          password: resetNewPwd,
        });
      } else {
        localResetPassword({
          email: resetEmail,
          code: resetCodeInput.trim(),
          newPassword: resetNewPwd,
        });
      }
      setEmailInput(resetEmail);
      setEmailPassword("");
      setResetStage("request");
      setStep("form");
      setInfoMsg("Password reset successful! Sign in with your new password.");
      if (register) nav("/login" + suffix, { replace: true });
    } catch (err) {
      E(err.message);
    } finally {
      B(false);
    }
  }

  function openForgotFlow() {
    E("");
    setInfoMsg("");
    setResetIdentifier(emailInput || "");
    setResetStage("request");
    setResetDemoCode("");
    setStep("forgot");
  }

  // ==================== STEP 2: ADD PHONE NUMBER AFTER ACCOUNT / GOOGLE SIGN-IN ====================
  if (step === "phone") {
    return (
      <div className="account panel phone-step-card">
        <div className="auth-success-pill">
          <CheckCircle2 size={15} />
          <span>
            {authSource === "google"
              ? `Signed in with Google${user.email ? " · " + maskEmail(user.email) : ""}`
              : "Account created successfully"}
          </span>
        </div>

        <div className="phone-step-icon">
          <Phone size={22} />
        </div>

        <h1>Add your mobile number</h1>
        <p>
          Add your phone number for quiz alerts, certificates, and quick
          password recovery.
        </p>

        <form className="stack" onSubmit={submitPhoneNumber}>
          <label>
            Mobile number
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
                autoFocus
                required
                maxLength={20}
                placeholder="9876543210"
                value={phoneDigits}
                onChange={(e) => setPhoneDigits(e.target.value)}
              />
            </div>
          </label>

          <button className="primary" disabled={busy}>
            {busy ? "Saving…" : "Save number & continue"}
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className="secondary phone-skip-btn"
            disabled={busy}
            onClick={() => nav(next, { replace: true })}
          >
            Skip for now
          </button>
        </form>

        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  // ==================== FORGOT / RESET PASSWORD STEP ====================
  if (step === "forgot" && !user.name) {
    return (
      <div className="account panel">
        <button
          type="button"
          className="back-inline-btn"
          onClick={() => {
            E("");
            setStep("form");
          }}
        >
          <ArrowLeft size={15} /> Back to sign in
        </button>

        <div className="phone-step-icon">
          <KeyRound size={21} />
        </div>

        <h1>Reset your password</h1>
        <p>
          {resetStage === "request"
            ? "Enter your registered email address or mobile number to get a 6-digit verification code."
            : `Enter the 6-digit verification code for ${resetMasked} and choose a new password.`}
        </p>

        {resetStage === "request" ? (
          <form className="stack" onSubmit={submitForgotRequest}>
            <label>
              Registered Email or Mobile Number
              <input
                autoFocus
                required
                maxLength={254}
                placeholder="you@example.com or 9876543210"
                value={resetIdentifier}
                onChange={(e) => setResetIdentifier(e.target.value)}
              />
            </label>
            <button className="primary" disabled={busy}>
              {busy ? "Checking account…" : "Send Reset Code"}
              <ArrowRight size={16} />
            </button>
          </form>
        ) : (
          <form className="stack" onSubmit={submitResetPassword}>
            {resetDemoCode && (
              <div className="reset-code-banner" role="status">
                <div>
                  <small>VERIFICATION CODE</small>
                  <strong>{resetDemoCode}</strong>
                </div>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setResetCodeInput(resetDemoCode)}
                >
                  Fill code
                </button>
              </div>
            )}

            <label>
              6-digit Verification Code
              <input
                autoFocus
                required
                inputMode="numeric"
                maxLength={8}
                placeholder="Enter 6-digit code"
                value={resetCodeInput}
                onChange={(e) => setResetCodeInput(e.target.value)}
              />
            </label>

            <label>
              New Password
              <div className="password-field-wrap">
                <input
                  type={showResetPwd ? "text" : "password"}
                  required
                  minLength={6}
                  maxLength={256}
                  autoComplete="new-password"
                  placeholder="Create a new password (min 6 chars)"
                  value={resetNewPwd}
                  onChange={(e) => setResetNewPwd(e.target.value)}
                />
                <button
                  type="button"
                  className="pwd-toggle-btn"
                  aria-label={showResetPwd ? "Hide password" : "Show password"}
                  onClick={() => setShowResetPwd((v) => !v)}
                >
                  {showResetPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </label>
            {resetStrength && (
              <div className={`pwd-strength is-${resetStrength.level}`}>
                <span className="pwd-strength-bar" />
                <small>{resetStrength.label}</small>
              </div>
            )}

            <label>
              Confirm New Password
              <input
                type={showResetPwd ? "text" : "password"}
                required
                minLength={6}
                maxLength={256}
                autoComplete="new-password"
                placeholder="Re-enter your new password"
                value={resetConfirmPwd}
                onChange={(e) => setResetConfirmPwd(e.target.value)}
              />
            </label>
            {resetConfirmPwd && (
              <small>
                {resetNewPwd === resetConfirmPwd ? (
                  <span className="good">Passwords match</span>
                ) : (
                  <span className="try">Passwords do not match</span>
                )}
              </small>
            )}

            <button className="primary" disabled={busy}>
              {busy ? "Updating password…" : "Reset Password"}
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="secondary phone-skip-btn"
              onClick={() => {
                E("");
                setResetStage("request");
              }}
            >
              Use a different email / resend code
            </button>
          </form>
        )}

        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  // ==================== GOOGLE SIGN-IN / CREATE ACCOUNT STEP ====================
  if (step === "google" && !user.name) {
    const showPwdFields = !register || !googleSkipPwd;
    return (
      <div className="account panel google-step-card">
        <button
          type="button"
          className="back-inline-btn"
          onClick={() => {
            E("");
            setStep("form");
          }}
        >
          <ArrowLeft size={15} /> Back
        </button>

        <div className="google-card-brand">
          <GoogleLogoSvg />
          <span>{register ? "Create Account with Google" : "Sign in with Google"}</span>
        </div>

        <h1>{register ? "Set up your Google account" : "Continue with Google"}</h1>
        <p>
          {register
            ? "Enter your Google details and create a password so you can also sign in with email anytime."
            : "Enter your Google details to continue. Creating a new account? You can also set a password below."}
        </p>

        <form className="stack" onSubmit={submitGoogleAuth}>
          <label>
            Full name (for certificates)
            <input
              autoFocus
              required
              maxLength={80}
              placeholder="e.g. Suraj Kumar"
              value={googleName}
              onChange={(e) => setGoogleName(e.target.value)}
            />
          </label>
          <label>
            Google email (Gmail)
            <input
              type="email"
              required
              maxLength={254}
              placeholder="yourname@gmail.com"
              value={googleEmail}
              onChange={(e) => setGoogleEmail(e.target.value)}
            />
          </label>

          {showPwdFields && (
            <>
              <label>
                {register
                  ? "Create New Password"
                  : "Set a New Password (optional — for new accounts)"}
                <div className="password-field-wrap">
                  <input
                    type={showGooglePwd ? "text" : "password"}
                    required={register}
                    minLength={register || googlePassword ? 6 : undefined}
                    maxLength={256}
                    autoComplete="new-password"
                    placeholder="At least 6 characters"
                    value={googlePassword}
                    onChange={(e) => setGooglePassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="pwd-toggle-btn"
                    aria-label={showGooglePwd ? "Hide password" : "Show password"}
                    onClick={() => setShowGooglePwd((v) => !v)}
                  >
                    {showGooglePwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>

              {googleStrength && (
                <div className={`pwd-strength is-${googleStrength.level}`}>
                  <span className="pwd-strength-bar" />
                  <small>{googleStrength.label}</small>
                </div>
              )}

              {(register || googlePassword) && (
                <>
                  <label>
                    Confirm Password
                    <input
                      type={showGooglePwd ? "text" : "password"}
                      required
                      minLength={6}
                      maxLength={256}
                      autoComplete="new-password"
                      placeholder="Re-enter your new password"
                      value={googleConfirm}
                      onChange={(e) => setGoogleConfirm(e.target.value)}
                    />
                  </label>
                  {googleConfirm && (
                    <small>
                      {googlePassword === googleConfirm ? (
                        <span className="good">Passwords match</span>
                      ) : (
                        <span className="try">Passwords do not match</span>
                      )}
                    </small>
                  )}
                </>
              )}
            </>
          )}

          {register && (
            <label className="google-pwd-skip">
              <input
                type="checkbox"
                checked={googleSkipPwd}
                onChange={(e) => {
                  setGoogleSkipPwd(e.target.checked);
                  if (e.target.checked) {
                    setGooglePassword("");
                    setGoogleConfirm("");
                  }
                }}
              />
              <span>Skip password for now (Google sign-in only)</span>
            </label>
          )}

          <button className="google-auth-btn" type="submit" disabled={busy}>
            <GoogleLogoSvg />
            <span>
              {busy
                ? "Please wait…"
                : register
                  ? "Create account with Google"
                  : "Continue with Google"}
            </span>
            <ArrowRight size={15} />
          </button>
        </form>

        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  // ==================== SIGNED-IN: SHOW FULL ACCOUNT & SETTINGS HUB ====================
  if (user.name) {
    return <SettingsPage />;
  }

  // ==================== REGISTER / SIGN-IN FORM WITH TABS, PASSWORD & FORGOT PASSWORD ====================
  return (
    <div className="account panel">
      <div className="auth-tabs" role="tablist" aria-label="Account mode">
        <Link
          role="tab"
          aria-selected={!register}
          className={!register ? "auth-tab is-active" : "auth-tab"}
          to={"/login" + suffix}
        >
          Sign in
        </Link>
        <Link
          role="tab"
          aria-selected={register}
          className={register ? "auth-tab is-active" : "auth-tab"}
          to={"/register" + suffix}
        >
          Create account
        </Link>
      </div>

      <BookOpen className="accent" />
      <h1>{register ? "Create a new account" : "Welcome back"}</h1>
      <p>
        {demoAuth
          ? register
            ? "Set up your account with a password or Google — then add your mobile number in the next step."
            : "Sign in with Google or your email and password to access your notebook and certificates."
          : register
            ? "Create an account with your email and password, then add your mobile number."
            : "Sign in to access your notebook and certificates."}
      </p>

      {infoMsg && (
        <div className="auth-success-pill" role="status" style={{ marginTop: "14px", marginBottom: "0" }}>
          <CheckCircle2 size={15} />
          <span>{infoMsg}</span>
        </div>
      )}

      {demoAuth && (
        <>
          <button
            type="button"
            className="google-auth-btn"
            style={{ marginTop: "18px" }}
            disabled={busy}
            onClick={() => {
              E("");
              setInfoMsg("");
              setGoogleSkipPwd(false);
              setStep("google");
            }}
          >
            <GoogleLogoSvg />
            <span>
              {register ? "Create account with Google" : "Sign in with Google"}
            </span>
          </button>

          <div className="auth-divider" aria-hidden="true">
            <span>{register ? "or create with email & password" : "or sign in with email"}</span>
          </div>
        </>
      )}

      <form className="stack" onSubmit={submitEmailAuth}>
        {register && (
          <label>
            Name on certificate
            <input
              name="name"
              required
              maxLength={80}
              autoComplete="name"
              placeholder="Enter your full name"
              value={emailName}
              onChange={(e) => setEmailName(e.target.value)}
            />
          </label>
        )}
        <label>
          Email address
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
          />
        </label>
        <label>
          <span className="pwd-label-row">
            <span>{register ? "New password" : "Password"}</span>
            {demoAuth && !register && (
              <button
                type="button"
                className="forgot-link-btn"
                onClick={openForgotFlow}
              >
                Forgot password?
              </button>
            )}
          </span>
          <div className="password-field-wrap">
            <input
              type={showEmailPwd ? "text" : "password"}
              name="password"
              required
              minLength={register ? 6 : 1}
              maxLength={256}
              autoComplete={register ? "new-password" : "current-password"}
              placeholder={
                register
                  ? "Create a password (min 6 chars)"
                  : "Enter your password"
              }
              value={emailPassword}
              onChange={(e) => setEmailPassword(e.target.value)}
            />
            <button
              type="button"
              className="pwd-toggle-btn"
              aria-label={showEmailPwd ? "Hide password" : "Show password"}
              onClick={() => setShowEmailPwd((v) => !v)}
            >
              {showEmailPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </label>
        {register && emailStrength && (
          <div className={`pwd-strength is-${emailStrength.level}`}>
            <span className="pwd-strength-bar" />
            <small>{emailStrength.label}</small>
          </div>
        )}
        {register && (
          <>
            <label>
              Confirm password
              <input
                type={showEmailPwd ? "text" : "password"}
                required
                minLength={6}
                maxLength={256}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={emailConfirm}
                onChange={(e) => setEmailConfirm(e.target.value)}
              />
            </label>
            <small>
              Use at least 6 characters.
              {emailConfirm &&
                (emailPassword === emailConfirm ? (
                  <span className="good"> · Passwords match</span>
                ) : (
                  <span className="try"> · Passwords do not match</span>
                ))}
            </small>
          </>
        )}
        <button className="primary" disabled={busy || mode === "loading"}>
          {busy ? "Please wait…" : register ? "Create account" : "Sign in"}
          <ArrowRight size={16} />
        </button>
      </form>

      <div className="auth-footer-links">
        <Link
          className="text-link"
          to={(register ? "/login" : "/register") + suffix}
        >
          {register
            ? "Already registered? Sign in"
            : "New here? Create an account"}
        </Link>
        {demoAuth && !register && (
          <button
            type="button"
            className="forgot-link-btn"
            onClick={openForgotFlow}
          >
            Reset password
          </button>
        )}
      </div>

      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
