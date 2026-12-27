import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as Icons from "./icons";
export function I({ n, size = 18, ...props }) {
  const C = Icons[n] || Icons.BookOpen;
  return <C size={size} strokeWidth={1.7} {...props} />;
}
export function Logo() {
  return (
    <Link to="/home" className="brand">
      <span className="brandmark">
        <I n="Layers3" size={24} />
      </span>
      EduPath<span className="branddot">.</span>
    </Link>
  );
}
export function Head({ title, sub, children }) {
  return (
    <header className="pagehead">
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </header>
  );
}
export function Section({ title, to, label = "View all", children }) {
  return (
    <section>
      <div className="sectionhead">
        <h2>{title}</h2>
        {to && (
          <Link className="more" to={to}>
            {label}
            <I n="ArrowRight" size={14} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
export function Empty({ text = "No results yet." }) {
  return (
    <div className="empty">
      <I n="Inbox" />
      <p>{text}</p>
    </div>
  );
}
export function Modal({ title, close, children }) {
  const r = useRef();
  useEffect(() => {
    r.current.showModal();
  }, []);
  return (
    <dialog
      ref={r}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === r.current) close();
      }}
    >
      <div className="sectionhead">
        <h2>{title}</h2>
        <button aria-label="Close" onClick={close}>
          <I n="X" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function Art({ c, tag }) {
  return (
    <div className={"art art" + c.art}>
      <div className="artgrid" />
      {Number(c.id) > 3 ? (
        <>
          <div className="techline l1" />
          <I
            size={65}
            n={
              [
                "Smartphone",
                "ShieldCheck",
                "Shield",
                "BrainCircuit",
                "Network",
                "ChartColumn",
                "Cloud",
                "Database",
                "MessagesSquare",
              ][(Number(c.id) - 4) % 9]
            }
          />
        </>
      ) : c.art === 0 ? (
        <>
          <div className="techline l1" />
          <div className="techline l2" />
          <svg
            viewBox="-60 -48 120 96"
            width="90"
            height="80"
            aria-label="React"
          >
            <g fill="none" stroke="currentColor" strokeWidth="3.4">
              {[0, 60, 120].map((angle) => (
                <ellipse
                  key={angle}
                  rx="51"
                  ry="18"
                  transform={"rotate(" + angle + ")"}
                />
              ))}
            </g>
            <circle r="7" fill="currentColor" />
          </svg>
          <i className="codetext">
            const App = () =&gt; &#123;
            <br />
            &nbsp; return &lt;Component /&gt;
            <br />
            &#125;
          </i>
        </>
      ) : c.art === 1 ? (
        <>
          <div className="arch a1" />
          <div className="arch a2" />
          <div className="fig">
            <b />
            <b />
            <b />
            <b />
            <b />
          </div>
        </>
      ) : (
        <>
          <div className="bars">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <i key={n} style={{ height: 10 + n * n * 1.5 }} />
            ))}
          </div>
          <svg viewBox="0 0 110 110" width="77" height="77" aria-label="Python">
            <path
              fill="#3188bc"
              d="M55 5C32 5 31 10 31 25h24v5H20C1 30 1 75 22 75h6V57c0-12 8-17 19-17h24c8 0 10-5 10-13V16C81 8 72 5 55 5Z"
            />
            <path
              fill="#ffd34b"
              transform="rotate(180 55 55)"
              d="M55 5C32 5 31 10 31 25h24v5H20C1 30 1 75 22 75h6V57c0-12 8-17 19-17h24c8 0 10-5 10-13V16C81 8 72 5 55 5Z"
            />
            <circle cx="42" cy="16" r="3.5" fill="#e6ffd9" />
            <circle cx="68" cy="94" r="3.5" fill="#286247" />
          </svg>
        </>
      )}
      {tag && <span className="arttag">{tag}</span>}
    </div>
  );
}
export function Card({ c, progress }) {
  const enrolled = progress !== undefined;
  return (
    <Link
      className="coursecard"
      to={enrolled ? "/classroom/" + c.id : "/courses/" + c.id}
    >
      <Art c={c} tag={c.cat} />
      <div className="coursebody">
        <div className="coursetype">
          <span className={"dot dot" + c.art} /> {c.level}
        </div>
        <h3>{c.title}</h3>
        {!enrolled && c.description && (
          <p className="catalog-excerpt">{c.description}</p>
        )}
        <small>
          <I n="UserRound" size={13} />
          {c.author}
        </small>
        {enrolled ? (
          <>
            <div className="progressmeta">
              <span>Course progress</span>
              <b>{Math.round((progress / c.lessons.length) * 100)}%</b>
            </div>
            <div className="track">
              <i
                style={{
                  width: Math.round((progress / c.lessons.length) * 100) + "%",
                }}
              />
            </div>
          </>
        ) : (
          <div className="progressmeta">
            <span>
              ★ {c.score} · {c.hours} hours
            </span>
            <b>{c.free ? "Free" : "Pro"}</b>
          </div>
        )}
      </div>
    </Link>
  );
}
export function Tabs({ items, value, set }) {
  return (
    <div className="tabs">
      {items.map((x) => (
        <button
          className={x === value ? "selected" : ""}
          key={x}
          onClick={() => set(x)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
export const toast = (message) =>
  window.dispatchEvent(new CustomEvent("edu-toast", { detail: message }));
