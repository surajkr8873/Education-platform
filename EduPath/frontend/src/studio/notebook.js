import { request, uid } from "./session";
import { api } from "../services/store";
let database;
async function table(store, mode, run) {
  if (!database)
    database = new Promise((resolve, reject) => {
      const open = indexedDB.open("EduPath notebook", 1);
      open.onupgradeneeded = () => {
        open.result.createObjectStore("notes", { keyPath: "id" });
        open.result.createObjectStore("files", { keyPath: "id" });
      };
      open.onsuccess = () => resolve(open.result);
      open.onerror = () => reject(open.error);
    });
  const db = await database;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode),
      result = run(tx.objectStore(Array.isArray(store) ? store[0] : store), tx);
    tx.oncomplete = () => resolve(result?.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () =>
      reject(tx.error || Error("Could not save on this device."));
  });
}
export async function listNotes(online) {
  return online
    ? request("notes")
    : table("notes", "readonly", (s) => s.getAll());
}
export async function createNote(
  online,
  title = "Untitled note",
  body = "",
  id = uid(),
) {
  const note = { id, title, body, revision: 1, files: [] };
  if (online) return request("notes", "POST", note);
  await table("notes", "readwrite", (s) => s.add(note));
  return note;
}
export async function saveNote(online, note) {
  if (online) return request("notes/" + note.id, "PUT", note);
  await table("notes", "readwrite", (s) => {
    const read = s.get(note.id);
    read.onsuccess = () => {
      if (read.result?.revision !== note.revision) {
        s.transaction.abort();
        return;
      }
      s.put({
        ...read.result,
        title: note.title,
        body: note.body,
        revision: note.revision + 1,
      });
    };
  });
  return { revision: note.revision + 1 };
}
export async function deleteNote(online, note) {
  if (online) return request("notes/" + note.id, "DELETE");
  await table(["notes", "files"], "readwrite", (s, tx) => {
    const fileStore = tx.objectStore("files");
    for (const f of note.files || []) {
      fileStore.delete(f.id);
    }
    s.delete(note.id);
  });
  return { deleted: true };
}
export async function attach(online, note, file) {
  if (file.size > 5 * 1024 * 1024) throw Error("Choose a file up to 5 MB.");
  if (online) {
    const content = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = () => reject(Error("Could not read this file."));
      reader.readAsDataURL(file);
    });
    return request("notes/" + note.id + "/files", "POST", {
      name: file.name,
      content,
    });
  }
  const meta = { id: uid(), name: file.name, size: file.size };
  await table(["notes", "files"], "readwrite", (s, tx) => {
    tx.objectStore("files").add({ ...meta, file });
    const read = s.get(note.id);
    read.onsuccess = () =>
      s.put({ ...read.result, files: [...read.result.files, meta] });
  });
  return meta;
}
export async function downloadFile(online, file) {
  if (online) {
    const a = document.createElement("a");
    a.href = "/api/files/" + file.id;
    a.download = file.name;
    a.click();
    return;
  }
  const saved = await table("files", "readonly", (s) => s.get(file.id));
  const url = URL.createObjectURL(saved.file),
    a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
export async function importOld(online, owner, existing) {
  // Only the first local workspace imports the old single-user notebook.
  const key = online ? "studio-import-owner" : "studio-import-local";
  let assigned = api.read(key, null);
  if (assigned && assigned !== owner) return;
  if (!assigned) api.write(key, owner);
  if (api.read(key + "-done", false)) return;
  const notes = api.read("notes", []);
  const records = Array.isArray(notes)
    ? notes.map((n) => ({
        id: n.id,
        title: n.title,
        body:
          new DOMParser().parseFromString(n.body || "", "text/html").body
            .textContent || "",
      }))
    : [];
  for (let id = 1; id <= 12; id++)
    for (let i = 0; i < 4; i++) {
      const body = api.read("lesson-note" + id + "-" + i, "");
      if (body)
        records.push({
          id: id + "-" + i,
          title: "Course " + id + " · Lesson " + (i + 1),
          body,
        });
    }
  for (const n of records) {
    const text = String(n.body || "");
    const parts = Math.max(1, Math.ceil(text.length / 30000));
    for (let part = 0; part < parts; part++) {
      const id = owner + "-old-" + n.id + (part ? "-part-" + part : "");
      if (existing.some((x) => x.id === id)) continue;
      const suffix = parts > 1 ? " (" + (part + 1) + "/" + parts + ")" : "";
      const title =
        String(n.title || "Imported note").slice(0, 160 - suffix.length) +
        suffix;
      existing.push(
        await createNote(
          online,
          title,
          text.slice(part * 30000, (part + 1) * 30000),
          id,
        ),
      );
    }
  }
  api.write(key + "-done", true);
}
