import React, { useEffect, useState } from "react";
import { Head, Tabs, I, Empty, toast } from "../components/ui";
import useLocal from "../hooks/useLocal";
const dayKey = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export default function Planner() {
  const [view, V] = useState("Week"),
    [day, D] = useState(dayKey(new Date())),
    [tasks, T] = useLocal("tasks", []),
    [goal, G] = useLocal("goal", "Complete 10 lessons"),
    [sec, S] = useState(1500),
    [run, R] = useState(false);
  useEffect(() => {
    if (!run) return;
    if (sec === 0) {
      R(false);
      toast("Focus session complete");
      return;
    }
    const t = setTimeout(() => S(sec - 1), 1000);
    return () => clearTimeout(t);
  }, [sec, run]);
  let date = new Date(day + "T12:00:00");
  let start = new Date(date);
  if (view === "Month") start.setDate(1);
  if (view === "Week") start.setDate(start.getDate() - start.getDay());
  let dates = Array.from(
    {
      length:
        view === "Month"
          ? new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
          : view === "Week"
            ? 7
            : 1,
    },
    (_, i) => {
      let d = new Date(start);
      d.setDate(d.getDate() + i);
      return d;
    },
  );
  return (
    <>
      <Head
        title="Study planner"
        sub="Plan focused sessions and keep your learning goals in sight."
      />
      <div className="split">
        <div className="panel">
          <Tabs items={["Day", "Week", "Month"]} value={view} set={V} />
          <input
            type="date"
            value={day}
            onChange={(e) => e.target.value && D(e.target.value)}
          />
          <div className="calendar">
            {view !== "Day" &&
              ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((name) => (
                <small key={name}>{name}</small>
              ))}
            {view === "Month" &&
              Array.from({ length: start.getDay() }, (_, i) => (
                <span key={i} />
              ))}
            {dates.map((d) => (
              <button
                key={d}
                className={day === dayKey(d) ? "selected" : ""}
                onClick={() => D(dayKey(d))}
              >
                {d.getDate()}
                {tasks.some((t) => t.date === dayKey(d)) ? "•" : ""}
              </button>
            ))}
          </div>
          <h2>Tasks for {date.toLocaleDateString()}</h2>
          {tasks
            .filter((t) => t.date === day && !t.done)
            .map((t) => (
              <label key={t.id}>
                <span>
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() =>
                      T(tasks.map((x) => (x === t ? { ...x, done: true } : x)))
                    }
                  />{" "}
                  {t.title} · {t.priority} {t.remind ? "· Reminder set" : ""}
                </span>
              </label>
            ))}
          {!tasks.some((t) => t.date === day && !t.done) && (
            <p>No pending tasks for this day.</p>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.target);
              T([
                ...tasks,
                {
                  id: Date.now(),
                  title: f.get("title"),
                  priority: f.get("priority"),
                  date: day,
                  done: false,
                  remind: f.has("remind"),
                },
              ]);
              e.target.reset();
            }}
          >
            <input required name="title" placeholder="New study task" />
            <select name="priority">
              <option>Normal priority</option>
              <option>High priority</option>
              <option>Low priority</option>
            </select>
            <label>
              <span>
                <input type="checkbox" name="remind" /> Show reminder on
                schedule
              </span>
            </label>
            <button className="primary">Add task</button>
          </form>
        </div>
        <div className="panel">
          <h2>Focus timer</h2>
          <h1 style={{ margin: "22px 0" }}>
            {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, "0")}
          </h1>
          <button onClick={() => R(!run)}>
            {run ? "Pause" : "Start session"}
          </button>
          <button
            onClick={() => {
              S(1500);
              R(false);
            }}
          >
            Reset
          </button>
          <h3>Weekly learning goal</h3>
          <input value={goal} onChange={(e) => G(e.target.value)} />
          <h3>Completed tasks</h3>
          {tasks
            .filter((t) => t.done)
            .map((t) => (
              <p key={t.id}>
                ✓ {t.title} · {t.date}
              </p>
            ))}
        </div>
      </div>
    </>
  );
}
