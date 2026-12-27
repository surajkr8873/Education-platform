import { useCatalog } from "../hooks/useCatalog";
import React, { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { I, Logo, Modal } from "../components/ui";
import { groups, allLinks, courses, defaultProfile } from "../data/catalog";
import useLocal from "../hooks/useLocal";
export default function Shell() {
  const courses = useCatalog();
  let [collapsed, setCollapsed] = useState(false),
    [mobile, setMobile] = useState(false),
    [hidden, hide] = useLocal("nav-hidden", []),
    [modal, M] = useState(""),
    [q, Q] = useState(""),
    [read, R] = useLocal("read", false),
    [theme, T] = useLocal("theme", "light"),
    [profile] = useLocal("profile", defaultProfile);
  const [prefs] = useLocal("preferences", {});
  const [reminders] = useLocal("reminders", []),
    [tasks] = useLocal("tasks", []);
  const loc = useLocation();
  useEffect(() => {
    setMobile(false);
    M("");
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  useEffect(() => {
    function key(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        M("Search workspace");
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  let page =
    allLinks.find((x) => x[1] === loc.pathname)?.[0] ||
    loc.pathname.split("/")[1]?.replace(/^./, (s) => s.toUpperCase()) ||
    "Dashboard";
  const nav = ([name, path, icon]) => (
    <NavLink end key={path} to={path} title={name}>
      <I n={icon} />
      <span>{name}</span>
      {name === "AI Assistant" && <i className="ai">AI</i>}
    </NavLink>
  );
  return (
    <div
      className={
        "shell " + (collapsed ? "compact " : "") + (mobile ? "mobile-open" : "")
      }
    >
      {mobile && (
        <button
          className="shade"
          aria-label="Close navigation"
          onClick={() => setMobile(false)}
        />
      )}
      <aside>
        <div className="sidebrand">
          <Logo />
          <button
            className="bare"
            title="Collapse sidebar"
            onClick={() => {
              setCollapsed(!collapsed);
              setMobile(false);
            }}
          >
            <I n="PanelLeftClose" size={16} />
          </button>
        </div>
        <div className="sidescroll">
          {groups.map(([label, links]) => (
            <div className="navgroup" key={label}>
              <button
                className="groupname"
                onClick={() =>
                  hide(
                    hidden.includes(label)
                      ? hidden.filter((x) => x !== label)
                      : [...hidden, label],
                  )
                }
              >
                {label}
                <I
                  n={hidden.includes(label) ? "ChevronRight" : "ChevronDown"}
                  size={12}
                />
              </button>
              {!hidden.includes(label) && links.map(nav)}
            </div>
          ))}
        </div>
        <div className="sidefoot">
          {allLinks.slice(-2).map(nav)}
          <Link className="profile" to="/settings">
            <b className="avatar">
              {profile.photo ? (
                <img src={profile.photo} alt="" />
              ) : (
                profile.name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")
                  .slice(0, 2)
              )}
            </b>
            <span>
              <strong>{profile.name}</strong>
              <small>Student account</small>
            </span>
            <I n="ChevronsUpDown" size={15} />
          </Link>
        </div>
      </aside>
      <div className="workspace">
        <header className="top">
          <button
            className="mobile-toggle"
            onClick={() => setMobile(!mobile)}
            aria-label="Open navigation"
          >
            <I n="Menu" />
          </button>
          <div className="crumb">
            <I n="PanelsTopLeft" size={15} /> Workspace <i>/</i>
            <b>{page}</b>
          </div>
          <div className="toolbar">
            <button className="search" onClick={() => M("Search workspace")}>
              <I n="Search" size={15} />
              <span>Search anything...</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="bare"
              aria-label="Toggle appearance"
              onClick={() => T(theme === "dark" ? "light" : "dark")}
            >
              <I n={theme === "dark" ? "Moon" : "Sun"} />
            </button>
            <button
              className="bare bell"
              aria-label="Notifications"
              onClick={() => M("Notifications")}
            >
              <I n="Bell" />
              {!read && prefs["Course updates"] !== false && <i />}
            </button>
            <Link to="/settings" className="avatar mini">
              {profile.photo ? (
                <img src={profile.photo} alt="Profile" />
              ) : (
                profile.name[0]
              )}
            </Link>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
      {modal && (
        <Modal title={modal} close={() => M("")}>
          {modal === "Search workspace" ? (
            <>
              <input
                autoFocus
                value={q}
                onChange={(e) => Q(e.target.value)}
                placeholder="Search courses and pages"
              />
              <div className="results">
                {[
                  ...allLinks,
                  ...courses.map((c) => [c.title, "/courses/" + c.id, "Book"]),
                ]
                  .filter((x) => x[0].toLowerCase().includes(q.toLowerCase()))
                  .map(([name, path, icon]) => (
                    <Link key={path} to={path} onClick={() => M("")}>
                      <I n={icon} />
                      {name}
                    </Link>
                  ))}
              </div>
            </>
          ) : (
            <>
              <p>
                {read || prefs["Course updates"] === false
                  ? "You’re all caught up."
                  : "Your next live workshop is ready to preview."}
              </p>
              {prefs["Class reminders"] !== false &&
                reminders.map((c) => <p key={c}>Class reminder · {c}</p>)}
              {tasks
                .filter(
                  (t) =>
                    prefs["Study reminders"] !== false && t.remind && !t.done,
                )
                .map((t) => (
                  <p key={t.id}>
                    {t.date} · {t.title}
                  </p>
                ))}
              <Link to="/live">View live classes</Link>
              <button onClick={() => R(true)}>Mark all read</button>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
