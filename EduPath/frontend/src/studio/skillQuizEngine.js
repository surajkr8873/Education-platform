import { curriculum, curriculumSlug } from "./curriculum.js";
import { SKILL_PACKS_A1 } from "./skillPacksA1.js";
import { SKILL_PACKS_A2 } from "./skillPacksA2.js";
import { SKILL_PACKS_B1 } from "./skillPacksB1.js";
import { SKILL_PACKS_B2 } from "./skillPacksB2.js";
import { PDF_QUICK_CHECKS } from "./pdfQuickChecks.js";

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
  const trimmed = String(text || "").trim().toLowerCase();
  if (!trimmed) return [];
  // Keep very short exact symbols / digits like "4", "1", "0", "c", "@", ".", "==", ":="
  if (trimmed.length <= 3) return [trimmed];
  const raw = trimmed.match(/[a-z0-9_+#.:/@<>=-]+/g);
  if (!raw) return [trimmed];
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

export function getSkillConcepts(
  skillSlug,
  skillName,
  sectionTitle,
  sectionId = "",
) {
  const pack =
    (sectionId && ALL_PACKS[`${sectionId}::${skillSlug}`]) ||
    ALL_PACKS[skillSlug];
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

  const pack = ALL_PACKS[`${section.id}::${slug}`] || ALL_PACKS[slug];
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
    const uniqueDistractors = [...new Set(distractors)].filter(
      (d) => d && d !== correct,
    );
    const opts = seededShuffle([correct, ...uniqueDistractors.slice(0, 3)], seed);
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

  const pdfChecks =
    PDF_QUICK_CHECKS[`${section.id}::${slug}`] || PDF_QUICK_CHECKS[slug];
  const isPdfVideoCourse = Array.isArray(pdfChecks) && pdfChecks.length > 0;

  // =========================================================================
  // EASY PDF + VIDEO ALIGNED QUIZ MODE (All 102 PDF & Video skills: Sec 01–07)
  // =========================================================================
  if (isPdfVideoCourse) {
    // --- 65 OBJECTIVE MCQs (22 Easy, 22 Moderate, 21 Hard — all simple & clear!) ---

    // Easy Part A (4–6 Qs): Direct Quick-Check questions straight from the Study Notes PDF!
    const pdfEasy = pdfChecks.slice(0, 6).map(([qText, ans, wrongs], idx) =>
      makeMcq(
        `${slug}-obj-pdf-${idx + 1}`,
        "easy",
        qText,
        ans,
        wrongs,
        `From ${skillName} Study Notes PDF: ${ans}`,
        `${cacheKey}-pdf-${idx}`,
      ),
    );

    // Easy Part B (12 Qs): Direct simple meaning of every PDF/Video concept
    const easyConcepts = pack.map(([term, desc, example], idx) =>
      makeMcq(
        `${slug}-obj-e1-${idx + 1}`,
        "easy",
        `In ${skillName}, what is "${term}" mainly used for?`,
        capFirst(desc),
        pickOthers(idx, 1, 3, "e1").map(capFirst),
        `${term} ${desc} (Example: ${example}).`,
        `${cacheKey}-e1-${idx}`,
      ),
    );

    // Easy Part C (remaining to reach exactly 22 Easy): Simple example match
    const extraEasyCount = Math.max(0, 22 - pdfEasy.length - easyConcepts.length);
    const easyExamples = pack
      .slice(0, extraEasyCount)
      .map(([term, desc, example], idx) =>
        makeMcq(
          `${slug}-obj-e2-${idx + 1}`,
          "easy",
          `Which simple example shows "${term}" in ${skillName}?`,
          example,
          pickOthers(idx, 2, 3, "e2"),
          `"${example}" is a simple example of ${term} (${desc}).`,
          `${cacheKey}-e2-${idx}`,
        ),
      );

    // Moderate Part A (12 Qs): Simple reverse topic lookup
    const modA = pack.map(([term, desc, example], idx) =>
      makeMcq(
        `${slug}-obj-m1-${idx + 1}`,
        "moderate",
        `Which ${skillName} topic or feature ${desc}?`,
        term,
        pickOthers(idx, 0, 3, "m1"),
        `${term} (${example}) ${desc}.`,
        `${cacheKey}-m1-${idx}`,
      ),
    );

    // Moderate Part B (10 Qs): Simple example-to-topic recognition
    const modB = pack.slice(2, 12).map(([term, desc, example], i) => {
      const idx = i + 2;
      return makeMcq(
        `${slug}-obj-m2-${i + 1}`,
        "moderate",
        `You see "${example}" in your ${skillName} notes or video. Which topic is it from?`,
        term,
        pickOthers(idx, 0, 3, "m2"),
        `"${example}" belongs to ${term}, which ${desc}.`,
        `${cacheKey}-m2-${idx}`,
      );
    });

    // Hard Part A (12 Qs): Clear practical pick (no confusing walls of text!)
    const hardA = pack.map(([term, desc, example], idx) => {
      const correct = `${term} — ${example}`;
      const distractors = pickOthers(idx, 0, 3, "h1").map((otherTerm) => {
        const row = pack.find((r) => r[0] === otherTerm);
        return `${row[0]} — ${row[2]}`;
      });
      return makeMcq(
        `${slug}-obj-h1-${idx + 1}`,
        "hard",
        `While practicing ${skillName}, you need something that ${desc}. Which option fits best?`,
        correct,
        distractors,
        `Use ${term} (${example}) because it ${desc}.`,
        `${cacheKey}-h1-${idx}`,
      );
    });

    // Hard Part B (9 Qs): Crisp 2-topic combo (short clean choices!)
    const hardB = pack.slice(0, 9).map(([termA, descA], idx) => {
      const nextIdx = (idx + 3) % pack.length;
      const [termB, descB] = pack[nextIdx];
      const correct = `${termA} + ${termB}`;
      const distractors = [1, 2, 4].map((offset) => {
        const d1 = pack[(idx + offset) % pack.length];
        const d2 = pack[(idx + offset + 5) % pack.length];
        return `${d1[0]} + ${d2[0]}`;
      });
      return makeMcq(
        `${slug}-obj-h2-${idx + 1}`,
        "hard",
        `In ${skillName}, which pair of topics covers both: (1) ${descA}, and (2) ${descB}?`,
        correct,
        distractors,
        `${termA} and ${termB} together cover both steps cleanly in ${skillName}.`,
        `${cacheKey}-h2-${idx}`,
      );
    });

    const objective = [
      ...pdfEasy,
      ...easyConcepts,
      ...easyExamples,
      ...modA,
      ...modB,
      ...hardA,
      ...hardB,
    ];

    // --- 35 SUBJECTIVE / SHORT-ANSWER Qs (15 Easy, 12 Moderate, 8 Hard — beginner friendly!) ---

    // Easy Subjective A (3 Qs): Direct short answers from the Study Notes PDF Quick Checks
    const subPdfEasy = pdfChecks
      .slice(0, 3)
      .map(([qText, fullAns, , shortSample], idx) => ({
        id: `${slug}-sub-pdf-${idx + 1}`,
        difficulty: "easy",
        topic: skillName,
        q: `${qText}`,
        format: "Short answer from your PDF notes (1–6 words)",
        hint: `Key idea: ${shortSample || fullAns}`,
        sample: shortSample || fullAns,
        term: shortSample || fullAns,
        acceptTokens: [
          extractTokens(shortSample || fullAns).slice(0, 2),
          extractTokens(fullAns).slice(0, 2),
        ],
      }));

    // Easy Subjective B (12 Qs): Simple example or keyword per concept
    const subEasyConcepts = pack.map(([term, desc, example], idx) => ({
      id: `${slug}-sub-e1-${idx + 1}`,
      difficulty: "easy",
      topic: skillName,
      q: `Easy ${skillName} check: write a simple example or keyword for "${term}" (${desc}).`,
      format: `Short example or keyword for ${term}`,
      hint: `Example from notes: ${example}`,
      sample: example,
      term,
      acceptTokens: [
        extractTokens(example).slice(0, 2),
        extractTokens(term).slice(0, 2),
      ],
    }));

    // Moderate Subjective (12 Qs): Simple concept naming from PDF/video meaning
    const subMod = pack.map(([term, desc, example], idx) => ({
      id: `${slug}-sub-m-${idx + 1}`,
      difficulty: "moderate",
      topic: skillName,
      q: `In ${skillName}, which term, command, or feature ${desc}?`,
      format: "Type the topic name or short example",
      hint: `Related example: ${example}`,
      sample: term,
      term,
      acceptTokens: [
        extractTokens(term).slice(0, 2),
        extractTokens(example).slice(0, 2),
      ],
    }));

    // Hard Subjective (8 Qs): Friendly two-topic quick review
    const subHard = pack.slice(0, 8).map(([termA, descA, exA], idx) => {
      const [termB, , exB] = pack[(idx + 4) % pack.length];
      return {
        id: `${slug}-sub-h-${idx + 1}`,
        difficulty: "hard",
        topic: skillName,
        q: `Quick ${skillName} review: write a short line mentioning "${termA}" (${descA}) along with "${termB}".`,
        format: `Mention ${termA} and ${termB} (or their simple examples)`,
        hint: `Sample: ${exA} + ${exB}`,
        sample: `${termA} (${exA}) and ${termB} (${exB})`,
        term: `${termA} + ${termB}`,
        acceptTokens: [
          [
            ...extractTokens(termA).slice(0, 1),
            ...extractTokens(termB).slice(0, 1),
          ],
          [
            ...extractTokens(exA).slice(0, 1),
            ...extractTokens(exB).slice(0, 1),
          ],
          extractTokens(termA).slice(0, 2),
        ],
      };
    });

    const subjective = [...subPdfEasy, ...subEasyConcepts, ...subMod, ...subHard];

    const result = {
      section,
      skillName,
      skillSlug: slug,
      objective,
      subjective,
      totalCount: objective.length + subjective.length,
      alignedWithNotes: true,
    };

    quizCache.set(cacheKey, result);
    return result;
  }

  // ================= STANDARD MODE (Remaining sections 05–16) =================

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

  // Hard Part A (12): Practical selection
  const hardA = pack.map(([term, desc, example], idx) => {
    const correct = `${term} (${example})`;
    const distractors = pickOthers(idx, 0, 3, "h1").map((otherTerm) => {
      const row = pack.find((r) => r[0] === otherTerm);
      return `${row[0]} (${row[2]})`;
    });
    return makeMcq(
      `${slug}-obj-h1-${idx + 1}`,
      "hard",
      `A real ${skillName} project needs to handle a requirement that ${desc}. Which option solves it?`,
      correct,
      distractors,
      `Applying ${term} — e.g., ${example} — solves the issue because it ${desc}.`,
      `${cacheKey}-h1-${idx}`,
    );
  });

  // Hard Part B (9): Pairwise workflow combination
  const hardB = pack.slice(0, 9).map(([termA, descA], idx) => {
    const nextIdx = (idx + 3) % pack.length;
    const [termB, descB] = pack[nextIdx];
    const correct = `${termA} + ${termB}`;
    const distractors = [1, 2, 4].map((offset) => {
      const d1 = pack[(idx + offset) % pack.length];
      const d2 = pack[(idx + offset + 5) % pack.length];
      return `${d1[0]} + ${d2[0]}`;
    });
    return makeMcq(
      `${slug}-obj-h2-${idx + 1}`,
      "hard",
      `To build a ${skillName} workflow that both ${descA} and ${descB}, which pairing is best?`,
      correct,
      distractors,
      `Pairing ${termA} with ${termB} covers both requirements cleanly in ${skillName}.`,
      `${cacheKey}-h2-${idx}`,
    );
  });

  const objective = [...easyA, ...easyB, ...modA, ...modB, ...hardA, ...hardB];

  // ================= 35 SUBJECTIVE / MANUAL CODE Qs (15 Easy, 12 Moderate, 8 Hard) =================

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

  const subHard = pack.slice(0, 8).map(([termA, descA, exA], idx) => {
    const [termB, descB, exB] = pack[(idx + 4) % pack.length];
    return {
      id: `${slug}-sub-h-${idx + 1}`,
      difficulty: "hard",
      topic: skillName,
      q: `Practice ${skillName} challenge: explain or write code combining "${termA}" and "${termB}" to handle a flow that ${descA} and ${descB}.`,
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
  if (cleaned.length < 1) {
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
    const needed = group.length === 1 ? 1 : Math.ceil(group.length * 0.5);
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
    feedback: `Not quite yet — try mentioning key ${question.topic} terms for "${question.term}". Click Show Hint if you need a nudge.`,
  };
}
