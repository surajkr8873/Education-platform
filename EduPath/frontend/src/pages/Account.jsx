import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Head, Tabs, Modal, toast } from "../components/ui";
import useLocal from "../hooks/useLocal";
import { defaultProfile, categories } from "../data/catalog";
import { api } from "../services/store";
export function Auth() {
  let stage = useLocation().pathname.slice(1),
    nav = useNavigate(),
    [profile, P] = useLocal("profile", defaultProfile),
    [interests, S] = useState(
      Array.isArray(profile.interests)
        ? profile.interests
        : (profile.interests || "")
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean),
    ),
    [error, E] = useState("");
  const titles = {
    login: "Welcome back",
    register: "Create your account",
    google: "Choose a demo account",
    "verify-email": "Verify your email",
    "forgot-password": "Forgot password",
    "reset-password": "Reset your password",
    onboarding: "Personalize your learning",
  };
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    if (stage === "register") {
      P({ ...profile, name: f.get("name"), email: f.get("email") });
      nav("/verify-email");
    } else if (stage === "verify-email") {
      if (f.get("code") !== "123456") return E("Enter the demo code 123456.");
      nav("/onboarding");
    } else if (stage === "forgot-password") nav("/reset-password");
    else if (stage === "reset-password") {
      toast("Demo password reset complete");
      nav("/login");
    } else if (stage === "onboarding") {
      P({ ...profile, interests, level: f.get("level") });
      api.write("signed-in", true);
      nav("/");
    } else {
      P({ ...profile, email: f.get("email") || profile.email });
      api.write("signed-in", true);
      nav("/");
    }
  }
  return (
    <div className="panel authcard">
      <h1>{titles[stage]}</h1>
      <p>Simulated authentication. Use demo details.</p>
      <form key={stage} onSubmit={submit}>
        {stage === "google" ? (
          <button>Continue as {profile.name}</button>
        ) : (
          <>
            {stage === "register" && (
              <label>
                Name
                <input name="name" required autoComplete="name" />
              </label>
            )}
            {["login", "register", "forgot-password"].includes(stage) && (
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="student@example.com"
                />
              </label>
            )}
            {["login", "register", "reset-password"].includes(stage) && (
              <label>
                Demo password
                <input
                  type="password"
                  minLength={6}
                  required
                  placeholder="At least 6 characters"
                />
              </label>
            )}
            {stage === "verify-email" && (
              <label>
                Verification code · use 123456
                <input name="code" required pattern="[0-9]{6}" />
              </label>
            )}
            {stage === "onboarding" && (
              <>
                <h3>Learning interests</h3>
                <div className="filters">
                  {categories.map((c) => (
                    <button
                      type="button"
                      className={interests.includes(c) ? "selected" : ""}
                      key={c}
                      onClick={() =>
                        S(
                          interests.includes(c)
                            ? interests.filter((x) => x !== c)
                            : [...interests, c],
                        )
                      }
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <label>
                  Skill level
                  <select name="level">
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </label>
              </>
            )}
            {error && <p role="alert">{error}</p>}
            <button className="primary">
              {stage === "login"
                ? "Sign in"
                : stage === "register"
                  ? "Create account"
                  : stage === "onboarding"
                    ? "Finish onboarding"
                    : "Continue"}
            </button>
          </>
        )}
      </form>
      {["login", "register"].includes(stage) && (
        <>
          <Link to="/google">Continue with Google (demo)</Link>
          <Link to="/forgot-password">Forgot password?</Link>
          <Link to={stage === "login" ? "/register" : "/login"}>
            {stage === "login" ? "Create an account" : "Sign in"}
          </Link>
        </>
      )}
    </div>
  );
}
export function Billing() {
  const [plan, P] = useLocal("plan", "Free"),
    [bills, B] = useLocal("bills", []),
    [modal, M] = useState(""),
    [invoice, I] = useState(null);
  return (
    <>
      <Head
        title="Plans & billing"
        sub="Choose the learning plan that works for you. All transactions are simulated."
      />
      <div className="tilegrid">
        {["Free", "Pro"].map((n) => (
          <div className="panel" key={n}>
            <small>{plan === n ? "CURRENT PLAN" : "EDUPATH"}</small>
            <h2>{n}</h2>
            <h1>
              {n === "Free" ? "$0" : "$12"}
              <small> / month</small>
            </h1>
            <p>
              {n === "Free"
                ? "Free courses, notes, and community access."
                : "Full catalog, live workshops, and career resources."}
            </p>
            <button disabled={plan === n} onClick={() => M(n)}>
              {plan === n ? "Current plan" : "Choose " + n}
            </button>
          </div>
        ))}
      </div>
      <h2 style={{ marginTop: 24 }}>Billing history</h2>
      {bills.length ? (
        bills.map((b) => (
          <button className="row" key={b.id} onClick={() => I(b)}>
            {b.date} · {b.plan} · ${b.amount} · View invoice
          </button>
        ))
      ) : (
        <p>Your demo invoices will appear here after checkout.</p>
      )}
      {modal && (
        <Modal title="Demo checkout" close={() => M("")}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              P(modal);
              B([
                {
                  id: Date.now(),
                  date: new Date().toLocaleDateString(),
                  plan: modal,
                  amount: modal === "Pro" ? 12 : 0,
                  method: e.target.method.value,
                },
                ...bills,
              ]);
              M("");
              toast("Demo subscription updated");
            }}
          >
            <p>
              {modal} plan · {modal === "Pro" ? "$12" : "$0"} per month
            </p>
            <label>
              Simulated payment method
              <select name="method">
                <option>Demo card · 4242</option>
                <option>Demo wallet</option>
              </select>
            </label>
            <button className="primary">Confirm simulated checkout</button>
          </form>
        </Modal>
      )}
      {invoice && (
        <Modal title="Sample invoice" close={() => I(null)}>
          <p>Invoice #{invoice.id}</p>
          <p>
            {invoice.date} · {invoice.plan} subscription
          </p>
          <p>
            {invoice.method} · Total ${invoice.amount}
          </p>
        </Modal>
      )}
    </>
  );
}
