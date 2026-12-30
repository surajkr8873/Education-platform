import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Eye,
  FilePlus2,
  FileText,
  GraduationCap,
  HelpCircle,
  Keyboard,
  Layers3,
  ListChecks,
  NotebookPen,
  PlayCircle,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  XCircle,
} from "lucide-react";
import { findCourse, library, normalize } from "./library";
import { request, useSession } from "./session";
import {
  HOME_FEATURED_IDS,
  commonFeatures,
  curriculum,
  curriculumCategories,
  curriculumSlug,
} from "./curriculum";
import {
  evaluateSkillSubjective,
  getSkillConcepts,
  getSkillQuiz,
  resolveSkillSelection,
} from "./skillQuizEngine";
import {
  QUIZ_PASS_PERCENT,
  clearSkillQuizRecord,
  getEarnedCertificateForSkill,
  getQuizProgressSummary,
  getSavedTypingCertificate,
  loadSkillQuizRecord,
  resolveCertificateBlueprint,
  saveQuizCertificate,
  saveSkillQuizRecord,
} from "./quizProgress";
import CertificateArt from "./CertificateArt";
import TypingStudio, {
  formatDurationLabel,
  readTypingStats,
} from "./TypingStudio";
import SkillVideoLecture, {
  DEFAULT_SKILL_VIDEOS,
  formatClock,
  getVideoProgressSummary,
} from "./SkillVideoLecture";
import SkillStudyNotes, { getStudyNotePdf } from "./SkillStudyNotes";
import ExamplePreview from "./ExamplePreview";
import edupathLogo from "../assets/edupath-logo.png";

