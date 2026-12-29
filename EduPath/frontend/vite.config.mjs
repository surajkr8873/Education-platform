import { defineConfig } from "vite";
import { createReadStream, existsSync, statSync } from "node:fs";
import { cp, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { api } from "../backend/node-api.mjs";
import { manualChunks } from "./scripts/chunks.mjs";

const backendApiPath = fileURLToPath(
  new URL("../backend/api.mjs", import.meta.url),
);
const notesAssetsDir = resolve(
  fileURLToPath(new URL("../../assets", import.meta.url)),
);

function notesPdfMiddleware(req, res, next) {
  const urlPath = (req.url || "").split("?")[0];
  if (!urlPath.startsWith("/notes-pdf/")) return next();
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405);
    return res.end();
  }
  let relPath;
  try {
    relPath = decodeURIComponent(urlPath.slice("/notes-pdf/".length));
  } catch {
    res.writeHead(400);
    return res.end();
  }
  const file = resolve(notesAssetsDir, relPath);
  if (
    !file.startsWith(notesAssetsDir + sep) ||
    extname(file).toLowerCase() !== ".pdf" ||
    !existsSync(file) ||
    !statSync(file).isFile()
  ) {
    res.writeHead(404);
    return res.end("PDF not found");
  }
  const baseName = relPath.split("/").pop() || "study-notes.pdf";
  res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Disposition": `inline; filename="${baseName.replace(/"/g, "")}"`,
    "Cache-Control": "public, max-age=3600",
  });
  if (req.method === "HEAD") return res.end();
  createReadStream(file)
    .on("error", () => res.destroy())
    .pipe(res);
}

export default defineConfig({
  publicDir: false,
  build: {
    rollupOptions: { output: { manualChunks } },
  },
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/backend/**",
        "**/*.sqlite*",
      ],
    },
  },
  plugins: [
    {
      name: "study-note-pdfs",
      apply: "build",
      async writeBundle({ dir }) {
        await cp(notesAssetsDir, resolve(dir, "notes-pdf"), {
          recursive: true,
          filter: async (file) =>
            (await stat(file)).isDirectory() || /\.pdf$/i.test(file),
        });
      },
    },
    {
      name: "learning-api",
      configureServer(server) {
        server.middlewares.use(notesPdfMiddleware);
        server.middlewares.use(api);
        server.watcher.add(backendApiPath);
        server.watcher.on("change", (changed) => {
          if (changed === backendApiPath) {
            server.restart();
          }
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use(api);
      },
    },
  ],
});
