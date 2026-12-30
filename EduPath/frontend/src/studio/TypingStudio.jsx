import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Gauge,
  Keyboard,
  Printer,
  QrCode,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Timer,
  Trophy,
} from "lucide-react";
import CertificateArt from "./CertificateArt";
import { accountStorage, request, useSession } from "./session";
import {
  getSavedTypingCertificate,
  saveTypingCertificate,
} from "./quizProgress";

export const TYPING_STATS_KEY = "edupath_typing_stats_v1";
export const TYPING_CERT_MIN_WPM = 60;
export const TYPING_CERT_MIN_ACC = 60;
export const TYPING_CERT_MIN_SEC = 10;

export function getTypingRank(wpm) {
  const speed = Number(wpm) || 0;
  if (speed >= 80) return { label: "Elite Master", tier: "elite" };
  if (speed >= 60) return { label: "Certified Pro", tier: "pro" };
  if (speed >= 45) return { label: "Proficient", tier: "good" };
  if (speed >= 30) return { label: "Intermediate", tier: "mid" };
  return { label: "Beginner", tier: "start" };
}

const ENGLISH_WORDS = [
  "the", "be", "of", "and", "to", "in", "that", "have", "for", "not",
  "with", "you", "this", "but", "from", "they", "say", "will", "would", "make",
  "like", "time", "just", "know", "take", "people", "into", "year", "your", "good",
  "some", "could", "them", "other", "than", "then", "now", "look", "only", "come",
  "over", "think", "also", "back", "after", "work", "first", "well", "even", "want",
  "give", "most", "find", "hand", "high", "keep", "last", "long", "great", "little",
  "world", "still", "try", "ask", "need", "feel", "become", "leave", "mean", "play",
  "move", "live", "hold", "bring", "happen", "write", "provide", "sit", "stand", "lose",
  "meet", "learn", "change", "lead", "watch", "follow", "stop", "create", "speak", "read",
  "allow", "add", "spend", "grow", "open", "walk", "win", "offer", "build", "focus",
  "speed", "skill", "code", "system", "screen", "mouse", "light", "quick", "clean", "track",
  "start", "ready", "clear", "power", "study", "daily", "smart", "index", "logic", "model",
  "cloud", "table", "input", "value", "class", "state", "style", "frame", "stack", "level",
  "point", "order", "guide", "check", "exact", "smooth", "fresh", "train", "dream", "future",
  "energy", "method", "simple", "modern", "strong", "bright", "design", "memory", "server", "client",
  "cursor", "letter", "number", "typing", "rhythm", "steady", "finger", "office", "career", "target",
];

const ENGLISH_PASSAGES = [
  "Consistent daily practice builds strong muscle memory. Keep your eyes on the screen, relax your wrists, and let accuracy lead before pushing for higher speed.",
  "Great developers type smoothly because they focus on rhythm rather than rushing. Every calm keystroke reduces errors and raises your true net words per minute.",
  "Modern software engineering blends problem solving, clean design, and disciplined execution. Small improvements repeated each morning compound into mastery.",
  "Touch typing anchors your left fingers on home row keys and frees your attention for ideas. Aim for ninety five percent accuracy before chasing faster speeds.",
  "Data flows across networks in tiny packets routed through switches and servers. Clear fundamentals make advanced cloud and security topics feel natural.",
];

const TIME_PRESETS = [15, 30, 60, 120];
const WORD_PRESETS = [15, 30, 50, 100];

export function formatTimer(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

export function formatDurationLabel(totalSec) {
  const s = Math.max(1, Math.round(totalSec));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return rem === 0 ? `${m}m` : `${m}m ${rem}s`;
}

export function readTypingStats() {
  const empty = {
    bestWpm: 0,
    avgWpm: 0,
    avgAccuracy: 0,
    totalWordsTyped: 0,
    totalTimeSec: 0,
    testsCompleted: 0,
    history: [],
  };
  try {
    const raw = accountStorage.getItem(TYPING_STATS_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    const history = (Array.isArray(parsed.history) ? parsed.history : []).filter(
      (r) => !String(r?.language || "").startsWith("hindi"),
    );
    const bestWpm = history.length
      ? Math.max(...history.map((r) => Number(r.wpm) || 0))
      : Number(parsed.bestEnglishWpm || parsed.bestWpm || 0);
    const avgWpm = history.length
      ? Math.round(
          history.reduce((s, r) => s + (Number(r.wpm) || 0), 0) / history.length,
        )
      : 0;
    const avgAccuracy = history.length
      ? Math.round(
          history.reduce((s, r) => s + (Number(r.accuracy) || 0), 0) /
            history.length,
        )
      : 0;
    const totalWordsTyped = history.reduce(
      (s, r) => s + (Number(r.wordCount) || 0),
      0,
    );
    const totalTimeSec = history.reduce(
      (s, r) => s + (Number(r.elapsedSec) || 0),
      0,
    );
    return {
      bestWpm,
      avgWpm,
      avgAccuracy,
      totalWordsTyped,
      totalTimeSec,
      testsCompleted: history.length,
      history,
    };
  } catch {
    return empty;
  }
}

export function clearTypingStats() {
  try {
    accountStorage.removeItem(TYPING_STATS_KEY);
  } catch {
    // ignore
  }
}

function saveTypingResult(entry) {
  const prev = readTypingStats();
  const nextHistory = [entry, ...(prev.history || [])].slice(0, 25);
  const bestWpm = Math.max(prev.bestWpm || 0, entry.wpm);
  const stored = {
    bestWpm,
    bestEnglishWpm: bestWpm,
    testsCompleted: nextHistory.length,
    history: nextHistory,
  };
  try {
    accountStorage.setItem(TYPING_STATS_KEY, JSON.stringify(stored));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore
  }
  return readTypingStats();
}

function generateWords({ mode, wordTarget, punctuation, numbers }) {
  if (mode === "passage") {
    const text =
      ENGLISH_PASSAGES[Math.floor(Math.random() * ENGLISH_PASSAGES.length)];
    return text.split(/\s+/);
  }

  const count = mode === "words" ? wordTarget : 95;
  const result = [];
  let lastIdx = -1;
  const puncMarks = [".", ",", ".", "!", "?", ";"];

  for (let i = 0; i < count; i++) {
    if (numbers && i > 0 && i % 7 === 0) {
      result.push(String(Math.floor(10 + Math.random() * 989)));
      continue;
    }
    let idx = Math.floor(Math.random() * ENGLISH_WORDS.length);
    if (idx === lastIdx) idx = (idx + 1) % ENGLISH_WORDS.length;
    lastIdx = idx;
    let word = ENGLISH_WORDS[idx];
    if (punctuation) {
      if (i === 0 || (result[i - 1] || "").endsWith(".")) {
        word = word[0].toUpperCase() + word.slice(1);
      }
      if (i > 0 && i % 6 === 5) {
        word += puncMarks[i % puncMarks.length];
      }
    }
    result.push(word);
  }
  return result;
}

function WpmChart({ timeline }) {
  if (!timeline || timeline.length < 2) return null;
  const width = 560;
  const height = 160;
  const padX = 36;
  const padY = 18;
  const maxWpm = Math.max(
    40,
    ...timeline.map((p) => Math.max(p.wpm, p.raw)),
  );
  const roundedMax = Math.ceil(maxWpm / 20) * 20;
  const xStep = (width - padX * 2) / Math.max(1, timeline.length - 1);

  const toX = (i) => padX + i * xStep;
  const toY = (val) =>
    height - padY - (Math.max(0, val) / roundedMax) * (height - padY * 2);

  const wpmPath = timeline
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(p.wpm).toFixed(1)}`,
    )
    .join(" ");
  const rawPath = timeline
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(p.raw).toFixed(1)}`,
    )
    .join(" ");
  const areaPath = `${wpmPath} L${toX(timeline.length - 1).toFixed(1)},${(height - padY).toFixed(1)} L${padX},${(height - padY).toFixed(1)} Z`;

  return (
    <div className="mt-chart-card">
      <div className="mt-chart-legend">
        <span>
          <i className="mt-dot-wpm" /> Net WPM
        </span>
        <span>
          <i className="mt-dot-raw" /> Raw WPM
        </span>
        <span>
          <i className="mt-dot-err" /> Errors
        </span>
      </div>
      <svg
        className="mt-chart-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="WPM speed over time chart"
      >
        {[0, 0.5, 1].map((ratio) => {
          const val = Math.round(roundedMax * ratio);
          const y = toY(val);
          return (
            <g key={ratio}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="3 4"
              />
              <text
                x={padX - 8}
                y={y + 4}
                textAnchor="end"
                fill="#7f8c7e"
                fontSize="10"
                fontFamily="monospace"
              >
                {val}
              </text>
            </g>
          );
        })}
        <path d={areaPath} fill="rgba(200,246,141,0.09)" />
        <path
          d={rawPath}
          fill="none"
          stroke="rgba(180,194,178,0.45)"
          strokeWidth="1.7"
          strokeDasharray="5 4"
        />
        <path
          d={wpmPath}
          fill="none"
          stroke="#c8f68d"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {timeline.map(
          (p, i) =>
            p.errors > 0 && (
              <circle
                key={i}
                cx={toX(i)}
                cy={toY(p.wpm)}
                r="3.6"
                fill="#ef6f6c"
              />
            ),
        )}
      </svg>
    </div>
  );
}

