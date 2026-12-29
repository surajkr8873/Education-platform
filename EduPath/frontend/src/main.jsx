import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, useLocation } from "react-router-dom";
import Account from "./Account";
import { SessionProvider, useSession } from "./studio/session";
import "./styles/studio.css";
import "./styles/account.css";

const Workspace = lazy(() => import("./App"));
const loading = (
  <div className="entry-status" role="status">
    Opening EduPath…
  </div>
);

function Entry() {
  const { mode, user } = useSession();
  const location = useLocation();
  const authMode =
    location.pathname === "/register"
      ? "register"
      : location.pathname === "/forgot-password"
        ? "forgot"
        : location.pathname === "/login"
          ? "login"
          : null;
  if (mode === "loading") return loading;
  if (!user) {
    return authMode ? (
      <Account key={location.pathname} mode={authMode} />
    ) : (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search + location.hash }}
      />
    );
  }
  if (authMode) {
    const from = location.state?.from;
    return <Navigate to={/^\/(?![\/\\])/.test(from) ? from : "/"} replace />;
  }
  return (
    <Suspense fallback={loading}>
      <Workspace key={user.owner} />
    </Suspense>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <SessionProvider>
      <Entry />
    </SessionProvider>
  </BrowserRouter>,
);
