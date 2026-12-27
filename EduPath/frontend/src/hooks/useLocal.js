import { useState, useEffect } from "react";
import { api } from "../services/store";
export default function useLocal(key, fallback) {
  const [v, set] = useState(() => api.read(key, fallback));
  useEffect(() => {
    const sync = (event) => {
      if (event?.type === "edu-change" && event.detail !== key) return;
      if (
        event?.type === "storage" &&
        event.key &&
        event.key !== "edupath:" + key
      )
        return;
      set(api.read(key, fallback));
    };
    sync();
    window.addEventListener("edu-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("edu-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, [key]);
  return [
    v,
    (next) =>
      api.write(
        key,
        typeof next === "function" ? next(api.read(key, fallback)) : next,
      ),
  ];
}