export default function TypingStudio({ compact = false }) {
  const sessionCtx = useSession();
  const user = sessionCtx?.user || {};
  const sessionMode = sessionCtx?.mode || "static";
  const refreshSession = sessionCtx?.refresh;

  const [mode, setMode] = useState("time"); // time | words | passage
  const [duration, setDuration] = useState(30); // customisable: 5s to 3600s
  const [wordTarget, setWordTarget] = useState(30); // customisable: 5 to 500
  const [punctuation, setPunctuation] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [customMin, setCustomMin] = useState("1");
  const [customSec, setCustomSec] = useState("30");
  const [customWordsInput, setCustomWordsInput] = useState("75");
  const [customErr, setCustomErr] = useState("");

  // Official 60+ WPM Certification & Registration QR state
  const [holderName, setHolderName] = useState(user.name || "");
  const [activeCert, setActiveCert] = useState(() =>
    getSavedTypingCertificate(),
  );
  const [showSavedCert, setShowSavedCert] = useState(false);
  const [certStatus, setCertStatus] = useState({
    loading: false,
    error: "",
    upgraded: false,
    justActivated: false,
  });
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    if (user.name && !holderName) {
      setHolderName(user.name);
    }
  }, [user.name]);

  // Sync any existing DB-activated typing certificate when server is online
  useEffect(() => {
    if (sessionMode !== "online") return;
    let active = true;
    request("typing/stats")
      .then((res) => {
        if (!active || !res?.certificate) return;
        const c = res.certificate;
        const issuedDate = c.issued
          ? new Date(c.issued).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : undefined;
        const synced = saveTypingCertificate({
          registration: c.registration,
          recipientName: c.name,
          wpm: c.wpm,
          rawWpm: c.rawWpm,
          accuracy: c.accuracy,
          duration: c.duration,
          date: issuedDate,
          status: c.status || "ACTIVE",
          qrUrl: c.qrUrl,
          qrSvg: c.qrSvg,
          verifyPath: c.verifyPath,
          verifyUrl: c.verifyUrl,
          dbActivated: true,
        });
        setActiveCert(synced);
      })
      .catch(() => {
        // ignore if offline
      });
    return () => {
      active = false;
    };
  }, [sessionMode, user.owner]);

  const [words, setWords] = useState(() =>
    generateWords({
      mode: "time",
      wordTarget: 30,
      punctuation: false,
      numbers: false,
    }),
  );

  const [typedWords, setTypedWords] = useState([]);
  const [currentInput, setCurrentInput] = useState("");
  const [status, setStatus] = useState("idle"); // idle | running | finished
  const [elapsedMs, setElapsedMs] = useState(0);
  const [focused, setFocused] = useState(true);
  const [timeline, setTimeline] = useState([]);
  const [statsSummary, setStatsSummary] = useState(() => readTypingStats());
  const [isNewBest, setIsNewBest] = useState(false);
  const [resultData, setResultData] = useState(null);

  const startTimeRef = useRef(0);
  const totalKeystrokesRef = useRef(0);
  const errorKeystrokesRef = useRef(0);
  const secErrorsRef = useRef(0);
  const lastRecordedSecRef = useRef(0);
  const inputRef = useRef(null);
  const wordsWrapRef = useRef(null);
  const activeWordRef = useRef(null);
  const tabPressedRef = useRef(false);

  const activeIndex = typedWords.length;
  const activeWord = words[activeIndex] || "";

  const liveRef = useRef({
    typedWords: [],
    currentInput: "",
    words: [],
    status: "idle",
  });
  liveRef.current = { typedWords, currentInput, words, status };

  function computeMetrics(allWords, completedArr, activeInput, elapsedSeconds) {
    const mins = Math.max(elapsedSeconds / 60, 1 / 60);
    let correctChars = 0;
    let incorrectChars = 0;
    let extraChars = 0;
    let missedChars = 0;

    for (let i = 0; i < completedArr.length; i++) {
      const target = allWords[i] || "";
      const typed = completedArr[i] || "";
      const minLen = Math.min(target.length, typed.length);
      for (let j = 0; j < minLen; j++) {
        if (typed[j] === target[j]) correctChars++;
        else incorrectChars++;
      }
      if (typed.length > target.length) {
        extraChars += typed.length - target.length;
      } else if (typed.length < target.length) {
        missedChars += target.length - typed.length;
      }
      if (typed === target) correctChars++;
    }

    const curTarget = allWords[completedArr.length] || "";
    const curMin = Math.min(curTarget.length, activeInput.length);
    for (let j = 0; j < curMin; j++) {
      if (activeInput[j] === curTarget[j]) correctChars++;
      else incorrectChars++;
    }
    if (activeInput.length > curTarget.length) {
      extraChars += activeInput.length - curTarget.length;
    }

    const totalTypedChars = correctChars + incorrectChars + extraChars;
    const wpm = Math.max(0, Math.round(correctChars / 5 / mins));
    const rawWpm = Math.max(0, Math.round(totalTypedChars / 5 / mins));
    const totalAttempts = Math.max(
      1,
      totalKeystrokesRef.current || totalTypedChars,
    );
    const accuracy = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          ((totalAttempts - errorKeystrokesRef.current) / totalAttempts) * 100,
        ),
      ),
    );

    return {
      wpm,
      rawWpm,
      accuracy,
      correctChars,
      incorrectChars,
      extraChars,
      missedChars,
    };
  }

  async function activateTypingCertificate(entry, customRecipientName) {
    const cleanName =
      (customRecipientName ?? holderName).trim() ||
      user.name ||
      "EduPath Learner";
    setCertStatus({
      loading: true,
      error: "",
      upgraded: false,
      justActivated: false,
    });
    if (sessionMode !== "online") {
      const localSaved = saveTypingCertificate({
        recipientName: cleanName,
        wpm: entry.wpm,
        rawWpm: entry.rawWpm,
        accuracy: entry.accuracy,
        duration: entry.elapsedSec,
        status: "ACTIVE",
        dbActivated: false,
      });
      setActiveCert(localSaved);
      setCertStatus({
        loading: false,
        error: "",
        upgraded: false,
        justActivated: true,
      });
      return;
    }
    try {
      const res = await request("typing/certify", "POST", {
        name: cleanName,
        wpm: entry.wpm,
        rawWpm: entry.rawWpm,
        accuracy: entry.accuracy,
        consistency: entry.consistency,
        duration: entry.elapsedSec,
        mode: entry.mode,
        wordCount: entry.wordCount,
      });
      const c = res.certificate || {};
      const issuedDate = c.issued
        ? new Date(c.issued).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : undefined;
      const saved = saveTypingCertificate({
        registration: res.registration,
        recipientName: c.name || cleanName,
        wpm: c.wpm || entry.wpm,
        rawWpm: c.rawWpm || entry.rawWpm,
        accuracy: c.accuracy || entry.accuracy,
        duration: c.duration || entry.elapsedSec,
        date: issuedDate,
        status: res.status || "ACTIVE",
        qrUrl: res.qrUrl,
        qrSvg: res.qrSvg,
        verifyPath: res.verifyPath,
        verifyUrl: res.verifyUrl,
        dbActivated: true,
      });
      setActiveCert(saved);
      setCertStatus({
        loading: false,
        error: "",
        upgraded: Boolean(res.upgraded),
        justActivated: true,
      });
      refreshSession?.().catch(() => {});
    } catch (err) {
      if (err?.status === 400) {
        setCertStatus({
          loading: false,
          error:
            err?.message ||
            "Could not activate typing certificate. Please retry.",
          upgraded: false,
          justActivated: false,
        });
      } else {
        const localSaved = saveTypingCertificate({
          recipientName: cleanName,
          wpm: entry.wpm,
          rawWpm: entry.rawWpm,
          accuracy: entry.accuracy,
          duration: entry.elapsedSec,
          status: "ACTIVE",
          dbActivated: false,
        });
        setActiveCert(localSaved);
        setCertStatus({
          loading: false,
          error: "",
          upgraded: false,
          justActivated: true,
        });
      }
    }
  }

  function startOfficialCertTest() {
    setShowSavedCert(false);
    setMode("time");
    setDuration(60);
    setPunctuation(false);
    setNumbers(false);
    setCustomOpen(false);
    resetTest(false, {
      mode: "time",
      punctuation: false,
      numbers: false,
    });
  }

  function copyToClipboard(text, key) {
    if (!text) return;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2000);
  }

  function downloadQrSvgFile(cert) {
    if (!cert) return;
    if (cert.qrSvg) {
      const blob = new Blob([cert.qrSvg], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `EduPath_QR_${cert.code || "Typing"}.svg`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } else if (cert.qrUrl) {
      window.open(`${cert.qrUrl}?download=1`, "_blank", "noopener");
    }
  }

  function finishTest(finalCompleted, finalInput, early = false) {
    const elapsedSec = Math.max(
      1,
      mode === "time" && !early
        ? duration
        : (Date.now() - startTimeRef.current) / 1000,
    );
    const m = computeMetrics(words, finalCompleted, finalInput, elapsedSec);

    const wpmSamples = timeline.map((t) => t.wpm).filter((v) => v > 0);
    let consistency = 100;
    if (wpmSamples.length >= 2) {
      const mean = wpmSamples.reduce((s, v) => s + v, 0) / wpmSamples.length;
      const variance =
        wpmSamples.reduce((s, v) => s + (v - mean) ** 2, 0) / wpmSamples.length;
      const cv = mean > 0 ? Math.sqrt(variance) / mean : 0;
      consistency = Math.max(0, Math.min(100, Math.round((1 - cv) * 100)));
    }

    const prevBest = readTypingStats().bestWpm || 0;
    const roundedSec = Math.round(elapsedSec);
    const wordCount = finalCompleted.length + (finalInput.trim() ? 1 : 0);
    const qualifies =
      m.wpm >= TYPING_CERT_MIN_WPM &&
      m.accuracy >= TYPING_CERT_MIN_ACC &&
      (roundedSec >= TYPING_CERT_MIN_SEC || wordCount >= 10);

    const entry = {
      ...m,
      consistency,
      elapsedSec: roundedSec,
      language: "english",
      mode,
      duration: mode === "time" ? duration : roundedSec,
      wordCount,
      qualifies,
      date: new Date().toISOString(),
    };
    const updatedStats = saveTypingResult(entry);
    setStatsSummary(updatedStats);
    setIsNewBest(m.wpm > 0 && m.wpm > prevBest);
    setResultData(entry);
    setShowSavedCert(false);
    setStatus("finished");

    if (qualifies) {
      activateTypingCertificate(entry);
    } else {
      setCertStatus({
        loading: false,
        error: "",
        upgraded: false,
        justActivated: false,
      });
      if (sessionMode === "online") {
        request("typing/record", "POST", {
          wpm: entry.wpm,
          rawWpm: entry.rawWpm,
          accuracy: entry.accuracy,
          consistency: entry.consistency,
          duration: entry.elapsedSec,
          mode: entry.mode,
          wordCount: entry.wordCount,
        }).catch(() => {});
      }
    }
  }

  function resetTest(reuseSameWords = false, overrides = {}) {
    const nextMode = overrides.mode ?? mode;
    const nextWordTarget = overrides.wordTarget ?? wordTarget;
    const nextPunc = overrides.punctuation ?? punctuation;
    const nextNums = overrides.numbers ?? numbers;

    if (!reuseSameWords) {
      setWords(
        generateWords({
          mode: nextMode,
          wordTarget: nextWordTarget,
          punctuation: nextPunc,
          numbers: nextNums,
        }),
      );
    }
    setTypedWords([]);
    setCurrentInput("");
    setStatus("idle");
    setElapsedMs(0);
    setTimeline([]);
    setResultData(null);
    setIsNewBest(false);
    setShowSavedCert(false);
    setCertStatus({
      loading: false,
      error: "",
      upgraded: false,
      justActivated: false,
    });
    startTimeRef.current = 0;
    totalKeystrokesRef.current = 0;
    errorKeystrokesRef.current = 0;
    secErrorsRef.current = 0;
    lastRecordedSecRef.current = 0;
    if (wordsWrapRef.current) wordsWrapRef.current.scrollTop = 0;
    setTimeout(() => inputRef.current?.focus(), 20);
  }

  useEffect(() => {
    if (status !== "running") return;
    const id = setInterval(() => {
      const now = Date.now();
      const ms = now - startTimeRef.current;
      setElapsedMs(ms);
      const sec = Math.floor(ms / 1000);

      if (sec > lastRecordedSecRef.current) {
        lastRecordedSecRef.current = sec;
        const { typedWords: tw, currentInput: ci, words: ws } = liveRef.current;
        const m = computeMetrics(ws, tw, ci, sec);
        const errs = secErrorsRef.current;
        secErrorsRef.current = 0;
        setTimeline((prev) => [
          ...prev,
          { sec, wpm: m.wpm, raw: m.rawWpm, errors: errs },
        ]);
      }

      if (mode === "time" && ms >= duration * 1000) {
        clearInterval(id);
        const { typedWords: tw, currentInput: ci } = liveRef.current;
        finishTest(tw, ci);
      }
    }, 100);
    return () => clearInterval(id);
  }, [status, mode, duration, words]);

  useEffect(() => {
    const wrap = wordsWrapRef.current;
    const activeEl = activeWordRef.current;
    if (!wrap || !activeEl) return;
    const top = activeEl.offsetTop;
    if (top > 48) {
      wrap.scrollTop = top - 44;
    } else {
      wrap.scrollTop = 0;
    }
  }, [activeIndex]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Tab") {
        tabPressedRef.current = true;
        setTimeout(() => {
          tabPressedRef.current = false;
        }, 700);
      }
      if (e.key === "Enter" && tabPressedRef.current) {
        e.preventDefault();
        resetTest(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, wordTarget, punctuation, numbers]);

  function startIfIdle() {
    if (status === "idle") {
      startTimeRef.current = Date.now();
      setStatus("running");
    }
  }

  function applyTypedValue(nextVal) {
    if (status === "finished") return;

    if (nextVal.endsWith(" ")) {
      const trimmed = nextVal.trimEnd();
      if (!trimmed && !currentInput) return;
      startIfIdle();

      const nextCompleted = [...typedWords, trimmed];
      setTypedWords(nextCompleted);
      setCurrentInput("");

      if (
        (mode === "words" || mode === "passage") &&
        nextCompleted.length >= words.length
      ) {
        finishTest(nextCompleted, "");
        return;
      }

      if (mode === "time" && words.length - nextCompleted.length < 30) {
        const more = generateWords({
          mode: "words",
          wordTarget: 40,
          punctuation,
          numbers,
        });
        setWords((prev) => [...prev, ...more]);
      }
      return;
    }

    if (nextVal.length > currentInput.length) {
      startIfIdle();
      const added = nextVal.slice(currentInput.length);
      for (let i = 0; i < added.length; i++) {
        const pos = currentInput.length + i;
        totalKeystrokesRef.current += 1;
        if (pos >= activeWord.length || added[i] !== activeWord[pos]) {
          errorKeystrokesRef.current += 1;
          secErrorsRef.current += 1;
        }
      }
    }

    setCurrentInput(nextVal);

    if (
      (mode === "words" || mode === "passage") &&
      activeIndex === words.length - 1 &&
      nextVal === activeWord
    ) {
      const nextCompleted = [...typedWords, nextVal];
      setTypedWords(nextCompleted);
      setCurrentInput("");
      finishTest(nextCompleted, "");
    }
  }

  function handleKeyDown(e) {
    if (status === "finished") return;

    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      resetTest(false);
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      tabPressedRef.current = true;
      resetTest(false);
      return;
    }

    if (
      e.key === "Backspace" &&
      currentInput === "" &&
      typedWords.length > 0
    ) {
      e.preventDefault();
      const prevWord = typedWords[typedWords.length - 1];
      setTypedWords((prev) => prev.slice(0, -1));
      setCurrentInput(prevWord);
    }
  }

  function applyCustomTime(e) {
    e.preventDefault();
    const mins = Math.max(0, parseInt(customMin || "0", 10) || 0);
    const secs = Math.max(0, parseInt(customSec || "0", 10) || 0);
    const total = mins * 60 + secs;
    if (total < 5) {
      setCustomErr("Minimum timing is 5 seconds.");
      return;
    }
    if (total > 3600) {
      setCustomErr("Maximum timing is 60 minutes (3600 seconds).");
      return;
    }
    setCustomErr("");
    setDuration(total);
    setCustomOpen(false);
    resetTest(false);
  }

  function applyQuickCustomTime(totalSeconds) {
    setCustomErr("");
    setDuration(totalSeconds);
    setCustomMin(String(Math.floor(totalSeconds / 60)));
    setCustomSec(String(totalSeconds % 60));
    setCustomOpen(false);
    resetTest(false);
  }

  function applyCustomWords(e) {
    e.preventDefault();
    const count = parseInt(customWordsInput || "0", 10) || 0;
    if (count < 5 || count > 500) {
      setCustomErr("Enter a word count between 5 and 500.");
      return;
    }
    setCustomErr("");
    setWordTarget(count);
    setCustomOpen(false);
    resetTest(false, { wordTarget: count });
  }

  const liveSeconds = Math.max(1, elapsedMs / 1000);
  const liveMetrics = useMemo(() => {
    if (status === "idle") {
      return { wpm: 0, rawWpm: 0, accuracy: 100 };
    }
    return computeMetrics(words, typedWords, currentInput, liveSeconds);
  }, [status, words, typedWords, currentInput, liveSeconds]);

  const timeLeft = Math.max(0, Math.ceil(duration - elapsedMs / 1000));
  const isCustomTime = !TIME_PRESETS.includes(duration);
  const isCustomWords = !WORD_PRESETS.includes(wordTarget);

  return (
    <div className={compact ? "mt-studio is-compact" : "mt-studio"}>
      {/* Top Monkeytype Toolbar (English Only) */}
      <div className="mt-toolbar">
        <div className="mt-tool-group" role="tablist" aria-label="Test mode">
          {[
            ["time", "Time"],
            ["words", "Words"],
            ["passage", "Passage"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={mode === id ? "mt-pill is-active" : "mt-pill"}
              onClick={() => {
                setMode(id);
                setCustomOpen(false);
                resetTest(false, { mode: id });
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === "time" && (
          <>
            <span className="mt-divider" aria-hidden="true" />
            <div className="mt-tool-group" aria-label="Duration">
              {TIME_PRESETS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={
                    !customOpen && duration === sec
                      ? "mt-num is-active"
                      : "mt-num"
                  }
                  onClick={() => {
                    setDuration(sec);
                    setCustomOpen(false);
                    resetTest(false);
                  }}
                >
                  {sec}s
                </button>
              ))}
              <button
                type="button"
                className={
                  customOpen || isCustomTime ? "mt-pill is-active" : "mt-pill"
                }
                onClick={() => {
                  const nextOpen = !customOpen;
                  if (nextOpen) {
                    setCustomMin(String(Math.floor(duration / 60)));
                    setCustomSec(String(duration % 60));
                    setCustomErr("");
                  }
                  setCustomOpen(nextOpen);
                }}
              >
                <SlidersHorizontal size={12} />
                {isCustomTime ? formatDurationLabel(duration) : "Custom"}
              </button>
            </div>
          </>
        )}

        {mode === "words" && (
          <>
            <span className="mt-divider" aria-hidden="true" />
            <div className="mt-tool-group" aria-label="Word count">
              {WORD_PRESETS.map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  className={
                    !customOpen && wordTarget === cnt
                      ? "mt-num is-active"
                      : "mt-num"
                  }
                  onClick={() => {
                    setWordTarget(cnt);
                    setCustomOpen(false);
                    resetTest(false, { wordTarget: cnt });
                  }}
                >
                  {cnt}
                </button>
              ))}
              <button
                type="button"
                className={
                  customOpen || isCustomWords ? "mt-pill is-active" : "mt-pill"
                }
                onClick={() => {
                  const nextOpen = !customOpen;
                  if (nextOpen) {
                    setCustomWordsInput(String(wordTarget));
                    setCustomErr("");
                  }
                  setCustomOpen(nextOpen);
                }}
              >
                <SlidersHorizontal size={12} />
                {isCustomWords ? `${wordTarget}w` : "Custom"}
              </button>
            </div>
          </>
        )}

        {mode !== "passage" && (
          <>
            <span className="mt-divider" aria-hidden="true" />
            <div className="mt-tool-group">
              <button
                type="button"
                className={punctuation ? "mt-pill is-active" : "mt-pill"}
                onClick={() => {
                  const next = !punctuation;
                  setPunctuation(next);
                  resetTest(false, { punctuation: next });
                }}
              >
                @ punctuation
              </button>
              <button
                type="button"
                className={numbers ? "mt-pill is-active" : "mt-pill"}
                onClick={() => {
                  const next = !numbers;
                  setNumbers(next);
                  resetTest(false, { numbers: next });
                }}
              >
                # numbers
              </button>
            </div>
          </>
        )}
      </div>

      {/* Inline Custom Time / Custom Word Count Panel */}
      {customOpen && mode === "time" && (
        <form className="mt-custom-bar panel" onSubmit={applyCustomTime}>
          <div className="mt-custom-inputs">
            <strong>Set Custom Time:</strong>
            <label className="mt-custom-field">
              <input
                type="number"
                min={0}
                max={60}
                value={customMin}
                onChange={(e) => {
                  setCustomMin(e.target.value);
                  if (customErr) setCustomErr("");
                }}
              />
              <span>min</span>
            </label>
            <label className="mt-custom-field">
              <input
                type="number"
                min={0}
                max={59}
                value={customSec}
                onChange={(e) => {
                  setCustomSec(e.target.value);
                  if (customErr) setCustomErr("");
                }}
              />
              <span>sec</span>
            </label>
            <button type="submit" className="primary mt-custom-apply">
              Set Time
            </button>
            <button
              type="button"
              className="secondary mt-custom-apply"
              onClick={() => setCustomOpen(false)}
            >
              Cancel
            </button>
          </div>

          <div className="mt-custom-presets">
            <small>Quick exam presets:</small>
            {[
              [45, "45s"],
              [90, "1m 30s"],
              [180, "3 min"],
              [300, "5 min"],
              [600, "10 min"],
              [900, "15 min"],
            ].map(([secVal, lbl]) => (
              <button
                key={secVal}
                type="button"
                className={
                  duration === secVal ? "mt-pill is-active" : "mt-pill"
                }
                onClick={() => applyQuickCustomTime(secVal)}
              >
                {lbl}
              </button>
            ))}
          </div>
          {customErr && (
            <small className="try" role="alert">
              {customErr}
            </small>
          )}
        </form>
      )}

      {customOpen && mode === "words" && (
        <form className="mt-custom-bar panel" onSubmit={applyCustomWords}>
          <div className="mt-custom-inputs">
            <strong>Custom Word Count:</strong>
            <label className="mt-custom-field">
              <input
                type="number"
                min={5}
                max={500}
                value={customWordsInput}
                onChange={(e) => {
                  setCustomWordsInput(e.target.value);
                  if (customErr) setCustomErr("");
                }}
              />
              <span>words</span>
            </label>
            <button type="submit" className="primary mt-custom-apply">
              Set Words
            </button>
            <button
              type="button"
              className="secondary mt-custom-apply"
              onClick={() => setCustomOpen(false)}
            >
              Cancel
            </button>
          </div>
          {customErr && (
            <small className="try" role="alert">
              {customErr}
            </small>
          )}
        </form>
      )}

      {/* Personal Best Mini Strip */}
      <div className="mt-best-strip">
        <span>
          <Trophy size={14} /> Best Speed:{" "}
          <strong>{statsSummary.bestWpm || 0} WPM</strong>
        </span>
        <span>
          Avg Speed: <strong>{statsSummary.avgWpm || 0} WPM</strong>
        </span>
        <span>
          Avg Accuracy: <strong>{statsSummary.avgAccuracy || 0}%</strong>
        </span>
        <span>
          Tests Taken: <strong>{statsSummary.testsCompleted || 0}</strong>
        </span>
      </div>

      {/* Official 60+ WPM Certification & Registration QR Banner */}
      <div className="mt-cert-strip">
        <div className="mt-cert-info">
          <div className="mt-cert-title-row">
            <Award size={16} className="accent" />
            <strong>Official Typing Certification (60+ WPM)</strong>
            {activeCert ? (
              <span className="mt-cert-active-badge">
                <ShieldCheck size={13} /> ACTIVE · {activeCert.code}
              </span>
            ) : (
              <span className="level-pill">
                Target: {TYPING_CERT_MIN_WPM}+ WPM · {TYPING_CERT_MIN_SEC}s+ /
                10+ words
              </span>
            )}
          </div>
          <p className="mt-cert-sub">
            {activeCert
              ? `Registered in database for ${activeCert.recipient} (${activeCert.wpm} WPM · ${activeCert.accuracy}% acc). Beat your speed anytime to upgrade your certificate.`
              : "Score 60+ WPM on any completed test (10s+ or 10+ words) to automatically generate your unique Registration Number, scannable QR code, and activate your official certificate."}
          </p>
        </div>

        <div className="mt-cert-controls">
          <label className="mt-cert-name-input">
            <span>Name on Certificate</span>
            <input
              type="text"
              maxLength={80}
              placeholder="Enter your full name"
              value={holderName}
              onChange={(e) => setHolderName(e.target.value)}
            />
          </label>
          <div className="mt-cert-btn-row">
            <button
              type="button"
              className="secondary"
              onClick={startOfficialCertTest}
            >
              <Timer size={14} /> 60s Cert Test
            </button>
            {activeCert && (
              <button
                type="button"
                className="primary"
                onClick={() => setShowSavedCert((v) => !v)}
              >
                <QrCode size={14} />{" "}
                {showSavedCert ? "Back to Typing" : "Certificate & QR"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ==================== VIEW SAVED CERTIFICATE & REGISTRATION QR ==================== */}
      {showSavedCert && activeCert && status !== "finished" ? (
        <div className="mt-cert-unlocked-card panel">
          <div className="mt-cert-unlocked-head">
            <div>
              <span className="eyebrow">
                <span className="dash" />
                {activeCert.dbActivated
                  ? "DATABASE ACTIVATED · OFFICIAL REGISTRATION"
                  : "CERTIFIED · LOCAL PREVIEW"}
              </span>
              <h2>Your Active Typing Certificate &amp; Registration QR</h2>
            </div>
            <span className="mt-cert-active-badge is-lg">
              <ShieldCheck size={15} /> STATUS: {activeCert.status || "ACTIVE"}
            </span>
          </div>

          <div className="mt-qr-card">
            <div className="mt-qr-visual">
              {activeCert.qrSvg ? (
                <img
                  src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(activeCert.qrSvg)}`}
                  alt={`Registration QR for ${activeCert.code}`}
                  width={132}
                  height={132}
                />
              ) : (
                <img
                  src={activeCert.qrUrl}
                  alt={`Registration QR for ${activeCert.code}`}
                  width={132}
                  height={132}
                />
              )}
              <small>Scan to verify in database</small>
            </div>

            <div className="mt-qr-details">
              <div className="mt-qr-meta-grid">
                <div>
                  <small>REGISTRATION NO.</small>
                  <strong className="mt-reg-mono">{activeCert.code}</strong>
                </div>
                <div>
                  <small>CANDIDATE NAME</small>
                  <strong>{activeCert.recipient}</strong>
                </div>
                <div>
                  <small>CERTIFIED SPEED</small>
                  <strong>
                    {activeCert.wpm} WPM ({activeCert.accuracy}% acc)
                  </strong>
                </div>
                <div>
                  <small>DATABASE STATUS</small>
                  <strong className="good">
                    {activeCert.dbActivated
                      ? "ACTIVE & VERIFIED"
                      : "ACTIVE (LOCAL)"}
                  </strong>
                </div>
              </div>

              <div className="actions">
                <button
                  type="button"
                  className="secondary"
                  onClick={() => copyToClipboard(activeCert.code, "reg")}
                >
                  {copiedKey === "reg" ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey === "reg" ? "Copied ID" : "Copy Reg ID"}
                </button>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => downloadQrSvgFile(activeCert)}
                >
                  <Download size={14} /> Download QR (.svg)
                </button>
                <Link
                  className="secondary"
                  to={activeCert.verifyPath || `/verify/${activeCert.code}`}
                >
                  <ExternalLink size={14} /> Verify Page
                </Link>
              </div>
            </div>
          </div>

          <CertificateArt
            theme="typing"
            badge="ENGLISH TYPING CERTIFICATION"
            title={activeCert.title}
            recipient={activeCert.recipient}
            code={activeCert.code}
            sealText={activeCert.sealText}
            date={activeCert.date}
            subtitleLine={`for achieving an official verified English typing speed of ${activeCert.wpm} WPM (${activeCert.accuracy}% accuracy) in`}
            metricsLine={`VERIFIED SPEED: ${activeCert.wpm} WPM · ACCURACY: ${activeCert.accuracy}% · STATUS: ACTIVE`}
            qrSvg={activeCert.qrSvg}
            qrUrl={activeCert.qrUrl}
            verifyPath={activeCert.verifyPath}
          />

          <div className="mt-result-actions">
            <button
              type="button"
              className="primary print-btn"
              onClick={() => window.print()}
            >
              <Printer size={15} /> Print / Save Certificate PDF
            </button>
            <Link className="secondary" to="/certificates">
              <Award size={15} /> Open My Certificates <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              className="secondary"
              onClick={() => setShowSavedCert(false)}
            >
              Back to Typing Test
            </button>
          </div>
        </div>
      ) : status === "finished" && resultData ? (
        <div className="mt-result-panel panel">
          <div className="mt-result-top">
            <div className="mt-big-stats">
              <div className="mt-hero-stat">
                <span>wpm</span>
                <strong>{resultData.wpm}</strong>
                <small className="mt-rank-pill">
                  {getTypingRank(resultData.wpm).label}
                </small>
                {isNewBest && (
                  <small className="mt-pb-badge">
                    <Award size={12} /> New Personal Best!
                  </small>
                )}
              </div>
              <div className="mt-hero-stat">
                <span>acc</span>
                <strong>{resultData.accuracy}%</strong>
              </div>
            </div>

            <WpmChart timeline={timeline} />
          </div>

          <div className="mt-detail-grid">
            <div className="mt-detail-item">
              <small>TEST TYPE</small>
              <strong>
                English ·{" "}
                {mode === "time"
                  ? formatDurationLabel(duration)
                  : mode === "words"
                    ? `${wordTarget} words`
                    : "Passage"}
              </strong>
            </div>
            <div className="mt-detail-item">
              <small>RAW WPM</small>
              <strong>{resultData.rawWpm}</strong>
            </div>
            <div className="mt-detail-item">
              <small>CONSISTENCY</small>
              <strong>{resultData.consistency}%</strong>
            </div>
            <div className="mt-detail-item">
              <small>CHARACTERS</small>
              <strong>
                <span className="good">{resultData.correctChars}</span> /{" "}
                <span className="try">{resultData.incorrectChars}</span> /{" "}
                {resultData.extraChars} / {resultData.missedChars}
              </strong>
            </div>
            <div className="mt-detail-item">
              <small>TIME</small>
              <strong>{formatDurationLabel(resultData.elapsedSec)}</strong>
            </div>
          </div>

          {/* ==================== 60+ WPM DATABASE CERTIFICATE & QR ACTIVATION ==================== */}
          {resultData.qualifies ? (
            <div className="mt-cert-unlocked-card">
              <div className="mt-cert-unlocked-head">
                <div>
                  <span className="eyebrow">
                    <span className="dash" />
                    60+ WPM ACHIEVED ·{" "}
                    {certStatus.loading
                      ? "ACTIVATING IN DATABASE…"
                      : activeCert?.dbActivated
                        ? "DATABASE ACTIVATED · QR GENERATED"
                        : "CERTIFICATE UNLOCKED"}
                  </span>
                  <h2>
                    {certStatus.upgraded
                      ? `Certificate Upgraded to ${activeCert?.wpm || resultData.wpm} WPM!`
                      : "Official Typing Certificate Activated!"}
                  </h2>
                </div>
                {activeCert && (
                  <span className="mt-cert-active-badge is-lg">
                    <ShieldCheck size={15} /> STATUS:{" "}
                    {activeCert.status || "ACTIVE"}
                  </span>
                )}
              </div>

              {certStatus.error && (
                <p className="notice" role="status">
                  {certStatus.error}
                </p>
              )}

              {certStatus.loading ? (
                <p role="status">
                  Registering your typing certificate &amp; generating scannable
                  QR code in database…
                </p>
              ) : (
                activeCert && (
                  <>
                    <div className="mt-qr-card">
                      <div className="mt-qr-visual">
                        {activeCert.qrSvg ? (
                          <img
                            src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(activeCert.qrSvg)}`}
                            alt={`Registration QR for ${activeCert.code}`}
                            width={136}
                            height={136}
                          />
                        ) : (
                          <img
                            src={activeCert.qrUrl}
                            alt={`Registration QR for ${activeCert.code}`}
                            width={136}
                            height={136}
                          />
                        )}
                        <small>Official Registration QR</small>
                      </div>

                      <div className="mt-qr-details">
                        <div className="mt-qr-meta-grid">
                          <div>
                            <small>REGISTRATION NO.</small>
                            <strong className="mt-reg-mono">
                              {activeCert.code}
                            </strong>
                          </div>
                          <div>
                            <small>HOLDER NAME</small>
                            <strong>{activeCert.recipient}</strong>
                          </div>
                          <div>
                            <small>CERTIFIED SPEED</small>
                            <strong>
                              {activeCert.wpm} WPM · {activeCert.accuracy}% Acc
                            </strong>
                          </div>
                          <div>
                            <small>DATABASE RECORD</small>
                            <strong className="good">
                              {activeCert.dbActivated
                                ? "ACTIVE IN SQLITE DB"
                                : "SAVED LOCALLY"}
                            </strong>
                          </div>
                        </div>

                        <div className="mt-name-update-row">
                          <input
                            type="text"
                            maxLength={80}
                            placeholder="Update name on certificate"
                            value={holderName}
                            onChange={(e) => setHolderName(e.target.value)}
                          />
                          <button
                            type="button"
                            className="secondary"
                            disabled={!holderName.trim() || certStatus.loading}
                            onClick={() =>
                              activateTypingCertificate(resultData, holderName)
                            }
                          >
                            Update Name in DB
                          </button>
                        </div>

                        <div className="actions">
                          <button
                            type="button"
                            className="secondary"
                            onClick={() =>
                              copyToClipboard(activeCert.code, "reg")
                            }
                          >
                            {copiedKey === "reg" ? (
                              <Check size={14} />
                            ) : (
                              <Copy size={14} />
                            )}
                            {copiedKey === "reg" ? "Copied ID" : "Copy Reg ID"}
                          </button>
                          <button
                            type="button"
                            className="secondary"
                            onClick={() => downloadQrSvgFile(activeCert)}
                          >
                            <Download size={14} /> Download QR (.svg)
                          </button>
                          <Link
                            className="secondary"
                            to={
                              activeCert.verifyPath ||
                              `/verify/${activeCert.code}`
                            }
                          >
                            <ExternalLink size={14} /> Verify Registration
                          </Link>
                        </div>
                      </div>
                    </div>

                    <CertificateArt
                      theme="typing"
                      badge="ENGLISH TYPING CERTIFICATION"
                      title={activeCert.title}
                      recipient={activeCert.recipient}
                      code={activeCert.code}
                      sealText={activeCert.sealText}
                      date={activeCert.date}
                      subtitleLine={`for achieving an official verified English typing speed of ${activeCert.wpm} WPM (${activeCert.accuracy}% accuracy) in`}
                      metricsLine={`VERIFIED SPEED: ${activeCert.wpm} WPM · ACCURACY: ${activeCert.accuracy}% · STATUS: ACTIVE`}
                      qrSvg={activeCert.qrSvg}
                      qrUrl={activeCert.qrUrl}
                      verifyPath={activeCert.verifyPath}
                    />
                  </>
                )
              )}
            </div>
          ) : (
            <div className="mt-cert-gap-card">
              <div className="mt-cert-gap-head">
                <div>
                  <strong>
                    <Award size={15} className="accent" />{" "}
                    {resultData.wpm < TYPING_CERT_MIN_WPM
                      ? `${TYPING_CERT_MIN_WPM - resultData.wpm} more WPM needed to activate your Typing Certificate & Registration QR`
                      : resultData.accuracy < TYPING_CERT_MIN_ACC
                        ? `Speed hit ${resultData.wpm} WPM! Reach ${TYPING_CERT_MIN_ACC}%+ accuracy (you got ${resultData.accuracy}%) to activate your certificate`
                        : `Speed hit ${resultData.wpm} WPM! Complete at least a ${TYPING_CERT_MIN_SEC}-second (or 10-word) test to register your official certificate`}
                  </strong>
                  <p>
                    Criteria: <strong>{TYPING_CERT_MIN_WPM}+ WPM</strong> ·{" "}
                    <strong>{TYPING_CERT_MIN_SEC}s+ / 10+ words</strong> ·{" "}
                    <strong>{TYPING_CERT_MIN_ACC}%+ Accuracy</strong>
                  </p>
                </div>
                <button
                  type="button"
                  className="primary"
                  onClick={startOfficialCertTest}
                >
                  <Timer size={14} /> Try Official 60s Cert Test
                </button>
              </div>
              <div className="dash-bar-track" aria-hidden="true">
                <div
                  className="dash-bar-fill"
                  style={{
                    width: `${Math.min(100, Math.round((resultData.wpm / TYPING_CERT_MIN_WPM) * 100))}%`,
                  }}
                />
              </div>
            </div>
          )}

          <div className="mt-result-actions">
            {resultData.qualifies && activeCert && (
              <>
                <button
                  type="button"
                  className="primary print-btn"
                  onClick={() => window.print()}
                >
                  <Printer size={15} /> Print / Save Certificate PDF
                </button>
                <Link className="secondary" to="/certificates">
                  <Award size={15} /> Open My Certificates{" "}
                  <ArrowRight size={15} />
                </Link>
              </>
            )}
            <button
              type="button"
              className={resultData.qualifies ? "secondary" : "primary"}
              onClick={() => resetTest(false)}
            >
              <RefreshCw size={15} /> Next Test
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => resetTest(true)}
            >
              <RotateCcw size={15} /> Repeat Same Words
            </button>
          </div>
        </div>
      ) : (
        /* ==================== LIVE TYPING ARENA ==================== */
        <div
          className={focused ? "mt-arena panel is-focused" : "mt-arena panel"}
          onClick={() => inputRef.current?.focus()}
        >
          <div className="mt-live-hud">
            <div className="mt-timer-big">
              <Timer size={18} />
              <span>
                {mode === "time"
                  ? formatTimer(timeLeft)
                  : `${activeIndex} / ${words.length}`}
              </span>
            </div>

            <div className="mt-live-metrics">
              <span
                className={
                  liveMetrics.wpm >= TYPING_CERT_MIN_WPM
                    ? "mt-metric-cert-hit"
                    : liveMetrics.wpm >= 45
                      ? "mt-metric-cert-near"
                      : ""
                }
              >
                <Gauge size={14} /> WPM <strong>{liveMetrics.wpm}</strong>
                {liveMetrics.wpm >= TYPING_CERT_MIN_WPM && (
                  <small className="mt-cert-live-tag">60+ CERT</small>
                )}
              </span>
              <span>
                <Target size={14} /> Acc <strong>{liveMetrics.accuracy}%</strong>
              </span>
              <span>
                <Flame size={14} /> Raw <strong>{liveMetrics.rawWpm}</strong>
              </span>
            </div>
          </div>

          <input
            ref={inputRef}
            type="text"
            className="mt-hidden-input"
            aria-label="Typing test input"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            autoFocus
            value={currentInput}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onPaste={(e) => e.preventDefault()}
            onKeyDown={handleKeyDown}
            onChange={(e) => applyTypedValue(e.target.value)}
          />

          <div className="mt-words-viewport" ref={wordsWrapRef}>
            {!focused && (
              <div className="mt-blur-overlay">
                <Keyboard size={18} /> Click here or press any key to resume
                typing
              </div>
            )}
            <div className="mt-words-flow">
              {words.map((target, wIdx) => {
                const isDone = wIdx < activeIndex;
                const isCurrent = wIdx === activeIndex;
                const typed = isDone
                  ? typedWords[wIdx] || ""
                  : isCurrent
                    ? currentInput
                    : "";
                const extra =
                  typed.length > target.length
                    ? typed.slice(target.length)
                    : "";
                const hasWordError = isDone && typed !== target;

                return (
                  <span
                    key={`${wIdx}-${target}`}
                    ref={isCurrent ? activeWordRef : null}
                    className={[
                      "mt-word",
                      isCurrent ? "is-current" : "",
                      hasWordError ? "is-error" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <span className="mt-word-chars">
                      {Array.from(target).map((ch, cIdx) => {
                        let cls = "mt-ch";
                        if (cIdx < typed.length) {
                          cls +=
                            typed[cIdx] === ch ? " is-correct" : " is-wrong";
                        }
                        const showCaretBefore =
                          isCurrent && focused && cIdx === typed.length;
                        return (
                          <span key={cIdx} className={cls}>
                            {showCaretBefore && <span className="mt-caret" />}
                            {ch}
                          </span>
                        );
                      })}
                      {Array.from(extra).map((ch, eIdx) => (
                        <span key={`x-${eIdx}`} className="mt-ch is-extra">
                          {ch}
                        </span>
                      ))}
                      {isCurrent &&
                        focused &&
                        typed.length >= target.length && (
                          <span className="mt-caret is-end" />
                        )}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-arena-foot">
            <div className="mt-shortcuts-hint">
              <span>
                <kbd>Tab</kbd> or <kbd>Esc</kbd> restart
              </span>
              <span>
                <kbd>Space</kbd> next word
              </span>
              <span>
                <kbd>Backspace</kbd> fix typo
              </span>
            </div>
            <div className="actions">
              {status === "running" && elapsedMs >= 2000 && (
                <button
                  type="button"
                  className="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    finishTest(typedWords, currentInput, true);
                  }}
                >
                  <CheckCircle2 size={14} /> Finish &amp; Save
                </button>
              )}
              <button
                type="button"
                className="secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  resetTest(false);
                }}
              >
                <RefreshCw size={14} /> New Words
              </button>
              <button
                type="button"
                className="secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  resetTest(true);
                }}
              >
                <RotateCcw size={14} /> Restart
              </button>
            </div>
          </div>
        </div>
      )}

      {statsSummary.history?.length > 0 && (
        <div className="mt-history panel">
          <div className="mt-history-head">
            <h3>Recent English Typing Runs</h3>
            <small>Last {Math.min(5, statsSummary.history.length)} tests</small>
          </div>
          <div className="mt-history-list">
            {statsSummary.history.slice(0, 5).map((run, idx) => (
              <div className="mt-history-row" key={`${run.date}-${idx}`}>
                <strong className="mt-hist-wpm">{run.wpm} WPM</strong>
                <span>{run.accuracy}% acc</span>
                <span>Raw {run.rawWpm}</span>
                <span className="level-pill">
                  {run.mode === "words"
                    ? `${run.wordCount} words`
                    : run.mode === "passage"
                      ? "Passage"
                      : "Timed"}
                </span>
                <small>{formatDurationLabel(run.elapsedSec)}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
