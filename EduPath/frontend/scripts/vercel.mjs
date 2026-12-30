import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Stage the full public site (index.html, JS/CSS assets, and study PDFs)
// to both repo-root ./dist-vercel/ and EduPath/frontend/dist-vercel/
// so Vercel serves everything directly without login.
const frontendRoot = fileURLToPath(new URL("../", import.meta.url));
const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));
const publicOutputs = [
  join(repoRoot, "dist-vercel"),
  join(frontendRoot, "dist-vercel"),
];
const notesPdfSrc = existsSync(join(frontendRoot, "dist", "notes-pdf"))
  ? join(frontendRoot, "dist", "notes-pdf")
  : join(repoRoot, "assets");

for (const output of publicOutputs) {
  await rm(output, { force: true, recursive: true });
  await mkdir(output, { recursive: true });
  for (const entry of ["index.html", "assets"]) {
    await cp(join(frontendRoot, "dist", entry), join(output, entry), {
      recursive: true,
    });
  }
  if (existsSync(notesPdfSrc)) {
    await cp(notesPdfSrc, join(output, "notes-pdf"), { recursive: true });
  }
}

for (const legacyPrivate of [
  join(repoRoot, "_vercel_private"),
  join(frontendRoot, "_vercel_private"),
]) {
  await rm(legacyPrivate, { force: true, recursive: true });
}
