import { defineConfig } from "vite";
import { createReadStream, existsSync, statSync } from "node:fs";
import { copyFile, cp, mkdir, readdir, rm } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { manualChunks } from "./scripts/chunks.mjs";

const frontendDir = fileURLToPath(new URL(".", import.meta.url));
const nodeApiModuleUrl = new URL("../backend/node-api.mjs", import.meta.url)
  .href;
const rootAssetsDir = resolve(
  fileURLToPath(new URL("../../assets", import.meta.url)),
);

async function copyPdfTree(srcDir, destDir) {
  if (!existsSync(srcDir)) return 0;
  let copied = 0;
  const entries = await readdir(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = resolve(srcDir, entry.name);
    const destPath = resolve(destDir, entry.name);
    if (entry.isDirectory()) {
      copied += await copyPdfTree(srcPath, destPath);
    } else if (entry.isFile() && /\.pdf$/i.test(entry.name)) {
      await mkdir(destDir, { recursive: true });
      await copyFile(srcPath, destPath);
      copied += 1;
    }
  }
  return copied;
}

function createNotesPdfMiddleware(baseDirs) {
  return function notesPdfMiddleware(req, res, next) {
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
    let foundFile = null;
    for (const dir of baseDirs) {
      if (!dir || !existsSync(dir)) continue;
      const candidate = resolve(dir, relPath);
      if (
        candidate.startsWith(dir + sep) &&
        extname(candidate).toLowerCase() === ".pdf" &&
        existsSync(candidate) &&
        statSync(candidate).isFile()
      ) {
        foundFile = candidate;
        break;
      }
    }
    if (!foundFile) {
      res.writeHead(404);
      return res.end("PDF not found");
    }
    const baseName = relPath.split("/").pop() || "study-notes.pdf";
    res.writeHead(200, {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${baseName.replace(/"/g, "")}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    });
    if (req.method === "HEAD") return res.end();
    createReadStream(foundFile)
      .on("error", () => res.destroy())
      .pipe(res);
  };
}

function studyNotePdfsPlugin() {
  let resolvedOutDir = resolve(frontendDir, "dist");
  let buildMode = "production";
  return {
    name: "study-note-pdfs",
    apply: "build",
    configResolved(config) {
      buildMode = config.mode || "production";
      resolvedOutDir = resolve(
        config.root || frontendDir,
        config.build?.outDir || "dist",
      );
    },
    async closeBundle() {
      const notesOut = resolve(resolvedOutDir, "notes-pdf");
      await copyPdfTree(rootAssetsDir, notesOut);
      if (buildMode === "cloudflare") return;
      const repoRoot = resolve(frontendDir, "../..");
      for (const publicOut of [
        resolve(repoRoot, "dist-vercel"),
        resolve(frontendDir, "dist-vercel"),
      ]) {
        await rm(publicOut, { force: true, recursive: true });
        await mkdir(publicOut, { recursive: true });
        for (const entry of ["index.html", "assets"]) {
          const src = resolve(resolvedOutDir, entry);
          if (existsSync(src)) {
            await cp(src, resolve(publicOut, entry), { recursive: true });
          }
        }
      }
      const privSrc = resolve(resolvedOutDir, "private");
      for (const privateBundle of [
        resolve(repoRoot, "_vercel_private"),
        resolve(frontendDir, "_vercel_private"),
      ]) {
        await rm(privateBundle, { force: true, recursive: true });
        await mkdir(privateBundle, { recursive: true });
        if (existsSync(privSrc)) {
          await cp(privSrc, resolve(privateBundle, "private"), {
            recursive: true,
          });
        }
        if (existsSync(notesOut)) {
          await cp(notesOut, resolve(privateBundle, "notes-pdf"), {
            recursive: true,
          });
        }
      }
    },
  };
}

export default defineConfig({
  publicDir: false,
  build: {
    rollupOptions: {
      output: {
        manualChunks,
        chunkFileNames: (chunk) =>
          chunk.name === "vendor"
            ? "assets/[name]-[hash].js"
            : "private/[name]-[hash].js",
      },
    },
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
    studyNotePdfsPlugin(),
    {
      name: "learning-api",
      async configureServer(server) {
        const { api, sqlite } = await import(
          /* @vite-ignore */ nodeApiModuleUrl
        );
        const { guardAssets } = await import(
          /* @vite-ignore */ new URL("./assets.mjs", nodeApiModuleUrl).href
        );
        server.middlewares.use(api);
        server.middlewares.use(guardAssets(sqlite, true));
        server.middlewares.use(createNotesPdfMiddleware([rootAssetsDir]));
        server.watcher.add(
          fileURLToPath(new URL("../backend/", import.meta.url)),
        );
        server.watcher.on("change", (changed) => {
          if (/\/backend\/[^/]+\.mjs$/.test(changed)) {
            server.restart();
          }
        });
      },
      async configurePreviewServer(server) {
        const { api, sqlite } = await import(
          /* @vite-ignore */ nodeApiModuleUrl
        );
        const { guardAssets } = await import(
          /* @vite-ignore */ new URL("./assets.mjs", nodeApiModuleUrl).href
        );
        server.middlewares.use(api);
        server.middlewares.use(guardAssets(sqlite, false));
        server.middlewares.use(
          createNotesPdfMiddleware([
            resolve(frontendDir, "dist/notes-pdf"),
            rootAssetsDir,
          ]),
        );
      },
    },
  ],
});
