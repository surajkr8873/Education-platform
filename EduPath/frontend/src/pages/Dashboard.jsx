import { useActivity } from "../services/study";
import { PathBanner } from "../components/PathBanner";
import { useCatalog } from "../hooks/useCatalog";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { I, Head, Section, Card } from "../components/ui";
import useLocal from "../hooks/useLocal";
import { courses, defaultProgress, defaultProfile } from "../data/catalog";
export function Activity() {
  const [period, P] = useState("This week");
  const { days } = useActivity();
  const values = days(
    period === "This month" ? 30 : 7,
    period === "Last week" ? 7 : 0,
  ).map((d) => ({
    day: d.date.toLocaleDateString(
      "en-US",
      period === "This month"
        ? { month: "short", day: "numeric" }
        : { weekday: "short" },
    ),
    minutes: Math.round(d.seconds / 60),
  }));
  return (
    <div className="panel">
      <div className="sectionhead">
        <h2>Learning activity</h2>
        <select value={period} onChange={(e) => P(e.target.value)}>
          <option value="This week">Last 7 days</option>
          <option value="Last week">Previous 7 days</option>
          <option value="This month">Last 30 days</option>
        </select>
      </div>
      <div className="chartlegend">
        <span />
        Study time <small>· minutes</small>
      </div>
      <ResponsiveContainer width="100%" height={155}>
        <AreaChart data={values}>
          <CartesianGrid
            strokeDasharray="3 5"
            vertical={false}
            stroke="#dedfe9"
          />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            fontSize={10}
          />
          <YAxis width={26} axisLine={false} tickLine={false} fontSize={10} />
          <Tooltip />
          <Area
            dataKey="minutes"
            stroke="#8070d9"
            fill="#ede8fc"
            strokeWidth={2.5}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
export default function Dashboard() {
  const courses = useCatalog();
  const activity = useActivity();
  const [p] = useLocal("progress", defaultProgress),
    [user] = useLocal("profile", defaultProfile),
    [tasks] = useLocal("tasks", []),
    [goal] = useLocal("goal", "Complete 10 lessons"),
    [recent] = useLocal("recent", []);
  const cards = courses
    .filter((c) => c.id in p && p[c.id] < c.lessons.length)
    .sort((a, b) => {
      const order = (id) => {
        const n = recent.findIndex((item) => item.id === id);
        return n < 0 ? Number.MAX_SAFE_INTEGER : n;
      };
      return order(a.id) - order(b.id);
    })
    .slice(0, 3);
  return (
    <>
      <div className="dashboard-kicker">Learning dashboard</div>
      <Head
        title={"Welcome back, " + user.name.split(" ")[0] + "."}
        sub="Your courses, progress, and plans in one place."
      >
        <span className="date">
          <I n="CalendarDays" size={15} />
          {new Date().toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </Head>
      <PathBanner
        course={cards[0] || courses[0]}
        progress={p[cards[0]?.id] || 0}
        featured={!cards.length}
      />
      <div className="stats">
        {[
          [
            "BookOpen",
            "Enrolled courses",
            Object.keys(p).length,
            "Active learning",
            "blue",
          ],
          [
            "Clock3",
            "Learning time",
            activity.hours.toFixed(1),
            "Hours studied",
            "purple",
          ],
          [
            "Flame",
            "Learning streak",
            activity.streak,
            "Days in a row",
            "orange",
          ],
          [
            "Award",
            "Certificates",
            2 + courses.filter((c) => p[c.id] >= c.lessons.length).length,
            "Earned so far",
            "green",
          ],
        ].map(([ico, l, v, t, color], i) => (
          <Link
            to={["/learning", "/analytics", "/planner", "/certificates"][i]}
            className={"stat " + color}
            key={l}
          >
            <div className="statlabel">
              <span>
                <I n={ico} size={17} />
              </span>
              {l}
            </div>
            <div className="statbottom">
              <div>
                <b>{v}</b>
                <small>{t}</small>
              </div>
              <svg width="64" height="30" viewBox="0 0 64 30">
                <path
                  d={
                    [
                      "M1 26 10 19 18 22 27 13 35 17 44 8 51 12 62 3",
                      "M1 26 10 22 17 24 25 14 32 18 41 11 48 13 62 3",
                      "M1 25 11 24 20 18 29 21 39 13 47 17 55 8 62 6",
                      "M1 25 14 25 21 18 31 18 38 13 47 13 55 6 62 6",
                    ][i]
                  }
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </Link>
        ))}
      </div>
      <Section title="Your courses" to="/courses" label="Explore courses">
        <div className="coursegrid">
          {!cards.length && <p>Explore the catalog to start a new course.</p>}
          {cards.map((c) => (
            <Card key={c.id} c={c} progress={p[c.id]} />
          ))}
        </div>
      </Section>
      <div className="split">
        <Activity />
        <div className="panel">
          <div className="sectionhead">
            <h2>Upcoming schedule</h2>
            <Link className="more" to="/planner">
              View planner <I n="ArrowRight" size={14} />
            </Link>
          </div>
          {[
            [
              "Video",
              "Design systems workshop",
              "Live class · 10:00 AM",
              "purple",
              "/live",
            ],
            [
              "CodeXml",
              "Daily coding challenge",
              "Practice · 2:30 PM",
              "blue",
              "/coding",
            ],
            ...tasks
              .filter((t) => !t.done)
              .sort((a, b) => a.date.localeCompare(b.date))
              .slice(0, 2)
              .map((t) => ["Calendar", t.title, t.date, "green", "/planner"]),
          ].map(([i, n, t, c, l]) => (
            <Link className="event" key={n} to={l}>
              <span className={"iconbox " + c}>
                <I n={i} />
              </span>
              <div>
                <strong>{n}</strong>
                <small>{t}</small>
              </div>
              <I n="ChevronRight" size={15} />
            </Link>
          ))}
        </div>
      </div>
      <Section title="Recommended for you" to="/courses">
        <div className="coursegrid">
          {courses
            .filter((c) => !(c.id in p))
            .sort(
              (a, b) =>
                Number((user.interests || []).includes(b.cat)) -
                Number((user.interests || []).includes(a.cat)),
            )
            .slice(0, 3)
            .map((c) => (
              <Card c={c} key={c.id} />
            ))}
        </div>
      </Section>
      <div className="split">
        <div className="panel">
          <h2>Weekly learning goal</h2>
          <p>
            {Object.values(p).reduce((a, b) => a + b, 0)} lessons completed ·{" "}
            {goal}
          </p>
          <Link to="/planner">Manage study goals →</Link>
        </div>
        <div className="panel">
          <h2>AI learning assistant</h2>
          <p>Review a concept or practice with a sample quiz.</p>
          <Link to="/assistant">Open tutor →</Link>
        </div>
      </div>
      <Section title="Recent activity">
        {recent.length ? (
          recent.slice(0, 4).map((x) => (
            <Link key={x.id} className="row panel" to={"/classroom/" + x.id}>
              {x.title}
            </Link>
          ))
        ) : (
          <p>Your recently opened lessons will appear here.</p>
        )}
      </Section>
    </>
  );
}
