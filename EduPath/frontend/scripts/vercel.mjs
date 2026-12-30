import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Only the login shell and shared assets are public on Vercel.
// Protected chunks and study PDFs are staged outside api/ in _vercel_private/
// so Vercel bundles them via includeFiles without treating them as functions.
const frontendRoot = fileURLToPath(new URL("../", import.meta.url));
const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));
const publicOutput = join(frontendRoot, "dist-vercel");
const privateBundle = join(repoRoot, "_vercel_private");

await rm(publicOutput, { force: true, recursive: true });
await mkdir(publicOutput, { recursive: true });
for (const entry of ["index.html", "assets"]) {
  await cp(join(frontendRoot, "dist", entry), join(publicOutput, entry), {
    recursive: true,
  });
}

await rm(privateBundle, { force: true, recursive: true });
await mkdir(privateBundle, { recursive: true });

const privateChunksSrc = join(frontendRoot, "dist", "private");
if (existsSync(privateChunksSrc)) {
  await cp(privateChunksSrc, join(privateBundle, "private"), {
    recursive: true,
  });
}

const notesPdfSrc = existsSync(join(frontendRoot, "dist", "notes-pdf"))
  ? join(frontendRoot, "dist", "notes-pdf")
  : join(repoRoot, "assets");
if (existsSync(notesPdfSrc)) {
  await cp(notesPdfSrc, join(privateBundle, "notes-pdf"), {
    recursive: true,
  });
}
