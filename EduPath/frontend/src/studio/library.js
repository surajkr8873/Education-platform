import { courses as original } from "../data/catalog";
import guides from "../data/lesson-guides.json";
import { foundations, readingChecks } from "./readings";

const subjects = {
  1: ["Development", "JSX"],
  2: ["Design", "Aa"],
  3: ["Programming", "Py"],
  4: ["Development", "Kt"],
  5: ["Systems", "Log"],
  6: ["Systems", "ACL"],
  7: ["Data & AI", "AI"],
  8: ["Data & AI", "ML"],
  9: ["Data & AI", "Σ"],
  10: ["Systems", "API"],
  11: ["Data & AI", "SQL"],
  12: ["Communication", "Ab"],
  13: ["Development", "</>"],
  14: ["Design", "{ }"],
  15: ["Programming", "JS"],
};
const courseList = [...original, ...foundations];
const titles = {
  3: "Python for Beginners",
  13: "HTML Essentials",
  14: "CSS Foundations",
  15: "JavaScript Basics",
};
export const library = [3, 13, 14, 15, 1, 2, 4, 11, 7, 8, 9, 10, 5, 6, 12].map(
  (id) => {
    const course = courseList.find((c) => Number(c.id) === id);
    const [category, mark] = subjects[id];
    const lessons = course.lessons.map((title, i) => {
      const [intro, example, task] =
        guides[title] ||
        foundations.find((c) => Number(c.id) === id).content[i];
      const [walkthrough, question, answers] = readingChecks[id][i];
      return {
        title,
        intro,
        example,
        task,
        walkthrough,
        question,
        answers: answers.split("|"),
      };
    });
    return {
      id: String(id),
      title: titles[id] || course.title,
      category,
      mark,
      description:
        id === 3
          ? "Start with variables and lists, then explore patterns in small sets of data."
          : course.description,
      lessons,
    };
  },
);
export const findCourse = (id) => library.find((c) => c.id === id);
export const normalize = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[.?!]$/, "")
    .replace(/\s+/g, " ");
