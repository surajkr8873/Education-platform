import { courses as sample } from "../data/catalog";
import useLocal from "./useLocal";
export function useCatalog() {
  const [managed] = useLocal("manage-Courses", null);
  if (!managed) return sample;
  return managed
    .filter((row) => !["Draft", "Archived", "Suspended"].includes(row.status))
    .map((row) => {
      const base = sample.find((c) => c.id === String(row.id)) || {
        ...sample[0],
        cat: "Programming",
        author: "Workspace instructor",
        level: "Beginner",
      };
      return {
        ...base,
        id: String(row.id),
        title: row.title,
        description: row.body || base.description || "",
        lessons: row.curriculum?.length ? row.curriculum : base.lessons,
      };
    });
}
