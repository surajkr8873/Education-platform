import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import edupathLogo from "../assets/edupath-logo.png";

// Unified EduPath Certificate Visual Design (JavaScript Obsidian & Gold Foil Edition)
// Every certificate shares this exact visual style; only the subject title, pill label,
// seal text, recipient name, date, metrics, registration ID, and scannable QR change.
const UNIFIED_CERT_STYLE = {
  accent: "#f7df6e",
  foil: "#e8be5a",
  foilDeep: "#9b7421",
  accentSoft: "rgba(247, 223, 110, 0.14)",
  surface: "#000000",
  border: "#8c7435",
  borderInner: "rgba(247, 223, 110, 0.32)",
  ink: "#fbf9ef",
  muted: "#bfb699",
  qrBg: "#fbf9ef",
  qrInk: "#15130b",
};

const THEME_LABELS = {
  python: "PYTHON CERTIFICATION",
  javascript: "JAVASCRIPT CERTIFICATION",
  typescript: "TYPESCRIPT CERTIFICATION",
  flutter: "FLUTTER CERTIFICATION",
  dart: "DART CERTIFICATION",
  clang: "C LANGUAGE CERTIFICATION",
  cpp: "C++ CERTIFICATION",
  java: "JAVA CERTIFICATION",
  csharp: "C# .NET CERTIFICATION",
  golang: "GO (GOLANG) CERTIFICATION",
  rust: "RUST SYSTEMS CERTIFICATION",
  kotlin: "KOTLIN CERTIFICATION",
  swift: "SWIFT iOS CERTIFICATION",
  php: "PHP BACKEND CERTIFICATION",
  ruby: "RUBY CERTIFICATION",
  blood: "BLOOD LANGUAGE CERTIFICATION",
  rattle: "RATTLE LANGUAGE CERTIFICATION",
  rlang: "R STATISTICAL CERTIFICATION",
  scala: "SCALA CERTIFICATION",
  htmlcss: "HTML & CSS CERTIFICATION",
  webdev: "FULL STACK CERTIFICATION",
  dsa: "DSA & ALGORITHMS CERTIFICATION",
  cyber: "CYBERSECURITY CERTIFICATION",
  uiux: "UI/UX DESIGN CERTIFICATION",
  cloud: "CLOUD ARCHITECTURE CERTIFICATION",
  devops: "DEVOPS CERTIFICATION",
  sqldb: "SQL & DATABASE CERTIFICATION",
  aiml: "AI & ML CERTIFICATION",
  datascience: "DATA SCIENCE CERTIFICATION",
  fundamentals: "COMPUTER FUNDAMENTALS CERTIFICATION",
  marketing: "DIGITAL MARKETING CERTIFICATION",
  typing: "ENGLISH TYPING CERTIFICATION",
  "english-typing": "ENGLISH TYPING CERTIFICATION",
};

function CornerOrnament({ position }) {
  return (
    <svg
      className={`cert-corner cert-corner-${position}`}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 34V8C2 4.686 4.686 2 8 2H34"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M7 28V11C7 8.79 8.79 7 11 7H28"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.65"
      />
      <circle cx="7" cy="7" r="2.2" fill="currentColor" />
    </svg>
  );
}

function WatermarkRosette() {
  return (
    <svg
      className="cert-watermark"
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="130"
        cy="130"
        r="118"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="130"
        cy="130"
        r="96"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle
        cx="130"
        cy="130"
        r="74"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 5"
      />
      <circle cx="130" cy="130" r="52" stroke="currentColor" strokeWidth="1" />
      <path
        d="M130 16L144 106L234 130L144 154L130 244L116 154L26 130L116 106Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function EmbossedSeal({ sealText, foil, foilDeep, compact }) {
  return (
    <div className="cert-medallion" aria-hidden="true">
      <svg
        width={compact ? 48 : 74}
        height={compact ? 56 : 86}
        viewBox="0 0 80 94"
        fill="none"
      >
        <path
          d="M28 54L19 90L31 82L38 92L42 56Z"
          fill={foilDeep}
          opacity="0.92"
        />
        <path
          d="M52 54L61 90L49 82L42 92L38 56Z"
          fill={foil}
          opacity="0.9"
        />
        <circle cx="40" cy="36" r="30" fill={foilDeep} />
        <circle
          cx="40"
          cy="36"
          r="27"
          fill={foil}
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle
          cx="40"
          cy="36"
          r="21.5"
          fill="none"
          stroke={foilDeep}
          strokeWidth="1.4"
          strokeDasharray="2.5 2.5"
        />
        <path
          d="M40 21L43.6 29.2L52.5 30L45.7 35.8L47.8 44.5L40 39.8L32.2 44.5L34.3 35.8L27.5 30L36.4 29.2L40 21Z"
          fill="#121612"
          opacity="0.82"
        />
      </svg>
      <span className="cert-medallion-label">{sealText}</span>
    </div>
  );
}

function SignatureFlourish() {
  return (
    <svg
      className="cert-signature-svg"
      viewBox="0 0 150 34"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 25C18 8, 28 5, 25 22C23 30, 34 14, 42 15C48 16, 44 26, 54 22C62 18, 67 8, 72 19C76 28, 86 14, 96 17C105 20, 114 23, 142 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniQrSvg({ color }) {
  const cells = [
    [0, 0], [1, 0], [2, 0], [4, 0], [6, 0], [7, 0], [8, 0],
    [0, 1], [2, 1], [5, 1], [6, 1], [8, 1],
    [0, 2], [1, 2], [2, 2], [4, 2], [6, 2], [7, 2], [8, 2],
    [1, 4], [3, 4], [4, 4], [6, 4], [8, 4],
    [0, 5], [2, 5], [5, 5], [7, 5],
    [0, 6], [1, 6], [2, 6], [4, 6], [6, 6], [8, 6],
    [0, 7], [2, 7], [3, 7], [5, 7], [7, 7],
    [0, 8], [1, 8], [2, 8], [4, 8], [6, 8], [8, 8],
  ];
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 9 9"
      fill={color}
      aria-hidden="true"
      className="cert-art-qr"
    >
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="0.86" height="0.86" rx="0.14" />
      ))}
    </svg>
  );
}

