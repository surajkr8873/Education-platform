import { cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Only the login shell and shared assets are public on Vercel.
const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, "dist-vercel");
await rm(output, { force: true, recursive: true });
await mkdir(output, { recursive: true });
for (const entry of ["index.html", "assets"])
  await cp(join(root, "dist", entry), join(output, entry), { recursive: true });
