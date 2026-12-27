import { api } from "./store";
import useLocal from "../hooks/useLocal";
const dayKey = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
function dayOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date;
}
function sampleHistory() {
  const stored = api.read("activity-days", null);
  if (stored) return stored;
  const days = {};
  [
    35, 55, 40, 85, 60, 100, 78, 0, 94, 75, 95, 0, 124, 74, 95, 0, 130, 100, 90,
    0, 100, 40,
  ].forEach((minutes, i) => {
    if (minutes)
      days[dayKey(dayOffset(-i))] = { seconds: minutes * 60, lessons: 0 };
  });
  api.write("activity-days", days);
  return days;
}
export function recordStudy(seconds, lessons = 0) {
  const history = api.read("activity-days", null) || sampleHistory();
  const key = dayKey(new Date()),
    previous = history[key] || { seconds: 0, lessons: 0 };
  api.write("activity-days", {
    ...history,
    [key]: {
      seconds: previous.seconds + Math.max(0, seconds),
      lessons: previous.lessons + lessons,
    },
  });
}
export function useActivity() {
  const [history] = useLocal("activity-days", initialDays);
  function days(length, offset = 0) {
    return Array.from({ length }, (_, i) => {
      const date = dayOffset(i - length + 1 - offset),
        key = dayKey(date);
      return { date, key, ...(history[key] || { seconds: 0, lessons: 0 }) };
    });
  }
  let streak = 0;
  let offset = history[dayKey(new Date())] ? 0 : 1;
  while (history[dayKey(dayOffset(-offset - streak))]) streak++;
  return {
    days,
    streak,
    hours:
      Object.values(history).reduce((total, row) => total + row.seconds, 0) /
      3600,
  };
}
const initialDays = sampleHistory();
