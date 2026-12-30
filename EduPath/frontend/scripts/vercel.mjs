import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Only the login shell and shared assets are public on Vercel.
// Stage public files to BOTH repo-root ./dist-vercel/ and EduPath/frontend/dist-vercel/
// so Vercel succeeds whether outputDirectory is "dist-vercel" or "EduPath/frontend/dist-vercel".
// Protected chunks and study PDFs are staged outside api/ in _vercel_private/.
const frontendRoot = fileURLToPath(new URL("../", import.meta.url));
const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));
const publicOutputs = [
  join(repoRoot, "dist-vercel"),
  join(frontendRoot, "dist-vercel"),
];
const privateBundles = [
  join(repoRoot, "_vercel_private"),
  join(frontendRoot, "_vercel_private"),
];

for (const output of publicOutputs) {
  await rm(output, { force: true, recursive: true });
  await mkdir(output, { recursive: true });
  for (const entry of ["index.html", "assets"]) {
    await cp(join(frontendRoot, "dist", entry), join(output, entry), {
      recursive: true,
    });
  }
}

const privateChunksSrc = join(frontendRoot, "dist", "private");
const notesPdfSrc = existsSync(join(frontendRoot, "dist", "notes-pdf"))
  ? join(frontendRoot, "dist", "notes-pdf")
  : join(repoRoot, "assets");

for (const privateBundle of privateBundles) {
  await rm(privateBundle, { force: true, recursive: true });
  await mkdir(privateBundle, { recursive: true });
  if (existsSync(privateChunksSrc)) {
    await cp(privateChunksSrc, join(privateBundle, "private"), {
      recursive: true,
    });
  }
  if (existsSync(notesPdfSrc)) {
    await cp(notesPdfSrc, join(privateBundle, "notes-pdf"), {
      recursive: true,
    });
  }
}
