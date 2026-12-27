import { useActivity } from "../services/study";
import { routeUrl } from "../utils/runtime";
import { downloadCertificate } from "../utils/certificate";
import { useCatalog } from "../hooks/useCatalog";
import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Head, Tabs, Modal, Empty, I, toast } from "../components/ui";
import { Activity } from "../pages/Dashboard";
import { courses, defaultProgress, defaultProfile } from "../data/catalog";
import useLocal from "../hooks/useLocal";
import { api, download } from "../services/store";
export function Community() {
  let [posts, P] = useLocal("posts", [
      {
        id: 1,
        author: "Sarah Chen",
        topic: "Mentors",
        title: "What are you building this week?",
        body: "Share a small project and the skill you want to practice.",
        replies: [],
      },
      {
        id: 2,
        author: "David Park",
        topic: "Data Science",
        title: "How do you organize your notebooks?",
        body: "I keep exploration and final analysis in separate notebooks. How do you structure yours?",
        replies: [],
      },
    ]),
    [blocked, B] = useLocal("blocked", []),
    [reports, R] = useLocal("reports", []),
    [tab, T] = useState("All"),
    [q, Q] = useState(""),
    [modal, M] = useState(""),
    [profile] = useLocal("profile", defaultProfile);
  const [prefs] = useLocal("preferences", {}),
    [progress] = useLocal("progress", defaultProgress),
    catalog = useCatalog();
  function update(id, fields) {
    P(posts.map((p) => (p.id === id ? { ...p, ...fields } : p)));
  }
  return (
    <>
      <Head title="Community" sub="Exchange ideas with students and mentors.">
        <button className="primary" onClick={() => M("Create a post")}>
          ＋ Create post
        </button>
      </Head>
      <div className="filters">
        <input
          value={q}
          onChange={(e) => Q(e.target.value)}
          placeholder="Search discussions"
        />
        <button onClick={() => M("Community guidelines")}>Guidelines</button>
      </div>
      <Tabs
        value={tab}
        set={T}
        items={["All", "Mentors", "Web Development", "Data Science", "Saved"]}
      />
      {posts
        .filter(
          (p) =>
            !blocked.includes(p.author) &&
            (tab === "All" ||
              tab === p.topic ||
              (tab === "Saved" && p.saved)) &&
            (p.body + p.title).toLowerCase().includes(q.toLowerCase()),
        )
        .map((p) => (
          <article className="panel" key={p.id}>
            <small>
              {p.author} · {p.topic}{" "}
              {p.certificates ? " · " + p.certificates + " certificates" : ""}
            </small>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <div className="filters">
              <button onClick={() => update(p.id, { liked: !p.liked })}>
                {p.liked ? "♥ 1" : "♡ Like"}
              </button>
              <button onClick={() => update(p.id, { saved: !p.saved })}>
                {p.saved ? "Saved" : "Save"}
              </button>
              <button
                onClick={() => {
                  R([...new Set([...reports, p.id])]);
                  toast("Report recorded for demo moderation");
                }}
              >
                {reports.includes(p.id) ? "Reported" : "Report"}
              </button>
              {!p.mine && p.author !== profile.name && (
                <button onClick={() => B([...blocked, p.author])}>
                  Block author
                </button>
              )}
            </div>
            <details>
              <summary>{p.replies.length} replies</summary>
              {p.replies.map((r, i) => (
                <p key={i}>{r}</p>
              ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  update(p.id, { replies: [...p.replies, e.target.msg.value] });
                  e.target.reset();
                }}
              >
                <input required name="msg" placeholder="Write a reply" />
                <button>Reply</button>
              </form>
            </details>
          </article>
        ))}
      {modal && (
        <Modal title={modal} close={() => M("")}>
          {modal === "Community guidelines" ? (
            <p>
              Be respectful. Explain your reasoning, protect personal
              information, credit others, and report harmful posts.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                let f = new FormData(e.target);
                P([
                  {
                    id: Date.now(),
                    author:
                      prefs["Show profile to classmates"] === false
                        ? "EduPath student"
                        : profile.name,
                    mine: true,
                    certificates: prefs["Share achievements"]
                      ? 2 +
                        catalog.filter(
                          (c) => progress[c.id] >= c.lessons.length,
                        ).length
                      : null,
                    title: f.get("title"),
                    body: f.get("body"),
                    topic: f.get("topic"),
                    replies: [],
                  },
                  ...posts,
                ]);
                M("");
                T("All");
              }}
            >
              <input
                required
                name="title"
                placeholder="Question or post title"
              />
              <select name="topic">
                <option>Web Development</option>
                <option>Data Science</option>
                <option>Mentors</option>
              </select>
              <textarea
                required
                name="body"
                placeholder="Share your thoughts"
              />
              <button>Publish post</button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
export function Analytics() {
  const activity = useActivity();
  const courses = useCatalog();
  const [p] = useLocal("progress", defaultProgress),
    [hist] = useLocal("exam-history", []),
    [tasks] = useLocal("tasks", []),
    [period, T] = useState("Weekly");
  return (
    <>
      <Head
        title="Progress & analytics"
        sub="Your study activity, course milestones, and assessment results."
      />
      <Tabs items={["Daily", "Weekly", "Monthly"]} value={period} set={T} />
      <div className="tilegrid">
        {[
          [
            "Study time",
            (
              activity
                .days({ Daily: 1, Weekly: 7, Monthly: 30 }[period])
                .reduce((total, d) => total + d.seconds, 0) / 3600
            ).toFixed(1) + " h",
          ],
          ["Completed lessons", Object.values(p).reduce((a, b) => a + b, 0)],
          [
            "Goal completion",
            tasks.filter((t) => t.done).length + " / " + tasks.length,
          ],
          [
            "Quiz average",
            hist.length
              ? Math.round(
                  (hist.reduce((s, r) => s + r.score / r.qs.length, 0) /
                    hist.length) *
                    100,
                ) + "%"
              : "No tests yet",
          ],
        ].map(([k, v]) => (
          <div className="panel" key={k}>
            <small>{k}</small>
            <h2>{v}</h2>
          </div>
        ))}
      </div>
      <div className="split">
        <Activity />
        <div className="panel">
          <h2>Learning streak</h2>
          <p>Last 56 days · {activity.streak}-day streak</p>
          <div className="heatmap">
            {activity.days(56).map((d) => (
              <i
                title={d.key + " · " + Math.round(d.seconds / 60) + " minutes"}
                key={d.key}
                style={{
                  opacity:
                    d.seconds || d.lessons
                      ? Math.min(1, 0.25 + d.seconds / 7200)
                      : 0.08,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="panel">
        <h2>Skill development</h2>
        {courses
          .filter((c) => c.id in p)
          .map((c) => (
            <article key={c.id}>
              {c.cat} · {Math.round((p[c.id] / c.lessons.length) * 100)}%
              <div className="track">
                <i
                  style={{
                    width: Math.round((p[c.id] / c.lessons.length) * 100) + "%",
                  }}
                />
              </div>
            </article>
          ))}
        <h3>Achievement badges</h3>
        <p>🏅 First lesson · 🔥 Week-long streak</p>
      </div>
    </>
  );
}
export function Certificates({ verify = false }) {
  const courses = useCatalog();
  let [p] = useLocal("progress", defaultProgress),
    [profile] = useLocal("profile", defaultProfile),
    [preview, U] = useState(null),
    [sp] = useSearchParams(),
    [q, Q] = useState(sp.get("id") || ""),
    [v, V] = useState(sp.has("id"));
  let list = [
      "Learning Foundations",
      "Digital Collaboration",
      ...courses.filter((c) => p[c.id] >= c.lessons.length).map((c) => c.title),
    ].map((title, i) => ({
      id:
        "EDU-SAMPLE-" +
        (i < 2
          ? 1001 + i
          : 2000 + Number(courses.find((c) => c.title === title)?.id || i)),
      title,
      date:
        i < 2
          ? "December 2026"
          : api.read(
              "finished-" + courses.find((c) => c.title === title)?.id,
              new Date().toLocaleDateString(),
            ),
    })),
    match = list.find((x) => x.id === q.trim().toUpperCase());
  return (
    <>
      <Head
        title={verify ? "Certificate verification" : "Certificates"}
        sub="Sample credentials for this local demo workspace."
      />
      {verify ? (
        <div className="panel">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              V(true);
            }}
          >
            <input
              required
              placeholder="Enter certificate ID"
              value={q}
              onChange={(e) => {
                Q(e.target.value);
                V(false);
              }}
            />
            <button>Verify sample</button>
          </form>
          {v && (
            <p>
              {match
                ? "Verified sample · " + match.title
                : "No matching certificate in this workspace."}
            </p>
          )}
        </div>
      ) : (
        <>
          <Link to="/verify">Verify a certificate →</Link>
          <div className="tilegrid">
            {list.map((c) => (
              <div className="panel" key={c.id}>
                <I n="Award" size={35} />
                <h3>{c.title}</h3>
                <p>Sample · {c.date}</p>
                <small>{c.id}</small>
                <p>
                  <button onClick={() => U(c)}>Preview certificate</button>
                </p>
              </div>
            ))}
          </div>
        </>
      )}
      {preview && (
        <Modal title="Certificate preview" close={() => U(null)}>
          <div className="certificate">
            <small className="certmark">EDUPATH · SAMPLE CERTIFICATE</small>
            <h2>Certificate of completion</h2>
            <p>{profile.name}</p>
            <h3>{preview.title}</h3>
            <p>
              {preview.date} · {preview.id}
            </p>
          </div>
          <button onClick={() => downloadCertificate(preview, profile.name)}>
            Download
          </button>
          <button
            onClick={() =>
              navigator.clipboard
                .writeText(routeUrl("/verify?id=" + preview.id))
                .then(() => toast("Verification link copied"))
            }
          >
            Copy share link
          </button>
        </Modal>
      )}
    </>
  );
}
export function Career() {
  const [tab, T] = useState("Resume builder"),
    [resume, R] = useLocal("resume", {
      name: "",
      education: "",
      skills: "",
      experience: "",
    }),
    [saved, S] = useLocal("job-saved", []);
  return (
    <>
      <Head
        title="Career center"
        sub="Prepare your portfolio, practice interviews, and explore opportunities."
      />
      <Tabs
        value={tab}
        set={T}
        items={[
          "Resume builder",
          "Interview prep",
          "Aptitude",
          "Portfolio",
          "Internships",
          "Jobs",
          "Skill assessment",
        ]}
      />
      <div className="panel">
        <h2>{tab}</h2>
        {tab === "Resume builder" ? (
          <>
            {Object.keys(resume).map((k) => (
              <label key={k}>
                {k.toUpperCase()}
                <input
                  value={resume[k]}
                  onChange={(e) => R({ ...resume, [k]: e.target.value })}
                />
              </label>
            ))}
            <button
              onClick={() =>
                download(
                  "Resume.txt",
                  Object.entries(resume)
                    .map(([k, v]) => k.toUpperCase() + "\n" + v)
                    .join("\n\n"),
                )
              }
            >
              Export resume
            </button>
          </>
        ) : ["Jobs", "Internships"].includes(tab) ? (
          ["Product engineering", "Design systems", "Data analysis"].map(
            (t) => (
              <article key={t}>
                <small>SAMPLE LISTING · REMOTE</small>
                <h3>
                  {t} {tab === "Jobs" ? "associate" : "intern"}
                </h3>
                <p>
                  Build portfolio projects with a small cross-functional team.
                </p>
                <button
                  onClick={() =>
                    S(
                      saved.includes(tab + t)
                        ? saved.filter((x) => x !== tab + t)
                        : [...saved, tab + t],
                    )
                  }
                >
                  {saved.includes(tab + t) ? "Saved" : "Save listing"}
                </button>
              </article>
            ),
          )
        ) : tab === "Skill assessment" ? (
          <p>
            <Link to="/exams">Take a practice assessment →</Link>
          </p>
        ) : tab === "Portfolio" ? (
          <>
            <p>
              Choose two projects that show how you solve problems. For each,
              explain the brief, your decisions, and the result.
            </p>
            <Link to="/projects">Open your projects →</Link>
          </>
        ) : (
          <details>
            <summary>
              {tab === "Aptitude"
                ? "A learner completes 6 lessons in 3 hours. How many in 5 hours?"
                : "How does component state differ from props?"}
            </summary>
            <p>
              {tab === "Aptitude"
                ? "At two lessons per hour, the learner completes ten lessons."
                : "Props are inputs from a parent. State belongs to a component and can change over time."}
            </p>
          </details>
        )}
      </div>
    </>
  );
}
