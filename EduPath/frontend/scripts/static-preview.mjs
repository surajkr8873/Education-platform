import { build } from "vite";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { writeFile } from "node:fs/promises";
const frontend = fileURLToPath(new URL("../", import.meta.url));
const root = path.resolve(frontend, "../..");
await build({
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
        format: "iife",
        name: "EduPath",
        inlineDynamicImports: true,
        entryFileNames: "workspace.js",
        assetFileNames: (asset) =>
          asset.name?.endsWith(".css")
            ? "workspace.css"
            : "assets/[name]-[hash][extname]",
      },
    },
  },
});
const html = `<!doctype html>
<html lang="en" data-edupath-static>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EduPath · Learning workspace</title><link rel="stylesheet" href="./edupath-app/workspace.css"></head>
<body><div id="root"></div><script defer src="./edupath-app/workspace.js"></script></body>
</html>`;
await writeFile(path.join(root, "index.html"), html);
