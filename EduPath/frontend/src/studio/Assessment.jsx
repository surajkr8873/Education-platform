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
  GraduationCap,
  HelpCircle,
  ListChecks,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { PageTitle } from "./Learning";
import {
  accountStorage,
  request,
  useSession,
} from "./session";
import {
  CERTIFICATE_CATALOG,
  EXAM_CATEGORIES,
  EXAMS,
  gradeExamAttempt,
} from "./examCatalog";
import CertificateArt from "./CertificateArt";
import edupathLogo from "../assets/edupath-logo.png";
import {
  loadEarnedCertificates,
  quizRouteForCertificate,
} from "./quizProgress";

const EARNED_STORAGE_KEY = "edupath_earned_exams_v2";
const EXAM_ATTEMPTS_KEY = "edupath_exam_attempts_v1";
const QUESTIONS_PER_PAGE = 10;

function saveExamAttemptHistory(exam, res) {
  try {
    const raw = accountStorage.getItem(EXAM_ATTEMPTS_KEY);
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
    accountStorage.setItem(EXAM_ATTEMPTS_KEY, JSON.stringify(next));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore storage quota errors
  }
}

function loadEarnedExams() {
  try {
    const raw = accountStorage.getItem(EARNED_STORAGE_KEY);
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
    accountStorage.setItem(EARNED_STORAGE_KEY, JSON.stringify(all));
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
        defaultName={user.name || "EduPath Learner"}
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
                      recipient: user.name || "EduPath Learner",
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
        <img src={edupathLogo} alt="" className="cert-inline-logo" /> EduPath{" "}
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
  const [previewName, setPreviewName] = useState(
    user.name || "EduPath Learner",
  );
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
                          recipient: previewName.trim() || "EduPath Learner",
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
                    recipient={previewName.trim() || "EduPath Learner"}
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
