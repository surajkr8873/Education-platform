import React, { useRef, useState, useEffect } from "react";
import * as monaco from "monaco-editor/esm/vs/editor/editor.api";
import "monaco-editor/esm/vs/basic-languages/python/python.contribution";
import "monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution";
import "monaco-editor/esm/vs/basic-languages/cpp/cpp.contribution";
import "monaco-editor/esm/vs/basic-languages/java/java.contribution";
import "monaco-editor/esm/vs/basic-languages/html/html.contribution";
import Worker from "monaco-editor/esm/vs/editor/editor.worker?worker&inline";
import { api } from "../services/store";
import { Head, I, Empty } from "../components/ui";
import useLocal from "../hooks/useLocal";
self.MonacoEnvironment = { getWorker: () => new Worker() };
const problems = ["Sum a list", "Find the maximum", "Count even numbers"],
  templates = {
    Python: "def solve(values):\n    return sum(values)",
    JavaScript:
      "function solve(values) {\n  return values.reduce((sum, n) => sum + n, 0);\n}",
    "C++":
      "int solve(vector<int> values) {\n    // Write your solution here\n}",
    Java: "int solve(int[] values) {\n    // Write your solution here\n}",
    "HTML/CSS": "<section>\n  <h1>Practice notes</h1>\n</section>",
  };
export default function Playground() {
  let [problem, P] = useState(0),
    [lang, L] = useState("Python"),
    [code, C] = useLocal(
      "code-" + problem + "-" + lang,
      problem === 0 ? templates[lang] : "",
    ),
    [input, In] = useState("[2, 4, 6]"),
    [out, O] = useState(""),
    [hist, H] = useLocal("submissions", []),
    root = useRef(),
    el = useRef(),
    ed = useRef();
  useEffect(() => {
    const editor = monaco.editor.create(el.current, {
      value: api.read(
        "code-" + problem + "-" + lang,
        problem === 0 ? templates[lang] : "",
      ),
      language:
        { "C++": "cpp", "HTML/CSS": "html" }[lang] || lang.toLowerCase(),
      theme: "vs-dark",
      automaticLayout: true,
      minimap: { enabled: false },
      fontSize: 14,
      scrollBeyondLastLine: false,
    });
    ed.current = editor;
    const sub = editor.onDidChangeModelContent(() => C(editor.getValue()));
    return () => {
      sub.dispose();
      editor.getModel()?.dispose();
      editor.dispose();
    };
  }, [lang, problem]);
  function run(submit) {
    try {
      const a = JSON.parse(input);
      if (!Array.isArray(a) || !a.length || !a.every(Number.isFinite))
        throw Error();
      const expected =
        problem === 0
          ? a.reduce((s, v) => s + v, 0)
          : problem === 1
            ? Math.max(...a)
            : a.filter((n) => n % 2 === 0).length;
      O(
        "Simulated reference output: " +
          expected +
          "\nYour code is saved locally. Execution and grading require a backend.",
      );
      if (submit)
        H([
          {
            problem: problems[problem],
            lang,
            time: new Date().toLocaleString(),
          },
          ...hist,
        ]);
    } catch {
      O("Input error · Enter a nonempty JSON array of numbers.");
    }
  }
  return (
    <>
      <Head
        title="Coding practice"
        sub="Simulated execution · Test inputs against local reference examples."
      />
      <div className="split">
        <div className="panel">
          <small>DAILY CHALLENGE · BEGINNER</small>
          <h2>{problems[problem]}</h2>
          <select
            value={problem}
            onChange={(e) => {
              P(+e.target.value);
              O("");
            }}
          >
            {problems.map((p, i) => (
              <option value={i} key={p}>
                {p}
              </option>
            ))}
          </select>
          <p>
            {
              [
                "Return the sum of every number in the input list.",
                "Return the largest number in a nonempty list.",
                "Count the numbers divisible by two.",
              ][problem]
            }
          </p>
          <details>
            <summary>Solution explanation</summary>
            <p>
              {
                [
                  "Start with zero and add each item to a running total.",
                  "Keep the largest value seen while iterating through the list.",
                  "Count each value whose remainder after division by two is zero.",
                ][problem]
              }
            </p>
          </details>
          <label>
            Test case
            <input value={input} onChange={(e) => In(e.target.value)} />
          </label>
          <h3>Output</h3>
          <pre>{out || "Run a test to see the sample output."}</pre>
        </div>
        <div className="panel" ref={root}>
          <div className="sectionhead">
            <select value={lang} onChange={(e) => L(e.target.value)}>
              {Object.keys(templates).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            <button
              aria-label="Fullscreen editor"
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : root.current.requestFullscreen()
              }
            >
              <I n="Maximize2" />
            </button>
          </div>
          <div ref={el} style={{ height: 330 }} />
          <button onClick={() => run(false)}>Run code</button>
          <button className="primary" onClick={() => run(true)}>
            Submit
          </button>
        </div>
      </div>
      <h2>Submission history</h2>
      {hist.length ? (
        hist.map((h, i) => (
          <article key={i}>
            {h.problem} · {h.lang} · {h.time} · Simulated
          </article>
        ))
      ) : (
        <Empty text="Your submitted attempts will appear here." />
      )}
    </>
  );
}
