export const api = {
  read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem("edupath:" + key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    localStorage.setItem("edupath:" + key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("edu-change", { detail: key }));
  },
};
export function download(name, body, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
