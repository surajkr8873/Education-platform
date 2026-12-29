import { curriculum, curriculumSlug } from "./curriculum.js";
import { SKILL_PACKS_A1 } from "./skillPacksA1.js";
import { SKILL_PACKS_A2 } from "./skillPacksA2.js";
import { SKILL_PACKS_B1 } from "./skillPacksB1.js";
import { SKILL_PACKS_B2 } from "./skillPacksB2.js";

const ALL_PACKS = {
  ...SKILL_PACKS_A1,
  ...SKILL_PACKS_A2,
  ...SKILL_PACKS_B1,
  ...SKILL_PACKS_B2,
};

const quizCache = new Map();

function seededShuffle(items, seedStr) {
  const arr = [...items];
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    const j = Math.abs(h) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function capFirst(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}

function extractTokens(text) {
  const stop = new Set([
    "the", "and", "for", "with", "that", "this", "from", "into", "your", "when",
    "only", "each", "over", "than", "more", "less", "uses", "used", "using",
    "like", "such", "also", "then", "else", "true", "false", "none", "null",
    "data", "code", "file", "item", "items", "user", "users", "value", "values",
  ]);
  const raw = String(text || "")
    .toLowerCase()
    .match(/[a-z0-9_+#.:/@<>-]+/g);
  if (!raw) return [];
  const filtered = raw.filter((tok) => tok.length >= 2 && !stop.has(tok));
  return [...new Set(filtered.length ? filtered : raw)];
}

export function resolveSkillSelection(sectionId, skillSlug) {
  const section =
    curriculum.find((s) => s.id === sectionId) ||
    curriculum.find((s) =>
      s.topics.some((t) => curriculumSlug(t) === skillSlug),
    ) ||
    curriculum[0];

  const matchedTopic =
    section.topics.find((t) => curriculumSlug(t) === skillSlug) ||
    section.topics[0];

  return {
    section,
    skillName: matchedTopic,
    skillSlug: curriculumSlug(matchedTopic),
  };
}

export function getSkillConcepts(skillSlug, skillName, sectionTitle) {
  const pack = ALL_PACKS[skillSlug];
  if (Array.isArray(pack) && pack.length) {
    return pack.map(([title, summary, snippet]) => ({
      title,
      summary,
      snippet,
    }));
  }
  return [
    {
      title: `${skillName} Foundations`,
      summary: `explains the core architecture, terminology, and mental models of ${skillName} inside ${sectionTitle}`,
      snippet: `// ${skillName} fundamentals`,
    },
    {
      title: `${skillName} Practical Workflow`,
      summary: `demonstrates step-by-step hands-on implementation patterns and clean syntax for ${skillName}`,
      snippet: `// ${skillName} worked example`,
    },
    {
      title: `${skillName} Exam & Production Tips`,
      summary: `highlights common mistakes, debugging habits, and interview questions for ${skillName}`,
      snippet: `// ${skillName} best practices`,
    },
  ];
}

export function getSkillQuiz(sectionId, skillSlug) {
  const { section, skillName, skillSlug: slug } = resolveSkillSelection(
    sectionId,
    skillSlug,
  );
  const cacheKey = `${section.id}::${slug}`;
  if (quizCache.has(cacheKey)) return quizCache.get(cacheKey);

  if (slug === "english-typing") {
    const typingData = {
      section,
      skillName,
      skillSlug: slug,
      objective: [],
      subjective: [],
      isTyping: true,
    };
    quizCache.set(cacheKey, typingData);
    return typingData;
  }

  const pack = ALL_PACKS[slug];
  if (!pack || pack.length < 12) {
    throw new Error(`Missing 12-concept pack for skill: ${slug} (${skillName})`);
  }

  const pickOthers = (idx, field, count = 3, salt = "") => {
    const others = pack.filter((_, j) => j !== idx).map((row) => row[field]);
    return seededShuffle(others, `${cacheKey}-${idx}-${field}-${salt}`).slice(
      0,
      count,
    );
  };

  const makeMcq = (id, difficulty, q, correct, distractors, explain, seed) => {
    const opts = seededShuffle([correct, ...distractors], seed);
    return {
      id,
      difficulty,
      topic: skillName,
      q,
      options: opts,
      answer: opts.indexOf(correct),
      explain,
    };
  };

  // ================= 65 OBJECTIVE MCQs (22 Easy, 22 Moderate, 21 Hard) =================

  // Easy Part A (12): Direct meaning & role of each skill concept
  const easyA = pack.map(([term, desc, example], idx) =>
    makeMcq(
      `${slug}-obj-e1-${idx + 1}`,
      "easy",
      `In ${skillName}, what does "${term}" mainly do?`,
      capFirst(desc),
      pickOthers(idx, 1, 3, "e1").map(capFirst),
      `${term} ${desc} (e.g., ${example}).`,
      `${cacheKey}-e1-${idx}`,
    ),
  );

  // Easy Part B (10): Syntax / example recognition
  const easyB = pack.slice(0, 10).map(([term, desc, example], idx) =>
    makeMcq(
      `${slug}-obj-e2-${idx + 1}`,
      "easy",
      `Which example or pattern represents "${term}" when working with ${skillName}?`,
      example,
      pickOthers(idx, 2, 3, "e2"),
      `"${example}" illustrates ${term}, which ${desc}.`,
      `${cacheKey}-e2-${idx}`,
    ),
  );

  // Moderate Part A (12): Scenario-to-concept selection
  const modA = pack.map(([term, desc, example], idx) =>
    makeMcq(
      `${slug}-obj-m1-${idx + 1}`,
      "moderate",
      `You are working on a ${skillName} task and need something that ${desc}. What should you use?`,
      term,
      pickOthers(idx, 0, 3, "m1"),
      `Use ${term} (${example}) whenever your task ${desc}.`,
      `${cacheKey}-m1-${idx}`,
    ),
  );

  // Moderate Part B (10): Reverse example-to-concept identification
  const modB = pack.slice(2, 12).map(([term, desc, example], i) => {
    const idx = i + 2;
    return makeMcq(
      `${slug}-obj-m2-${i + 1}`,
      "moderate",
      `In a ${skillName} project, you spot "${example}". Which concept is being applied here?`,
      term,
      pickOthers(idx, 0, 3, "m2"),
      `"${example}" is a classic ${term} pattern that ${desc}.`,
      `${cacheKey}-m2-${idx}`,
    );
  });

  // Hard Part A (12): Troubleshooting / fixing broken implementations
  const hardA = pack.map(([term, desc, example], idx) => {
    const correct = `${term} (${example})`;
    const distractors = pickOthers(idx, 0, 3, "h1").map((otherTerm) => {
      const row = pack.find((r) => r[0] === otherTerm);
      return `${row[0]} (${row[2]})`;
    });
    return makeMcq(
      `${slug}-obj-h1-${idx + 1}`,
      "hard",
      `A real ${skillName} codebase is failing to handle a requirement that ${desc}. Which fix directly solves it?`,
      correct,
      distractors,
      `Applying ${term} — e.g., ${example} — solves the issue because it ${desc}.`,
      `${cacheKey}-h1-${idx}`,
    );
  });

  // Hard Part B (9): Pairwise architecture / workflow combination
  const hardB = pack.slice(0, 9).map(([termA, descA], idx) => {
    const nextIdx = (idx + 3) % pack.length;
    const [termB, descB] = pack[nextIdx];
    const correct = `Combine ${termA} (${descA}) with ${termB}`;
    const distractors = [1, 2, 4].map((offset) => {
      const d1 = pack[(idx + offset) % pack.length];
      const d2 = pack[(idx + offset + 5) % pack.length];
      return `Combine ${d1[0]} (${d1[1]}) with ${d2[0]}`;
    });
    return makeMcq(
      `${slug}-obj-h2-${idx + 1}`,
      "hard",
      `To build a reliable production ${skillName} workflow that both ${descA} and ${descB}, which pairing is best?`,
      correct,
      distractors,
      `Pairing ${termA} with ${termB} covers both requirements cleanly in ${skillName}.`,
      `${cacheKey}-h2-${idx}`,
    );
  });

  const objective = [...easyA, ...easyB, ...modA, ...modB, ...hardA, ...hardB];

  // ================= 35 SUBJECTIVE / MANUAL CODE Qs (15 Easy, 12 Moderate, 8 Hard) =================

  // Easy Subjective A (12): Direct syntax / example writing
  const subEasyA = pack.map(([term, desc, example], idx) => ({
    id: `${slug}-sub-e1-${idx + 1}`,
    difficulty: "easy",
    topic: skillName,
    q: `In ${skillName}, write the syntax, command, or concise example for "${term}" (which ${desc}).`,
    format: `Type the ${skillName} syntax or key term for ${term}`,
    hint: `Think of: ${example}`,
    sample: example,
    term,
    acceptTokens: [
      extractTokens(example).slice(0, 3),
      extractTokens(term).slice(0, 2),
    ],
  }));

  // Easy Subjective B (3): Quick concept naming
  const subEasyB = pack.slice(0, 3).map(([term, desc, example], idx) => ({
    id: `${slug}-sub-e2-${idx + 1}`,
    difficulty: "easy",
    topic: skillName,
    q: `Name the ${skillName} concept or tool that ${desc}.`,
    format: "Short name or keyword (1–4 words)",
    hint: `Related example: ${example}`,
    sample: term,
    term,
    acceptTokens: [
      extractTokens(term).slice(0, 2),
      extractTokens(example).slice(0, 2),
    ],
  }));

  // Moderate Subjective (12): Practical applied task
  const subMod = pack.map(([term, desc, example], idx) => ({
    id: `${slug}-sub-m-${idx + 1}`,
    difficulty: "moderate",
    topic: skillName,
    q: `Practical ${skillName} task: show how to use "${term}" so your work ${desc}. Write a short snippet or clear step.`,
    format: `Write a short ${skillName} snippet or step mentioning ${term}`,
    hint: `Example pattern: ${example}`,
    sample: `${term}: ${example}`,
    term,
    acceptTokens: [
      extractTokens(example).slice(0, 3),
      extractTokens(term).slice(0, 2),
    ],
  }));

  // Hard Subjective (8): Multi-concept scenario design / debugging
  const subHard = pack.slice(0, 8).map(([termA, descA, exA], idx) => {
    const [termB, descB, exB] = pack[(idx + 4) % pack.length];
    return {
      id: `${slug}-sub-h-${idx + 1}`,
      difficulty: "hard",
      topic: skillName,
      q: `Production ${skillName} challenge: explain or write code combining "${termA}" and "${termB}" to handle a flow that ${descA} and ${descB}.`,
      format: `Include both ${termA} and ${termB} in your solution`,
      hint: `Combine ${exA} with ${exB}`,
      sample: `Use ${termA} (${exA}) together with ${termB} (${exB}).`,
      term: `${termA} + ${termB}`,
      acceptTokens: [
        [...extractTokens(termA).slice(0, 1), ...extractTokens(termB).slice(0, 1)],
        [...extractTokens(exA).slice(0, 1), ...extractTokens(exB).slice(0, 1)],
      ],
    };
  });

  const subjective = [...subEasyA, ...subEasyB, ...subMod, ...subHard];

  const result = {
    section,
    skillName,
    skillSlug: slug,
    objective,
    subjective,
    totalCount: objective.length + subjective.length,
  };

  quizCache.set(cacheKey, result);
  return result;
}

export function evaluateSkillSubjective(question, rawInput) {
  const cleaned = String(rawInput || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  if (cleaned.length < 2) {
    return {
      passed: false,
      feedback: "Please type your answer or code first.",
    };
  }

  const sampleNorm = String(question.sample || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  if (cleaned === sampleNorm) {
    return { passed: true, feedback: "Exact match! Great work." };
  }

  const tokenGroups = (question.acceptTokens || []).filter((g) => g.length > 0);
  const matched = tokenGroups.some((group) => {
    const hits = group.filter((tok) => cleaned.includes(tok)).length;
    const needed = group.length <= 2 ? group.length : Math.ceil(group.length * 0.66);
    return hits >= needed;
  });

  if (matched) {
    return {
      passed: true,
      feedback: `Great job! Your ${question.topic} answer covers the key concept.`,
    };
  }

  return {
    passed: false,
    feedback: `Not quite yet. ${question.hint}`,
  };
}
