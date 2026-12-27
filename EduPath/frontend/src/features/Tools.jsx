import React, { useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { I, Head, Tabs, Empty, toast, Modal } from "../components/ui";
import useLocal from "../hooks/useLocal";
import { download } from "../services/store";
export function Notes() {
  const [notes, N] = useLocal("notes", [
      {
        id: 1,
        title: "React study notes",
        subject: "Web Development",
        body: "Components describe reusable pieces of a user interface.",
        fav: false,
      },
    ]),
    [id, ID] = useState(notes[0]?.id),
    [q, Q] = useState(""),
    [fav, F] = useState(false),
    [pdf, P] = useState("");
  const note = notes.find((x) => x.id === id),
    edit = useRef();
  useEffect(() => {
    if (edit.current) edit.current.innerHTML = note?.body || "";
  }, [id]);
  function update(p) {
    N(notes.map((n) => (n.id === id ? { ...n, ...p } : n)));
  }
  function add() {
    let n = {
      id: Date.now(),
      title: "Untitled note",
      subject: "General",
      body: "",
      fav: false,
    };
    N([...notes, n]);
    ID(n.id);
  }
  return (
    <>
      <Head
        title="Notes & resources"
        sub="Collect lesson notes, snippets, and reference material."
      >
        <button className="primary" onClick={add}>
          ＋ New note
        </button>
      </Head>
      <div className="twopane">
        <div className="panel">
          <input
            placeholder="Search notes or subjects"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
          <button onClick={() => F(!fav)}>
            {fav ? "Show all" : "Favorites"}
          </button>
          {notes
            .filter(
              (n) =>
                (n.title + n.subject).toLowerCase().includes(q.toLowerCase()) &&
                (!fav || n.fav),
            )
            .map((n) => (
              <button className="row" key={n.id} onClick={() => ID(n.id)}>
                {n.fav ? "★ " : ""}
                {n.title}
                <small>{n.subject}</small>
              </button>
            ))}
        </div>
        <div className="panel">
          {note ? (
            <>
              <input
                aria-label="Note title"
                value={note.title}
                onChange={(e) => update({ title: e.target.value })}
              />
              <input
                aria-label="Subject"
                value={note.subject}
                onChange={(e) => update({ subject: e.target.value })}
              />
              <div className="filters">
                {[
                  ["Bold", "bold"],
                  ["Italic", "italic"],
                  ["Code", "formatBlock"],
                ].map(([l, cmd]) => (
                  <button
                    key={l}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      edit.current.focus();
                      document.execCommand(
                        cmd,
                        false,
                        cmd === "formatBlock" ? "pre" : null,
                      );
                      update({ body: edit.current.innerHTML });
                    }}
                  >
                    {l}
                  </button>
                ))}
                <button onClick={() => update({ fav: !note.fav })}>
                  {note.fav ? "★ Favorite" : "☆ Favorite"}
                </button>
              </div>
              <div
                role="textbox"
                aria-label="Note content"
                ref={edit}
                contentEditable
                suppressContentEditableWarning
                onPaste={(e) => {
                  e.preventDefault();
                  document.execCommand(
                    "insertText",
                    false,
                    e.clipboardData.getData("text/plain"),
                  );
                }}
                onInput={(e) => update({ body: e.currentTarget.innerHTML })}
                className="editor"
              />
              <button
                onClick={() =>
                  download(note.title + ".txt", edit.current.innerText)
                }
              >
                Export
              </button>
              <button
                onClick={() => {
                  N(notes.filter((n) => n.id !== id));
                  ID(notes.find((n) => n.id !== id)?.id);
                }}
              >
                Delete note
              </button>
            </>
          ) : (
            <Empty text="Create or select a note." />
          )}
          <label>
            Open a PDF resource
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => {
                if (e.target.files[0])
                  P(URL.createObjectURL(e.target.files[0]));
              }}
            />
          </label>
          {pdf && <iframe title="PDF viewer" src={pdf} />}
        </div>
      </div>
    </>
  );
}
const prompts = [
  "Explain a concept",
  "Generate a quiz",
  "Explain my code",
  "Debug an example",
  "Summarize my notes",
  "Recommend a course",
];
function reply(q, alt = false) {
  if (/quiz/i.test(q))
    return "Practice quiz\n\nWhich method creates a new array by transforming each item?\nA. map   B. push   C. pop\n\nAnswer: A. map applies a function to each item and returns a new array.";
  if (/code|debug/i.test(q))
    return "Walk through one input at a time. First record the expected result, then inspect the values after each operation.\n\n```javascript\nconst values = [2, 4, 6];\nconsole.log(values.map(value => value * 2));\n```";
  if (/recommend/i.test(q))
    return "Try Modern React Development for frontend skills, or Python for Data Science for data analysis. Open Explore Courses to compare the curricula.";
  if (/summar/i.test(q))
    return (
      "A study summary has three parts: the main idea, one example, and a question for review.\n\nYour text: " +
      q.slice(0, 200)
    );
  return (
    (alt ? "A second way to study " : "To explore ") +
    q.replace(/[?.!]$/, "") +
    ", write down a definition in your own words, work through a small example, and test what changes when you vary one input.\n\nPractice prompt: How would you explain the idea to a classmate?"
  );
}
export function Assistant() {
  const [sp] = useSearchParams(),
    [chats, C] = useLocal("chats", []),
    [id, ID] = useState(chats[0]?.id),
    [q, Q] = useState(sp.get("topic") ? "Explain " + sp.get("topic") : ""),
    [search, S] = useState(""),
    [file, F] = useState("");
  const chat = chats.find((c) => c.id === id);
  function send(t) {
    if (!t.trim()) return;
    const msg = { q: t, a: reply(t), file };
    if (chat)
      C(
        chats.map((c) =>
          c.id === id ? { ...c, items: [...c.items, msg] } : c,
        ),
      );
    else {
      let n = { id: Date.now(), title: t.slice(0, 40), items: [msg] };
      C([n, ...chats]);
      ID(n.id);
    }
    Q("");
    F("");
  }
  function voice() {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) return toast("Voice input is unavailable in this browser.");
    let rec = new Speech();
    rec.onresult = (e) => Q(e.results[0][0].transcript);
    rec.onerror = (e) => toast("Voice input: " + e.error);
    rec.start();
  }
  return (
    <>
      <Head
        title="AI learning assistant"
        sub="Simulated tutor · Responses are generated from local examples."
      />
      <div className="twopane">
        <div className="panel">
          <button
            onClick={() => {
              ID(null);
              Q("");
            }}
          >
            ＋ New conversation
          </button>
          <input
            placeholder="Find a conversation"
            value={search}
            onChange={(e) => S(e.target.value)}
          />
          {chats
            .filter((c) => c.title.toLowerCase().includes(search.toLowerCase()))
            .map((c) => (
              <button className="row" key={c.id} onClick={() => ID(c.id)}>
                {c.title}
              </button>
            ))}
        </div>
        <div className="panel">
          <h2>{chat?.title || "What would you like to learn?"}</h2>
          {!chat && (
            <div className="filters">
              {prompts.map((t) => (
                <button key={t} onClick={() => send(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
          {chat?.items.map((m, i) => (
            <article key={i}>
              <strong>{m.q}</strong>
              <small>{m.file}</small>
              {m.a.split("```").map((s, j) =>
                j % 2 ? (
                  <pre key={j}>{s}</pre>
                ) : (
                  <p className="preserve" key={j}>
                    {s}
                  </p>
                ),
              )}
              <button
                onClick={() =>
                  navigator.clipboard
                    .writeText(m.a)
                    .then(() => toast("Response copied"))
                }
              >
                Copy
              </button>
              <button
                onClick={() =>
                  C(
                    chats.map((c) =>
                      c !== chat
                        ? c
                        : {
                            ...c,
                            items: c.items.map((x, j) =>
                              i === j ? { ...x, a: reply(x.q, true) } : x,
                            ),
                          },
                    ),
                  )
                }
              >
                Regenerate
              </button>
            </article>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(q);
            }}
          >
            <textarea
              required
              value={q}
              onChange={(e) => Q(e.target.value)}
              placeholder="Ask your tutor…"
            />
            <label>
              Attach reference (filename only)
              <input
                type="file"
                onChange={(e) => F(e.target.files[0]?.name || "")}
              />
            </label>
            <button type="button" onClick={voice}>
              <I n="Mic" />
              Voice
            </button>
            <button className="primary">Send question</button>
          </form>
        </div>
      </div>
    </>
  );
}
const questions = [
  [
    "Which hook stores component state?",
    ["useEffect", "useState", "useRef"],
    1,
    "useState returns the current value and a setter.",
  ],
  [
    "Which prop identifies list elements?",
    ["key", "value", "index"],
    0,
    "Stable keys identify elements across renders.",
  ],
  [
    "How do you pass data to a child?",
    ["Global variables", "Props", "DOM selectors"],
    1,
    "Props provide a component with input values.",
  ],
];
const design = [
  [
    "What makes text easier to scan?",
    ["Visual hierarchy", "More shadows", "Mixed alignment"],
    0,
    "Hierarchy signals the order of information.",
  ],
  [
    "Which method tests usability?",
    ["Color sampling", "Task observation", "Minification"],
    1,
    "Observe people completing representative tasks.",
  ],
  [
    "What is a wireframe?",
    ["Final code", "Layout sketch", "Animation"],
    1,
    "Wireframes describe structure and layout.",
  ],
];
export function Exams() {
  const [test, T] = useState(""),
    [idx, Ix] = useState(0),
    [answers, A] = useState({}),
    [mark, M] = useState([]),
    [sec, S] = useState(300),
    [result, R] = useState(null),
    [hist, H] = useLocal("exam-history", []);
  const [managed] = useLocal("manage-Quizzes", null),
    custom = managed?.find((r) => r.title === test),
    qs = custom?.question
      ? [
          [
            custom.question,
            [custom.correct, custom.other],
            0,
            custom.explanation,
          ],
        ]
      : test.includes("Design")
        ? design
        : questions;
  const available = managed
    ? managed
        .filter((r) => !["Draft", "Archived"].includes(r.status))
        .map((r) => r.title)
    : ["React practice quiz", "Design practice test", "React mock examination"];
  function finish() {
    let res = {
      date: new Date().toLocaleString(),
      test,
      score: qs.filter((x, i) => answers[i] === x[2]).length,
      answers,
      qs,
    };
    H([res, ...hist]);
    R(res);
    T("");
  }
  useEffect(() => {
    if (!test) return;
    if (!sec) {
      finish();
      return;
    }
    let tm = setTimeout(() => S(sec - 1), 1000);
    return () => clearTimeout(tm);
  }, [sec, test]);
  return (
    <>
      <Head
        title="Exams & quizzes"
        sub="Practice, review explanations, and track your results."
      />
      {test ? (
        <div className="panel">
          <div className="sectionhead">
            <h2>{test}</h2>
            <b>
              {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, "0")}
            </b>
          </div>
          <div className="filters">
            {qs.map((_, i) => (
              <button
                key={i}
                className={idx === i ? "selected" : ""}
                onClick={() => Ix(i)}
              >
                {i + 1}
                {mark.includes(i) ? " ★" : ""}
              </button>
            ))}
          </div>
          <h3>{qs[idx][0]}</h3>
          {qs[idx][1].map((a, j) => (
            <button
              className={"row " + (answers[idx] === j ? "selected" : "")}
              key={a}
              onClick={() => A({ ...answers, [idx]: j })}
            >
              {a}
            </button>
          ))}
          <button
            onClick={() =>
              M(
                mark.includes(idx)
                  ? mark.filter((x) => x !== idx)
                  : [...mark, idx],
              )
            }
          >
            Mark for review
          </button>
          <button onClick={() => Ix((idx + 1) % qs.length)}>Next</button>
          <button className="primary" onClick={finish}>
            Submit examination
          </button>
        </div>
      ) : result ? (
        <div className="panel">
          <h2>
            Result · {result.score} / {result.qs.length} correct
          </h2>
          {result.qs.map(([q, a, j, why], i) => (
            <article key={q}>
              <strong>{q}</strong>
              <p>
                Your answer: {a[result.answers[i]] || "Skipped"} · Correct:{" "}
                {a[j]}
              </p>
              <small>{why}</small>
            </article>
          ))}
          <button onClick={() => R(null)}>Back to exams</button>
        </div>
      ) : (
        <>
          <div className="coursegrid">
            {available.map((t) => (
              <div className="panel" key={t}>
                <I n="ClipboardList" />
                <h3>{t}</h3>
                <p>
                  {managed?.find((r) => r.title === t)?.question
                    ? "1 question"
                    : "3 questions"}{" "}
                  · 5 minutes
                </p>
                <button
                  onClick={() => {
                    T(t);
                    Ix(0);
                    A({});
                    S(300);
                    M([]);
                  }}
                >
                  Start test
                </button>
              </div>
            ))}
          </div>
          <h2>Previous tests</h2>
          {hist.length ? (
            hist.map((r, i) => (
              <button className="row" key={i} onClick={() => R(r)}>
                {r.test} · {r.score}/{r.qs.length} · {r.date}
              </button>
            ))
          ) : (
            <Empty text="Completed tests will appear here." />
          )}
        </>
      )}
    </>
  );
}
