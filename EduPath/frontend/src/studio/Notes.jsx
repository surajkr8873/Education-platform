import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Download,
  File,
  NotebookPen,
  Paperclip,
  Plus,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import { PageTitle } from "./Learning";
import { useSession } from "./session";
import {
  attach,
  createNote,
  deleteNote,
  downloadFile,
  listNotes,
  saveNote,
} from "./notebook";

function DeleteConfirmModal({ noteTitle, deleting, onCancel, onConfirm }) {
  // 0 = Cancel (left), 1 = Delete (right)
  const [choice, setChoice] = useState(1);
  const cancelRef = useRef(null);
  const deleteRef = useRef(null);

  useEffect(() => {
    if (choice === 0) cancelRef.current?.focus();
    else deleteRef.current?.focus();
  }, [choice]);

  useEffect(() => {
    function onKeyDown(e) {
      if (deleting) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setChoice(0);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setChoice(1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (choice === 1) onConfirm();
        else onCancel();
      }
    }
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [choice, deleting, onCancel, onConfirm]);

  return (
    <div
      className="kbd-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Delete note confirmation"
      onClick={() => !deleting && onCancel()}
    >
      <div
        className="confirm-popup"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirm-popup-icon">
          <Trash2 size={22} aria-hidden="true" />
        </div>
        <h3>Delete this note?</h3>
        <p>
          <strong>{noteTitle || "Untitled note"}</strong> and any attached files
          will be permanently removed.
        </p>
        <small className="confirm-kbd-tip">
          Use <kbd>←</kbd> <kbd>→</kbd> to choose and <kbd>Enter</kbd> to
          confirm · <kbd>Esc</kbd> to cancel
        </small>
        <div className="confirm-popup-actions">
          <button
            ref={cancelRef}
            type="button"
            className={
              choice === 0 ? "secondary is-kbd-selected" : "secondary"
            }
            disabled={deleting}
            onMouseEnter={() => setChoice(0)}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            ref={deleteRef}
            type="button"
            className={
              choice === 1 ? "danger-btn is-kbd-selected" : "danger-btn"
            }
            disabled={deleting}
            onMouseEnter={() => setChoice(1)}
            onClick={onConfirm}
          >
            <Trash2 size={15} />
            {deleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Editor({
  note,
  owner,
  online,
  onUpdated,
  onCopy,
  onRequestDelete,
  titleInputRef,
  bodyInputRef,
  suppressFlushRef,
}) {
  const key = "edupath:draft:" + owner + ":" + note.id;
  const [initial] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) || note;
    } catch {
      return note;
    }
  });
  const [title, setTitle] = useState(initial.title),
    [body, setBody] = useState(initial.body),
    [status, setStatus] = useState(
      initial === note ? "Saved" : "Draft recovered",
    ),
    [conflict, setConflict] = useState(false),
    [uploading, setUploading] = useState(false);
  const work = useRef({
    title,
    body,
    revision: initial.revision,
    dirty: initial !== note,
    running: false,
    timer: null,
    alive: true,
    blocked: false,
  });
  const w = work.current;
  const report = (s) => {
    if (w.alive) setStatus(s);
  };
  function keepDraft() {
    try {
      localStorage.setItem(
        key,
        JSON.stringify({ title: w.title, body: w.body, revision: w.revision }),
      );
      return true;
    } catch {
      return false;
    }
  }
  async function flush() {
    clearTimeout(w.timer);
    if (
      w.running ||
      !w.dirty ||
      w.blocked ||
      suppressFlushRef?.current === note.id
    )
      return;
    w.running = true;
    while (w.dirty) {
      if (suppressFlushRef?.current === note.id) break;
      w.dirty = false;
      const snapshot = {
        id: note.id,
        title: w.title,
        body: w.body,
        revision: w.revision,
      };
      try {
        const saved = await saveNote(online, snapshot);
        w.revision = saved.revision;
        if (w.dirty) {
          keepDraft();
        } else {
          localStorage.removeItem(key);
          report("Saved");
        }
        onUpdated(note.id, {
          title: snapshot.title,
          body: snapshot.body,
          revision: saved.revision,
        });
      } catch (e) {
        w.dirty = true;
        keepDraft();
        w.blocked = e.status === 409 || e.name === "AbortError";
        if (w.alive) setConflict(w.blocked);
        report(
          w.blocked
            ? "This note changed elsewhere. Keep both versions with Save a copy."
            : e.message + " Use Save to retry.",
        );
        break;
      }
    }
    w.running = false;
  }
  useEffect(() => {
    w.alive = true;
    if (w.dirty) flush();
    return () => {
      w.alive = false;
      if (suppressFlushRef?.current !== note.id) flush();
    };
  }, []);

  // Ctrl+S / Cmd+S saves immediately
  useEffect(() => {
    function onSaveKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (conflict) onCopy(w.title, w.body, key);
        else flush();
      }
    }
    window.addEventListener("keydown", onSaveKey);
    return () => window.removeEventListener("keydown", onSaveKey);
  }, [conflict]);

  function update(field, value) {
    if (field === "title") setTitle(value);
    else setBody(value);
    w[field] = value;
    w.dirty = true;
    const kept = keepDraft();
    if (!w.blocked) {
      report(kept ? "Saving…" : "Device storage is full. Saving to notebook…");
      clearTimeout(w.timer);
      w.timer = setTimeout(flush, 450);
    }
  }
  async function addFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const meta = await attach(online, note, file);
      onUpdated(note.id, (old) => ({ files: [...old.files, meta] }));
      report("File attached");
    } catch (e) {
      report(e.message);
    } finally {
      if (w.alive) setUploading(false);
    }
  }
  return (
    <section className="panel note-editor">
      <label>
        Title
        <input
          ref={titleInputRef}
          value={title}
          maxLength={160}
          onChange={(e) => update("title", e.target.value)}
          aria-label="Note title"
        />
      </label>
      <label>
        My notes
        <textarea
          ref={bodyInputRef}
          aria-label="My notes"
          placeholder="Write down an idea, example or question…"
          value={body}
          maxLength={30000}
          onChange={(e) => update("body", e.target.value)}
        />
      </label>
      <div className="note-tools">
        <label className="secondary file-button">
          <Paperclip size={16} />
          {uploading ? "Attaching…" : "Attach file"}
          <input type="file" disabled={uploading} onChange={addFile} />
        </label>
        <button
          type="button"
          className="secondary"
          onClick={() => (conflict ? onCopy(title, body, key) : flush())}
        >
          <Save size={15} />
          {conflict ? "Save a copy" : "Save"}
        </button>
        <small role="status">{status}</small>
      </div>
      <small>
        Up to 5 MB per attachment · Press <kbd>Ctrl+S</kbd> to save ·{" "}
        <kbd>Delete</kbd> or <kbd>Alt+Delete</kbd> to delete note.
      </small>
      {note.files.map((f) => (
        <button
          className="list-link"
          key={f.id}
          onClick={() =>
            downloadFile(online, f).catch((e) => report(e.message))
          }
        >
          <span>
            <File size={16} />
            {f.name}
          </span>
          <Download size={16} />
        </button>
      ))}
      <div className="note-delete-section">
        <div>
          <strong>Delete this note</strong>
          <small>
            Permanently removes this note and attached files. Shortcut:{" "}
            <kbd>Delete</kbd> → <kbd>←</kbd>/<kbd>→</kbd> → <kbd>Enter</kbd>.
          </small>
        </div>
        <button
          type="button"
          className="danger-btn"
          onClick={() => onRequestDelete(note)}
        >
          <Trash2 size={15} />
          Delete note
        </button>
      </div>
    </section>
  );
}

