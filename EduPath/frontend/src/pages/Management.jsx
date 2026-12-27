import React, { useState } from "react";
import { Head, Tabs, Modal, Empty, toast } from "../components/ui";
import { courses, categories, defaultProfile } from "../data/catalog";
import useLocal from "../hooks/useLocal";
import { Activity } from "./Dashboard";
const seeds = {
  Users: ["Alex Morgan", "Jamie Lee", "Sarah Chen"],
  Students: ["Alex Morgan", "Jamie Lee", "Riley King"],
  Instructors: ["Sarah Chen", "Alex Morgan", "David Park"],
  Courses: courses.map((c) => c.title),
  Categories: categories,
  Assignments: [
    "Build a reusable component",
    "Audit a mobile checkout",
    "Explore a sample dataset",
  ],
  Quizzes: [
    "React practice quiz",
    "Design practice test",
    "React mock examination",
  ],
  "Live classes": [
    "Design systems workshop",
    "React component patterns",
    "Python data lab",
  ],
  Subscriptions: ["Free membership", "Pro membership"],
  Payments: [],
  Moderation: [],
  Tickets: [],
};
export function Management({ admin = false }) {
  const [tab, T] = useState("Overview"),
    [q, Q] = useState(""),
    [record, R] = useState(null),
    [draft, D] = useState([]),
    [tickets, Ticket] = useLocal("tickets", []),
    [reports, Report] = useLocal("reports", []),
    [posts, Post] = useLocal("posts", []),
    [bills] = useLocal("bills", []),
    [rows, Rows] = useLocal(
      "manage-" + tab,
      (seeds[tab] || []).map((title, i) => ({
        title,
        id: i + 1,
        status: "Active",
      })),
    ),
    [pref, Pref] = useLocal("manage-prefs-" + tab, {});
  const tabs = admin
    ? [
        "Overview",
        "Users",
        "Students",
        "Instructors",
        "Courses",
        "Categories",
        "Subscriptions",
        "Payments",
        "Moderation",
        "Reports",
        "Settings",
        "Tickets",
      ]
    : [
        "Overview",
        "Courses",
        "Students",
        "Assignments",
        "Quizzes",
        "Live classes",
        "Performance",
        "Revenue",
        "Profile",
      ];
  const data =
    tab === "Tickets"
      ? tickets
      : tab === "Payments"
        ? bills.map((b) => ({
            id: b.id,
            title: b.plan + " · $" + b.amount,
            status: b.date,
          }))
        : tab === "Moderation"
          ? reports.map((id) => ({
              id,
              title:
                posts.find((p) => p.id === id)?.title || "Reported post #" + id,
              status: "Reported",
            }))
          : rows;
  function edit(r) {
    R(r);
    D(
      r.curriculum ||
        (tab === "Courses"
          ? courses.find((c) => c.id === String(r.id))?.lessons
          : []) ||
        [],
    );
  }
  function save(e) {
    e.preventDefault();
    const f = new FormData(e.target),
      v = {
        ...record,
        ...Object.fromEntries(f),
        id: record.id || Date.now(),
        curriculum: draft,
        attachment: e.target.upload?.files[0]?.name || record.attachment || "",
      };
    delete v.upload;
    let arr = record.id
      ? data.map((r) => (r.id === record.id ? v : r))
      : [...data, v];
    (tab === "Tickets" ? Ticket : Rows)(arr);
    R(null);
    toast("Changes saved locally");
  }
  return (
    <>
      <Head
        title={(admin ? "Admin" : "Instructor") + " dashboard"}
        sub="Demo management workspace · Changes are stored in this browser."
      />
      <Tabs
        value={tab}
        set={(v) => {
          T(v);
          Q("");
          R(null);
        }}
        items={tabs}
      />
      {["Overview", "Reports", "Performance", "Revenue"].includes(tab) ? (
        <>
          <div className="tilegrid">
            {[
              ["Courses", courses.length],
              ["Sample learners", 32],
              [
                "Subscription revenue",
                "$" + bills.reduce((a, b) => a + b.amount, 0),
              ],
              [
                "Open tickets",
                tickets.filter((t) => t.status !== "Closed").length,
              ],
            ].map(([l, v]) => (
              <div className="panel" key={l}>
                <small>{l}</small>
                <h1>{v}</h1>
              </div>
            ))}
          </div>
          <div className="split">
            <Activity />
            <div className="panel">
              <h2>
                {tab === "Revenue" ? "Revenue history" : "Student performance"}
              </h2>
              {tab === "Revenue" ? (
                bills.length ? (
                  bills.map((b) => (
                    <p key={b.id}>
                      {b.date} · {b.plan} · ${b.amount}
                    </p>
                  ))
                ) : (
                  <p>No simulated transactions yet.</p>
                )
              ) : (
                [
                  "Alex Morgan · 75%",
                  "Jamie Lee · 50%",
                  "Riley King · 25%",
                ].map((t) => <article key={t}>{t}</article>)
              )}
            </div>
          </div>
        </>
      ) : ["Profile", "Settings"].includes(tab) ? (
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            Pref(Object.fromEntries(new FormData(e.target)));
            toast("Saved");
          }}
        >
          <h2>
            {tab === "Profile" ? "Instructor profile" : "Platform settings"}
          </h2>
          {(tab === "Profile"
            ? ["Display name", "Specialization", "Biography"]
            : ["Platform name", "Support email", "Announcement"]
          ).map((k) => (
            <label key={k}>
              {k}
              <input name={k} defaultValue={pref[k] || ""} />
            </label>
          ))}
          <button>Save changes</button>
        </form>
      ) : (
        <div className="panel">
          <div className="sectionhead">
            <h2>{tab}</h2>
            {!["Payments", "Moderation", "Tickets"].includes(tab) && (
              <button
                className="primary"
                onClick={() => edit({ title: "", status: "Active" })}
              >
                ＋ Create
              </button>
            )}
          </div>
          <input
            value={q}
            onChange={(e) => Q(e.target.value)}
            placeholder={"Search " + tab.toLowerCase()}
          />
          {data
            .filter((r) => r.title.toLowerCase().includes(q.toLowerCase()))
            .map((r) => (
              <article className="sectionhead" key={r.id}>
                <div>
                  <strong>{r.title}</strong>
                  <p>{r.status}</p>
                </div>
                {tab === "Moderation" ? (
                  <>
                    <button
                      onClick={() => Report(reports.filter((x) => x !== r.id))}
                    >
                      Dismiss report
                    </button>
                    <button
                      onClick={() => {
                        Post(posts.filter((x) => x.id !== r.id));
                        Report(reports.filter((x) => x !== r.id));
                      }}
                    >
                      Remove post
                    </button>
                  </>
                ) : (
                  <button onClick={() => edit(r)}>
                    {tab === "Payments" ? "View invoice" : "Manage"}
                  </button>
                )}
              </article>
            ))}
          {!data.length && (
            <Empty text={"No " + tab.toLowerCase() + " in this workspace."} />
          )}
        </div>
      )}
      {record && (
        <Modal
          title={
            tab === "Payments"
              ? "Sample payment"
              : (record.id ? "Manage " : "Create ") + tab.toLowerCase()
          }
          close={() => R(null)}
        >
          {tab === "Payments" ? (
            <p>
              {record.title} · {record.status} · #{record.id}
            </p>
          ) : (
            <form onSubmit={save}>
              <label>
                Name or title
                <input name="title" required defaultValue={record.title} />
              </label>
              <label>
                Description
                <textarea name="body" defaultValue={record.body || ""} />
              </label>
              <label>
                Status
                <select name="status" defaultValue={record.status}>
                  {[
                    "Active",
                    "Draft",
                    "Published",
                    "Archived",
                    "Suspended",
                    "Open",
                    "Closed",
                    "Completed",
                  ].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              {tab === "Courses" && (
                <>
                  <h3>Curriculum builder</h3>
                  {draft.map((l, i) => (
                    <input
                      aria-label={"Chapter " + (i + 1)}
                      required
                      key={i}
                      value={l}
                      onChange={(e) =>
                        D(draft.map((x, j) => (i === j ? e.target.value : x)))
                      }
                    />
                  ))}
                  <button type="button" onClick={() => D([...draft, ""])}>
                    ＋ Add chapter
                  </button>
                  <label>
                    Lesson upload · filename only
                    <input name="upload" type="file" />
                  </label>
                </>
              )}
              {tab === "Quizzes" && (
                <>
                  <label>
                    Question
                    <input
                      name="question"
                      required
                      defaultValue={record.question}
                    />
                  </label>
                  <label>
                    Correct answer
                    <input
                      name="correct"
                      required
                      defaultValue={record.correct}
                    />
                  </label>
                  <label>
                    Alternative answer
                    <input name="other" required defaultValue={record.other} />
                  </label>
                  <label>
                    Answer explanation
                    <input
                      name="explanation"
                      required
                      defaultValue={record.explanation}
                    />
                  </label>
                </>
              )}
              {["Live classes", "Assignments"].includes(tab) && (
                <label>
                  Date and time
                  <input
                    type="datetime-local"
                    name="due"
                    required
                    defaultValue={record.due}
                  />
                </label>
              )}
              {["Students", "Assignments"].includes(tab) && (
                <label>
                  Instructor feedback
                  <textarea name="feedback" defaultValue={record.feedback} />
                </label>
              )}
              <button className="primary">Save changes</button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
