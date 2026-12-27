import guides from "../data/lesson-guides.json";
import { courses } from "../data/catalog";
import { media } from "./runtime";
export function lessonGuide(course, index) {
  const name = course.lessons[index];
  return (
    guides[name] || [
      course.description ||
        "Review the course materials and summarize the main idea in your own words.",
      "Outline a worked example for " + name + ".",
      "Record an example and a follow-up question in your personal notes.",
    ]
  );
}
export function lessonVideo(course, index, quality = "720") {
  const original = courses.find((c) =>
    c.lessons.includes(course.lessons[index]),
  );
  if (!original)
    return media(quality === "480" ? "lesson-480.webm" : "lesson.webm");
  return media(
    "lessons/" +
      original.id +
      "-" +
      (original.lessons.indexOf(course.lessons[index]) + 1) +
      "-" +
      quality +
      ".webm",
  );
}
