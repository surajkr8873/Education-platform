import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, extname, sep } from "node:path";
import { guardAssets, isProtectedFile } from "./assets.mjs";
import { api, sqlite } from "./node-api.mjs";
const dist = fileURLToPath(new URL("../frontend/dist/", import.meta.url));
const notesAssetsDir = resolve(dist, "notes-pdf");
const index = resolve(dist, "index.html");
if (!existsSync(index))
  throw new Error("Build EduPath with npm run build first.");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};
const protect = guardAssets(sqlite);
const server = http.createServer((req, res) =>
  api(req, res, () =>
    protect(req, res, () => {
      if (!["GET", "HEAD"].includes(req.method)) {
        res.writeHead(405);
        return res.end();
      }
      let path;
      try {
        path = decodeURIComponent(
          new URL(req.url, "http://localhost").pathname,
        );
      } catch {
        res.writeHead(400);
        return res.end();
      }
      if (path.startsWith("/notes-pdf/")) {
        const relPath = path.slice("/notes-pdf/".length);
        const pdfFile = resolve(notesAssetsDir, relPath);
        if (
          !pdfFile.startsWith(notesAssetsDir + sep) ||
          extname(pdfFile).toLowerCase() !== ".pdf" ||
          !existsSync(pdfFile) ||
          !statSync(pdfFile).isFile()
        ) {
          res.writeHead(404);
          return res.end();
        }
        const baseName = relPath.split("/").pop() || "study-notes.pdf";
        res.writeHead(200, {
          "Content-Type": "application/pdf",
          "Content-Disposition": `inline; filename="${baseName.replace(/"/g, "")}"`,
          "X-Content-Type-Options": "nosniff",
          "Cache-Control": "private, no-store",
        });
        if (req.method === "HEAD") return res.end();
        return createReadStream(pdfFile)
          .on("error", () => res.destroy())
          .pipe(res);
      }
      let file = resolve(dist, "." + path);
      if (file !== resolve(dist) && !file.startsWith(resolve(dist) + sep)) {
        res.writeHead(404);
        return res.end();
      }
      if (!existsSync(file) || !statSync(file).isFile()) {
        if (extname(path)) {
          res.writeHead(404);
          return res.end();
        }
        file = index;
      }
      res.writeHead(200, {
        "Content-Type": types[extname(file)] || "application/octet-stream",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "same-origin",
        "Cache-Control": isProtectedFile(path)
          ? "private, no-store"
          : file === index
            ? "no-cache"
            : "public,max-age=31536000,immutable",
      });
      if (req.method === "HEAD") return res.end();
      createReadStream(file)
        .on("error", () => res.destroy())
        .pipe(res);
    }),
  ),
);
server.listen(
  Number(process.env.PORT || 3000),
  process.env.HOST || "0.0.0.0",
  () => console.log("EduPath listening on port", server.address().port),
);
