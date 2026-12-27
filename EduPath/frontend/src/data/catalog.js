export const categories = [
  "Web Development",
  "UI/UX Design",
  "Programming",
  "App Development",
  "Cybersecurity",
  "Ethical Hacking",
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Cloud Computing",
  "Database Management",
  "Communication Skills",
];
const names = [
  "Modern React Development",
  "UI/UX Design Fundamentals",
  "Python for Data Science",
  "Android App Studio",
  "Security Operations Basics",
  "Responsible Security Auditing",
  "Applied AI Foundations",
  "Machine Learning Studio",
  "Practical Data Analysis",
  "Cloud Architecture",
  "Relational Database Design",
  "Confident Communication",
];
const lessons = [
  [
    "Components and JSX",
    "Props and state",
    "Building interactive forms",
    "Reusable React hooks",
  ],
  [
    "Design principles",
    "Color and typography",
    "Building a design system",
    "Testing a prototype",
  ],
  [
    "Python essentials",
    "Working with datasets",
    "Visualizing your data",
    "Exploring trends",
  ],
];
const descriptions = [
  "Build a React study planner with reusable components, accessible forms, and custom hooks.",
  "Take a mobile checkout from wireframe to tested prototype, then document your design decisions.",
  "Explore a public dataset with Python, clean inconsistent records, and present a visual report.",
  "Design a habit-tracking app with Kotlin, Compose, and local storage.",
  "Practice interpreting sample security logs and writing an incident summary.",
  "Plan an authorized security review and turn observations into a remediation checklist.",
  "Design a text classifier and evaluate its predictions using labeled examples.",
  "Compare baseline models and explain how validation improves a prediction workflow.",
  "Analyze a survey, visualize distributions, and communicate a data-backed recommendation.",
  "Plan a reliable cloud application with storage, monitoring, and a cost estimate.",
  "Model a library database, write joins, and design useful reports.",
  "Prepare a concise project presentation and practice giving constructive feedback.",
];
lessons.push(
  [
    "Kotlin foundations",
    "Compose layouts",
    "Managing app state",
    "Saving habits locally",
  ],
  [
    "Reading event logs",
    "Identity and access",
    "Incident triage",
    "Writing a response summary",
  ],
  [
    "Defining an audit scope",
    "Reviewing access policies",
    "Documenting findings",
    "Planning remediation",
  ],
  [
    "Defining a prediction task",
    "Preparing training examples",
    "Comparing model outputs",
    "Evaluating a classifier",
  ],
  [
    "Training and validation",
    "Regression models",
    "Comparing metrics",
    "Presenting a model report",
  ],
  [
    "Survey data preparation",
    "Distribution charts",
    "Comparing groups",
    "Reporting findings",
  ],
  [
    "Service architecture",
    "Storage choices",
    "Observability",
    "Estimating costs",
  ],
  [
    "Entity relationships",
    "Tables and constraints",
    "Querying with joins",
    "Reporting with aggregates",
  ],
  [
    "Structuring a message",
    "Active listening",
    "Giving feedback",
    "Presenting your project",
  ],
);
export const courses = names.map((title, i) => ({
  id: String(i + 1),
  title,
  description: descriptions[i],
  cat: categories[i],
  author: ["Sarah Chen", "Alex Morgan", "David Park", "Maya Patel"][i % 4],
  level: i % 3 === 0 ? "Intermediate" : "Beginner",
  hours: [12, 8, 10, 6][i % 4],
  score: (4.9 - (i % 3) * 0.1).toFixed(1),
  free: i % 2 === 1,
  lessons: lessons[i] || [
    "Foundations of " + categories[i],
    "Exploring a worked example",
    "Guided practice",
    "Building your final project",
  ],
  art: i % 3,
}));
export const roads = [
  "Full Stack Developer",
  "Software Engineer",
  "Cybersecurity Analyst",
  "Ethical Hacker",
  "AI Engineer",
  "Data Analyst",
  "UI/UX Designer",
  "Android Developer",
  "Cloud Engineer",
];
export const groups = [
  [
    "WORKSPACE",
    [
      ["Dashboard", "/", "LayoutDashboard"],
      ["Explore Courses", "/courses", "Compass"],
      ["My Learning", "/learning", "BookOpen"],
      ["Career Roadmaps", "/roadmaps", "Route"],
    ],
  ],
  [
    "LEARNING TOOLS",
    [
      ["Coding Practice", "/coding", "CodeXml"],
      ["Live Classes", "/live", "Video"],
      ["AI Assistant", "/assistant", "Sparkles"],
      ["Notes", "/notes", "NotebookPen"],
      ["Exams & Quizzes", "/exams", "ClipboardCheck"],
      ["Assignments", "/assignments", "ListChecks"],
      ["Projects", "/projects", "FolderKanban"],
    ],
  ],
  [
    "PERSONAL",
    [
      ["Study Planner", "/planner", "CalendarDays"],
      ["Community", "/community", "MessagesSquare"],
      ["Analytics", "/analytics", "ChartNoAxesCombined"],
      ["Certificates", "/certificates", "Award"],
      ["Career Center", "/career", "BriefcaseBusiness"],
    ],
  ],
];
export const allLinks = [
  ...groups.flatMap((g) => g[1]),
  ["Settings", "/settings", "Settings"],
  ["Help & Support", "/help", "CircleHelp"],
];
export const defaultProgress = { 1: 2, 2: 1, 3: 3 },
  defaultProfile = {
    name: "Alex Morgan",
    email: "alex@example.com",
    level: "Intermediate",
  };