function FeaturedTrackArt({ id }) {
  if (id === "web-development") {
    return (
      <div className="featured-art art-web" aria-hidden="true">
        <div className="art-window">
          <div className="art-window-bar">
            <i />
            <i />
            <i />
            <span>app.jsx</span>
          </div>
          <div className="art-window-body">
            <div className="art-code-line">
              <span className="tok-tag">&lt;App</span>{" "}
              <span className="tok-attr">stack</span>=
              <span className="tok-str">"full"</span>
              <span className="tok-tag">&gt;</span>
            </div>
            <div className="art-wireframe">
              <div className="wf-pill" />
              <div className="wf-cols">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
        <span className="art-float-badge">UI · API · Deploy</span>
      </div>
    );
  }
  if (id === "data-structures-and-algorithms") {
    return (
      <div className="featured-art art-dsa" aria-hidden="true">
        <svg className="art-graph" viewBox="0 0 260 118" fill="none">
          <g stroke="currentColor" strokeOpacity="0.34" strokeWidth="1.7">
            <line x1="130" y1="24" x2="72" y2="58" />
            <line x1="130" y1="24" x2="188" y2="58" />
            <line x1="72" y1="58" x2="42" y2="94" />
            <line x1="72" y1="58" x2="102" y2="94" />
            <line x1="188" y1="58" x2="158" y2="94" />
            <line x1="188" y1="58" x2="218" y2="94" />
          </g>
          <g stroke="currentColor" strokeWidth="2.1">
            <line x1="130" y1="24" x2="72" y2="58" />
            <line x1="72" y1="58" x2="102" y2="94" />
          </g>
          {[
            [130, 24, true],
            [72, 58, true],
            [188, 58, false],
            [42, 94, false],
            [102, 94, true],
            [158, 94, false],
            [218, 94, false],
          ].map(([cx, cy, hot], idx) => (
            <g key={idx}>
              {hot && (
                <circle cx={cx} cy={cy} r="13" fill="currentColor" opacity="0.16" />
              )}
              <circle
                cx={cx}
                cy={cy}
                r="7.5"
                fill={hot ? "currentColor" : "#15232b"}
                stroke="currentColor"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
        <span className="art-float-badge">O(log n)</span>
      </div>
    );
  }
  return (
    <div className="featured-art art-cyber" aria-hidden="true">
      <div className="art-shield-scene">
        <div className="shield-ring ring-outer" />
        <div className="shield-ring ring-inner" />
        <div className="shield-core">
          <ShieldCheck size={28} strokeWidth={1.9} />
        </div>
      </div>
      <div className="art-terminal-pill">
        <span className="pulse-dot" />
        <span>nmap · owasp · ctf</span>
      </div>
    </div>
  );
}

export function Catalog({ home = false }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [matchIdx, setMatchIdx] = useState(0);
  const term = search.trim().toLowerCase();

  if (home) {
    const featuredSections = HOME_FEATURED_IDS.map((id) =>
      curriculum.find((s) => s.id === id),
    ).filter(Boolean);
    const totalSkills = curriculum.reduce(
      (sum, item) => sum + item.topics.length,
      0,
    );

    return (
      <section className="curriculum home-featured" id="library">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="dash" />
              FEATURED TRACKS
            </div>
            <h2>Core career pathways</h2>
            <p className="section-sub">
              Start with three flagship tracks — complete with Hindi lectures,
              study PDFs, and 100-question skill quizzes.
            </p>
          </div>
          <Link className="text-link" to="/courses">
            View all {curriculum.length} tracks <ArrowRight size={16} />
          </Link>
        </div>

        <div className="featured-grid">
          {featuredSections.map((sec) => {
            const Icon = sec.icon;
            const preview = sec.topics.slice(0, 4);
            const remaining = Math.max(0, sec.topics.length - preview.length);
            return (
              <Link
                key={sec.id}
                to={"/courses/section/" + sec.id}
                className="featured-track-card"
                data-accent={sec.accent}
              >
                <FeaturedTrackArt id={sec.id} />
                <div className="featured-body">
                  <div className="featured-top-meta">
                    <span className="featured-kicker">
                      <Icon size={14} aria-hidden="true" />
                      {sec.trackLabel || sec.category}
                    </span>
                    <span className="level-pill">{sec.level}</span>
                  </div>
                  <h3>{sec.title}</h3>
                  <p>{sec.homeBlurb || sec.tagline}</p>

                  <div className="skill-chips" aria-label="Included skills">
                    {preview.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        {skill}
                      </span>
                    ))}
                    {remaining > 0 && (
                      <span className="skill-chip skill-chip-more">
                        +{remaining} more
                      </span>
                    )}
                  </div>

                  <div className="featured-foot">
                    <span className="featured-count">
                      <strong>{sec.topics.length}</strong> skills
                      {sec.groups.length > 1
                        ? ` · ${sec.groups.length} tracks`
                        : ""}
                    </span>
                    <span className="featured-cta">
                      Explore track <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="catalog-callout">
          <div className="catalog-callout-copy">
            <span className="callout-badge">
              <Sparkles size={14} aria-hidden="true" />
              ALL {curriculum.length} TRACKS
            </span>
            <div>
              <h3>Explore the complete curriculum</h3>
              <p>
                AI &amp; ML, Cloud &amp; DevOps, Databases, UI/UX, Game Dev,
                Digital Marketing, and Career — {totalSkills} skills ready.
              </p>
            </div>
          </div>
          <Link className="secondary" to="/courses">
            View all courses <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  const sections = curriculum.filter((s) => {
    const matchesCategory = category === "All" || s.category === category;
    const matchesTerm =
      !term ||
      [s.title, s.tagline, s.category, ...s.topics].some((name) =>
        name?.toLowerCase().includes(term),
      );
    return matchesCategory && matchesTerm;
  });

  const totalTopics = curriculum.reduce((sum, s) => sum + s.topics.length, 0);

  return (
    <section className="curriculum catalog-view" id="library">
      <div className="catalog-header">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="dash" />
              COURSE LIBRARY
            </div>
            <h1>Course curriculum</h1>
            <p className="section-sub">
              {curriculum.length} structured domains covering {totalTopics}{" "}
              practical skills — pick any box to inspect its roadmap.
            </p>
          </div>
          <label className="search catalog-search">
            <Search size={17} />
            <input
              aria-label="Search sections or skills"
              placeholder="Search sections or skills (Enter to open)"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setMatchIdx(0);
              }}
              onKeyDown={(e) => {
                if (!sections.length) return;
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setMatchIdx((i) => (i + 1) % sections.length);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setMatchIdx((i) => (i - 1 + sections.length) % sections.length);
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  const target = sections[Math.min(matchIdx, sections.length - 1)];
                  if (target) navigate("/courses/section/" + target.id);
                }
              }}
            />
          </label>
        </div>

        <div className="catalog-toolbar">
          <div className="filter-row catalog-filters" role="tablist" aria-label="Filter by category">
            {curriculumCategories.map((cat) => (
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
          <span className="catalog-result-count">
            Showing <strong>{sections.length}</strong> of {curriculum.length}{" "}
            sections
          </span>
        </div>
      </div>

      <div className="curriculum-grid">
        {sections.map((sec, idx) => {
          const Icon = sec.icon;
          const isMatch =
            Boolean(term) && idx === Math.min(matchIdx, sections.length - 1);
          return (
            <Link
              className={
                isMatch ? "curriculum-card is-search-match" : "curriculum-card"
              }
              key={sec.id}
              to={"/courses/section/" + sec.id}
              data-accent={sec.accent}
            >
              <div className="curriculum-row-main">
                <div className="curriculum-row-left">
                  <span className="section-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div className="curriculum-row-title-wrap">
                    <div className="section-badges">
                      <span className="section-num">SEC {sec.number}</span>
                      <span className="level-pill">{sec.level}</span>
                      <span className="section-cat-mini">{sec.category}</span>
                    </div>
                    <h3>{sec.title}</h3>
                    <p className="section-tagline">{sec.tagline}</p>
                  </div>
                </div>

                <div className="curriculum-row-right">
                  <span className="section-count-inline">
                    <strong>{sec.topics.length}</strong> skills
                    {sec.groups.length > 1
                      ? ` · ${sec.groups.length} tracks`
                      : ""}
                  </span>
                  <span className="section-open-pill">
                    Open <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {!sections.length && (
        <div className="panel empty-filter">
          <Compass size={24} className="accent" />
          <h3>No matching sections</h3>
          <p>
            Try a different skill name or reset the category filter to view all{" "}
            {curriculum.length} curriculum sections.
          </p>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}

export function CurriculumSection() {
  const { settings } = useSession();
  const { sectionId, topicId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [skillFilter, setSkillFilter] = useState("");
  const [skillCursor, setSkillCursor] = useState(0);
  const openedFromGridRef = React.useRef(false);
  const prevSkillKeyRef = React.useRef("");

  const resolveInitialPanels = (allowDefaultOpen) => {
    const vParam = searchParams.get("video") === "1";
    const nParam = searchParams.get("notes") === "1";
    if (vParam || nParam) return { video: vParam, notes: nParam };
    if (allowDefaultOpen) {
      if (settings?.defaultSkillOpen === "video") return { video: true, notes: false };
      if (settings?.defaultSkillOpen === "notes") return { video: false, notes: true };
    }
    return { video: false, notes: false };
  };

  const [showVideo, setShowVideo] = useState(() => resolveInitialPanels(true).video);
  const [showNotes, setShowNotes] = useState(() => resolveInitialPanels(true).notes);
  const section = curriculum.find((s) => s.id === sectionId);

  useEffect(() => {
    setSkillFilter("");
    setSkillCursor(0);
  }, [sectionId]);

  useEffect(() => {
    const currentKey = `${sectionId || ""}::${topicId || ""}`;
    const isNewSkill = currentKey !== prevSkillKeyRef.current;
    prevSkillKeyRef.current = currentKey;
    if (isNewSkill) {
      openedFromGridRef.current = false;
    }
    const init = resolveInitialPanels(isNewSkill);
    setShowVideo(init.video);
    setShowNotes(init.notes);
  }, [sectionId, topicId, searchParams, settings?.defaultSkillOpen]);

  const openNotesPanel = () => {
    const alreadyInViewer = showNotes || showVideo;
    if (!alreadyInViewer) openedFromGridRef.current = true;
    setShowNotes(true);
    setShowVideo(false);
    setSearchParams({ notes: "1" }, { replace: alreadyInViewer });
  };

  const openVideoPanel = () => {
    const alreadyInViewer = showNotes || showVideo;
    if (!alreadyInViewer) openedFromGridRef.current = true;
    setShowVideo(true);
    setShowNotes(false);
    setSearchParams({ video: "1" }, { replace: alreadyInViewer });
  };

  const closeViewer = () => {
    setShowNotes(false);
    setShowVideo(false);
    if (openedFromGridRef.current) {
      openedFromGridRef.current = false;
      navigate(-1);
    } else if (searchParams.get("notes") || searchParams.get("video")) {
      setSearchParams({}, { replace: true });
    }
  };

  // Keyboard navigation between Previous / Next skill on topic detail page
  useEffect(() => {
    if (!section || !topicId) return;
    const idx = section.topics.findIndex(
      (name) => curriculumSlug(name) === topicId,
    );
    if (idx === -1) return;
    const baseUrl = "/courses/section/" + section.id;
    function onKey(e) {
      if (settings?.keyboardShortcuts === false) return;
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft" && idx > 0) {
        e.preventDefault();
        navigate(baseUrl + "/" + curriculumSlug(section.topics[idx - 1]));
      } else if (e.key === "ArrowRight" && idx < section.topics.length - 1) {
        e.preventDefault();
        navigate(baseUrl + "/" + curriculumSlug(section.topics[idx + 1]));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [section, topicId, navigate, settings?.keyboardShortcuts]);

  if (!section) return <Missing />;

  const Icon = section.icon;
  const url = "/courses/section/" + section.id;

  if (topicId) {
    const topicIndex = section.topics.findIndex(
      (name) => curriculumSlug(name) === topicId,
    );
    if (topicIndex === -1) return <Missing />;
    const topic = section.topics[topicIndex];
    const parentGroup = section.groups.find((g) => g.topics.includes(topic));
    const prevTopic = topicIndex > 0 ? section.topics[topicIndex - 1] : null;
    const nextTopic =
      topicIndex < section.topics.length - 1
        ? section.topics[topicIndex + 1]
        : null;

    const isTypingSkill = topicId === "english-typing";
    const notePdf = getStudyNotePdf(curriculumSlug(topic), section.id);
    const viewerActive = !isTypingSkill && ((showNotes && Boolean(notePdf)) || showVideo);

    return (
      <div className="skill-detail-page" data-accent={section.accent}>
        <nav className="skill-breadcrumb" aria-label="Breadcrumb">
          <Link to="/courses">All courses</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to={url}>{section.title}</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span>{topic}</span>
        </nav>

        <header className="section-hero skill-hero" data-accent={section.accent}>
          <div className="section-hero-main">
            <span className="section-hero-icon">
              <Icon size={26} aria-hidden="true" />
            </span>
            <div className="section-hero-copy">
              <div className="section-hero-tags">
                <span className="hero-tag-pill">
                  SKILL {String(topicIndex + 1).padStart(2, "0")} OF{" "}
                  {String(section.topics.length).padStart(2, "0")}
                </span>
                {parentGroup?.title && (
                  <span className="hero-tag-muted">{parentGroup.title}</span>
                )}
                <span className="hero-tag-muted">
                  {isTypingSkill ? "LIVE WPM · ACCURACY · CUSTOM TIMER" : section.level}
                </span>
              </div>
              <h1>{topic}</h1>
              <p>
                {isTypingSkill
                  ? "Practice Monkeytype-style English typing speed with live WPM, Raw WPM, Accuracy, Consistency chart, and custom duration settings."
                  : (
                    <>
                      Part of the <strong>{section.title}</strong> curriculum track.
                      Work through core concepts, guided examples, and hands-on
                      exercises at your own pace.
                    </>
                  )}
              </p>
            </div>
          </div>
          {viewerActive && (
            <div className="skill-hero-actions is-docked">
              <button
                type="button"
                className="secondary"
                onClick={closeViewer}
              >
                <ArrowLeft size={15} /> Back to options
              </button>
              {notePdf ? (
                <button
                  type="button"
                  className={
                    showNotes
                      ? "primary notes-open-btn is-open"
                      : "secondary notes-open-btn"
                  }
                  onClick={() => (showNotes ? closeViewer() : openNotesPanel())}
                >
                  <NotebookPen size={15} />{" "}
                  {showNotes
                    ? "Hide study notes (PDF)"
                    : "Study notes (PDF)"}
                </button>
              ) : (
                <Link className="secondary" to="/notes">
                  <NotebookPen size={15} /> Study notes
                </Link>
              )}
              <button
                type="button"
                className={
                  showVideo
                    ? "primary video-lecture-btn is-open"
                    : "secondary video-lecture-btn"
                }
                onClick={() => (showVideo ? closeViewer() : openVideoPanel())}
              >
                <PlayCircle size={15} />{" "}
                {showVideo ? "Hide video lecture" : "Video lecture"}
              </button>
              <Link
                className="secondary"
                to={`/quizzes?section=${section.id}&skill=${curriculumSlug(topic)}`}
              >
                <ListChecks size={15} /> Practice Quiz (100 Qs)
              </Link>
              <Link
                className="secondary"
                to={`/notes?new=${encodeURIComponent(topic)}`}
              >
                <FilePlus2 size={15} /> Create own notes
              </Link>
            </div>
          )}
        </header>

        {!isTypingSkill && showNotes && notePdf && (
          <SkillStudyNotes
            notePdf={notePdf}
            accent={section.accent}
            onClose={closeViewer}
          />
        )}

        {!isTypingSkill && showVideo && (
          <SkillVideoLecture
            sectionId={section.id}
            sectionTitle={section.title}
            skillSlug={curriculumSlug(topic)}
            skillName={topic}
            accent={section.accent}
            onClose={closeViewer}
          />
        )}

        {isTypingSkill ? (
          <TypingStudio />
        ) : (
          (() => {
            const slug = curriculumSlug(topic);
            const concepts = getSkillConcepts(
              slug,
              topic,
              section.title,
              section.id,
            );
            const videoEntry = DEFAULT_SKILL_VIDEOS[slug];
            const videoReady = videoEntry && videoEntry.type !== "unavailable";
            const videoLabel =
              videoEntry?.type === "youtube-playlist"
                ? "Hindi Playlist Ready"
                : videoEntry?.type === "youtube-series"
                  ? `${videoEntry.videos?.length || 2}-Part Hindi Series`
                  : videoEntry?.type === "youtube"
                    ? "Hindi Full Lecture"
                    : "Use PDF Notes & Quiz";
            const savedQuiz = loadSkillQuizRecord(`${section.id}::${slug}`);
            const answeredCount = savedQuiz?.completedCount || 0;
            const earnedCert = getEarnedCertificateForSkill(
              section,
              slug,
              topic,
            );

            return (
              <>
                {!viewerActive && (
                <div className="skill-modules-grid">
                  <button
                    type="button"
                    className="skill-module-card is-interactive"
                    onClick={() => {
                      if (!notePdf) {
                        navigate("/notes");
                        return;
                      }
                      openNotesPanel();
                    }}
                  >
                    <span className="module-icon">
                      <FileText size={16} aria-hidden="true" />
                    </span>
                    <h3>1. Study Notes (PDF)</h3>
                    <p>
                      8 structured chapters &amp; examples for{" "}
                      <strong>{topic}</strong>.
                    </p>
                    <span className="module-status">
                      {notePdf
                        ? `Course ${notePdf.number} PDF · Open`
                        : "Open personal notes"}{" "}
                      <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    className="skill-module-card is-interactive"
                    onClick={openVideoPanel}
                  >
                    <span className="module-icon">
                      <PlayCircle size={16} aria-hidden="true" />
                    </span>
                    <h3>2. Hindi Video</h3>
                    <p>
                      Curated Hindi lecture with watch tracking for{" "}
                      <strong>{topic}</strong>.
                    </p>
                    <span className="module-status">
                      {videoReady ? `${videoLabel} · Watch` : "Open video"}{" "}
                      <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </button>

                  <Link
                    to={`/quizzes?section=${section.id}&skill=${slug}`}
                    className="skill-module-card is-interactive"
                  >
                    <span className="module-icon">
                      <Trophy size={16} aria-hidden="true" />
                    </span>
                    <h3>3. 100-Q Skill Quiz</h3>
                    <p>
                      65 MCQs + 35 subjective drills aligned to{" "}
                      <strong>{topic}</strong>.
                    </p>
                    <span className="module-status">
                      {earnedCert
                        ? "Certified · Review"
                        : answeredCount > 0
                          ? `${answeredCount}/100 done · Continue`
                          : `Pass ${QUIZ_PASS_PERCENT}%+ for Cert`}{" "}
                      <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </Link>

                  <Link
                    to={`/notes?new=${encodeURIComponent(topic)}`}
                    className="skill-module-card is-interactive"
                  >
                    <span className="module-icon">
                      <FilePlus2 size={16} aria-hidden="true" />
                    </span>
                    <h3>4. Create Own Notes</h3>
                    <p>
                      Auto-create a personal note titled{" "}
                      <strong>{topic}</strong> in Notebook.
                    </p>
                    <span className="module-status">
                      Create note <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </Link>
                </div>
                )}

                {concepts.length > 0 && (
                  <section
                    className="skill-concepts-section"
                    aria-label={`Key concepts in ${topic}`}
                  >
                    <div className="skill-concepts-head">
                      <div>
                        <span className="eyebrow">
                          <span className="dash" />
                          CORE SYLLABUS
                        </span>
                        <h2>What you&apos;ll master in {topic}</h2>
                      </div>
                      <span className="group-count-pill">
                        {concepts.length} key concepts
                      </span>
                    </div>

                    <div className="skill-concepts-grid">
                      {concepts.map((c, idx) => (
                        <article className="skill-concept-card" key={c.title}>
                          <div className="skill-concept-top">
                            <span className="skill-concept-num">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <h3>{c.title}</h3>
                          </div>
                          <p>
                            {c.summary.charAt(0).toUpperCase() +
                              c.summary.slice(1)}
                            .
                          </p>
                          {c.snippet && (
                            <code className="skill-concept-code">
                              {c.snippet}
                            </code>
                          )}
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </>
            );
          })()
        )}

        <nav className="skill-pager" aria-label="Navigate skills">
          {prevTopic ? (
            <Link
              className="pager-card"
              to={url + "/" + curriculumSlug(prevTopic)}
            >
              <small>
                <ArrowLeft size={13} aria-hidden="true" /> Previous skill
              </small>
              <strong>{prevTopic}</strong>
            </Link>
          ) : (
            <Link className="pager-card" to={url}>
              <small>
                <ArrowLeft size={13} aria-hidden="true" /> Back to roadmap
              </small>
              <strong>{section.title}</strong>
            </Link>
          )}

          {nextTopic ? (
            <Link
              className="pager-card pager-next"
              to={url + "/" + curriculumSlug(nextTopic)}
            >
              <small>
                Next skill <ArrowRight size={13} aria-hidden="true" />
              </small>
              <strong>{nextTopic}</strong>
            </Link>
          ) : (
            <Link className="pager-card pager-next" to="/courses">
              <small>
                Track complete <ArrowRight size={13} aria-hidden="true" />
              </small>
              <strong>View all courses</strong>
            </Link>
          )}
        </nav>
      </div>
    );
  }

  const filterTerm = skillFilter.trim().toLowerCase();
  let runningStep = 0;
  const groupsWithSteps = section.groups.map((group) => {
    const items = group.topics.map((name) => {
      runningStep += 1;
      return { name, step: runningStep };
    });
    return {
      ...group,
      items: filterTerm
        ? items.filter((item) => item.name.toLowerCase().includes(filterTerm))
        : items,
    };
  });
  const visibleSkills = groupsWithSteps.flatMap((g) => g.items);
  const visibleCount = visibleSkills.length;
  const activeSkillName =
    filterTerm && visibleSkills.length
      ? visibleSkills[Math.min(skillCursor, visibleSkills.length - 1)]?.name
      : null;

  return (
    <div className="section-detail-page" data-accent={section.accent}>
      <Link className="back" to="/courses">
        <ChevronLeft size={16} />
        View all courses
      </Link>

      <header className="section-hero" data-accent={section.accent}>
        <div className="section-hero-main">
          <span className="section-hero-icon">
            <Icon size={28} aria-hidden="true" />
          </span>
          <div className="section-hero-copy">
            <div className="section-hero-tags">
              <span className="hero-tag-pill">SECTION {section.number}</span>
              <span className="hero-tag-muted">{section.category}</span>
              <span className="hero-tag-muted">{section.level}</span>
            </div>
            <h1>{section.title}</h1>
            <p>{section.tagline}</p>
          </div>
        </div>

        <div className="section-hero-bar">
          <div className="section-hero-metrics">
            <span>
              <strong>{section.topics.length}</strong> Structured skills
            </span>
            {section.groups.length > 1 && (
              <span>
                <strong>{section.groups.length}</strong> Skill tracks
              </span>
            )}
            <span>Self-paced · Free certificate</span>
          </div>

          <label className="search section-skill-search">
            <Search size={16} />
            <input
              aria-label={`Filter skills in ${section.title}`}
              placeholder={`Filter ${section.topics.length} skills (Enter to open)`}
              value={skillFilter}
              onChange={(e) => {
                setSkillFilter(e.target.value);
                setSkillCursor(0);
              }}
              onKeyDown={(e) => {
                if (!visibleSkills.length) return;
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setSkillCursor((i) => (i + 1) % visibleSkills.length);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setSkillCursor(
                    (i) => (i - 1 + visibleSkills.length) % visibleSkills.length,
                  );
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  const target =
                    visibleSkills[Math.min(skillCursor, visibleSkills.length - 1)];
                  if (target) navigate(url + "/" + curriculumSlug(target.name));
                }
              }}
            />
          </label>
        </div>
      </header>

      {groupsWithSteps.map((group, groupIndex) =>
        group.items.length ? (
          <section
            className="topic-group"
            key={group.title || section.id}
            aria-label={group.title || "Skills roadmap"}
          >
            <div className="topic-group-head">
              <div className="topic-group-title">
                {group.title ? (
                  <>
                    <span className="track-index">
                      TRACK {String(groupIndex + 1).padStart(2, "0")}
                    </span>
                    <h2>{group.title}</h2>
                  </>
                ) : (
                  <>
                    <span className="track-index">SKILL ROADMAP</span>
                    <h2>Core skills in {section.title}</h2>
                  </>
                )}
              </div>
              <span className="group-count-pill">
                {group.items.length}{" "}
                {group.items.length === 1 ? "skill" : "skills"}
              </span>
            </div>

            <ul className="topic-grid">
              {group.items.map(({ name, step }) => (
                <li key={name}>
                  <Link
                    className={
                      activeSkillName === name
                        ? "topic-link is-search-match"
                        : "topic-link"
                    }
                    to={url + "/" + curriculumSlug(name)}
                  >
                    <div className="topic-row-main">
                      <div className="topic-row-left">
                        <span className="skill-step-badge">
                          {String(step).padStart(2, "0")}
                        </span>
                        <strong className="topic-link-title">{name}</strong>
                        <span className="skill-tag-mini">
                          {group.title
                            ? group.title.replace(" Development", "")
                            : "Skill Module"}
                        </span>
                      </div>
                      <div className="topic-row-right">
                        <span className="topic-quick-meta">
                          {curriculumSlug(name) === "english-typing"
                            ? "Live Typing · 60+ WPM Cert"
                            : "Guide · 100 Qs"}
                        </span>
                        <span className="topic-arrow-circle" aria-hidden="true">
                          <ChevronRight size={15} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null,
      )}

      {visibleCount === 0 && (
        <div className="panel empty-filter">
          <Search size={22} className="accent" />
          <h3>No skills match "{skillFilter}"</h3>
          <p>Clear your filter to view all {section.topics.length} skills.</p>
          <button
            type="button"
            className="secondary"
            onClick={() => setSkillFilter("")}
          >
            Show all skills
          </button>
        </div>
      )}

      <section className="features-bento" aria-label="Included learning features">
        <div className="features-bento-head">
          <div>
            <div className="eyebrow">
              <span className="dash" />
              TRACK FEATURES
            </div>
            <h2>Included across every skill module</h2>
          </div>
          <span className="group-count-pill">
            {commonFeatures.length} features
          </span>
        </div>
        <ul className="features-bento-grid">
          {commonFeatures.map((feature) => (
            <li key={feature} className="feature-bento-item">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const QUICK_START_SKILLS = [
  ["Python", "/courses/section/programming-languages/python"],
  ["React.js", "/courses/section/web-development/react-js"],
  ["SQL", "/courses/section/database-management/sql"],
  ["DSA Arrays", "/courses/section/data-structures-and-algorithms/arrays-and-strings"],
  ["Figma", "/courses/section/ui-ux-and-graphic-design/figma"],
  ["AWS", "/courses/section/cloud-computing-and-devops/aws"],
  ["Docker", "/courses/section/cloud-computing-and-devops/docker"],
  ["Ethical Hacking", "/courses/section/cybersecurity-and-ethical-hacking/ethical-hacking-fundamentals"],
  ["Machine Learning", "/courses/section/artificial-intelligence-and-machine-learning/machine-learning"],
  ["System Design", "/courses/section/software-engineering/system-design"],
  ["Digital Marketing", "/courses/section/digital-marketing/digital-marketing-fundamentals"],
  ["Spoken English", "/courses/section/career-and-professional-development/spoken-english"],
  ["English Typing", "/courses/section/computer-fundamentals/english-typing"],
];

function HeroStudioPreview() {
  const [tab, setTab] = useState("video");
  const [quizPick, setQuizPick] = useState(null);

  const sampleOptions = [
    "Automatically closes the file even if an error happens",
    "Deletes the file right after reading",
    "Uploads the file to the cloud automatically",
  ];

  return (
    <div className="hero-studio" aria-label="Interactive EduPath workspace preview">
      <div className="hero-studio-head">
        <div className="hero-studio-tabs" role="tablist" aria-label="Preview study mode">
          {[
            ["video", PlayCircle, "Hindi Video"],
            ["pdf", FileText, "Study PDF"],
            ["quiz", ListChecks, "100-Q Quiz"],
          ].map(([id, Icon, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? "hero-studio-tab is-active" : "hero-studio-tab"}
              onClick={() => setTab(id)}
            >
              <Icon size={13} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
        <span className="hero-studio-live">
          <i aria-hidden="true" /> Ready
        </span>
      </div>

      <div className="hero-studio-body">
        {tab === "video" && (
          <div className="hero-preview-pane">
            <div className="hero-preview-meta">
              <span className="hero-preview-tag">WEB DEVELOPMENT · HINDI</span>
              <span className="hero-preview-pill">Inline Player</span>
            </div>
            <h3>React.js Complete Hindi Course</h3>
            <p>
              Watch verified Hindi playlists &amp; full courses right inside each
              skill with automatic resume progress.
            </p>
            <div className="hero-video-mock">
              <div className="hero-video-row is-done">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>01 · Components, JSX &amp; Props</span>
                <small>18:40</small>
              </div>
              <div className="hero-video-row is-now">
                <PlayCircle size={14} aria-hidden="true" />
                <span>02 · State, Hooks &amp; Effects</span>
                <small>Playing</small>
              </div>
              <div className="hero-video-row">
                <Compass size={14} aria-hidden="true" />
                <span>03 · Routing &amp; API Integration</span>
                <small>24:15</small>
              </div>
            </div>
            <Link
              className="hero-preview-cta"
              to="/courses/section/web-development/react-js?video=1"
            >
              Open React.js Hindi lecture <ArrowRight size={14} />
            </Link>
          </div>
        )}

        {tab === "pdf" && (
          <div className="hero-preview-pane">
            <div className="hero-preview-meta">
              <span className="hero-preview-tag">216 BUILT-IN PDFS</span>
              <span className="hero-preview-pill">8 Chapters</span>
            </div>
            <h3>EduPath Study Notes (PDF)</h3>
            <p>
              Basic-to-advanced chapters, diagrams, quick checks, and capstone
              projects — readable inline or downloadable free.
            </p>
            <div className="hero-pdf-sheet">
              <div className="hero-pdf-line">
                <span>Ch 01–03</span>
                <strong>Core Foundations &amp; Visual Mental Models</strong>
              </div>
              <div className="hero-pdf-line">
                <span>Ch 04–06</span>
                <strong>Hands-On Patterns &amp; Worked Examples</strong>
              </div>
              <div className="hero-pdf-line">
                <span>Ch 07–08</span>
                <strong>Quick Checks, Production QA &amp; Capstone</strong>
              </div>
            </div>
            <Link
              className="hero-preview-cta"
              to="/courses/section/ui-ux-and-graphic-design/figma?notes=1"
            >
              Preview Figma Study PDF <ArrowRight size={14} />
            </Link>
          </div>
        )}

        {tab === "quiz" && (
          <div className="hero-preview-pane">
            <div className="hero-preview-meta">
              <span className="hero-preview-tag">TRY A QUICK CHECK · PYTHON</span>
              <span className="hero-preview-pill">65 MCQ + 35 Subj</span>
            </div>
            <h3 className="hero-quiz-q">
              What does <code>with open(...)</code> guarantee in Python?
            </h3>
            <div className="hero-quiz-opts">
              {sampleOptions.map((opt, idx) => {
                const picked = quizPick === idx;
                const isCorrect = idx === 0;
                const cls =
                  quizPick === null
                    ? "hero-quiz-opt"
                    : isCorrect
                      ? "hero-quiz-opt is-correct"
                      : picked
                        ? "hero-quiz-opt is-wrong"
                        : "hero-quiz-opt";
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    onClick={() => setQuizPick(idx)}
                  >
                    <span className="hero-quiz-key">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            <div className="hero-quiz-foot">
              {quizPick !== null ? (
                <span className={quizPick === 0 ? "hero-quiz-msg is-ok" : "hero-quiz-msg"}>
                  {quizPick === 0
                    ? "Correct! Straight from the Python Study PDF."
                    : "Hint: Option A ensures automatic file cleanup."}
                </span>
              ) : (
                <span className="hero-quiz-msg">Tap an option to test live</span>
              )}
              <Link
                className="hero-preview-cta"
                to="/quizzes?section=programming-languages&skill=python"
              >
                Full 100-Q Quiz <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="hero-studio-foot">
        <div className="hero-studio-cert">
          <img src={edupathLogo} alt="" aria-hidden="true" />
          <span>Pass 60%+ to unlock a free QR-verified certificate</span>
        </div>
        <Link to="/certificates" className="hero-studio-cert-link">
          Certificates <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  );
}

export function Home() {
  const { user } = useSession();
  const totalSkills = curriculum.reduce((sum, s) => sum + s.topics.length, 0);
  const videoSummary = getVideoProgressSummary();
  const quizSummary = getQuizProgressSummary(user.certificates);

  const resumeItem = quizSummary.latestSkill
    ? {
        label: "CONTINUE QUIZ",
        title: quizSummary.latestSkill.skillName,
        sub: `${quizSummary.latestSkill.sectionTitle} · ${quizSummary.latestSkill.completedCount || 0}/100 answered`,
        percent: quizSummary.latestSkill.progressPercent || 0,
        to: `/quizzes?section=${quizSummary.latestSkill.sectionId}&skill=${quizSummary.latestSkill.skillSlug}`,
      }
    : videoSummary.latestVideo
      ? {
          label: "RESUME LECTURE",
          title: videoSummary.latestVideo.skillName,
          sub: `${videoSummary.latestVideo.sectionTitle} · ${videoSummary.latestVideo.percent}% watched`,
          percent: videoSummary.latestVideo.percent || 0,
          to: `/courses/section/${videoSummary.latestVideo.sectionId}/${videoSummary.latestVideo.skillSlug}?video=1`,
        }
      : null;

  return (
    <div className="home-minimal">
      <section className="hero hero-split">
        <div className="hero-copy">
          <span className="hero-kicker">
            <i /> FREE OPEN LIBRARY · ZERO LOGIN
          </span>
          <h1>
            Learn real skills.
            <br />
            <em>At your pace.</em>
          </h1>
          <p>
            16 career tracks with Hindi video courses, 216 structured PDF study
            notes, 21,600 practice questions, and free QR-verified certificates.
          </p>
          <div className="actions">
            <Link className="primary" to="/courses">
              Explore all 16 tracks <ArrowRight size={17} />
            </Link>
            <Link className="secondary" to="/dashboard">
              My dashboard <ArrowUpRight size={16} />
            </Link>
            <Link
              className="hero-ghost-link"
              to="/courses/section/computer-fundamentals/english-typing"
            >
              <Keyboard size={15} /> Typing Studio
            </Link>
          </div>
        </div>

        <HeroStudioPreview />
      </section>

      {/* Calm Minimalistic Library Metrics Strip */}
      <section className="home-metrics-bar" aria-label="Library overview">
        <div className="home-metric">
          <strong>{curriculum.length}</strong>
          <span>Career Tracks</span>
        </div>
        <div className="home-metric">
          <strong>{totalSkills}</strong>
          <span>Structured Skills</span>
        </div>
        <div className="home-metric">
          <strong>216</strong>
          <span>Study Notes PDFs</span>
        </div>
        <div className="home-metric">
          <strong>21,600+</strong>
          <span>Quiz Questions</span>
        </div>
        <div className="home-metric">
          <strong>Free</strong>
          <span>No Login Required</span>
        </div>
      </section>

      {/* Smart Resume Banner (when learner has started anything) */}
      {resumeItem && (
        <Link className="home-resume-bar" to={resumeItem.to}>
          <div className="home-resume-left">
            <span className="home-resume-tag">
              <PlayCircle size={13} aria-hidden="true" />
              {resumeItem.label}
            </span>
            <strong>{resumeItem.title}</strong>
            <span className="home-resume-sub">{resumeItem.sub}</span>
          </div>
          <div className="home-resume-right">
            <div className="home-resume-track" aria-hidden="true">
              <div style={{ width: `${resumeItem.percent}%` }} />
            </div>
            <span className="home-resume-cta">
              Resume <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      )}

      {/* Quick-Start Popular Skills Rail */}
      <section className="home-quickstart" aria-label="Popular skills quick start">
        <span className="home-quickstart-label">QUICK START</span>
        <div className="home-quickstart-pills">
          {QUICK_START_SKILLS.map(([name, to]) => (
            <Link key={to} to={to} className="home-quickstart-pill">
              {name}
            </Link>
          ))}
        </div>
      </section>

      <Catalog home />

      {/* Minimal 4-Step Learning Loop */}
      <section className="home-workflow" aria-label="How EduPath works">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="dash" />
              SIMPLE LEARNING FLOW
            </div>
            <h2>One focused workspace per skill</h2>
            <p className="section-sub">
              Everything you need to go from zero to job-ready — zero
              distractions, zero paywalls, zero sign-up forms.
            </p>
          </div>
        </div>
        <div className="home-workflow-grid">
          {[
            [
              "01",
              PlayCircle,
              "Watch in Hindi",
              "Curated Hindi YouTube playlists and full courses play inline with automatic watch tracking.",
            ],
            [
              "02",
              FileText,
              "Read Study PDF",
              "Open or download structured 8-chapter EduPath Study Notes PDFs right inside every skill.",
            ],
            [
              "03",
              ListChecks,
              "Practice 100 Qs",
              "Test yourself with 65 Objective MCQs and 35 Subjective drills aligned to the PDF & video.",
            ],
            [
              "04",
              Award,
              "Claim Certificate",
              "Score 60%+ (or 60+ WPM typing) to unlock an instant print-ready certificate with QR verification.",
            ],
          ].map(([step, Icon, title, desc]) => (
            <article className="home-step-card" key={step}>
              <div className="home-step-top">
                <span className="home-step-num">{step}</span>
                <span className="home-step-icon">
                  <Icon size={17} aria-hidden="true" />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Built-in Learning Tools Bento */}
      <section className="home-tools" aria-label="Built-in learning tools">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="dash" />
              STUDY TOOLS
            </div>
            <h2>Built-in tools ready right now</h2>
          </div>
          <Link className="text-link" to="/dashboard">
            Open dashboard <ArrowRight size={16} />
          </Link>
        </div>

        <div className="home-tools-grid">
          <Link
            className="home-tool-card"
            to="/courses/section/computer-fundamentals/english-typing"
          >
            <span className="home-tool-icon">
              <Keyboard size={19} aria-hidden="true" />
            </span>
            <h3>English Typing Studio</h3>
            <p>
              Monkeytype-style live WPM speed test with accuracy curve, custom
              timers, and an official 60+ WPM certificate.
            </p>
            <span className="home-tool-link">
              Start typing test <ArrowRight size={14} />
            </span>
          </Link>

          <Link className="home-tool-card" to="/quizzes">
            <span className="home-tool-icon">
              <ListChecks size={19} aria-hidden="true" />
            </span>
            <h3>21,600-Q Quiz Arena</h3>
            <p>
              Filter Easy, Moderate, or Hard questions across all 16 sections —
              every skill synced with its Study Notes PDF.
            </p>
            <span className="home-tool-link">
              Practice quizzes <ArrowRight size={14} />
            </span>
          </Link>

          <Link className="home-tool-card" to="/notes">
            <span className="home-tool-icon">
              <NotebookPen size={19} aria-hidden="true" />
            </span>
            <h3>Personal Study Notebook</h3>
            <p>
              Capture summaries, formulas, and revision snippets saved locally
              on your device with instant keyboard search.
            </p>
            <span className="home-tool-link">
              Open notebook <ArrowRight size={14} />
            </span>
          </Link>

          <Link className="home-tool-card" to="/certificates">
            <span className="home-tool-icon">
              <GraduationCap size={19} aria-hidden="true" />
            </span>
            <h3>Verified Certificates</h3>
            <p>
              Customize your certificate name anytime, print crisp PDFs, and
              verify credentials publicly via QR code.
            </p>
            <span className="home-tool-link">
              View certificates <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
export function PageTitle({ label, title, children }) {
  return (
    <div className="page-title">
      <div className="eyebrow">
        <span className="dash" />
        {label}
      </div>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
export function Missing() {
  return (
    <div className="panel">
      <h1>Page not found</h1>
      <Link className="text-link" to="/">
        Return home <ArrowRight size={16} />
      </Link>
    </div>
  );
}
function formatWatchTime(totalSec) {
  const s = Math.max(0, Math.round(totalSec || 0));
  if (s < 60) return `${s}s`;
  const mins = Math.floor(s / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remM = mins % 60;
  return remM ? `${hrs}h ${remM}m` : `${hrs}h`;
}

export function Dashboard() {
  const { user, settings } = useSession();
  const [, setSyncTick] = useState(0);

  // Live refresh Dashboard whenever Video, Quiz, Certificate, or Typing progress updates
  useEffect(() => {
    const refreshDash = () => setSyncTick((t) => t + 1);
    window.addEventListener("edupath-progress-updated", refreshDash);
    window.addEventListener("storage", refreshDash);
    return () => {
      window.removeEventListener("edupath-progress-updated", refreshDash);
      window.removeEventListener("storage", refreshDash);
    };
  }, []);

  const videoSummary = getVideoProgressSummary();
  const quizSummary = getQuizProgressSummary(user.certificates);
  const typingStats = readTypingStats();
  const typingCert = getSavedTypingCertificate();

  // Combined study score from Section 1 (Videos) + Section 2 (Practice Quizzes)
  const videoPct = videoSummary.avgCompletion;
  const quizTestPct = quizSummary.overallProgressPercent || 0;

  const activePillars = [
    videoSummary.skillsWatched > 0 ? videoPct : null,
    quizSummary.skillsPracticed > 0 ? quizTestPct : null,
  ].filter((v) => v !== null);
  const overallStudyPercent = activePillars.length
    ? Math.round(
        activePillars.reduce((s, v) => s + v, 0) / activePillars.length,
      )
    : 0;

  const ringRadius = 46;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (overallStudyPercent / 100) * ringCirc;

  const focusSection = settings?.focusTrackId
    ? curriculum.find((s) => s.id === settings.focusTrackId) || null
    : null;
  const greetingName = user.name ? user.name.split(" ")[0] : "";
  const resumeHref = quizSummary.latestSkill
    ? `/quizzes?section=${quizSummary.latestSkill.sectionId}&skill=${quizSummary.latestSkill.skillSlug}`
    : videoSummary.latestVideo
      ? `/courses/section/${videoSummary.latestVideo.sectionId}/${videoSummary.latestVideo.skillSlug}?video=1`
      : focusSection
        ? `/courses/section/${focusSection.id}`
        : "/courses/section/computer-fundamentals/basic-computer-knowledge?video=1";

  const typingTargetWpm = Math.max(20, Number(settings?.typingTargetWpm) || 60);
  const typingGoalPct = Math.min(
    100,
    Math.round(((typingStats.bestWpm || 0) / typingTargetWpm) * 100),
  );

  return (
    <div className="dash-page">
      {/* Clean Header */}
      <div className="dash-header">
        <div>
          <span className="eyebrow">
            <span className="dash" />
            STUDY DASHBOARD
          </span>
          <h1>
            {greetingName ? `Welcome back, ${greetingName}` : "Your Dashboard"}
          </h1>
          <p className="dash-sub">
            Your progress updates live across Video Lectures, Practice Quizzes
            &amp; Certificates, and English Typing.
          </p>
        </div>
        <Link className="primary dash-cta" to={resumeHref}>
          <PlayCircle size={16} />
          {quizSummary.latestSkill
            ? `Continue ${quizSummary.latestSkill.skillName}`
            : videoSummary.latestVideo
              ? `Resume ${videoSummary.latestVideo.skillName}`
              : focusSection
                ? `Explore ${focusSection.title}`
                : "Start Learning"}
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* Top Overview: 3 Pillar Cards + Overall Study Progress Ring */}
      <div className="dash-overview-grid">
        <div className="dash-pillar-summary-grid">
          <div className="panel dash-metric-card">
            <span className="dash-metric-icon">
              <PlayCircle size={18} />
            </span>
            <strong>{videoSummary.avgCompletion}%</strong>
            <span className="dash-metric-label">Video Progress</span>
            <small>
              {videoSummary.videosCompleted} completed ·{" "}
              {videoSummary.skillsWatched} started ·{" "}
              {formatWatchTime(videoSummary.totalWatchSeconds)}
            </small>
          </div>

          <div className="panel dash-metric-card">
            <span className="dash-metric-icon">
              <ListChecks size={18} />
            </span>
            <strong>{quizSummary.totalAttempted}</strong>
            <span className="dash-metric-label">Quiz Questions</span>
            <small>
              {quizSummary.overallAccuracy}% accuracy ·{" "}
              {quizSummary.skillsPracticed} skills
            </small>
          </div>

          <div className="panel dash-metric-card">
            <span className="dash-metric-icon">
              <Award size={18} />
            </span>
            <strong>{quizSummary.earnedCertificates}</strong>
            <span className="dash-metric-label">Certificates Earned</span>
            <small>
              Unlocked from 100-Q quizzes ({QUIZ_PASS_PERCENT}%+ pass)
            </small>
          </div>

          <div className="panel dash-metric-card">
            <span className="dash-metric-icon">
              <Keyboard size={18} />
            </span>
            <strong>{typingStats.bestWpm} WPM</strong>
            <span className="dash-metric-label">English Typing Best</span>
            <small>
              {typingStats.avgAccuracy}% acc · {typingStats.testsCompleted}{" "}
              tests
            </small>
          </div>
        </div>

        <div className="panel dash-ring-card">
          <div className="dash-ring-head">
            <span className="eyebrow">OVERALL PROGRESS</span>
            <small>Goal: {settings?.dailyGoalMinutes || 30}m / day</small>
          </div>
          <div className="dash-ring-body">
            <div className="dash-ring-visual" aria-hidden="true">
              <svg viewBox="0 0 112 112">
                <circle
                  className="dash-ring-track"
                  cx="56"
                  cy="56"
                  r={ringRadius}
                />
                <circle
                  className="dash-ring-fill"
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <div className="dash-ring-center">
                <strong>{overallStudyPercent}%</strong>
                <span>Studied</span>
              </div>
            </div>

            <div className="dash-ring-breakdown">
              <div className="dash-mini-stat">
                <span>Video Progress</span>
                <strong>{videoPct}%</strong>
              </div>
              <div className="dash-mini-stat">
                <span>Practice Quiz Progress</span>
                <strong>{quizTestPct}%</strong>
              </div>
              <div className="dash-mini-stat">
                <span>Typing Goal ({typingTargetWpm} WPM)</span>
                <strong>{typingGoalPct}%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== SECTION 1: VIDEO LECTURE PROGRESS ==================== */}
      <section className="dash-section dash-pillar-block">
        <div className="dash-section-head">
          <div>
            <span className="dash-pillar-tag">SECTION 01 · VIDEO LECTURES</span>
            <h2>Video Lecture Progress</h2>
            <p>
              Tracks how many video lectures and guided chapters you have
              watched across skills.
            </p>
          </div>
          <Link
            className="text-link"
            to="/courses/section/computer-fundamentals"
          >
            Browse Video Lectures <ArrowRight size={15} />
          </Link>
        </div>

        {videoSummary.records.length > 0 ? (
          <div className="dash-progress-list">
            {videoSummary.records.map((rec) => (
              <Link
                key={rec.skillKey}
                className="dash-progress-row"
                to={`/courses/section/${rec.sectionId}/${rec.skillSlug}?video=1`}
                data-accent={rec.sectionAccent || "lime"}
              >
                <div className="dash-row-info">
                  <div className="dash-row-title-line">
                    <strong>{rec.skillName}</strong>
                    <span className="level-pill">{rec.sectionTitle}</span>
                    {rec.completed || rec.percent >= 100 ? (
                      <span className="passed-pill">
                        <Check size={12} /> Completed 100%
                      </span>
                    ) : (
                      <span className="level-pill">In Progress</span>
                    )}
                  </div>
                  <div className="dash-row-meta">
                    <span>
                      Watched:{" "}
                      <strong>
                        {formatClock(rec.watchedSeconds)}
                        {rec.durationSeconds > 0
                          ? ` / ${formatClock(rec.durationSeconds)}`
                          : ""}
                      </strong>
                    </span>
                    <span>
                      Video watched: <strong>{rec.percent}%</strong>
                    </span>
                  </div>
                </div>

                <div className="dash-row-bar-wrap">
                  <div className="dash-row-bar-labels">
                    <span>Video completion</span>
                    <strong>{rec.percent}%</strong>
                  </div>
                  <div className="dash-bar-track">
                    <div
                      className="dash-bar-fill"
                      style={{ width: `${rec.percent}%` }}
                    />
                  </div>
                </div>

                <span className="section-open-pill">
                  {rec.percent >= 100 ? "Rewatch" : "Resume"}{" "}
                  <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="panel dash-empty-card">
            <div className="dash-empty-copy">
              <PlayCircle size={24} className="accent" />
              <div>
                <h3>No video lectures watched yet</h3>
                <p>
                  Open any skill&apos;s Video Lecture and watch or mark it
                  completed — your video progress will automatically track here.
                </p>
              </div>
            </div>
            <div className="actions">
              <Link
                className="primary"
                to="/courses/section/computer-fundamentals/basic-computer-knowledge?video=1"
              >
                Basic Computer Video <ArrowRight size={15} />
              </Link>
              <Link
                className="secondary"
                to="/courses/section/computer-fundamentals/computer-hardware-and-software?video=1"
              >
                Hardware &amp; Software
              </Link>
              <Link
                className="secondary"
                to="/courses/section/computer-fundamentals/windows-operating-system?video=1"
              >
                Windows OS
              </Link>
              <Link
                className="secondary"
                to="/courses/section/computer-fundamentals/linux-operating-system?video=1"
              >
                Linux OS
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* ==================== SECTION 2: PRACTICE QUIZZES & CERTIFICATES ==================== */}
      <section className="dash-section dash-pillar-block">
        <div className="dash-section-head">
          <div>
            <span className="dash-pillar-tag">
              SECTION 02 · PRACTICE QUIZZES &amp; CERTIFICATES
            </span>
            <h2>Quiz &amp; Certificate Progress</h2>
            <p>
              Complete 100-question skill quizzes (65 Objective + 35 Subjective)
              with 60%+ accuracy to unlock your verified EduPath certificates.
            </p>
          </div>
          <div className="dash-head-links">
            <Link className="text-link" to="/quizzes">
              Practice Quizzes <ArrowRight size={14} />
            </Link>
            <Link className="text-link" to="/certificates">
              Certificates <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {quizSummary.records.length > 0 && (
          <div className="dash-sub-group">
            <small className="dash-sub-label">PRACTICE QUIZZES BY SKILL</small>
            <div className="dash-progress-list">
              {quizSummary.records.map((rec) => (
                <Link
                  key={rec.skillKey}
                  className="dash-progress-row"
                  to={`/quizzes?section=${rec.sectionId}&skill=${rec.skillSlug}`}
                  data-accent={rec.sectionAccent}
                >
                  <div className="dash-row-info">
                    <div className="dash-row-title-line">
                      <strong>{rec.skillName}</strong>
                      <span className="level-pill">{rec.sectionTitle}</span>
                      {rec.certificateEarned && (
                        <span className="passed-pill">
                          <Award size={12} /> Certified
                        </span>
                      )}
                    </div>
                    <div className="dash-row-meta">
                      <span>
                        Objective:{" "}
                        <strong>
                          {rec.objAttempted}/{rec.objTotal || 65}
                        </strong>
                      </span>
                      <span>
                        Subjective:{" "}
                        <strong>
                          {(rec.manAttemptedIds || []).length}/
                          {rec.manTotal || 35}
                        </strong>
                      </span>
                      <span>
                        Accuracy: <strong>{rec.accuracyPercent}%</strong>
                      </span>
                    </div>
                  </div>

                  <div className="dash-row-bar-wrap">
                    <div className="dash-row-bar-labels">
                      <span>
                        {rec.completedCount} / {rec.totalQuestions || 100} Qs
                      </span>
                      <strong>{rec.progressPercent}%</strong>
                    </div>
                    <div className="dash-bar-track">
                      <div
                        className="dash-bar-fill"
                        style={{ width: `${rec.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <span className="section-open-pill">
                    {rec.certificateEarned ? "Review" : "Resume"}{" "}
                    <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {quizSummary.earnedList.length > 0 && (
          <div className="dash-sub-group">
            <small className="dash-sub-label">
              UNLOCKED CERTIFICATES ({quizSummary.earnedList.length})
            </small>
            <div className="dash-progress-list">
              {quizSummary.earnedList.map((cert) => (
                <Link
                  key={cert.code || cert.certKey || cert.examId}
                  className="dash-progress-row"
                  to="/certificates"
                  data-accent="lime"
                >
                  <div className="dash-row-info">
                    <div className="dash-row-title-line">
                      <strong>{cert.title}</strong>
                      <span className="passed-pill">
                        <Award size={12} /> Certificate Unlocked
                      </span>
                    </div>
                    <div className="dash-row-meta">
                      <span>
                        Quiz Score: <strong>{cert.score || 100}%</strong>
                      </span>
                      <span>
                        ID: <strong>{cert.code}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="dash-row-bar-wrap">
                    <div className="dash-row-bar-labels">
                      <span>Verified score</span>
                      <strong>{cert.score || 100}%</strong>
                    </div>
                    <div className="dash-bar-track">
                      <div
                        className="dash-bar-fill"
                        style={{ width: `${cert.score || 100}%` }}
                      />
                    </div>
                  </div>

                  <span className="section-open-pill">
                    Certificate <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {quizSummary.records.length === 0 &&
          quizSummary.earnedList.length === 0 && (
            <div className="panel dash-empty-card">
              <div className="dash-empty-copy">
                <ListChecks size={24} className="accent" />
                <div>
                  <h3>No practice quiz attempts yet</h3>
                  <p>
                    Complete any 100-question Practice Quiz (65 Objective + 35
                    Subjective) with 60%+ — your progress and unlocked
                    certificates will appear here.
                  </p>
                </div>
              </div>
              <div className="actions">
                <Link
                  className="primary"
                  to="/quizzes?section=web-development&skill=html"
                >
                  Start Practice Quiz <ArrowRight size={15} />
                </Link>
                <Link className="secondary" to="/certificates">
                  Preview Certificates
                </Link>
                <Link className="secondary" to="/courses">
                  View all courses
                </Link>
              </div>
            </div>
          )}
      </section>

      {/* ==================== SECTION 3: ENGLISH TYPING PROGRESS ==================== */}
      <section className="dash-section dash-pillar-block">
        <div className="dash-section-head">
          <div>
            <span className="dash-pillar-tag">SECTION 03 · ENGLISH TYPING</span>
            <h2>English Typing Progress</h2>
            <p>
              Monitor your typing speed (WPM), accuracy, and recent timed runs.
            </p>
          </div>
          <Link
            className="text-link"
            to="/courses/section/computer-fundamentals/english-typing"
          >
            Open Typing Studio <ArrowRight size={15} />
          </Link>
        </div>

        <div className="panel dash-typing-card">
          <div className="dash-typing-kpis">
            <div className="dash-typing-kpi">
              <small>BEST SPEED</small>
              <strong>{typingStats.bestWpm} WPM</strong>
            </div>
            <div className="dash-typing-kpi">
              <small>AVG SPEED</small>
              <strong>{typingStats.avgWpm} WPM</strong>
            </div>
            <div className="dash-typing-kpi">
              <small>AVG ACCURACY</small>
              <strong>{typingStats.avgAccuracy}%</strong>
            </div>
            <div className="dash-typing-kpi">
              <small>TESTS TAKEN</small>
              <strong>{typingStats.testsCompleted}</strong>
            </div>
            <div className="dash-typing-kpi">
              <small>WORDS TYPED</small>
              <strong>{typingStats.totalWordsTyped}</strong>
            </div>
          </div>

          <div className="dash-typing-single-bar">
            <div className="dash-row-bar-labels">
              <span>
                English Typing Certification Benchmark ·{" "}
                <strong>{typingStats.bestWpm || 0} WPM</strong>
                {typingCert && (
                  <>
                    {" "}
                    ·{" "}
                    <Link
                      className="passed-pill"
                      to={typingCert.verifyPath || "/certificates"}
                    >
                      <ShieldCheck size={12} /> ACTIVE · {typingCert.code}
                    </Link>
                  </>
                )}
              </span>
              <strong>{typingGoalPct}% of 60 WPM certificate target</strong>
            </div>
            <div className="dash-bar-track">
              <div
                className="dash-bar-fill"
                style={{ width: `${typingGoalPct}%` }}
              />
            </div>
          </div>

          {typingStats.history?.length > 0 ? (
            <div className="dash-typing-recent">
              <small className="dash-typing-recent-title">
                RECENT ENGLISH TYPING TESTS
              </small>
              <div className="mt-history-list">
                {typingStats.history.slice(0, 5).map((run, idx) => (
                  <div className="mt-history-row" key={`${run.date}-${idx}`}>
                    <strong className="mt-hist-wpm">{run.wpm} WPM</strong>
                    <span>{run.accuracy}% acc</span>
                    <span>Raw {run.rawWpm}</span>
                    <span className="level-pill">
                      {run.mode === "words"
                        ? `${run.wordCount} words`
                        : run.mode === "passage"
                          ? "Passage"
                          : "Timed"}
                    </span>
                    <small>{formatDurationLabel(run.elapsedSec)}</small>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="dash-typing-empty">
              <span>
                No English typing test recorded yet — complete a timed or custom
                run to see your WPM and accuracy history here.
              </span>
              <Link
                className="primary"
                to="/courses/section/computer-fundamentals/english-typing"
              >
                <Keyboard size={15} /> Start English Typing{" "}
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Clean Quick Actions Footer Strip */}
      <div className="dash-quick-strip">
        <Link className="dash-quick-link" to="/courses">
          <BookOpen size={17} />
          <span>
            <strong>Course Library</strong>
            <small>16 structured sections</small>
          </span>
          <ArrowRight size={15} />
        </Link>
        <Link
          className="dash-quick-link"
          to="/courses/section/computer-fundamentals/english-typing"
        >
          <Keyboard size={17} />
          <span>
            <strong>English Typing</strong>
            <small>Live WPM &amp; custom timer</small>
          </span>
          <ArrowRight size={15} />
        </Link>
        <Link className="dash-quick-link" to="/quizzes">
          <ListChecks size={17} />
          <span>
            <strong>Practice Quizzes</strong>
            <small>100-Q quizzes &amp; certificates</small>
          </span>
          <ArrowRight size={15} />
        </Link>
        <Link className="dash-quick-link" to="/certificates">
          <Trophy size={17} />
          <span>
            <strong>Certificates</strong>
            <small>View earned &amp; preview gallery</small>
          </span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
export function CourseSelect({ value, onChange }) {
  return (
    <label className="select-course">
      Course
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {library.map((c) => (
          <option key={c.id} value={c.id}>
            {c.title}
          </option>
        ))}
      </select>
    </label>
  );
}
export function CheckAnswer({ lesson, number }) {
  const [answer, setAnswer] = useState(""),
    [result, setResult] = useState(null);
  return (
    <form
      className="check-answer"
      onSubmit={(e) => {
        e.preventDefault();
        setResult(
          lesson.answers.some((a) => normalize(a) === normalize(answer)),
        );
      }}
    >
      <div>
        <label htmlFor={"answer-" + number}>{lesson.question}</label>
        <span className="muted">{lesson.title}</span>
      </div>
      <div>
        <div className="input-line">
          <input
            id={"answer-" + number}
            value={answer}
            required
            maxLength={180}
            placeholder="Type your answer"
            onChange={(e) => {
              setAnswer(e.target.value);
              setResult(null);
            }}
          />
          <button className="secondary">Check</button>
        </div>
        {result !== null && (
          <p role="status" className={result ? "good" : "try"}>
            {result
              ? "Correct!"
              : "Try again. Expected answer: " + lesson.answers[0] + "."}
          </p>
        )}
      </div>
    </form>
  );
}
const DIFFICULTY_TABS = [
  ["all", "All"],
  ["easy", "Easy"],
  ["moderate", "Moderate"],
  ["hard", "Hard"],
];

export function Quiz() {
  const { user, settings, mode: sessionMode } = useSession();
  const [params, setParams] = useSearchParams();
  const resolved = resolveSkillSelection(
    params.get("section"),
    params.get("skill"),
  );
  const quizData = getSkillQuiz(resolved.section.id, resolved.skillSlug);
  const OBJECTIVE_QUESTIONS = quizData.objective;
  const MANUAL_CODE_QUESTIONS = quizData.subjective;
  const skillKey = `${quizData.section.id}::${quizData.skillSlug}`;
  const certBlueprint = resolveCertificateBlueprint(
    quizData.section,
    quizData.skillSlug,
    quizData.skillName,
  );

  // Separate mode: "objective" (65 MCQs) OR "subjective" (35 Manual Code)
  const [mode, setMode] = useState(
    settings?.defaultQuizMode === "subjective" ? "subjective" : "objective",
  );

  // Restore saved progress for the active skill so Dashboard & Quiz stay in sync
  const savedInit = loadSkillQuizRecord(skillKey);

  // Certificate recipient + unlocked result view
  const [recipientName, setRecipientName] = useState(user.name || "");
  const [earnedCert, setEarnedCert] = useState(() =>
    getEarnedCertificateForSkill(
      quizData.section,
      quizData.skillSlug,
      quizData.skillName,
    ),
  );
  const [quizResult, setQuizResult] = useState(null);

  useEffect(() => {
    if (user.name && !recipientName) {
      setRecipientName(user.name);
    }
  }, [user.name]);

  const initialDiff = ["all", "easy", "moderate", "hard"].includes(
    settings?.defaultQuizDifficulty,
  )
    ? settings.defaultQuizDifficulty
    : "all";

  // Objective (65 MCQs) state
  const [objDiff, setObjDiff] = useState(initialDiff);
  const [objIndex, setObjIndex] = useState(0);
  const [objAnswers, setObjAnswers] = useState(() => savedInit?.objAnswers || {});
  const [objFinished, setObjFinished] = useState(false);

  // Subjective / Manual Test Code (35 Questions) state
  const [manDiff, setManDiff] = useState(initialDiff);
  const [manIndex, setManIndex] = useState(0);
  const [manInputs, setManInputs] = useState(() => savedInit?.manInputs || {});
  const [manResults, setManResults] = useState(() => {
    const out = {};
    for (const id of savedInit?.manAttemptedIds || []) {
      const passed = (savedInit?.manPassedIds || []).includes(id);
      out[id] = {
        passed,
        feedback: passed
          ? "Saved as correct from your previous attempt."
          : "Previously checked — update your answer and check again.",
      };
    }
    return out;
  });
  const [showHint, setShowHint] = useState({});
  const [showSolution, setShowSolution] = useState({});

  // Load saved progress & reset pagination cleanly when switching to another skill
  useEffect(() => {
    const rec = loadSkillQuizRecord(skillKey);
    setMode(
      settings?.defaultQuizMode === "subjective" ? "subjective" : "objective",
    );
    setObjDiff(initialDiff);
    setObjIndex(0);
    setObjFinished(false);
    setObjAnswers(rec?.objAnswers || {});
    setManDiff(initialDiff);
    setManIndex(0);
    setManInputs(rec?.manInputs || {});
    const restored = {};
    for (const id of rec?.manAttemptedIds || []) {
      const passed = (rec?.manPassedIds || []).includes(id);
      restored[id] = {
        passed,
        feedback: passed
          ? "Saved as correct from your previous attempt."
          : "Previously checked — update your answer and check again.",
      };
    }
    setManResults(restored);
    setShowHint({});
    setShowSolution({});
    setQuizResult(null);
    setEarnedCert(
      getEarnedCertificateForSkill(
        quizData.section,
        quizData.skillSlug,
        quizData.skillName,
      ),
    );
  }, [skillKey]);

  const objList =
    objDiff === "all"
      ? OBJECTIVE_QUESTIONS
      : OBJECTIVE_QUESTIONS.filter((q) => q.difficulty === objDiff);

  const manList =
    manDiff === "all"
      ? MANUAL_CODE_QUESTIONS
      : MANUAL_CODE_QUESTIONS.filter((q) => q.difficulty === manDiff);

  const safeObjIdx = Math.min(objIndex, Math.max(0, objList.length - 1));
  const currentObj = objList[safeObjIdx];
  const selectedOpt = currentObj ? objAnswers[currentObj.id] : undefined;
  const objAnsweredCount = OBJECTIVE_QUESTIONS.filter(
    (q) => objAnswers[q.id] !== undefined,
  ).length;
  const objCorrectCount = OBJECTIVE_QUESTIONS.filter(
    (q) => objAnswers[q.id] === q.answer,
  ).length;

  const safeManIdx = Math.min(manIndex, Math.max(0, manList.length - 1));
  const currentMan = manList[safeManIdx];
  const currentManInput = currentMan ? manInputs[currentMan.id] || "" : "";
  const currentManResult = currentMan ? manResults[currentMan.id] : null;
  const manCheckedCount = MANUAL_CODE_QUESTIONS.filter((q) =>
    Boolean(manResults[q.id]),
  ).length;
  const manPassedCount = MANUAL_CODE_QUESTIONS.filter(
    (q) => manResults[q.id]?.passed,
  ).length;

  const totalQuestions =
    OBJECTIVE_QUESTIONS.length + MANUAL_CODE_QUESTIONS.length;
  const totalCompleted = objAnsweredCount + manCheckedCount;
  const totalCorrect = objCorrectCount + manPassedCount;
  const completionPercent = Math.round(
    (totalCompleted / Math.max(1, totalQuestions)) * 100,
  );
  const scorePercent = Math.round(
    (totalCorrect / Math.max(1, totalQuestions)) * 100,
  );
  const remainingCount = Math.max(0, totalQuestions - totalCompleted);
  const allCompleted = remainingCount === 0;

  function selectSection(nextSectionId) {
    const nextSec =
      curriculum.find((s) => s.id === nextSectionId) || curriculum[0];
    setParams({
      section: nextSec.id,
      skill: curriculumSlug(nextSec.topics[0]),
    });
  }

  function selectSkill(nextSkillSlug) {
    setParams({
      section: quizData.section.id,
      skill: nextSkillSlug,
    });
  }

  function openSubjectiveTest() {
    setMode("subjective");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openObjectiveTest() {
    setMode("objective");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function persistProgress(nextObj, nextManInputs, nextManResults) {
    saveSkillQuizRecord({
      skillKey,
      sectionId: quizData.section.id,
      sectionTitle: quizData.section.title,
      sectionAccent: quizData.section.accent,
      skillSlug: quizData.skillSlug,
      skillName: quizData.skillName,
      objectiveQuestions: OBJECTIVE_QUESTIONS,
      subjectiveQuestions: MANUAL_CODE_QUESTIONS,
      objAnswers: nextObj,
      manInputs: nextManInputs,
      manResults: nextManResults,
    });
  }

  function handleSelectOption(optIndex) {
    if (!currentObj) return;
    const nextObj = { ...objAnswers, [currentObj.id]: optIndex };
    setObjAnswers(nextObj);
    persistProgress(nextObj, manInputs, manResults);
  }

  function handleFinishObjective() {
    setObjFinished(true);
    openSubjectiveTest();
  }

  function handleCheckManual(e) {
    e.preventDefault();
    if (!currentMan) return;
    const outcome = evaluateSkillSubjective(currentMan, currentManInput);
    const nextManResults = { ...manResults, [currentMan.id]: outcome };
    setManResults(nextManResults);
    persistProgress(objAnswers, manInputs, nextManResults);
  }

  function resetAll() {
    clearSkillQuizRecord(skillKey);
    setObjAnswers({});
    setObjIndex(0);
    setObjFinished(false);
    setManInputs({});
    setManResults({});
    setShowHint({});
    setShowSolution({});
    setManIndex(0);
    setQuizResult(null);
  }

  function jumpToNextUnanswered() {
    const nextObj = OBJECTIVE_QUESTIONS.findIndex(
      (q) => objAnswers[q.id] === undefined,
    );
    if (nextObj !== -1) {
      setMode("objective");
      setObjDiff("all");
      setObjIndex(nextObj);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const nextMan = MANUAL_CODE_QUESTIONS.findIndex(
      (q) => !manResults[q.id],
    );
    if (nextMan !== -1) {
      setMode("subjective");
      setManDiff("all");
      setManIndex(nextMan);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleCompleteQuizAndClaim() {
    if (!allCompleted) {
      jumpToNextUnanswered();
      return;
    }
    const passed = scorePercent >= QUIZ_PASS_PERCENT;
    const holder = recipientName.trim() || user.name || "EduPath Learner";
    let certificate = null;
    if (passed) {
      let dbRes = null;
      if (sessionMode === "online") {
        try {
          dbRes = await request("quiz/certify", "POST", {
            course: certBlueprint.certKey,
            title: certBlueprint.title,
            name: holder,
            score: scorePercent,
            badge: certBlueprint.badge,
            sealText: certBlueprint.sealText,
            prefix: certBlueprint.prefix,
          });
        } catch {
          // Offline / local fallback handled gracefully below
        }
      }
      certificate = saveQuizCertificate({
        section: quizData.section,
        skillSlug: quizData.skillSlug,
        skillName: quizData.skillName,
        recipientName: holder,
        score: scorePercent,
        objCorrect: objCorrectCount,
        manPassed: manPassedCount,
        registration: dbRes?.registration || "",
        qrUrl: dbRes?.qrUrl || "",
        qrSvg: dbRes?.qrSvg || "",
        verifyPath: dbRes?.verifyPath || "",
        dbActivated: Boolean(dbRes?.activated),
      });
      setEarnedCert(certificate);
    }
    setQuizResult({
      passed,
      percent: scorePercent,
      totalCorrect,
      totalQuestions,
      objCorrect: objCorrectCount,
      objTotal: OBJECTIVE_QUESTIONS.length,
      manPassed: manPassedCount,
      manTotal: MANUAL_CODE_QUESTIONS.length,
      certificate,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openEarnedCertificateView() {
    if (!earnedCert) return;
    setQuizResult({
      passed: true,
      percent: earnedCert.score ?? scorePercent,
      totalCorrect: earnedCert.score ?? totalCorrect,
      totalQuestions,
      objCorrect: earnedCert.objCorrect ?? objCorrectCount,
      objTotal: OBJECTIVE_QUESTIONS.length,
      manPassed: earnedCert.manPassed ?? manPassedCount,
      manTotal: MANUAL_CODE_QUESTIONS.length,
      certificate: earnedCert,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const isTypingSkill = quizData.skillSlug === "english-typing";

  // Keyboard controls for Practice Quiz:
  // Objective: A/B/C/D or 1/2/3/4 picks option, ArrowLeft/ArrowRight or Enter moves Prev/Next
  // Subjective: ArrowLeft/ArrowRight (outside textarea) moves Prev/Next
  useEffect(() => {
    if (isTypingSkill || quizResult) return;
    function onQuizKey(e) {
      if (settings?.keyboardShortcuts === false) return;
      const tag = e.target?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;

      if (mode === "objective" && currentObj) {
        const key = e.key.toLowerCase();
        const optMap = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
        if (key in optMap) {
          e.preventDefault();
          handleSelectOption(optMap[key]);
          return;
        }
        if (e.key === "ArrowLeft" && safeObjIdx > 0) {
          e.preventDefault();
          setObjIndex((i) => Math.max(0, i - 1));
          return;
        }
        if (e.key === "ArrowRight" || e.key === "Enter") {
          e.preventDefault();
          if (safeObjIdx < objList.length - 1) {
            setObjIndex((i) => Math.min(objList.length - 1, i + 1));
          } else {
            handleFinishObjective();
          }
        }
      } else if (mode === "subjective" && currentMan) {
        if (e.key === "ArrowLeft" && safeManIdx > 0) {
          e.preventDefault();
          setManIndex((i) => Math.max(0, i - 1));
        } else if (e.key === "ArrowRight" && safeManIdx < manList.length - 1) {
          e.preventDefault();
          setManIndex((i) => Math.min(manList.length - 1, i + 1));
        }
      }
    }
    window.addEventListener("keydown", onQuizKey);
    return () => window.removeEventListener("keydown", onQuizKey);
  }, [isTypingSkill, quizResult, mode, currentObj, currentMan, safeObjIdx, objList.length, safeManIdx, manList.length, settings?.keyboardShortcuts]);

  if (isTypingSkill) {
    return (
      <div className="quiz-page">
        <div className="quiz-top-bar">
          <div>
            <Link
              className="back"
              to={`/courses/section/${quizData.section.id}/${quizData.skillSlug}`}
            >
              <ChevronLeft size={16} />
              Back to {quizData.skillName}
            </Link>
            <div className="eyebrow" style={{ marginTop: "8px" }}>
              <span className="dash" />
              LIVE TYPING TEST &amp; CERTIFICATION ·{" "}
              {quizData.section.title.toUpperCase()}
            </div>
            <h1>English Typing Test</h1>
            <p className="section-sub">
              Reach <strong>60+ WPM</strong> to automatically generate your
              Registration QR, activate your certificate in our database, and
              unlock your official EduPath Typing Certificate.
            </p>
          </div>
        </div>

        <div className="quiz-skill-picker">
          <label>
            Course Section
            <select
              value={quizData.section.id}
              onChange={(e) => selectSection(e.target.value)}
            >
              {curriculum.map((sec) => (
                <option key={sec.id} value={sec.id}>
                  {sec.number}. {sec.title} ({sec.topics.length} skills)
                </option>
              ))}
            </select>
          </label>
          <label>
            Skill ({quizData.section.topics.length} available)
            <select
              value={quizData.skillSlug}
              onChange={(e) => selectSkill(e.target.value)}
            >
              {quizData.section.topics.map((topicName) => {
                const slug = curriculumSlug(topicName);
                return (
                  <option key={slug} value={slug}>
                    {slug === "english-typing"
                      ? `${topicName} (Live Typing Test · 60+ WPM Cert)`
                      : `${topicName} (100 Qs)`}
                  </option>
                );
              })}
            </select>
          </label>
        </div>

        <TypingStudio />
      </div>
    );
  }

  return (
    <div className="quiz-page">
      <div className="quiz-top-bar">
        <div>
          <Link
            className="back"
            to={`/courses/section/${quizData.section.id}/${quizData.skillSlug}`}
          >
            <ChevronLeft size={16} />
            Back to {quizData.skillName}
          </Link>
          <PageTitle
            label={`${quizData.section.title.toUpperCase()} · CERTIFICATION QUIZ`}
            title={`${quizData.skillName} Quiz`}
          >
            Complete all {totalQuestions} questions (
            <strong>{OBJECTIVE_QUESTIONS.length} Objective MCQs</strong> +{" "}
            <strong>{MANUAL_CODE_QUESTIONS.length} Subjective</strong>) with{" "}
            <strong>{QUIZ_PASS_PERCENT}%+</strong> score to unlock your verified{" "}
            <strong>{certBlueprint.title}</strong> certificate.
          </PageTitle>
        </div>

        <div className="quiz-summary-pills">
          <button
            type="button"
            className="quiz-typing-shortcut"
            onClick={() =>
              setParams({
                section: "computer-fundamentals",
                skill: "english-typing",
              })
            }
            title="Open English Typing Test (60+ WPM Certificate)"
          >
            <Keyboard size={14} /> Typing Test (60+ WPM)
          </button>
          <span className="quiz-stat-pill">
            Objective{" "}
            <strong>
              {objCorrectCount}/{OBJECTIVE_QUESTIONS.length}
            </strong>
          </span>
          <span className="quiz-stat-pill">
            Subjective{" "}
            <strong>
              {manPassedCount}/{MANUAL_CODE_QUESTIONS.length}
            </strong>
          </span>
          {earnedCert && !quizResult && (
            <button
              type="button"
              className="quiz-cert-unlocked-pill"
              onClick={openEarnedCertificateView}
            >
              <Award size={14} /> Certificate Unlocked
            </button>
          )}
          {(objAnsweredCount > 0 || manCheckedCount > 0) && (
            <button
              type="button"
              className="quiz-reset-btn"
              onClick={resetAll}
              title="Reset quiz answers for this skill"
            >
              <RotateCcw size={14} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Course Section + Skill Switcher (Every skill has its own 100 Qs) */}
      <div className="quiz-skill-picker">
        <label>
          Course Section
          <select
            value={quizData.section.id}
            onChange={(e) => selectSection(e.target.value)}
          >
            {curriculum.map((sec) => (
              <option key={sec.id} value={sec.id}>
                {sec.number}. {sec.title} ({sec.topics.length} skills)
              </option>
            ))}
          </select>
        </label>

        <label>
          Skill ({quizData.section.topics.length} available)
          <select
            value={quizData.skillSlug}
            onChange={(e) => selectSkill(e.target.value)}
          >
            {quizData.section.topics.map((topicName) => {
              const slug = curriculumSlug(topicName);
              return (
                <option key={topicName} value={slug}>
                  {slug === "english-typing"
                    ? `${topicName} (Live Typing Test · 60+ WPM Cert)`
                    : `${topicName} (100 Qs)`}
                </option>
              );
            })}
          </select>
        </label>
      </div>

      {/* ==================== CERTIFICATE UNLOCKED / QUIZ RESULT SCREEN ==================== */}
      {quizResult ? (
        <section
          className="panel quiz-result-screen"
          aria-label="Quiz Completion Result"
        >
          <div className="quiz-result-header">
            <div>
              <span className="eyebrow">
                <span className="dash" />
                {quizResult.passed
                  ? "QUIZ COMPLETED · CERTIFICATE UNLOCKED"
                  : "QUIZ COMPLETED · KEEP PRACTISING"}
              </span>
              <h2>
                {quizResult.passed
                  ? `Congratulations! Your ${quizResult.certificate.title} Certificate is ready`
                  : `You scored ${quizResult.percent}% — need ${QUIZ_PASS_PERCENT}% to unlock certificate`}
              </h2>
              <p>
                {quizResult.passed
                  ? "Your verified certificate has been saved automatically to your Certificates section and Dashboard."
                  : `You answered ${quizResult.totalCorrect} of ${quizResult.totalQuestions} correctly. Review your quiz answers to improve your score above ${QUIZ_PASS_PERCENT}% and claim your certificate.`}
              </p>
            </div>
            <div
              className={
                quizResult.passed
                  ? "quiz-result-score-badge is-pass"
                  : "quiz-result-score-badge is-retry"
              }
            >
              <strong>{quizResult.percent}%</strong>
              <span>
                {quizResult.totalCorrect} / {quizResult.totalQuestions}
              </span>
            </div>
          </div>

          <div className="quiz-result-stats">
            <div className="quiz-result-stat">
              <small>OBJECTIVE MCQS</small>
              <strong>
                {quizResult.objCorrect} / {quizResult.objTotal}
              </strong>
            </div>
            <div className="quiz-result-stat">
              <small>SUBJECTIVE / CODE</small>
              <strong>
                {quizResult.manPassed} / {quizResult.manTotal}
              </strong>
            </div>
            <div className="quiz-result-stat">
              <small>PASS REQUIREMENT</small>
              <strong>{QUIZ_PASS_PERCENT}% (60 / 100)</strong>
            </div>
            <div className="quiz-result-stat">
              <small>CERTIFICATE STATUS</small>
              <strong>
                {quizResult.passed ? "Verified & Saved" : "Locked (< 60%)"}
              </strong>
            </div>
          </div>

          {quizResult.passed && quizResult.certificate && (
            <div className="quiz-result-cert-wrap">
              <CertificateArt
                theme={quizResult.certificate.theme}
                badge={quizResult.certificate.badge}
                title={quizResult.certificate.title}
                recipient={quizResult.certificate.recipient}
                code={quizResult.certificate.code}
                sealText={quizResult.certificate.sealText}
                date={quizResult.certificate.date}
                metricsLine={
                  quizResult.certificate.dbActivated
                    ? `QUIZ SCORE: ${quizResult.percent}% · DATABASE STATUS: ACTIVE`
                    : ""
                }
                qrSvg={quizResult.certificate.qrSvg}
                qrUrl={
                  quizResult.certificate.dbActivated
                    ? quizResult.certificate.qrUrl
                    : ""
                }
                verifyPath={
                  quizResult.certificate.verifyPath ||
                  `/verify/${quizResult.certificate.code}`
                }
              />
            </div>
          )}

          <div className="actions quiz-result-actions">
            {quizResult.passed ? (
              <>
                <button
                  type="button"
                  className="primary print-btn"
                  onClick={() => window.print()}
                >
                  <Printer size={15} /> Print / Save PDF
                </button>
                <Link className="secondary" to="/certificates">
                  <Award size={15} /> Open My Certificates{" "}
                  <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setQuizResult(null)}
                >
                  Review Answers
                </button>
                <button
                  type="button"
                  className="quiz-reset-btn"
                  onClick={resetAll}
                >
                  <RotateCcw size={14} /> Retake Quiz
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="primary"
                  onClick={() => setQuizResult(null)}
                >
                  <ArrowLeft size={15} /> Review &amp; Improve Answers
                </button>
                <button
                  type="button"
                  className="secondary"
                  onClick={resetAll}
                >
                  <RotateCcw size={15} /> Reset &amp; Try Again
                </button>
              </>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Quiz Certification Tracker Strip */}
          <div className="quiz-cert-strip">
            <div className="quiz-cert-progress">
              <div className="quiz-cert-head">
                <span className="quiz-cert-title">
                  <Award size={16} aria-hidden="true" />
                  <strong>{certBlueprint.title} Certificate</strong>
                </span>
                <span className="quiz-cert-meta">
                  Completed{" "}
                  <strong>
                    {totalCompleted}/{totalQuestions}
                  </strong>{" "}
                  · Score{" "}
                  <strong>
                    {totalCorrect}/{totalQuestions} ({scorePercent}%)
                  </strong>{" "}
                  · Pass: {QUIZ_PASS_PERCENT}%
                </span>
              </div>

              <div className="quiz-bar-track quiz-cert-bar" aria-hidden="true">
                <div
                  className="quiz-bar-fill"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>

              <p className="quiz-cert-hint">
                {allCompleted
                  ? scorePercent >= QUIZ_PASS_PERCENT
                    ? `All ${totalQuestions} questions completed with ${scorePercent}%! Enter your name and claim your certificate.`
                    : `All ${totalQuestions} questions completed (${scorePercent}%). Reach ${QUIZ_PASS_PERCENT}%+ to unlock your certificate, or submit to view summary.`
                  : `Complete all ${totalQuestions} questions (${remainingCount} left) — ${OBJECTIVE_QUESTIONS.length - objAnsweredCount} Objective & ${MANUAL_CODE_QUESTIONS.length - manCheckedCount} Subjective remaining.`}
              </p>
            </div>

            <div className="quiz-cert-controls">
              <label className="quiz-cert-name-field">
                <span>Name on Certificate</span>
                <input
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  maxLength={60}
                  placeholder="Your full name"
                />
              </label>

              <div className="quiz-cert-btns">
                {allCompleted ? (
                  <button
                    type="button"
                    className="primary"
                    onClick={handleCompleteQuizAndClaim}
                  >
                    <Award size={15} />
                    {scorePercent >= QUIZ_PASS_PERCENT
                      ? "Claim Certificate"
                      : "Submit Quiz"}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="secondary"
                      onClick={jumpToNextUnanswered}
                    >
                      Next Unanswered ({remainingCount})
                    </button>
                    <button
                      type="button"
                      className="primary"
                      disabled
                      title={`Complete the remaining ${remainingCount} questions first`}
                    >
                      <Award size={15} /> Claim Certificate ({totalCompleted}/
                      {totalQuestions})
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Clean 2-Mode Switch: Objective Alag | Subjective Alag */}
          <div
            className="quiz-mode-switch"
            role="tablist"
            aria-label="Test mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "objective"}
              className={
                mode === "objective" ? "mode-tab is-active" : "mode-tab"
              }
              onClick={openObjectiveTest}
            >
              <ListChecks size={17} aria-hidden="true" />
              <span>
                <strong>Part 1 · Objective Test</strong>
                <small>
                  {objAnsweredCount}/{OBJECTIVE_QUESTIONS.length} MCQ answered
                </small>
              </span>
              {objAnsweredCount === OBJECTIVE_QUESTIONS.length && (
                <span className="quiz-tab-done">Done</span>
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "subjective"}
              className={
                mode === "subjective" ? "mode-tab is-active" : "mode-tab"
              }
              onClick={openSubjectiveTest}
            >
              <Terminal size={17} aria-hidden="true" />
              <span>
                <strong>Part 2 · Subjective / Manual Code</strong>
                <small>
                  {manCheckedCount}/{MANUAL_CODE_QUESTIONS.length} checked
                </small>
              </span>
              {manCheckedCount === MANUAL_CODE_QUESTIONS.length && (
                <span className="quiz-tab-done">Done</span>
              )}
            </button>
          </div>

      {/* ==================== VIEW 1: OBJECTIVE TEST (65 MCQs) ==================== */}
      {mode === "objective" && (
        <section className="quiz-block" aria-label="Objective MCQ Quiz">
          <div className="quiz-block-head">
            <div>
              <h2>Objective Test</h2>
            </div>

            <div
              className="filter-row quiz-diff-tabs"
              role="tablist"
              aria-label="Objective difficulty filter"
            >
              {DIFFICULTY_TABS.map(([key, label]) => {
                const count =
                  key === "all"
                    ? OBJECTIVE_QUESTIONS.length
                    : OBJECTIVE_QUESTIONS.filter((q) => q.difficulty === key)
                        .length;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={objDiff === key}
                    className={objDiff === key ? "selected" : ""}
                    onClick={() => {
                      setObjDiff(key);
                      setObjIndex(0);
                    }}
                  >
                    {label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="quiz-progress-strip">
            <span>
              Question <strong>{safeObjIdx + 1}</strong> of {objList.length}
              {objAnsweredCount > 0 && ` · ${objAnsweredCount} answered`}
            </span>
            <div className="quiz-bar-track" aria-hidden="true">
              <div
                className="quiz-bar-fill"
                style={{
                  width: `${((safeObjIdx + 1) / Math.max(1, objList.length)) * 100}%`,
                }}
              />
            </div>
          </div>

          {currentObj && (
            <div className="quiz-card">
              <div className="quiz-card-meta">
                <span className={`diff-badge diff-${currentObj.difficulty}`}>
                  {currentObj.difficulty}
                </span>
                <span className="quiz-topic-tag">{currentObj.topic}</span>
                <span className="quiz-q-num">
                  Q{OBJECTIVE_QUESTIONS.indexOf(currentObj) + 1} /{" "}
                  {OBJECTIVE_QUESTIONS.length}
                </span>
              </div>

              <h3 className="quiz-question-text">{currentObj.q}</h3>

              <div className="mcq-options">
                {currentObj.options.map((opt, idx) => {
                  const isSelected = selectedOpt === idx;
                  const isCorrect = idx === currentObj.answer;
                  const isAnswered = selectedOpt !== undefined;
                  let cls = "mcq-option";
                  if (isAnswered && isCorrect) cls += " is-correct";
                  else if (isSelected && !isCorrect) cls += " is-wrong";
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => handleSelectOption(idx)}
                    >
                      <span className="mcq-letter">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="mcq-text">{opt}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2
                          size={17}
                          className="mcq-state-icon"
                          aria-hidden="true"
                        />
                      )}
                      {isSelected && !isCorrect && (
                        <XCircle
                          size={17}
                          className="mcq-state-icon"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== undefined && (
                <div
                  className={
                    selectedOpt === currentObj.answer
                      ? "quiz-feedback is-good"
                      : "quiz-feedback is-try"
                  }
                  role="status"
                >
                  <strong>
                    {selectedOpt === currentObj.answer
                      ? "Correct!"
                      : "Incorrect."}
                  </strong>
                  {settings?.showQuizExplanations !== false && (
                    <> {currentObj.explain}</>
                  )}
                </div>
              )}

              <div className="quiz-nav-row">
                <button
                  type="button"
                  className="secondary"
                  disabled={safeObjIdx === 0}
                  onClick={() => setObjIndex((i) => Math.max(0, i - 1))}
                >
                  <ArrowLeft size={15} /> Previous
                </button>

                <div className="quiz-nav-right">
                  {safeObjIdx < objList.length - 1 ? (
                    <button
                      type="button"
                      className="primary"
                      onClick={() =>
                        setObjIndex((i) => Math.min(objList.length - 1, i + 1))
                      }
                    >
                      Next Question <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="primary"
                      onClick={handleFinishObjective}
                    >
                      Finish &amp; Go to Subjective Test{" "}
                      <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Direct Bottom Button to Give Subjective Test Without Finishing Objective */}
          <div className="subjective-cta-card">
            <div>
              <strong>Want to take the Subjective / Manual Code Test directly?</strong>
              <p>
                Practice {MANUAL_CODE_QUESTIONS.length} Easy, Moderate &amp;
                Hard type-your-answer questions separately — no need to finish
                the objective quiz first.
              </p>
            </div>
            <button
              type="button"
              className="secondary"
              onClick={openSubjectiveTest}
            >
              <Terminal size={15} /> Give Subjective Test (
              {MANUAL_CODE_QUESTIONS.length}) <ArrowRight size={15} />
            </button>
          </div>
        </section>
      )}

      {/* ==================== VIEW 2: SUBJECTIVE / MANUAL CODE TEST (35 Qs) ==================== */}
      {mode === "subjective" && (
        <section
          className="quiz-block"
          id="manual-test-code"
          aria-label="Subjective Manual Test Code"
        >
          <div className="quiz-block-head">
            <div>
              <button
                type="button"
                className="back-inline-btn"
                onClick={openObjectiveTest}
              >
                <ChevronLeft size={15} /> Back to Objective Test
              </button>
              <h2>Subjective / Manual Code Test</h2>
              <p className="section-sub">
                Read the question on the left, type your answer or code on the
                right, and click <strong>Check Answer</strong>.
              </p>
            </div>

            <div
              className="filter-row quiz-diff-tabs"
              role="tablist"
              aria-label="Subjective difficulty filter"
            >
              {DIFFICULTY_TABS.map(([key, label]) => {
                const count =
                  key === "all"
                    ? MANUAL_CODE_QUESTIONS.length
                    : MANUAL_CODE_QUESTIONS.filter((q) => q.difficulty === key)
                        .length;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={manDiff === key}
                    className={manDiff === key ? "selected" : ""}
                    onClick={() => {
                      setManDiff(key);
                      setManIndex(0);
                    }}
                  >
                    {label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {objFinished && (
            <div className="quiz-complete-banner">
              <div>
                <strong>
                  Objective Quiz Completed ({objCorrectCount} /{" "}
                  {OBJECTIVE_QUESTIONS.length} correct)
                </strong>
                <p>Now complete the Subjective / Manual Code Test below.</p>
              </div>
            </div>
          )}

          <div className="quiz-progress-strip">
            <span>
              Question <strong>{safeManIdx + 1}</strong> of {manList.length}
              {manPassedCount > 0 && ` · ${manPassedCount} correct`}
            </span>
            <div className="quiz-bar-track" aria-hidden="true">
              <div
                className="quiz-bar-fill manual-fill"
                style={{
                  width: `${((safeManIdx + 1) / Math.max(1, manList.length)) * 100}%`,
                }}
              />
            </div>
          </div>

          {currentMan && (
            <div className="manual-split-card">
              {/* Left Side: Question Prompt */}
              <div className="manual-question-pane">
                <div className="quiz-card-meta">
                  <span className={`diff-badge diff-${currentMan.difficulty}`}>
                    {currentMan.difficulty}
                  </span>
                  <span className="quiz-topic-tag">{currentMan.topic}</span>
                  <span className="quiz-q-num">
                    Q{MANUAL_CODE_QUESTIONS.indexOf(currentMan) + 1} /{" "}
                    {MANUAL_CODE_QUESTIONS.length}
                  </span>
                </div>

                <h3 className="manual-question-title">{currentMan.q}</h3>

                {currentMan.format && (
                  <div className="manual-format-cue">{currentMan.format}</div>
                )}

                <div className="manual-helper-actions">
                  <button
                    type="button"
                    className="quiz-subtle-btn"
                    onClick={() =>
                      setShowHint((prev) => ({
                        ...prev,
                        [currentMan.id]: !prev[currentMan.id],
                      }))
                    }
                  >
                    <HelpCircle size={14} />
                    {showHint[currentMan.id] ? "Hide Hint" : "Show Hint"}
                  </button>
                  <button
                    type="button"
                    className="quiz-subtle-btn"
                    onClick={() =>
                      setShowSolution((prev) => ({
                        ...prev,
                        [currentMan.id]: !prev[currentMan.id],
                      }))
                    }
                  >
                    <Eye size={14} />
                    {showSolution[currentMan.id]
                      ? "Hide Answer"
                      : "Show Answer"}
                  </button>
                </div>

                {showHint[currentMan.id] && (
                  <div className="manual-hint-box">
                    <strong>Hint:</strong> {currentMan.hint}
                  </div>
                )}

                {showSolution[currentMan.id] && (
                  <div className="manual-solution-box">
                    <small>SAMPLE ANSWER</small>
                    <pre>{currentMan.sample}</pre>
                  </div>
                )}
              </div>

              {/* Right Side: Manual Type / Code Answer Box */}
              <form
                className="manual-answer-pane"
                onSubmit={handleCheckManual}
              >
                <label
                  htmlFor="manual-code-input"
                  className="manual-editor-label"
                >
                  <span>
                    <Code2 size={15} /> Type your answer here
                  </span>
                  {currentManResult?.passed && (
                    <span className="passed-pill">
                      <Check size={13} /> Correct
                    </span>
                  )}
                </label>

                <textarea
                  id="manual-code-input"
                  className="manual-code-textarea"
                  rows={6}
                  spellCheck={false}
                  placeholder="Type your answer or code here… (Press Ctrl+Enter to check)"
                  value={currentManInput}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                      e.preventDefault();
                      handleCheckManual(e);
                    }
                  }}
                  onChange={(e) => {
                    const val = e.target.value;
                    setManInputs((prev) => ({
                      ...prev,
                      [currentMan.id]: val,
                    }));
                    if (manResults[currentMan.id]) {
                      setManResults((prev) => {
                        const copy = { ...prev };
                        delete copy[currentMan.id];
                        return copy;
                      });
                    }
                  }}
                />

                <div className="manual-submit-row">
                  <button type="submit" className="primary">
                    <Check size={15} /> Check Answer
                  </button>
                  <div className="manual-nav-btns">
                    <button
                      type="button"
                      className="secondary"
                      disabled={safeManIdx === 0}
                      onClick={() => setManIndex((i) => Math.max(0, i - 1))}
                    >
                      <ArrowLeft size={15} /> Prev
                    </button>
                    <button
                      type="button"
                      className="secondary"
                      disabled={safeManIdx >= manList.length - 1}
                      onClick={() =>
                        setManIndex((i) => Math.min(manList.length - 1, i + 1))
                      }
                    >
                      Next <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                {currentManResult && (
                  <div
                    className={
                      currentManResult.passed
                        ? "quiz-feedback is-good"
                        : "quiz-feedback is-try"
                    }
                    role="status"
                  >
                    <strong>
                      {currentManResult.passed ? "Correct!" : "Not quite:"}
                    </strong>{" "}
                    {currentManResult.feedback}
                  </div>
                )}
              </form>
            </div>
          )}

          {/* Bottom Completion Bar for Final Certificate Submission */}
          <div className="subjective-cta-card">
            <div>
              <strong>
                {allCompleted
                  ? `Ready to unlock your ${certBlueprint.title} Certificate!`
                  : `Certificate unlocks after completing all ${totalQuestions} questions`}
              </strong>
              <p>
                {allCompleted
                  ? `You completed all ${totalQuestions} questions (${scorePercent}% score). Submit now to generate and save your certificate.`
                  : `Objective: ${objAnsweredCount}/${OBJECTIVE_QUESTIONS.length} answered · Subjective: ${manCheckedCount}/${MANUAL_CODE_QUESTIONS.length} checked · Pass mark: ${QUIZ_PASS_PERCENT}%.`}
              </p>
            </div>
            {allCompleted ? (
              <button
                type="button"
                className="primary"
                onClick={handleCompleteQuizAndClaim}
              >
                <Award size={15} /> Complete Quiz &amp; Claim Certificate{" "}
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="secondary"
                onClick={jumpToNextUnanswered}
              >
                Go to Next Unanswered ({remainingCount} left){" "}
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </section>
      )}
        </>
      )}
    </div>
  );
}
function PythonStart() {
  return (
    <details className="extra">
      <summary>New to Python? Start with these three lines</summary>
      <p>
        A variable gives a value a name. Words go in quotes. Numbers can be
        added or multiplied. print shows the result. Run each example in a
        Python 3 shell or save it as a .py file.
      </p>
      <pre>
        {'name = "Asha"\nminutes = 5 * 3\nprint(name, minutes)  # Asha 15'}
      </pre>
      <p>
        A loop repeats the indented line once for each item. The colon starts
        the block. Keep the four spaces before print.
      </p>
      <pre>{'for subject in ["HTML", "Python"]:\n    print(subject)'}</pre>
      <p>
        First you see HTML, then Python on the next line. Try adding a third
        subject inside the brackets.
      </p>
    </details>
  );
}
export function Reader() {
  const { id } = useParams(),
    c = findCourse(id),
    [params, setParams] = useSearchParams(),
    { user, complete, mode } = useSession(),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  const done = user.progress[id] || [],
    first = c?.lessons.findIndex((_, i) => !done.includes(i)),
    raw = params.get("lesson");
  const [initial] = useState(first >= 0 ? first : 0);
  const index = raw !== null && /^[0-3]$/.test(raw) ? Number(raw) : initial;
  useEffect(() => {
    setMessage("");
  }, [id, index]);
  if (!c) return <Missing />;
  const l = c.lessons[index],
    last = index === c.lessons.length - 1;
  async function next() {
    setBusy(true);
    try {
      if (!done.includes(index)) await complete(id, index);
      if (!last) setParams({ lesson: String(index + 1) });
      else setMessage("Lesson complete. Your progress is saved.");
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Link to="/courses" className="back">
        <ChevronLeft size={16} />
        Course library
      </Link>
      <PageTitle label={c.category.toUpperCase()} title={c.title}>
        {c.description}
      </PageTitle>
      <div className="reader">
        <nav className="contents panel" aria-label="Course contents">
          <h3>Contents</h3>
          <small>
            {done.length} / {c.lessons.length} completed
          </small>
          <progress max={c.lessons.length} value={done.length} />
          {c.lessons.map((s, i) => (
            <button
              key={s.title}
              className={i === index ? "current" : ""}
              onClick={() => setParams({ lesson: String(i) })}
            >
              {done.includes(i) ? (
                <CheckCircle2 size={16} />
              ) : (
                <span>{String(i + 1).padStart(2, "0")}</span>
              )}
              {s.title}
            </button>
          ))}
          <Link to="/quizzes">
            <ListChecks size={17} />
            Practice Quiz
          </Link>
        </nav>
        <article className="panel lesson">
          <small className="eyebrow">
            LESSON {index + 1} OF {c.lessons.length}
          </small>
          <h2>{l.title}</h2>
          <p>{l.intro}</p>
          {id === "3" && index === 0 && <PythonStart />}
          <h3>Worked example</h3>
          <pre>{l.example}</pre>
          <p>{l.walkthrough}</p>
          <ExamplePreview key={index} course={id} index={index} />
          <div className="exercise">
            <strong>
              <Terminal size={16} />
              Try it yourself
            </strong>
            <p>{l.task}</p>
          </div>
          <h3>Quick check</h3>
          <CheckAnswer key={index} lesson={l} number={index} />
          <div className="actions">
            <button
              className="primary"
              disabled={busy || mode === "loading"}
              onClick={next}
            >
              {last ? "Mark as read" : "Mark as read & continue"}
              <Check size={16} />
            </button>
            {last && (
              <Link className="secondary" to="/quizzes">
                Take practice quiz <ArrowRight size={15} />
              </Link>
            )}
            <Link className="text-link" to="/notes">
              <NotebookPen size={16} />
              Notes
            </Link>
          </div>
          {message && <p role="status">{message}</p>}
        </article>
      </div>
    </>
  );
}
