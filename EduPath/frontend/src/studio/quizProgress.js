import { accountStorage } from "./session";
import { curriculum } from "./curriculum";
import { buildQrSvg, buildVerifyUrlForCode } from "../utils/qrClient";

export const QUIZ_PROGRESS_KEY = "edupath_quiz_progress_v1";
export const EARNED_CERTIFICATES_KEY = "edupath_earned_exams_v2";
const EXAM_ATTEMPTS_KEY = "edupath_exam_attempts_v1";

export const QUIZ_PASS_PERCENT = 60;

// Maps every CERTIFICATE_CATALOG entry id -> exact existing /quizzes?section=...&skill=... route
const CERTIFICATE_QUIZ_ROUTES = {
  "html-css-combined": { section: "web-development", skill: "html" },
  "web-dev": { section: "web-development", skill: "mern-stack" },
  python: { section: "programming-languages", skill: "python" },
  javascript: { section: "programming-languages", skill: "javascript" },
  typescript: { section: "programming-languages", skill: "typescript" },
  flutter: { section: "programming-languages", skill: "flutter" },
  dart: { section: "programming-languages", skill: "dart" },
  "c-lang": { section: "programming-languages", skill: "c" },
  cpp: { section: "programming-languages", skill: "c-plus-plus" },
  java: { section: "programming-languages", skill: "java" },
  csharp: { section: "programming-languages", skill: "c-sharp" },
  go: { section: "programming-languages", skill: "go" },
  rust: { section: "programming-languages", skill: "rust" },
  kotlin: { section: "programming-languages", skill: "kotlin" },
  swift: { section: "programming-languages", skill: "swift" },
  php: { section: "programming-languages", skill: "php" },
  ruby: { section: "programming-languages", skill: "ruby" },
  "r-lang": { section: "programming-languages", skill: "r" },
  scala: { section: "programming-languages", skill: "scala" },
  blood: { section: "programming-languages", skill: "blood" },
  rattle: { section: "programming-languages", skill: "rattle" },
  dsa: {
    section: "data-structures-and-algorithms",
    skill: "arrays-and-strings",
  },
  cybersecurity: {
    section: "cybersecurity-and-ethical-hacking",
    skill: "ethical-hacking-fundamentals",
  },
  cloud: {
    section: "cloud-computing-and-devops",
    skill: "cloud-computing-fundamentals",
  },
  devops: { section: "cloud-computing-and-devops", skill: "docker" },
  uiux: {
    section: "ui-ux-and-graphic-design",
    skill: "user-experience-design",
  },
  "sql-db": { section: "database-management", skill: "sql" },
  "ai-ml": {
    section: "artificial-intelligence-and-machine-learning",
    skill: "machine-learning",
  },
  "data-science": {
    section: "data-science-and-data-analytics",
    skill: "python-for-data-analysis",
  },
  "computer-fundamentals": {
    section: "computer-fundamentals",
    skill: "basic-computer-knowledge",
  },
  "digital-marketing": {
    section: "digital-marketing",
    skill: "digital-marketing-fundamentals",
  },
  "english-typing": {
    directPath: "/courses/section/computer-fundamentals/english-typing",
  },
};

export function quizRouteForCertificate(certId) {
  const match = CERTIFICATE_QUIZ_ROUTES[certId];
  if (!match) return "/quizzes";
  if (match.directPath) return match.directPath;
  return `/quizzes?section=${match.section}&skill=${match.skill}`;
}

