// The browser receives the prompts, choices and worksheet. Grading stays on the server.
const records = [
  [
    "Modern React Development",
    [
      "Which value comes from a parent?|Prop|State setter|Event",
      "Which hook remembers a changing value?|useState|useTitle|useForm",
      "Which handler updates a controlled text input?|onChange|onClose|onLoad",
    ],
    "Complete a bookmark toggle. Fill each blank with the exact identifier or Boolean value needed.",
    "const [saved, setSaved] = ___(false);\n<button onClick={() => ___(!saved)}>\n  {saved ? 'Saved' : 'Save'}\n</button>",
    ["useState", "setSaved"],
  ],
  [
    "UI/UX Design Fundamentals",
    [
      "What groups related controls visually?|Spacing|A random font|More icons",
      "What helps keyboard users see their position?|Focus outline|Hidden labels|A larger image",
      "What should a usability observation describe?|A visible action|An assumed motive|A prediction",
    ],
    "Set a title to 24 pixels and body copy to 16 pixels. Give the button a visible outline when it receives keyboard focus.",
    "h1 { font-size: ___; }\np { font-size: ___; }\nbutton:___ { outline: 2px solid navy; }",
    ["24px", "16px", "focus-visible|focus"],
  ],
  [
    "Python for Beginners",
    [
      "What do square brackets create in marks = [5, 8]?|A list|A loop|A column name",
      "Which chart compares separate subjects?|Bar chart|Time line|Map",
      "What does an empty study-time cell mean here?|Unknown duration|Zero minutes|One session",
    ],
    "Finish the code to print the average study time. Use the built-in functions for total and count, then predict the number printed.",
    "minutes = [10, 20, 30]\nprint(___(minutes) / ___(minutes))\nOutput: ___",
    ["sum", "len", "20|20.0"],
  ],
  [
    "Android App Studio",
    [
      "Which keyword declares a stable reference?|val|fun|class",
      "Which layout stacks text vertically?|Column|Row|Boolean",
      "Which value should survive renaming a habit?|Its id|Its title|Its list position",
    ],
    "Model a habit with a text title and a true-or-false flag. Then create an unfinished reading habit.",
    'data class Habit(val title: ___, val done: ___)\nval reading = Habit("Read", ___)',
    ["String", "Boolean", "false"],
  ],
  [
    "Security Operations Basics",
    [
      "Which field orders events in time?|Timestamp|Role name|Status color",
      "What should guide triage priority?|Impact and evidence|Alphabetical order|Title length",
      "Which role needs to grade assignments?|Instructor|Visitor|Every learner",
    ],
    "Complete a timeline. The service stopped at 09:10, returned at 09:35 and affected 12 learners. Use HH:MM for times and a number for minutes.",
    "First interruption: ___\nRecovery: ___\nDuration in minutes: ___",
    ["09:10|9:10", "09:35|9:35", "25"],
  ],
  [
    "Responsible Security Auditing",
    [
      "What establishes the review boundaries?|Scope|Deadline alone|File size",
      "Which record supports a role finding?|Dated role roster|A guess|An unrelated chart",
      "What confirms remediation?|A fresh check|An assigned task alone|A reminder",
    ],
    "Fill in the corrective-action record. Mira owns the review. The deadline is 15 May. Policy permits only editors to publish. Enter the owner's name, day number and allowed role.",
    "Owner: ___\nDue day in May: ___\nAllowed publishing role: ___",
    ["Mira", "15", "editor|editors"],
  ],
  [
    "Applied AI Foundations",
    [
      "What is an output category called?|Label|Input|Row number",
      "Which data should stay fixed when comparing two models?|Reference set|Model predictions|Training duration",
      "Which metric measures the share of actual cases found?|Recall|Price|Length",
    ],
    "A classifier finds 6 of 8 real account-help messages. Complete the recall calculation. Enter whole numbers.",
    "Correctly identified: ___\nActual account-help messages: ___\nRecall as a percentage: ___",
    ["6", "8", "75|75%"],
  ],
  [
    "Machine Learning Studio",
    [
      "What does regression predict?|A number|A file name|A label color",
      "When should validation records be set aside?|Before fitting|After reporting|During deployment",
      "What unit does mean absolute error use?|The target unit|Always percent|Bytes",
    ],
    "A baseline uses the mean of training durations 10, 20 and 30. Two new sessions last 18 and 26 minutes. Complete the report.",
    "Baseline prediction: ___\nAbsolute error for 26: ___\nMean absolute error for both new sessions: ___",
    ["20", "6", "4"],
  ],
  [
    "Practical Data Analysis",
    [
      "What explains a column's unit?|Data dictionary|Title font|Chart legend alone",
      "What is the middle ordered value?|Median|Mean|Range",
      "What must match when comparing rates?|Denominator definition|Number of rows|Group name",
    ],
    "Summarize these study durations in minutes: 4, 6, 8, 10, 22. Write numeric results.",
    "Median: ___\nMean: ___\nRange (largest minus smallest): ___",
    ["8", "10", "18"],
  ],
  [
    "Cloud Architecture",
    [
      "What follows a request across services?|Trace|A bill|A roster",
      "Where should an enrollment relationship live here?|Database|Image file|Screen label",
      "What is a measurement over time called?|Metric|Permission|Archive",
    ],
    "Estimate a monthly bill. Storage uses 12 GB at 2 units per GB. Compute uses 5 hours at 3 units per hour.",
    "Storage cost: ___\nCompute cost: ___\nCombined cost: ___",
    ["24", "15", "39"],
  ],
  [
    "Relational Database Design",
    [
      "Which key identifies one row?|Primary key|Foreign key|Group name",
      "Which record links books and borrowers?|Loan|Title|Chapter",
      "What combines rows from related tables?|JOIN|COUNT|LIMIT",
    ],
    "Finish a report listing each member and the number of loans. Use the table loans and group by the selected member column.",
    "SELECT member_id, ___(*)\nFROM ___\nGROUP BY ___;",
    ["COUNT", "loans", "member_id"],
  ],
  [
    "Confident Communication",
    [
      "What belongs at the start of a decision request?|The decision needed|Every detail|A vague greeting only",
      "What checks a speaker's meaning?|Restating it|Interrupting|Guessing",
      "What makes feedback actionable?|A specific next change|A rating alone|A general opinion",
    ],
    "Turn the brief into a concrete project update. 'We need three more days. Four slides still need review. Ravi will review them.' Fill in the numbers and name.",
    "Extension in days: ___\nSlides needing review: ___\nReview owner: ___",
    ["3|three", "4|four", "Ravi"],
  ],
  [
    "HTML Essentials",
    [
      "Which element names the main page heading?|h1|li|img",
      "What describes a picture to a screen reader?|alt|src|href",
      "Which pair connects a label to its input?|for and id|name and alt|src and for",
    ],
    "Build a working link to notes.html and a label that focuses the topic input. Fill each blank with the tag, attribute or id.",
    '<___ href="notes.html">My notes</a>\n<label ___="topic">Topic</label>\n<input id="___">',
    ["a", "for", "topic"],
  ],
  [
    "CSS Foundations",
    [
      "Which property adds room inside a border?|padding|margin|color",
      "Which layout places children in a row by default?|flex|block|none",
      "Which unit shares remaining grid space?|fr|px|ms",
    ],
    "Build a wrapping row of topic buttons with exactly 12 pixels between neighbors. Complete the three CSS values.",
    ".topics {\n  display: ___;\n  gap: ___;\n  flex-wrap: ___;\n}",
    ["flex", "12px", "wrap"],
  ],
  [
    "JavaScript Basics",
    [
      "Which keyword declares a variable you can reassign?|let|const|if",
      "What does >= mean?|Greater than or equal to|Exactly equal|Always false",
      "Which property changes the words inside a button?|textContent|id|valueOf",
    ],
    "Select the button with id save, listen for a click and display Saved. Fill the selector, event name and property.",
    'const b = document.querySelector("___");\nb.addEventListener("___", () => {\n  b.___ = \'Saved\';\n});',
    ["#save", "click", "textContent"],
  ],
];
export const exams = new Map(
  records.map(([title, questions, task, worksheet, keys], i) => [
    String(i + 1),
    {
      title,
      questions: questions.map((q) => q.split("|")),
      task,
      worksheet,
      keys,
    },
  ]),
);
export function publicExam(exam) {
  return {
    questions: exam.questions.map(([text, ...choices]) => ({
      text,
      choices: choices.sort((a, b) => a.localeCompare(b)),
    })),
    task: exam.task,
    worksheet: exam.worksheet,
    fields: exam.keys.length,
  };
}
export function grade(exam, choices, fields) {
  const objective = exam.questions.filter((q, i) => choices[i] === q[1]).length;
  const caseSensitive = [
    "Modern React Development",
    "Python for Beginners",
    "Android App Studio",
    "JavaScript Basics",
  ].includes(exam.title);
  const norm = (x) => (caseSensitive ? x.trim() : x.trim().toLowerCase());
  const practical = exam.keys.filter((key, i) =>
    key.split("|").some((k) => norm(k) === norm(fields[i] || "")),
  ).length;
  return {
    objective,
    practical,
    total: exam.keys.length,
    passed: objective >= 2 && practical === exam.keys.length,
  };
}