export default function Notes() {
  const { mode, user } = useSession(),
    online = mode === "online";
  const [searchParams, setSearchParams] = useSearchParams();
  const autoNewTitle = (searchParams.get("new") || "").trim().slice(0, 160);
  const [notes, setNotes] = useState([]),
    [selected, select] = useState(null),
    [ready, setReady] = useState(false),
    [error, setError] = useState(""),
    [q, Q] = useState(""),
    [searchCursor, setSearchCursor] = useState(0),
    [creating, setCreating] = useState(false),
    [pendingDelete, setPendingDelete] = useState(null),
    [deleting, setDeleting] = useState(false);

  const titleInputRef = useRef(null);
  const bodyInputRef = useRef(null);
  const suppressFlushRef = useRef(null);
  const autoCreatedKeyRef = useRef("");

  useEffect(() => {
    if (mode === "loading") return;
    let active = true;
    setReady(false);
    setError("");
    (async () => {
      const rows = await listNotes(online);
      if (active) {
        setNotes(rows);
        select(rows[0]?.id ?? null);
        setReady(true);
      }
    })().catch((e) => {
      if (active) setError(e.message);
    });
    return () => {
      active = false;
    };
  }, [user.owner, online, mode]);

  // Auto-create a new note when arriving from any Skill page ("Create own notes")
  useEffect(() => {
    if (!ready || !autoNewTitle) return;
    const key = `${user.owner}:${autoNewTitle}`;
    if (autoCreatedKeyRef.current === key) return;
    autoCreatedKeyRef.current = key;

    (async () => {
      setCreating(true);
      try {
        const created = await createNote(online, autoNewTitle, "");
        setNotes((old) => [created, ...old]);
        select(created.id);
        Q("");
        setError("");
        setSearchParams({}, { replace: true });
        setTimeout(() => {
          bodyInputRef.current?.focus();
        }, 60);
      } catch (e) {
        setError(e.message);
      } finally {
        setCreating(false);
      }
    })();
  }, [ready, autoNewTitle, user.owner, online, setSearchParams]);

  const filteredNotes = notes.filter((n) =>
    (n.title + " " + n.body).toLowerCase().includes(q.toLowerCase()),
  );
  const note = notes.find((n) => n.id === selected);

  async function add(title, body, key) {
    setCreating(true);
    try {
      const n = await createNote(online, title, body);
      setNotes((old) => [n, ...old]);
      if (key) localStorage.removeItem(key);
      select(n.id);
      Q("");
      setError("");
      setTimeout(() => {
        titleInputRef.current?.focus();
        titleInputRef.current?.select();
      }, 40);
    } catch (e) {
      setError(e.message);
    } finally {
      setCreating(false);
    }
  }

  function updated(id, patch) {
    setNotes((rows) =>
      rows.map((n) =>
        n.id === id
          ? { ...n, ...(typeof patch === "function" ? patch(n) : patch) }
          : n,
      ),
    );
  }

  async function confirmDeleteNote() {
    if (!pendingDelete) return;
    setDeleting(true);
    const target = pendingDelete;
    suppressFlushRef.current = target.id;
    try {
      localStorage.removeItem("edupath:draft:" + user.owner + ":" + target.id);
      await deleteNote(online, target);
      setNotes((rows) => {
        const remaining = rows.filter((n) => n.id !== target.id);
        select(remaining[0]?.id ?? null);
        return remaining;
      });
      setPendingDelete(null);
      setError("");
    } catch (e) {
      suppressFlushRef.current = null;
      setError(e.message || "Could not delete note.");
    } finally {
      setDeleting(false);
    }
  }

  // Keyboard shortcuts for Notebook:
  // - Delete (outside inputs) OR Alt+Delete (anywhere) opens Delete Popup
  // - Alt+N creates a new note
  // - ArrowUp / ArrowDown (outside inputs) switches between notes
  useEffect(() => {
    function onKeyDown(e) {
      if (pendingDelete) return;
      const tag = e.target?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.altKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        if (ready && !creating) add();
        return;
      }

      if (
        note &&
        ((e.key === "Delete" && !typing) ||
          (e.key === "Delete" && (e.altKey || e.ctrlKey)))
      ) {
        e.preventDefault();
        setPendingDelete(note);
        return;
      }

      if (!typing && filteredNotes.length > 1) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const idx = filteredNotes.findIndex((n) => n.id === selected);
          const delta = e.key === "ArrowDown" ? 1 : -1;
          const next =
            filteredNotes[
              (idx + delta + filteredNotes.length) % filteredNotes.length
            ];
          if (next) select(next.id);
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pendingDelete, note, ready, creating, filteredNotes, selected]);

  function handleSearchKeyDown(e) {
    if (!filteredNotes.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSearchCursor((c) => (c + 1) % filteredNotes.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSearchCursor((c) => (c - 1 + filteredNotes.length) % filteredNotes.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const picked = filteredNotes[Math.min(searchCursor, filteredNotes.length - 1)];
      if (picked) {
        select(picked.id);
        e.currentTarget.blur();
        setTimeout(() => titleInputRef.current?.focus(), 40);
      }
    }
  }

  return (
    <>
      <PageTitle label="WORKSPACE" title="My notebook">
        Your notes and attachments are saved automatically.
      </PageTitle>
      {error && (
        <p role="alert" className="notice">
          {error}
        </p>
      )}
      <div className="notebook">
        <aside className="panel note-index">
          <button
            className="primary"
            disabled={!ready || creating}
            onClick={() => add()}
          >
            <Plus size={17} />
            New note
          </button>
          <label className="search">
            <Search size={15} />
            <input
              aria-label="Find a note"
              placeholder="Find a note (Enter to open)"
              value={q}
              onChange={(e) => {
                Q(e.target.value);
                setSearchCursor(0);
              }}
              onKeyDown={handleSearchKeyDown}
            />
          </label>
          {filteredNotes.map((n, idx) => (
            <button
              className={[
                n.id === selected ? "current" : "",
                q && idx === searchCursor ? "is-search-match" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              key={n.id}
              onClick={() => select(n.id)}
            >
              {n.title || "Untitled note"}
            </button>
          ))}
        </aside>
        {note ? (
          <Editor
            key={user.owner + note.id}
            note={note}
            online={online}
            owner={user.owner}
            onUpdated={updated}
            onCopy={add}
            onRequestDelete={(target) => setPendingDelete(target)}
            titleInputRef={titleInputRef}
            bodyInputRef={bodyInputRef}
            suppressFlushRef={suppressFlushRef}
          />
        ) : (
          <div className="panel empty">
            <NotebookPen />
            <h2>{!ready ? "Opening notebook…" : "A fresh page"}</h2>
            <p>
              Create a note to keep your ideas and files together (or press{" "}
              <kbd>Alt+N</kbd>).
            </p>
          </div>
        )}
      </div>

      {pendingDelete && (
        <DeleteConfirmModal
          noteTitle={pendingDelete.title}
          deleting={deleting}
          onCancel={() => setPendingDelete(null)}
          onConfirm={confirmDeleteNote}
        />
      )}
    </>
  );
}