// Language & specialized skill certificate presets
const SKILL_CERT_PRESETS = {
  html: {
    certKey: "html-css-combined",
    theme: "htmlcss",
    sealText: "WEB STYLING",
    badge: "HTML & CSS COMBINED",
    title: "HTML & CSS Web Foundations",
    prefix: "HC",
  },
  css: {
    certKey: "html-css-combined",
    theme: "htmlcss",
    sealText: "WEB STYLING",
    badge: "HTML & CSS COMBINED",
    title: "HTML & CSS Web Foundations",
    prefix: "HC",
  },
  c: {
    certKey: "c-lang",
    theme: "clang",
    sealText: "C SYSTEMS",
    badge: "C LANGUAGE",
    title: "C Programming",
    prefix: "CL",
  },
  "c-plus-plus": {
    certKey: "cpp",
    theme: "cpp",
    sealText: "C++ PRO",
    badge: "C++ LANGUAGE",
    title: "C++ Programming",
    prefix: "CP",
  },
  python: {
    certKey: "python",
    theme: "python",
    sealText: "PYTHON PRO",
    badge: "PYTHON LANGUAGE",
    title: "Python Programming",
    prefix: "PY",
  },
  java: {
    certKey: "java",
    theme: "java",
    sealText: "JAVA PRO",
    badge: "JAVA LANGUAGE",
    title: "Java Programming",
    prefix: "JV",
  },
  javascript: {
    certKey: "javascript",
    theme: "javascript",
    sealText: "JS MASTER",
    badge: "JAVASCRIPT LANGUAGE",
    title: "JavaScript Programming",
    prefix: "JS",
  },
  typescript: {
    certKey: "typescript",
    theme: "typescript",
    sealText: "TS TYPED",
    badge: "TYPESCRIPT LANGUAGE",
    title: "TypeScript Programming",
    prefix: "TS",
  },
  "c-sharp": {
    certKey: "csharp",
    theme: "csharp",
    sealText: "C# .NET",
    badge: "C# LANGUAGE",
    title: "C# & .NET Programming",
    prefix: "CS",
  },
  go: {
    certKey: "go",
    theme: "golang",
    sealText: "GO SYSTEMS",
    badge: "GO LANGUAGE",
    title: "Go (Golang) Programming",
    prefix: "GO",
  },
  rust: {
    certKey: "rust",
    theme: "rust",
    sealText: "RUST SAFE",
    badge: "RUST LANGUAGE",
    title: "Rust Systems Programming",
    prefix: "RS",
  },
  kotlin: {
    certKey: "kotlin",
    theme: "kotlin",
    sealText: "KOTLIN PRO",
    badge: "KOTLIN LANGUAGE",
    title: "Kotlin Programming",
    prefix: "KT",
  },
  swift: {
    certKey: "swift",
    theme: "swift",
    sealText: "SWIFT iOS",
    badge: "SWIFT LANGUAGE",
    title: "Swift Programming",
    prefix: "SW",
  },
  dart: {
    certKey: "dart",
    theme: "dart",
    sealText: "DART PRO",
    badge: "DART LANGUAGE",
    title: "Dart Programming",
    prefix: "DT",
  },
  flutter: {
    certKey: "flutter",
    theme: "flutter",
    sealText: "FLUTTER DEV",
    badge: "FLUTTER FRAMEWORK",
    title: "Flutter Cross-Platform Development",
    prefix: "FL",
  },
  php: {
    certKey: "php",
    theme: "php",
    sealText: "PHP WEB",
    badge: "PHP LANGUAGE",
    title: "PHP Backend Programming",
    prefix: "PH",
  },
  ruby: {
    certKey: "ruby",
    theme: "ruby",
    sealText: "RUBY PRO",
    badge: "RUBY LANGUAGE",
    title: "Ruby Programming",
    prefix: "RB",
  },
  r: {
    certKey: "r-lang",
    theme: "rlang",
    sealText: "R STATS",
    badge: "R LANGUAGE",
    title: "R Statistical Programming",
    prefix: "RL",
  },
  scala: {
    certKey: "scala",
    theme: "scala",
    sealText: "SCALA JVM",
    badge: "SCALA LANGUAGE",
    title: "Scala Functional Programming",
    prefix: "SC",
  },
  blood: {
    certKey: "blood",
    theme: "blood",
    sealText: "BLOOD LANG",
    badge: "BLOOD LANGUAGE",
    title: "Blood Programming",
    prefix: "BL",
  },
  rattle: {
    certKey: "rattle",
    theme: "rattle",
    sealText: "RATTLE LANG",
    badge: "RATTLE LANGUAGE",
    title: "Rattle Programming",
    prefix: "RT",
  },
  "bash-and-shell": {
    certKey: "bash-and-shell",
    theme: "devops",
    sealText: "SHELL PRO",
    badge: "BASH & SHELL",
    title: "Bash & Shell Scripting",
    prefix: "SH",
  },
  solidity: {
    certKey: "solidity",
    theme: "cyber",
    sealText: "WEB3 DEV",
    badge: "SOLIDITY LANGUAGE",
    title: "Solidity Smart Contracts",
    prefix: "SL",
  },
};

