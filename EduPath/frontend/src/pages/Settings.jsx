import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Head, I, toast } from "../components/ui";
import { categories, defaultProfile } from "../data/catalog";
import useLocal from "../hooks/useLocal";
import { api } from "../services/store";
const panes = [
  ["Profile", "UserRound"],
  ["Learning preferences", "BookOpen"],
  ["Appearance", "Sun"],
  ["Notifications", "Bell"],
  ["Privacy & security", "ShieldCheck"],
  ["Subscription", "Award"],
];
const asArray = (value) =>
  Array.isArray(value)
    ? value
    : (value || "")
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean);
export default function Settings() {
  const [section, setSection] = useState("Profile"),
    [profile, saveProfile] = useLocal("profile", defaultProfile),
    [theme, setTheme] = useLocal("theme", "light"),
    [prefs, setPrefs] = useLocal("preferences", {}),
    [plan] = useLocal("plan", "Free"),
    navigate = useNavigate();
  const [interests, setInterests] = useState(() => asArray(profile.interests)),
    [photo, setPhoto] = useState(profile.photo || "");
  const switches =
    section === "Notifications"
      ? [
          ["Class reminders", "Workshops you have marked in Live Classes."],
          ["Study reminders", "Scheduled tasks with reminders enabled."],
          ["Course updates", "Course activity in your notification center."],
        ]
      : [
          [
            "Show profile to classmates",
            "Display your profile name on new community posts.",
          ],
          [
            "Share achievements",
            "Show earned certificate totals on new community posts.",
          ],
        ];
  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .map((s) => s[0])
    .join("")
    .slice(0, 2);
  return (
    <>
      <Head
        title="Settings"
        sub="Manage your account and personalize how you learn."
      />
      <div className="settings-layout">
        <nav aria-label="Settings sections" className="settings-menu">
          {panes.map(([label, icon]) => (
            <button
              key={label}
              aria-current={section === label ? "page" : undefined}
              className={section === label ? "current" : ""}
              onClick={() => setSection(label)}
            >
              <I n={icon} size={17} />
              {label}
              <I n="ChevronRight" size={13} />
            </button>
          ))}
        </nav>
        <div className="settings-sheet">
          <div className="sheet-title">
            <h2>{section === "Profile" ? "Personal profile" : section}</h2>
          </div>
          {section === "Profile" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fields = Object.fromEntries(
                  new FormData(e.currentTarget),
                );
                if (!fields.name.trim()) return toast("Enter your name");
                saveProfile({
                  ...profile,
                  ...fields,
                  name: fields.name.trim(),
                  photo,
                });
                toast("Profile saved");
              }}
            >
              <div className="identity-block">
                <span className="profile-portrait">
                  {photo ? <img src={photo} alt="Profile" /> : initials}
                </span>
                <div>
                  <strong>{profile.name}</strong>
                  <small>{profile.email}</small>
                  <label className="photo-picker">
                    Change photo
                    <input
                      aria-label="Change profile photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files[0];
                        if (!f) return;
                        if (!f.type.startsWith("image/") || f.size > 500000)
                          return toast("Choose an image under 500 KB");
                        const reader = new FileReader();
                        reader.onload = () => setPhoto(reader.result);
                        reader.readAsDataURL(f);
                      }}
                    />
                  </label>
                </div>
                {photo && (
                  <button type="button" onClick={() => setPhoto("")}>
                    Remove photo
                  </button>
                )}
              </div>
              <div className="settings-fields">
                {[
                  ["name", "Full name", "text"],
                  ["email", "Email address", "email"],
                  ["education", "Education", "text"],
                  ["skills", "Skills", "text"],
                ].map(([name, label, type]) => (
                  <label key={name}>
                    {label}
                    <input
                      name={name}
                      type={type}
                      required={["name", "email"].includes(name)}
                      defaultValue={profile[name] || ""}
                      placeholder={
                        name === "education"
                          ? "School or university"
                          : name === "skills"
                            ? "React, Python, design…"
                            : undefined
                      }
                    />
                  </label>
                ))}
              </div>
              <div className="savebar">
                <button className="primary">Save profile</button>
              </div>
            </form>
          ) : section === "Learning preferences" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveProfile({
                  ...profile,
                  ...Object.fromEntries(new FormData(e.currentTarget)),
                  interests,
                });
                toast("Learning preferences saved");
              }}
            >
              <div className="settings-fields">
                <label>
                  Current skill level
                  <select name="level" defaultValue={profile.level}>
                    {["Beginner", "Intermediate", "Advanced"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Learning language
                  <select
                    name="language"
                    defaultValue={profile.language || "English"}
                  >
                    {["English", "Hindi", "Spanish"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              </div>
              <h3>Learning interests</h3>
              <p>Choose topics for your dashboard recommendations.</p>
              <div className="interest-cloud">
                {categories.map((c) => (
                  <button
                    type="button"
                    key={c}
                    aria-pressed={interests.includes(c)}
                    onClick={() =>
                      setInterests(
                        interests.includes(c)
                          ? interests.filter((x) => x !== c)
                          : [...interests, c],
                      )
                    }
                  >
                    {interests.includes(c) ? "✓ " : ""}
                    {c}
                  </button>
                ))}
              </div>
              <div className="savebar">
                <button className="primary">Save preferences</button>
              </div>
            </form>
          ) : section === "Appearance" ? (
            <div className="theme-options">
              {["light", "dark"].map((t) => (
                <button
                  key={t}
                  aria-pressed={theme === t}
                  onClick={() => setTheme(t)}
                >
                  <span className={"theme-demo theme-" + t}>
                    <i />
                    <b />
                    <em />
                  </span>
                  <strong>
                    {t === "light" ? "Light" : "Dark"} mode{" "}
                    {theme === t ? "✓" : ""}
                  </strong>
                </button>
              ))}
            </div>
          ) : section === "Subscription" ? (
            <>
              <div className="plan-summary">
                <I n="Award" />
                <div>
                  <h3>{plan} plan</h3>
                  <p>
                    {plan === "Free"
                      ? "Free course access and personal learning tools."
                      : "Full catalog access and career learning tools."}
                  </p>
                </div>
              </div>
              <Link className="primary" to="/billing">
                Manage plan & invoices
              </Link>
            </>
          ) : (
            <>
              {switches.map(([key, desc]) => (
                <label className="pref-row" key={key}>
                  <span>
                    <strong>{key}</strong>
                    <small>{desc}</small>
                  </span>
                  <input
                    role="switch"
                    aria-label={key}
                    type="checkbox"
                    checked={prefs[key] ?? key !== "Share achievements"}
                    onChange={(e) =>
                      setPrefs({ ...prefs, [key]: e.target.checked })
                    }
                  />
                </label>
              ))}
              {section === "Privacy & security" && (
                <div className="pref-row">
                  <div>
                    <strong>Account password</strong>
                    <small>Current session · Demo account</small>
                  </div>
                  <Link to="/reset-password">Change password</Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <div className="settings-access">
        <div>
          <h2>Workspace access</h2>
          <p>Open another workspace with your demo account.</p>
        </div>
        <div className="filters">
          <Link to="/instructor">Instructor dashboard</Link>
          <Link to="/admin">Admin dashboard</Link>
          <Link to="/home">Public website</Link>
          <button
            onClick={() => {
              api.write("signed-in", false);
              navigate("/login");
            }}
          >
            Log out
          </button>
        </div>
      </div>
    </>
  );
}
