import { cp, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
await build({ root, mode: "cloudflare", build: { outDir: "dist-cloudflare" } });

// The Worker serves the same PDF paths as the Node server.
await cp(
  new URL("../../../assets/", import.meta.url),
  new URL("../dist-cloudflare/notes-pdf/", import.meta.url),
  {
    recursive: true,
    filter: async (file) =>
      (await stat(file)).isDirectory() || /\.pdf$/i.test(file),
  },
);