const SECTION_CERT_DEFAULTS = {
  "computer-fundamentals": {
    theme: "fundamentals",
    sealText: "CORE IT",
    badge: "COMPUTER FUNDAMENTALS",
    prefix: "CF",
  },
  "office-and-productivity-tools": {
    theme: "fundamentals",
    sealText: "OFFICE PRO",
    badge: "OFFICE & PRODUCTIVITY",
    prefix: "OF",
  },
  "programming-languages": {
    theme: "python",
    sealText: "CODE PRO",
    badge: "PROGRAMMING",
    prefix: "PL",
  },
  "data-structures-and-algorithms": {
    theme: "dsa",
    sealText: "DSA MASTER",
    badge: "DSA & ALGORITHMS",
    prefix: "DS",
  },
  "web-development": {
    theme: "webdev",
    sealText: "FULL STACK",
    badge: "WEB DEVELOPMENT",
    prefix: "WD",
  },
  "app-development": {
    theme: "flutter",
    sealText: "MOBILE DEV",
    badge: "APP DEVELOPMENT",
    prefix: "AP",
  },
  "cybersecurity-and-ethical-hacking": {
    theme: "cyber",
    sealText: "CYBER DEF",
    badge: "CYBERSECURITY",
    prefix: "CY",
  },
  "artificial-intelligence-and-machine-learning": {
    theme: "aiml",
    sealText: "AI & ML",
    badge: "AI & MACHINE LEARNING",
    prefix: "AI",
  },
  "data-science-and-data-analytics": {
    theme: "datascience",
    sealText: "DATA PRO",
    badge: "DATA SCIENCE",
    prefix: "DA",
  },
  "database-management": {
    theme: "sqldb",
    sealText: "SQL & DB",
    badge: "DATABASE MANAGEMENT",
    prefix: "DB",
  },
  "cloud-computing-and-devops": {
    theme: "cloud",
    sealText: "CLOUD PRO",
    badge: "CLOUD & DEVOPS",
    prefix: "CL",
  },
  "ui-ux-and-graphic-design": {
    theme: "uiux",
    sealText: "UI/UX PRO",
    badge: "UI/UX DESIGN",
    prefix: "UX",
  },
  "game-development": {
    theme: "cpp",
    sealText: "GAME DEV",
    badge: "GAME DEVELOPMENT",
    prefix: "GD",
  },
  "digital-marketing": {
    theme: "marketing",
    sealText: "GROWTH PRO",
    badge: "DIGITAL MARKETING",
    prefix: "DM",
  },
  "software-engineering": {
    theme: "webdev",
    sealText: "SWE PRO",
    badge: "SOFTWARE ENGINEERING",
    prefix: "SE",
  },
  "career-and-professional-development": {
    theme: "fundamentals",
    sealText: "CAREER PRO",
    badge: "CAREER DEVELOPMENT",
    prefix: "CR",
  },
};

const DEVOPS_SLUGS = new Set([
  "docker",
  "kubernetes",
  "jenkins",
  "ci-cd-pipelines",
  "terraform",
  "git-and-github",
]);

export function resolveCertificateBlueprint(section, skillSlug, skillName) {
  if (SKILL_CERT_PRESETS[skillSlug]) {
    return SKILL_CERT_PRESETS[skillSlug];
  }
  const sectionId = section?.id || "web-development";
  if (sectionId === "cloud-computing-and-devops" && DEVOPS_SLUGS.has(skillSlug)) {
    return {
      certKey: `${sectionId}::${skillSlug}`,
      theme: "devops",
      sealText: "DEVOPS PRO",
      badge: `${(skillName || "DEVOPS").toUpperCase()} CERTIFICATION`,
      title: skillName,
      prefix: "DO",
    };
  }
  const base = SECTION_CERT_DEFAULTS[sectionId] || {
    theme: "webdev",
    sealText: "CERTIFIED",
    badge: (section?.title || "EDUPATH SKILL").toUpperCase(),
    prefix: "EP",
  };
  return {
    certKey: `${sectionId}::${skillSlug}`,
    theme: base.theme,
    sealText: base.sealText,
    badge: `${(skillName || section?.title || "EDUPATH").toUpperCase()} CERTIFICATION`,
    title: skillName || section?.title || "Skill Mastery",
    prefix: base.prefix,
  };
}

