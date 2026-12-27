import { PathBanner } from "../components/PathBanner";
import { useLocation } from "react-router-dom";
import { lessonGuide, lessonVideo } from "../utils/lesson";
import { recordStudy } from "../services/study";
import { useCatalog } from "../hooks/useCatalog";
import React, { useState, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { courses, categories, defaultProgress } from "../data/catalog";
import {
  Head,
  Card,
  Section,
  Art,
  Tabs,
  I,
  Empty,
  toast,
  Modal,
} from "../components/ui";
import useLocal from "../hooks/useLocal";
import { api, download } from "../services/store";
export function Catalog({ mine = false }) {
  const courses = useCatalog();
  const [q, Q] = useState(""),
    [cat, C] = useState(
      new URLSearchParams(useLocation().search).get("category") ||
        "All categories",
    ),
    [lev, L] = useState("All levels"),
    [price, P] = useState("All prices"),
    [sort, S] = useState("Featured"),
    [list, V] = useLocal("course-list-view", false),
    [tab, T] = useState("All courses"),
    [prog] = useLocal("progress", defaultProgress),
    [saved, setSaved] = useLocal("saved", []),
    [recent] = useLocal("recent", []);
  let items = courses.filter(
    (c) =>
      (!mine ||
        (tab === "Saved"
          ? saved.includes(c.id)
          : c.id in prog &&
            (tab === "Completed"
              ? prog[c.id] >= c.lessons.length
              : tab === "In progress"
                ? prog[c.id] < c.lessons.length
                : true))) &&
      [c.title, c.author, c.cat, ...c.lessons]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()) &&
      (cat === "All categories" || cat === c.cat) &&
      (lev === "All levels" || lev === c.level) &&
      (price === "All prices" || c.free === (price === "Free")),
  );
  if (sort === "Top rated") items.sort((a, b) => b.score - a.score);
  if (sort === "Shortest") items.sort((a, b) => a.hours - b.hours);
  const select = (val, change, opts) => (
    <select
      aria-label={opts[0]}
      value={val}
      onChange={(e) => change(e.target.value)}
    >
      {opts.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
  return (
    <>
      <Head
        title={mine ? "My learning" : "Explore courses"}
        sub={
          mine
            ? "Your courses, saved lessons, and learning resources."
            : "Build practical skills with guided, project-based courses."
        }
      />
      {mine && (
        <Tabs
          value={tab}
          set={T}
          items={[
            "All courses",
            "In progress",
            "Completed",
            "Saved",
            "Resources",
            "Recently watched",
          ]}
        />
      )}{" "}
      {tab === "Resources" ? (
        <div className="panel">
          <h2>Course workbooks</h2>
          {courses
            .filter((c) => c.id in prog)
            .map((c) => (
              <button
                key={c.id}
                onClick={() => download(c.title + ".txt", c.lessons.join("\n"))}
              >
                Download {c.title}
              </button>
            ))}
        </div>
      ) : tab === "Recently watched" ? (
        <div className="panel">
          {recent.length ? (
            recent.map((r) => (
              <p key={r.id}>
                <Link to={"/classroom/" + r.id}>{r.title} →</Link>
              </p>
            ))
          ) : (
            <Empty text="Open a lesson to add it to your history." />
          )}
        </div>
      ) : (
        <>
          {!mine &&
            !q &&
            cat === "All categories" &&
            lev === "All levels" &&
            price === "All prices" && (
              <PathBanner
                course={courses.find((c) => !(c.id in prog)) || courses[0]}
                featured
              />
            )}
          <div className="catalog-controls">
            <label className="catalog-search">
              <I n="Search" />
              <input
                aria-label="Search courses"
                placeholder="Search by course, skill, or instructor"
                value={q}
                onChange={(e) => Q(e.target.value)}
              />
              {q && (
                <button aria-label="Clear search" onClick={() => Q("")}>
                  <I n="X" size={14} />
                </button>
              )}
            </label>
            <div className="filter-row">
              <span className="filter-label">Filter by</span>
              {select(cat, C, [
                "All categories",
                ...new Set([...categories, ...courses.map((c) => c.cat)]),
              ])}
              {select(lev, L, [
                "All levels",
                "Beginner",
                "Intermediate",
                "Advanced",
              ])}
              {select(price, P, ["All prices", "Free", "Paid"])}
              {(q ||
                cat !== "All categories" ||
                lev !== "All levels" ||
                price !== "All prices") && (
                <button
                  className="filter-reset"
                  onClick={() => {
                    Q("");
                    C("All categories");
                    L("All levels");
                    P("All prices");
                  }}
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>
          <div className="catalog-results">
            <h2>
              {cat === "All categories" ? (mine ? tab : "Course library") : cat}{" "}
              <span>{items.length}</span>
            </h2>
            <div>
              {select(sort, S, ["Featured", "Top rated", "Shortest"])}
              <button
                aria-label="Toggle list view"
                aria-pressed={list}
                onClick={() => V(!list)}
              >
                <I n={list ? "Grid2X2" : "List"} />
              </button>
            </div>
          </div>
          <div className={"coursegrid " + (list ? "list" : "")}>
            {items.map((c) => (
              <div className="catalog-card" key={c.id}>
                <Card c={c} progress={mine ? prog[c.id] : undefined} />
                <button
                  className={
                    "save-course " + (saved.includes(c.id) ? "is-saved" : "")
                  }
                  aria-label={
                    (saved.includes(c.id) ? "Unsave " : "Save ") + c.title
                  }
                  aria-pressed={saved.includes(c.id)}
                  onClick={() => {
                    const exists = saved.includes(c.id);
                    setSaved(
                      exists
                        ? saved.filter((id) => id !== c.id)
                        : [...saved, c.id],
                    );
                    toast(
                      exists
                        ? "Removed from saved courses"
                        : "Saved to My Learning",
                    );
                  }}
                >
                  <I
                    n="Bookmark"
                    size={14}
                    fill={saved.includes(c.id) ? "currentColor" : "none"}
                  />
                </button>
              </div>
            ))}
          </div>
          {!items.length && <Empty text="No courses match this selection." />}
        </>
      )}
    </>
  );
}
export function Detail() {
  const courses = useCatalog();
  const { id } = useParams(),
    c = courses.find((c) => c.id === id),
    nav = useNavigate(),
    [p, P] = useLocal("progress", defaultProgress),
    [saved, S] = useLocal("saved", []),
    [preview, V] = useState(false);
  if (!c) return <Empty text="Course not found" />;
  return (
    <>
      <Head title={c.title} sub={c.cat + " · " + c.level} />
      <div className="split">
        <div className="panel">
          <Art c={c} />
          <h2>About this course</h2>
          <p>
            {c.description || (
              <>
                Build a practical foundation in {c.cat.toLowerCase()} with{" "}
                {c.author}. Move from guided examples to a complete portfolio
                project.
              </>
            )}
          </p>
          <h3>Learning outcomes</h3>
          <ul>
            {c.lessons.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <h3>Prerequisites</h3>
          <p>
            {c.level === "Beginner"
              ? "Curiosity and a computer."
              : "Familiarity with programming fundamentals."}
          </p>
        </div>
        <div className="panel">
          <h2>Course overview</h2>
          <p>
            {c.hours} hours · {c.lessons.length} lessons · ★ {c.score}
          </p>
          <p>Instructor · {c.author}</p>
          <p>Earn a sample completion certificate.</p>
          <button
            className="primary"
            onClick={() => {
              if (!(id in p)) P({ ...p, [id]: 0 });
              nav("/classroom/" + id);
            }}
          >
            {id in p ? "Resume learning" : "Enroll now"}
          </button>
          <button
            onClick={() =>
              S(
                saved.includes(id)
                  ? saved.filter((x) => x !== id)
                  : [...saved, id],
              )
            }
          >
            {saved.includes(id) ? "Unsave course" : "Save course"}
          </button>
          <button onClick={() => V(true)}>Preview lesson</button>
        </div>
      </div>
      <Section title="Course curriculum">
        {Array.from(
          { length: Math.ceil(c.lessons.length / 2) },
          (_, i) =>
            ["Foundations", "Applied practice"][i] || "Module " + (i + 1),
        ).map((m, i) => (
          <details key={m}>
            <summary>{m}</summary>
            {c.lessons.slice(i * 2, i * 2 + 2).map((l) => (
              <p key={l}>{l}</p>
            ))}
          </details>
        ))}
      </Section>
      <Section title="Student reviews">
        <p>Sample review · Jamie L. · ★★★★★</p>
        <p>“The final project helped me put each lesson into practice.”</p>
      </Section>
      <Section title="Related courses">
        <div className="coursegrid">
          {courses
            .filter((x) => x !== c)
            .slice(0, 3)
            .map((x) => (
              <Card key={x.id} c={x} />
            ))}
        </div>
      </Section>
      {preview && (
        <Modal title={c.lessons[0]} close={() => V(false)}>
          <video controls src={lessonVideo(c, 0)} style={{ width: "100%" }} />
          <p>Course preview · {c.lessons[0]}</p>
        </Modal>
      )}
    </>
  );
}
export function Classroom() {
  const courses = useCatalog();
  const { id } = useParams(),
    c = courses.find((x) => x.id === id),
    [p, P] = useLocal("progress", defaultProgress),
    [n, N] = useState(
      Math.min(
        api.read("last-lesson-" + id, p[id] || 0),
        (c?.lessons.length || 1) - 1,
      ),
    ),
    [tab, T] = useState("Overview"),
    [show, H] = useState(true),
    [note, Note] = useLocal("lesson-note" + id + "-" + n, ""),
    [posts, Posts] = useLocal("discuss" + id + "-" + n, []),
    [msg, M] = useState(""),
    [marks, B] = useLocal("lessonmarks", []),
    [done, D] = useLocal(
      "completed-" + id,
      Array.from({ length: p[id] || 0 }, (_, i) => i),
    ),
    [recent, R] = useLocal("recent", []),
    v = useRef(),
    started = useRef(null),
    [quality, setQuality] = useState("720"),
    [speed, setSpeed] = useState("1");
  function creditPlayback() {
    if (started.current === null) return;
    const seconds = (performance.now() - started.current) / 1000;
    started.current = null;
    if (seconds > 0) recordStudy(seconds);
  }
  React.useEffect(() => {
    window.addEventListener("pagehide", creditPlayback);
    return () => {
      window.removeEventListener("pagehide", creditPlayback);
      creditPlayback();
    };
  }, [id, n]);
  React.useEffect(() => {
    if (c) api.write("last-lesson-" + id, n);
    if (c)
      R([
        { id, title: c.title + " · " + c.lessons[n] },
        ...recent.filter((r) => r.id !== id),
      ]);
  }, [id, n]);
  if (!c) return <Empty text="Course not found" />;
  function finish() {
    const next = [...new Set([...done, n])];
    if (!done.includes(n)) recordStudy(0, 1);
    if (next.length === c.lessons.length && !api.read("finished-" + id, null))
      api.write("finished-" + id, new Date().toLocaleDateString());
    D(next);
    P({ ...p, [id]: next.length });
    toast("Lesson completed");
  }
  return (
    <>
      <Head
        title={c.title}
        sub={"Lesson " + (n + 1) + " of " + c.lessons.length + " · " + c.author}
      >
        <button onClick={() => H(!show)}>
          <I n="PanelRight" />
          Chapters
        </button>
      </Head>
      <div className={show ? "split" : ""}>
        <div className="panel">
          <video
            key={id + "-" + n}
            ref={v}
            src={lessonVideo(c, n, quality)}
            controls
            onPlaying={() => {
              if (started.current === null) started.current = performance.now();
            }}
            onWaiting={creditPlayback}
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = Number(speed);
              e.currentTarget.currentTime = api.read(
                "position-" + id + "-" + n,
                0,
              );
            }}
            onPause={(e) => {
              creditPlayback();
              api.write(
                "position-" + id + "-" + n,
                e.currentTarget.ended ? 0 : e.currentTarget.currentTime,
              );
            }}
            onEnded={finish}
            style={{ width: "100%", background: "#201d35", borderRadius: 10 }}
          />
          <div className="filters">
            <select
              aria-label="Playback speed"
              value={speed}
              onChange={(e) => {
                setSpeed(e.target.value);
                v.current.playbackRate = Number(e.target.value);
              }}
            >
              {[1, 1.25, 1.5, 2].map((x) => (
                <option value={x} key={x}>
                  {x}×
                </option>
              ))}
            </select>
            <select
              aria-label="Video quality"
              value={quality}
              onChange={(e) => {
                v.current.pause();
                api.write("position-" + id + "-" + n, v.current.currentTime);
                setQuality(e.target.value);
              }}
            >
              <option value="720">720p</option>
              <option value="480">480p</option>
            </select>
            <button
              onClick={() =>
                B(
                  marks.includes(id + n)
                    ? marks.filter((x) => x !== id + n)
                    : [...marks, id + n],
                )
              }
            >
              <I n="Bookmark" />
              {marks.includes(id + n) ? "Bookmarked" : "Bookmark"}
            </button>
          </div>
          <h2>{c.lessons[n]}</h2>
          <div className="filters">
            <button disabled={!n} onClick={() => N(n - 1)}>
              Previous
            </button>
            <button className="primary" onClick={finish}>
              {done.includes(n) ? "Completed ✓" : "Complete lesson"}
            </button>
            <button
              disabled={n >= c.lessons.length - 1}
              onClick={() => N(n + 1)}
            >
              Next
            </button>
          </div>
        </div>
        {show && (
          <div className="panel">
            <h2>Course chapters</h2>
            {c.lessons.map((l, i) => (
              <button
                className={"row " + (i === n ? "selected" : "")}
                onClick={() => N(i)}
                key={l}
              >
                {done.includes(i) ? "✓" : i + 1} · {l}
              </button>
            ))}
          </div>
        )}
      </div>
      <Tabs
        items={["Overview", "Personal notes", "Resources", "Discussion"]}
        value={tab}
        set={T}
      />
      <div className="panel">
        {tab === "Overview" ? (
          <>
            <h2>{c.lessons[n]}</h2>
            <p>{lessonGuide(c, n)[0]}</p>
            <div className="lesson-example">
              <small>WORKED EXAMPLE</small>
              <p>{lessonGuide(c, n)[1]}</p>
            </div>
            <h3>Try it yourself</h3>
            <p>{lessonGuide(c, n)[2]}</p>
            <Link to={"/assistant?topic=" + encodeURIComponent(c.lessons[n])}>
              Explain this lesson with AI →
            </Link>
          </>
        ) : tab === "Personal notes" ? (
          <textarea
            placeholder="Write a lesson note… Saved automatically."
            value={note}
            onChange={(e) => Note(e.target.value)}
          />
        ) : tab === "Resources" ? (
          <button
            onClick={() =>
              download(
                c.title + " worksheet.txt",
                [c.title, c.lessons[n], ...lessonGuide(c, n)].join("\n\n"),
              )
            }
          >
            Download worksheet
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              Posts([...posts, msg]);
              M("");
            }}
          >
            {posts.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
            <input
              required
              value={msg}
              onChange={(e) => M(e.target.value)}
              placeholder="Discuss this lesson"
            />
            <button>Post comment</button>
          </form>
        )}
      </div>
    </>
  );
}
