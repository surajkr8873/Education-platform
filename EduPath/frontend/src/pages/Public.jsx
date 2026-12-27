import { media } from "../utils/runtime";
import { useCatalog } from "../hooks/useCatalog";
import React, { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Logo, Head, Section, Card, I } from "../components/ui";
import { courses, categories, roads } from "../data/catalog";
import useLocal from "../hooks/useLocal";
export function PublicLayout() {
  const [theme, setTheme] = useLocal("theme", "light");
  return (
    <>
      <nav className="publicnav">
        <Logo />
        {[
          ["Courses", "/all-courses"],
          ["Career programs", "/programs"],
          ["Pricing", "/pricing"],
          ["About", "/about"],
          ["Sign in", "/login"],
          ["Dashboard", "/"],
        ].map(([a, b]) => (
          <Link to={b} key={a}>
            {a}
          </Link>
        ))}
        <button
          aria-label="Toggle appearance"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <I n={theme === "dark" ? "Moon" : "Sun"} />
        </button>
      </nav>
      <main className="publicmain">
        <Outlet />
      </main>
      <footer>
        <Logo />
        {[
          ["About us", "/about"],
          ["Contact", "/contact"],
          ["Help center", "/help"],
          ["Privacy policy", "/privacy"],
          ["Terms and conditions", "/terms"],
          ["Instructor", "/instructor"],
          ["Admin", "/admin"],
        ].map(([a, b]) => (
          <Link key={a} to={b}>
            {a}
          </Link>
        ))}
      </footer>
    </>
  );
}
const faq = [
  [
    "How do I start a course?",
    "Explore the catalog, open a course, and select Enroll now. Resume it from My learning.",
  ],
  [
    "Where is my progress saved?",
    "This demo stores your notes, progress, and preferences in this browser.",
  ],
  [
    "How do certificates work?",
    "Complete every lesson in a course to unlock a sample certificate in your workspace.",
  ],
];
export function FAQ() {
  return (
    <>
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  );
}
export function Home() {
  const courses = useCatalog();
  return (
    <>
      <div className="hero-public">
        <div>
          <h1>Learn anything, build your future.</h1>
          <p>
            Build real skills with guided courses, hands-on projects, and
            expert-led workshops.
          </p>
          <div className="filters">
            <Link className="primary" to="/all-courses">
              Explore Courses
            </Link>
            <Link to="/register">Start Learning →</Link>
          </div>
        </div>
        <img
          alt="Illustrated mountain learning path"
          src={media("learning-path.jpg")}
        />
      </div>
      <Section title="Popular courses" to="/all-courses">
        <div className="coursegrid">
          {courses.slice(0, 3).map((c) => (
            <Card key={c.id} c={c} />
          ))}
        </div>
      </Section>
      <Section title="Learning categories">
        <div className="filters">
          {categories.map((c) => (
            <Link
              className="item"
              key={c}
              to={"/all-courses?category=" + encodeURIComponent(c)}
            >
              {c}
            </Link>
          ))}
        </div>
      </Section>
      <Section title="Career roadmaps" to="/programs">
        <div className="tilegrid">
          {roads.slice(0, 3).map((r) => (
            <Link
              className="panel"
              key={r}
              to={"/programs?track=" + encodeURIComponent(r)}
            >
              {r} →
            </Link>
          ))}
        </div>
      </Section>
      <Section title="Inside your workspace">
        <div className="tilegrid">
          {[
            ["Coding playground", "/coding"],
            ["Personal study planner", "/planner"],
            ["AI learning assistant", "/assistant"],
          ].map(([k, l]) => (
            <Link className="panel" to={l} key={l}>
              {k} →
            </Link>
          ))}
        </div>
      </Section>
      <Section title="Meet your instructors">
        <div className="tilegrid">
          {courses.slice(0, 3).map((c) => (
            <div className="panel" key={c.id}>
              <h3>{c.author}</h3>
              <p>{c.cat} instructor</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Student stories">
        <div className="panel">
          <small>SAMPLE TESTIMONIAL</small>
          <p>
            “Being able to practice, take notes, and return to the same lesson
            made my study routine easier.”
          </p>
          <strong>Jamie L. · Design student</strong>
        </div>
      </Section>
      <Section title="Pricing plans" to="/pricing" label="Compare plans">
        <p>
          Free · $0 per month. Pro · $12 per month with the full course catalog.
        </p>
      </Section>
      <Section title="Frequently asked questions">
        <FAQ />
      </Section>
    </>
  );
}
export function Info() {
  const path = useLocation().pathname,
    [tickets, T] = useLocal("tickets", []),
    [done, D] = useState("");
  return (
    <>
      {path === "/help" ? (
        <>
          <Head
            title="Help center"
            sub="Answers to common questions about learning on EduPath."
          />
          <FAQ />
          <Link to="/contact">Contact support →</Link>
        </>
      ) : path === "/contact" ? (
        <>
          <Head
            title="Contact us"
            sub="Create a support ticket in the local demo inbox."
          />
          <form
            className="panel"
            onSubmit={(e) => {
              e.preventDefault();
              const id = Date.now();
              T([
                ...tickets,
                {
                  id,
                  title: e.target.subject.value,
                  body: e.target.body.value,
                  email: e.target.email.value,
                  status: "Open",
                },
              ]);
              D("Ticket #" + id + " saved.");
              e.target.reset();
            }}
          >
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Subject
              <input name="subject" required />
            </label>
            <label>
              Message
              <textarea name="body" required />
            </label>
            <button className="primary">Create ticket</button>
            <p role="status">{done}</p>
          </form>
        </>
      ) : (
        <div className="panel">
          <Head
            title={
              path === "/about"
                ? "About EduPath"
                : path === "/privacy"
                  ? "Privacy policy"
                  : "Terms and conditions"
            }
          />
          {(path === "/about"
            ? [
                [
                  "Our approach",
                  "EduPath brings courses, practice, and reflection into a single learning workspace.",
                ],
                [
                  "Practical learning",
                  "Learn a concept, try it in a project, and use feedback to decide what to study next.",
                ],
              ]
            : path === "/privacy"
              ? [
                  [
                    "Local storage",
                    "Demo profile information, learning progress, notes, and preferences are stored in your browser on this device.",
                  ],
                  [
                    "Demo services",
                    "Payment methods and AI conversations use local examples. Uploaded assignment files are represented by their filenames.",
                  ],
                  [
                    "Data controls",
                    "You can edit notes and preferences or clear your browser’s site data to remove your workspace.",
                  ],
                ]
              : [
                  [
                    "Using EduPath",
                    "This educational demo is for exploring learning tools and sample content.",
                  ],
                  [
                    "Community participation",
                    "Respect other learners, share content you have permission to use, and keep personal information private.",
                  ],
                  [
                    "Sample services",
                    "Certificates, subscriptions, live rooms, and account interfaces demonstrate product behavior. No payment is collected.",
                  ],
                ]
          ).map(([t, b]) => (
            <article key={t}>
              <h3>{t}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