export function loadEarnedCertificates() {
  try {
    const raw = accountStorage.getItem(EARNED_CERTIFICATES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getEarnedCertificateForSkill(section, skillSlug, skillName) {
  const all = loadEarnedCertificates();
  const bp = resolveCertificateBlueprint(section, skillSlug, skillName);
  const directKey = `${section?.id || ""}::${skillSlug}`;
  return all[bp.certKey] || all[directKey] || null;
}

export function getSavedTypingCertificate() {
  const all = loadEarnedCertificates();
  return all["english-typing"] || null;
}

export function saveTypingCertificate({
  registration,
  recipientName,
  wpm,
  rawWpm,
  accuracy,
  duration,
  date,
  status = "ACTIVE",
  qrUrl = "",
  qrSvg = "",
  verifyPath = "",
  verifyUrl = "",
  dbActivated = false,
}) {
  const all = loadEarnedCertificates();
  const existing = all["english-typing"];
  const suffix = String(Math.floor(100000 + Math.random() * 900000));
  const year = new Date().getFullYear();
  const regCode =
    registration || existing?.code || `EP-TYP-${year}-${suffix}`;
  const issuedDate =
    date ||
    new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  const bestWpm = Math.max(Number(existing?.wpm) || 0, Number(wpm) || 0);
  const resolvedVerifyUrl = verifyUrl || existing?.verifyUrl || buildVerifyUrlForCode(regCode);
  const resolvedQrSvg = qrSvg || existing?.qrSvg || buildQrSvg(resolvedVerifyUrl);
  const record = {
    examId: "english-typing",
    certKey: "english-typing",
    skillKey: "computer-fundamentals::english-typing",
    sectionId: "computer-fundamentals",
    sectionTitle: "Computer Fundamentals",
    skillSlug: "english-typing",
    skillName: "English Typing",
    theme: "typing",
    sealText: bestWpm >= 80 ? "80+ WPM ELITE" : "60+ WPM PRO",
    badge: "ENGLISH TYPING CERTIFICATION",
    title: "English Touch Typing Mastery",
    recipient: (recipientName || "").trim() || "EduPath Learner",
    code: regCode,
    registration: regCode,
    date: issuedDate,
    status,
    kind: "typing",
    wpm: bestWpm,
    rawWpm: rawWpm || bestWpm,
    accuracy: accuracy || 100,
    duration: duration || 60,
    score: bestWpm,
    qrUrl: qrUrl || `/api/verify/${encodeURIComponent(regCode)}/qr`,
    qrSvg: resolvedQrSvg,
    verifyPath: verifyPath || `/verify/${encodeURIComponent(regCode)}`,
    verifyUrl: resolvedVerifyUrl,
    dbActivated: Boolean(dbActivated || existing?.dbActivated),
    source: "typing",
  };
  all["english-typing"] = record;
  try {
    accountStorage.setItem(EARNED_CERTIFICATES_KEY, JSON.stringify(all));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore storage quota errors
  }
  return record;
}

export function saveQuizCertificate({
  section,
  skillSlug,
  skillName,
  recipientName,
  score,
  objCorrect,
  manPassed,
  registration = "",
  qrUrl = "",
  qrSvg = "",
  verifyPath = "",
  dbActivated = false,
}) {
  const all = loadEarnedCertificates();
  const bp = resolveCertificateBlueprint(section, skillSlug, skillName);
  const existing = all[bp.certKey];
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  const issuedDate = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const code =
    registration || existing?.code || `EP-2026-${bp.prefix}-${suffix}`;
  const resolvedQrSvg =
    qrSvg || existing?.qrSvg || buildQrSvg(buildVerifyUrlForCode(code));
  const record = {
    examId: bp.certKey,
    certKey: bp.certKey,
    skillKey: `${section?.id || ""}::${skillSlug}`,
    sectionId: section?.id || "",
    sectionTitle: section?.title || "",
    skillSlug,
    skillName,
    theme: bp.theme,
    sealText: bp.sealText,
    badge: bp.badge,
    title: bp.title,
    recipient: (recipientName || "").trim() || "EduPath Learner",
    code,
    registration: code,
    date: issuedDate,
    status: "ACTIVE",
    kind: "quiz",
    score,
    objCorrect,
    manPassed,
    qrUrl: qrUrl || existing?.qrUrl || "",
    qrSvg: resolvedQrSvg,
    verifyPath:
      verifyPath ||
      existing?.verifyPath ||
      `/verify/${encodeURIComponent(code)}`,
    dbActivated: Boolean(dbActivated || existing?.dbActivated),
    source: "quiz",
  };
  all[bp.certKey] = record;
  try {
    accountStorage.setItem(EARNED_CERTIFICATES_KEY, JSON.stringify(all));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore storage quota errors
  }
  return record;
}

export function readAllQuizProgress() {
  try {
    const raw = accountStorage.getItem(QUIZ_PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function loadSkillQuizRecord(skillKey) {
  const all = readAllQuizProgress();
  return all[skillKey] || null;
}

export function saveSkillQuizRecord({
  skillKey,
  sectionId,
  sectionTitle,
  sectionAccent,
  skillSlug,
  skillName,
  objectiveQuestions,
  subjectiveQuestions,
  objAnswers,
  manInputs,
  manResults,
}) {
  const cleanObj = {};
  let objAttempted = 0;
  let objCorrect = 0;
  for (const q of objectiveQuestions) {
    if (objAnswers[q.id] !== undefined) {
      cleanObj[q.id] = objAnswers[q.id];
      objAttempted++;
      if (objAnswers[q.id] === q.answer) objCorrect++;
    }
  }

  const cleanManInputs = {};
  const manAttemptedIds = [];
  const manPassedIds = [];
  for (const q of subjectiveQuestions) {
    const text = manInputs[q.id];
    if (typeof text === "string" && text.trim()) {
      cleanManInputs[q.id] = text;
    }
    const res = manResults[q.id];
    if (res) {
      manAttemptedIds.push(q.id);
      if (res.passed) manPassedIds.push(q.id);
    }
  }

  const totalQuestions = objectiveQuestions.length + subjectiveQuestions.length;
  const completedCount = objAttempted + manAttemptedIds.length;
  const correctCount = objCorrect + manPassedIds.length;
  const progressPercent = totalQuestions
    ? Math.min(100, Math.round((completedCount / totalQuestions) * 100))
    : 0;
  const accuracyPercent = completedCount
    ? Math.round((correctCount / completedCount) * 100)
    : 0;

  const all = readAllQuizProgress();
  if (completedCount === 0 && Object.keys(cleanManInputs).length === 0) {
    delete all[skillKey];
  } else {
    all[skillKey] = {
      skillKey,
      sectionId,
      sectionTitle,
      sectionAccent,
      skillSlug,
      skillName,
      objAnswers: cleanObj,
      objAttempted,
      objCorrect,
      objTotal: objectiveQuestions.length,
      manInputs: cleanManInputs,
      manAttemptedIds,
      manPassedIds,
      manTotal: subjectiveQuestions.length,
      totalQuestions,
      completedCount,
      correctCount,
      progressPercent,
      accuracyPercent,
      updatedAt: new Date().toISOString(),
    };
  }

  try {
    accountStorage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(all));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore storage quota errors
  }
  return all[skillKey] || null;
}

export function clearSkillQuizRecord(skillKey) {
  const all = readAllQuizProgress();
  delete all[skillKey];
  try {
    accountStorage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(all));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore
  }
}

export function clearAllQuizProgress() {
  try {
    accountStorage.removeItem(QUIZ_PROGRESS_KEY);
    accountStorage.removeItem(EXAM_ATTEMPTS_KEY);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("edupath-progress-updated"));
    }
  } catch {
    // ignore
  }
}

export function getEarnedExamsCount(serverCertificates = []) {
  const earned = loadEarnedCertificates();
  return Math.max(
    Object.keys(earned).length,
    Array.isArray(serverCertificates) ? serverCertificates.length : 0,
  );
}

export function getQuizProgressSummary(serverCertificates = []) {
  const all = readAllQuizProgress();
  const earnedMap = loadEarnedCertificates();
  const earnedList = Object.values(earnedMap);

  const records = Object.values(all)
    .filter((r) => r && r.completedCount > 0)
    .map((r) => {
      const sec = curriculum.find((s) => s.id === r.sectionId);
      const bp = resolveCertificateBlueprint(
        sec || { id: r.sectionId, title: r.sectionTitle },
        r.skillSlug,
        r.skillName,
      );
      const earnedCert = earnedMap[bp.certKey] || earnedMap[r.skillKey] || null;
      return {
        ...r,
        certificateEarned: Boolean(earnedCert),
        certificateCode: earnedCert?.code || null,
      };
    })
    .sort((a, b) =>
      String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")),
    );

  const totalSkillsCatalog = curriculum.reduce(
    (sum, s) => sum + s.topics.length,
    0,
  );

  let totalObjAttempted = 0;
  let totalObjCorrect = 0;
  let totalManAttempted = 0;
  let totalManPassed = 0;
  let sumProgress = 0;

  for (const r of records) {
    totalObjAttempted += r.objAttempted || 0;
    totalObjCorrect += r.objCorrect || 0;
    totalManAttempted += (r.manAttemptedIds || []).length;
    totalManPassed += (r.manPassedIds || []).length;
    sumProgress += r.progressPercent || 0;
  }

  const totalAttempted = totalObjAttempted + totalManAttempted;
  const totalCorrect = totalObjCorrect + totalManPassed;
  const overallAccuracy = totalAttempted
    ? Math.round((totalCorrect / totalAttempted) * 100)
    : 0;
  const overallProgressPercent = records.length
    ? Math.round(sumProgress / records.length)
    : 0;

  const bySection = new Map();
  for (const r of records) {
    const sec = curriculum.find((s) => s.id === r.sectionId);
    if (!sec) continue;
    const entry = bySection.get(sec.id) || {
      sectionId: sec.id,
      sectionTitle: sec.title,
      sectionNumber: sec.number,
      accent: sec.accent,
      totalSkills: sec.topics.length,
      practicedSkills: 0,
      questionsSolved: 0,
      questionsCorrect: 0,
      percentSum: 0,
      latestUpdatedAt: r.updatedAt,
    };
    entry.practicedSkills += 1;
    entry.questionsSolved += r.completedCount || 0;
    entry.questionsCorrect += r.correctCount || 0;
    entry.percentSum += r.progressPercent || 0;
    if (String(r.updatedAt || "") > String(entry.latestUpdatedAt || "")) {
      entry.latestUpdatedAt = r.updatedAt;
    }
    bySection.set(sec.id, entry);
  }

  const sectionRows = Array.from(bySection.values())
    .map((s) => ({
      ...s,
      sectionProgress: Math.min(
        100,
        Math.round(s.percentSum / Math.max(1, s.totalSkills)),
      ),
      accuracy: s.questionsSolved
        ? Math.round((s.questionsCorrect / s.questionsSolved) * 100)
        : 0,
    }))
    .sort((a, b) =>
      String(b.latestUpdatedAt || "").localeCompare(
        String(a.latestUpdatedAt || ""),
      ),
    );

  return {
    records,
    sectionRows,
    earnedList,
    totalSkillsCatalog,
    skillsPracticed: records.length,
    totalAttempted,
    totalCorrect,
    totalObjAttempted,
    totalObjCorrect,
    totalManAttempted,
    totalManPassed,
    overallAccuracy,
    overallProgressPercent,
    earnedCertificates: getEarnedExamsCount(serverCertificates),
    latestSkill: records[0] || null,
  };
}
