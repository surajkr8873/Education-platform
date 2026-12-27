import { staticPreview, routeUrl } from "./utils/runtime";
import React, { lazy, Suspense, useState, useEffect } from "react";
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";
import Shell from "./layouts/Shell";
import Dashboard from "./pages/Dashboard";
import { Catalog, Detail, Classroom } from "./pages/Courses";
import { PublicLayout, Home, Info } from "./pages/Public";
import Settings from "./pages/Settings";
import { Auth, Billing } from "./pages/Account";
import { Management } from "./pages/Management";
import { Notes, Assistant, Exams } from "./features/Tools";
import { Roadmaps, Live, Projects } from "./features/Tracks";
import { Community, Analytics, Certificates, Career } from "./features/People";
import Planner from "./features/Planner";
import useLocal from "./hooks/useLocal";
const Router = staticPreview ? HashRouter : BrowserRouter;
const Coding = lazy(() => import("./features/Playground"));
export class Boundary extends React.Component {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <main className="publicmain">
        <h1>Something went wrong</h1>
        <p>The workspace could not display this page.</p>
        <a href={routeUrl("/")}>Return to dashboard</a>
      </main>
    ) : (
      this.props.children
    );
  }
}
export default function App() {
  const [theme] = useLocal("theme", "light"),
    [msg, M] = useState("");
  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);
  useEffect(() => {
    let t;
    function show(e) {
      M(e.detail);
      clearTimeout(t);
      t = setTimeout(() => M(""), 3000);
    }
    window.addEventListener("edu-toast", show);
    return () => {
      clearTimeout(t);
      window.removeEventListener("edu-toast", show);
    };
  }, []);
  const pages = {
    "/": <Dashboard />,
    "/dashboard": <Dashboard />,
    "/courses": <Catalog key="catalog" />,
    "/courses/:id": <Detail />,
    "/classroom/:id": <Classroom />,
    "/learning": <Catalog mine key="learning" />,
    "/roadmaps": <Roadmaps />,
    "/coding": <Coding />,
    "/live": <Live />,
    "/assistant": <Assistant />,
    "/notes": <Notes />,
    "/exams": <Exams />,
    "/assignments": <Projects assign key="assign" />,
    "/projects": <Projects key="projects" />,
    "/planner": <Planner />,
    "/community": <Community />,
    "/analytics": <Analytics />,
    "/certificates": <Certificates />,
    "/career": <Career />,
    "/settings": <Settings />,
    "/billing": <Billing />,
    "/instructor": <Management key="teacher" />,
    "/admin": <Management admin key="admin" />,
    "/help": <Info />,
  };
  return (
    <Router>
      <Boundary>
        <Suspense
          fallback={
            <div role="status" className="loading">
              Loading workspace…
            </div>
          }
        >
          <Routes>
            <Route element={<Shell />}>
              {Object.entries(pages).map(([path, element]) => (
                <Route key={path} path={path} element={element} />
              ))}
            </Route>
            <Route element={<PublicLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/all-courses" element={<Catalog />} />
              <Route path="/programs" element={<Roadmaps />} />
              <Route path="/pricing" element={<Billing />} />
              <Route path="/verify" element={<Certificates verify />} />
              {["/about", "/contact", "/privacy", "/terms"].map((p) => (
                <Route key={p} path={p} element={<Info />} />
              ))}
              {[
                "/login",
                "/register",
                "/google",
                "/verify-email",
                "/forgot-password",
                "/reset-password",
                "/onboarding",
              ].map((p) => (
                <Route key={p} path={p} element={<Auth key={p} />} />
              ))}
              <Route
                path="*"
                element={
                  <div className="panel">
                    <small>404</small>
                    <h1>Page not found</h1>
                    <p>This path doesn’t lead to a learning page.</p>
                    <Link to="/">Return to dashboard →</Link>
                  </div>
                }
              />
            </Route>
          </Routes>
        </Suspense>
      </Boundary>
      {msg && (
        <div className="toast" role="status">
          {msg}
        </div>
      )}
    </Router>
  );
}
