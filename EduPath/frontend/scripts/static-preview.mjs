import { build } from "vite";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { manualChunks } from "./chunks.mjs";
const frontend = fileURLToPath(new URL("../", import.meta.url));
const root = path.resolve(frontend, "../..");
const { output } = await build({
  root: frontend,
  configFile: false,
  publicDir: false,
  base: "./",
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    outDir: path.join(root, "edupath-app"),
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 500000,
    rollupOptions: {
      input: path.join(frontend, "src/main.jsx"),
      output: {
        // Classic scripts can load from file:// even when ES modules are blocked.
        format: "amd",
        amd: { autoId: true, define: "defineEduPath" },
        manualChunks,
        chunkFileNames: "[name].js",
        entryFileNames: "workspace.js",
        assetFileNames: (asset) =>
          asset.name?.endsWith(".css")
            ? "workspace.css"
            : "assets/[name]-[hash][extname]",
      },
    },
  },
});

// Load each static dependency before its importer so AMD factories run synchronously.
const chunks = new Map(
  output
    .filter((item) => item.type === "chunk")
    .map((chunk) => [chunk.fileName, chunk]),
);
const scripts = new Set();
function addScript(fileName) {
  if (scripts.has(fileName)) return;
  chunks.get(fileName).imports.forEach(addScript);
  scripts.add(fileName);
}
addScript("workspace.js");

const html = `<!doctype html>
<html lang="en" data-edupath-static>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EduPath · Learning workspace</title><link rel="stylesheet" href="./edupath-app/workspace.css"></head>
<body><div id="root"></div>
<script>
  const previewModules = new Map();
  function defineEduPath(name, dependencies, factory) {
    const exports = {};
    previewModules.set("./" + name, exports);
    factory(...dependencies.map(id => id === "exports" ? exports : previewModules.get(id)));
  }
</script>
${[...scripts].map((file) => `<script defer src="./edupath-app/${file}"></script>`).join("\n")}
</body>
</html>`;
await writeFile(path.join(root, "index.html"), html);
