import { useLocation } from "react-router-dom";
import { media } from "../utils/runtime";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Head, I, Modal, Tabs, Empty, toast } from "../components/ui";
import { roads, courses, defaultProgress } from "../data/catalog";
import useLocal from "../hooks/useLocal";
import { download } from "../services/store";
export function Roadmaps() {
  const [road, R] = useState(
      new URLSearchParams(useLocation().search).get("track") || roads[0],
    ),
    [done, D] = useLocal("roadmap-milestones", {});
  let idx = Math.max(0, roads.indexOf(road)),
    c = courses[[0, 2, 4, 5, 6, 8, 1, 3, 9][idx]];
  return (
    <>
      <Head
        title="Career roadmaps"
        sub="Follow a structured path from your first lesson to a portfolio project."
      />
      <div className="twopane">
        <div className="panel">
          {roads.map((r) => (
            <button
              className={"row " + (r === road ? "selected" : "")}
              key={r}
              onClick={() => R(r)}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="panel">
          <h2>{road}</h2>
          {["Beginner", "Intermediate", "Advanced"].map((s, i) => (
            <article
              className={"road-stage " + (done[road + i] ? "stage-done" : "")}
              key={s}
            >
              <small>STAGE 0{i + 1}</small>
              <h3>
                {s} ·{" "}
                {["Core skills", "Applied practice", "Portfolio project"][i]}
              </h3>
              <p>
                {
                  [
                    "Learn the terminology and foundational techniques in ",
                    "Complete a guided case study in ",
                    "Design, document, and present your own project in ",
                  ][i]
                }
                {c.cat}.
              </p>
              <p>
                <b>Required skill</b> · {c.lessons[i]}
              </p>
              <Link to={"/courses/" + c.id}>{c.title} →</Link>
              <p>
                <label>
                  <span>
                    <input
                      type="checkbox"
                      checked={!!done[road + i]}
                      onChange={() =>
                        D({ ...done, [road + i]: !done[road + i] })
                      }
                    />{" "}
                    Milestone complete
                  </span>
                </label>
              </p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
export function Live() {
  const [tab, T] = useState("Upcoming"),
    [room, R] = useState(""),
    [rem, M] = useLocal("reminders", []),
    [att, A] = useLocal("attendance", []),
    [chat, C] = useLocal("classchat-" + room, []);
  const [schedule] = useLocal("manage-Live classes", null),
    [selectedDate, SelectDate] = useState("");
  const classes = schedule
    ? schedule
        .filter((r) => !["Draft", "Archived"].includes(r.status))
        .map((r) => r.title)
    : [
        "Design systems workshop",
        "React component patterns",
        "Python data lab",
      ];
  const when = (c, i) =>
    new Date(
      schedule?.find((r) => r.title === c)?.due || Date.now() + 86400000 * i,
    );
  return (
    <>
      <Head
        title="Live classes"
        sub="Instructor-led workshops and recorded learning sessions."
      />
      <Tabs
        items={["Upcoming", "Calendar", "Recordings", "Attendance"]}
        value={tab}
        set={T}
      />
      {tab === "Calendar" && (
        <div className="panel">
          <h2>Class calendar</h2>
          <p>Select a date to view its workshops.</p>
          <div className="filters">
            {classes.map((c, i) => {
              const day = when(c, i).toLocaleDateString();
              return (
                <button
                  key={c}
                  className={selectedDate === day ? "selected" : ""}
                  onClick={() => SelectDate(selectedDate === day ? "" : day)}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {tab === "Attendance" ? (
        att.length ? (
          att.map((a, i) => <article key={i}>{a}</article>)
        ) : (
          <Empty text="Join a demo class to record attendance." />
        )
      ) : (
        <div className="tilegrid">
          {classes.map(
            (c, i) =>
              (tab !== "Calendar" ||
                !selectedDate ||
                selectedDate === when(c, i).toLocaleDateString()) && (
                <div className="panel" key={c}>
                  <small>
                    {tab === "Recordings"
                      ? "RECORDING"
                      : i === 0
                        ? "● LIVE DEMO"
                        : "UPCOMING"}
                  </small>
                  <h3>{c}</h3>
                  <p>
                    {["Alex Morgan", "Sarah Chen", "David Park"][i % 3]} ·{" "}
                    {when(c, i).toLocaleDateString()} · 10:00 AM
                  </p>
                  <button
                    className="primary"
                    onClick={() => {
                      R(c);
                      if (!att.includes(c)) A([...att, c]);
                    }}
                  >
                    {tab === "Recordings" ? "Play recording" : "Join class"}
                  </button>
                  <button
                    onClick={() =>
                      M(
                        rem.includes(c)
                          ? rem.filter((x) => x !== c)
                          : [...rem, c],
                      )
                    }
                  >
                    {rem.includes(c) ? "Reminder set ✓" : "Remind me"}
                  </button>
                </div>
              ),
          )}
        </div>
      )}
      {room && (
        <Modal title={room} close={() => R("")}>
          <small>Simulated classroom</small>
          <video controls src={media("lesson.webm")} width="100%" />
          <button
            onClick={() =>
              download(
                room + ".txt",
                "Workshop outline\nRecall · Practice · Reflect",
              )
            }
          >
            Download class resources
          </button>
          <h3>Class chat</h3>
          {chat.map((m, i) => (
            <p key={i}>{m}</p>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              C([...chat, e.target.m.value]);
              e.target.reset();
            }}
          >
            <input name="m" required placeholder="Message the class" />
            <button>Send</button>
          </form>
        </Modal>
      )}
    </>
  );
}
export function Projects({ assign = false }) {
  const name = assign ? "Assignments" : "Projects",
    [tab, T] = useState("Pending"),
    [done, D] = useLocal("work-" + name, {}),
    [sel, S] = useState("");
  const [records] = useLocal("manage-Assignments", null),
    [milestones, Milestones] = useLocal("project-milestones", {});
  const names = assign
    ? records
      ? records
          .filter((r) => !["Archived", "Draft"].includes(r.status))
          .map((r) => r.title)
      : [
          "Build a reusable component",
          "Audit a mobile checkout",
          "Explore a sample dataset",
        ]
    : [
        "Personal portfolio",
        "Study habit tracker",
        "Learning analytics dashboard",
      ];
  return (
    <>
      <Head
        title={name}
        sub="Apply your skills and keep your submissions organized."
      />
      <Tabs items={["Pending", "Completed"]} value={tab} set={T} />
      <div className="tilegrid">
        {names
          .filter((n) => !!done[n] === (tab === "Completed"))
          .map((n) => (
            <div key={n} className="panel">
              <small>
                {["BEGINNER", "INTERMEDIATE", "ADVANCED"][names.indexOf(n)]}
              </small>
              <h3>{n}</h3>
              <p>
                {(assign && records?.find((r) => r.title === n)?.body) ||
                  (assign
                    ? "Submit your work with a short explanation of the decisions you made."
                    : "Create a working prototype, document your process, and publish the project.")}
              </p>
              <p>
                Due{" "}
                {new Date(
                  (assign && records?.find((r) => r.title === n)?.due) ||
                    Date.now() + 86400000 * (names.indexOf(n) + 3),
                ).toLocaleDateString()}
              </p>
              {!assign && (
                <>
                  <div className="track">
                    <i
                      style={{
                        width:
                          (done[n] ? 100 : (milestones[n] || 0) * 25) + "%",
                      }}
                    />
                  </div>
                  <label>
                    Project stage
                    <select
                      disabled={!!done[n]}
                      value={done[n] ? 4 : milestones[n] || 0}
                      onChange={(e) =>
                        Milestones({ ...milestones, [n]: +e.target.value })
                      }
                    >
                      {[
                        "Planning",
                        "Research",
                        "Implementation",
                        "Review",
                        "Ready to submit",
                      ].map((stage, i) => (
                        <option key={stage} value={i}>
                          {stage}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              <button onClick={() => S(n)}>
                {done[n] ? "View submission" : "Submit work"}
              </button>
            </div>
          ))}
      </div>
      {!names.some((n) => !!done[n] === (tab === "Completed")) && (
        <Empty text="No submissions in this view." />
      )}
      {sel && (
        <Modal title={sel} close={() => S("")}>
          {done[sel] ? (
            <>
              <p>
                {done[sel].file} {done[sel].link}
              </p>
              <p>
                Feedback ·{" "}
                {records?.find((r) => r.title === sel)?.feedback ||
                  "Awaiting instructor review (demo)."}
              </p>
              <button
                onClick={() => {
                  let copy = { ...done };
                  delete copy[sel];
                  D(copy);
                  S("");
                }}
              >
                Reopen work
              </button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                let f = e.target.file.files[0],
                  link = e.target.link.value;
                if (!f && !link) return toast("Add a file or project link");
                D({ ...done, [sel]: { file: f?.name || "", link } });
                S("");
                toast("Demo submission saved");
              }}
            >
              <label>
                Project file · filename stored locally
                <input type="file" name="file" />
              </label>
              <label>
                GitHub project link
                <input
                  type="url"
                  name="link"
                  placeholder="https://github.com/…"
                />
              </label>
              <button className="primary">Submit</button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
