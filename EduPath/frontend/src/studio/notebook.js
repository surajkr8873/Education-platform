import { request, uid } from "./session";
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