export default function CertificateArt({
  theme = "javascript",
  badge = "",
  title = "JavaScript Programming",
  recipient = "Suraj Kumar",
  code = "EP-2026-JS-4092",
  sealText = "CERTIFIED",
  date = "28 December 2026",
  subtitleLine = "",
  metricsLine = "",
  qrSvg = "",
  qrUrl = "",
  verifyPath = "",
  compact = false,
}) {
  const t = UNIFIED_CERT_STYLE;
  const pillLabel =
    (badge && /CERTIFICATION$/i.test(badge.trim()) ? badge.trim() : "") ||
    THEME_LABELS[theme] ||
    badge ||
    `${String(title || "EDUPATH").toUpperCase()} CERTIFICATION`;

  const resolvedQrSrc = qrSvg
    ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg)}`
    : qrUrl || "";

  const qrElement = resolvedQrSrc ? (
    <img
      src={resolvedQrSrc}
      alt={`Verification QR code for ${code}`}
      className="cert-art-qr cert-art-qr-real"
      width={compact ? 42 : 68}
      height={compact ? 42 : 68}
    />
  ) : (
    <MiniQrSvg color={t.qrInk} />
  );

  return (
    <div
      className={[
        "cert-art",
        compact ? "is-compact" : "is-large",
        "is-dark-foil",
      ].join(" ")}
      style={{
        "--cert-accent": t.accent,
        "--cert-foil": t.foil,
        "--cert-foil-deep": t.foilDeep,
        "--cert-soft": t.accentSoft,
        "--cert-surface": t.surface,
        "--cert-border": t.border,
        "--cert-border-inner": t.borderInner,
        "--cert-ink": t.ink,
        "--cert-muted": t.muted,
        "--cert-qr-bg": t.qrBg,
        "--cert-qr-ink": t.qrInk,
      }}
    >
      <div className="cert-top-ribbon" aria-hidden="true" />

      <div className="cert-art-frame">
        <CornerOrnament position="tl" />
        <CornerOrnament position="tr" />
        <CornerOrnament position="bl" />
        <CornerOrnament position="br" />
        <WatermarkRosette />

        <div className="cert-art-head">
          <div className="cert-art-brand-wrap">
            <span className="cert-brand-emblem is-logo-emblem">
              <img
                src={edupathLogo}
                alt=""
                className="cert-logo-img"
                aria-hidden="true"
              />
            </span>
            <div>
              <span className="cert-art-brand">EduPath</span>
              <span className="cert-brand-sub">LEARNING ACADEMY</span>
            </div>
          </div>

          <span className="cert-art-pill">
            <ShieldCheck size={compact ? 11 : 14} aria-hidden="true" />
            {pillLabel}
          </span>
        </div>

        <div className="cert-art-body">
          <div className="cert-art-kicker-row">
            <i />
            <span className="cert-art-kicker">CERTIFICATE OF ACHIEVEMENT</span>
            <i />
          </div>

          <div className="cert-art-sub cert-italic">
            This is proudly presented to
          </div>

          <div className="cert-art-recipient">{recipient}</div>
          <div className="cert-name-rule" aria-hidden="true" />

          <div className="cert-art-sub">
            {subtitleLine ||
              "for successfully completing the official 100-question mastery quiz in"}
          </div>

          <div className="cert-title-plaque">{title}</div>

          {metricsLine && (
            <div className="cert-metrics-line">{metricsLine}</div>
          )}
        </div>

        <div className="cert-art-foot">
          <div className="cert-sign-col">
            <SignatureFlourish />
            <div className="cert-sign-line" />
            <strong>Academic Director</strong>
            <span>Issued {date}</span>
            <small className="cert-id-code">{code}</small>
          </div>

          <EmbossedSeal
            sealText={sealText}
            foil={t.foil}
            foilDeep={t.foilDeep}
            compact={compact}
          />

          <div className="cert-qr-col">
            {verifyPath ? (
              <Link
                to={verifyPath}
                className="cert-art-verify cert-art-verify-link"
                title={`Verify registration ${code}`}
              >
                {qrElement}
              </Link>
            ) : (
              <div className="cert-art-verify">{qrElement}</div>
            )}
            <small>{resolvedQrSrc ? "SCAN TO VERIFY" : "VERIFIED ID"}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
