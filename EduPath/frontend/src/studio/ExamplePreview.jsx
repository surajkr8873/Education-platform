import React, { useState } from "react";

export default function ExamplePreview({ course, index }) {
  const [message, setMessage] = useState(""),
    [wide, setWide] = useState(false),
    [linked, setLinked] = useState(false);
  if (course !== "13" && course !== "14") return null;
  const html = [
    <strong className="sample-title">Hello, learner!</strong>,
    <div>
      <strong className="sample-title">Study plan</strong>
      <h4>Today</h4>
      <ul>
        <li>Read a lesson</li>
        <li>Try a quiz</li>
      </ul>
    </div>,
    <div>
      {linked ? (
        <>
          <strong>My notes</strong>
          <p>This is the second page in the example.</p>
          <button type="button" onClick={() => setLinked(false)}>
            Back to the link
          </button>
        </>
      ) : (
        <a
          href="#sample-notes"
          onClick={(e) => {
            e.preventDefault();
            setLinked(true);
          }}
        >
          Read my notes
        </a>
      )}
    </div>,
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const topic = new FormData(e.currentTarget).get("topic");
        setMessage("Form submitted with topic “" + topic + "”.");
      }}
    >
      <label htmlFor="preview-topic">Study topic</label>
      <input id="preview-topic" name="topic" required maxLength={80} />
      <button type="submit">Save</button>
      {message && <p role="status">{message}</p>}
    </form>,
  ];
  const css = [
    <strong className="sample-title" style={{ color: "coral" }}>
      Study notes
    </strong>,
    <div className="box-demo">
      <span>24px margin</span>
      <div>
        <span>16px padding</span>
        <b>Content</b>
      </div>
    </div>,
    <div className="flex-demo">
      {["HTML", "CSS", "Python"].map((x) => (
        <button
          type="button"
          key={x}
          onClick={() => setMessage(x + " selected")}
        >
          {x}
        </button>
      ))}
      {message && <small role="status">{message}</small>}
    </div>,
    <div>
      <button type="button" onClick={() => setWide(!wide)}>
        Show {wide ? "narrow" : "wide"} layout
      </button>
      <div className={"grid-demo " + (wide ? "wide" : "")}>
        {["HTML", "CSS", "Python", "React"].map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>,
  ];
  return (
    <div className="worked-preview">
      <small>
        {course === "13" && index === 2 ? "LINK PREVIEW" : "BROWSER PREVIEW"}
      </small>
      {(course === "13" ? html : css)[index]}
    </div>
  );
}
