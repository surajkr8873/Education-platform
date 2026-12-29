// Keep the large, independent content collections out of the application bundle.
export function manualChunks(id) {
  if (id.includes("/node_modules/")) return "vendor";
  if (id.includes("/studio/skillPacks") || id.includes("/studio/pdfQuickChecks"))
    return "skills";
  if (id.endsWith("/studio/examCatalog.js")) return "exams";
}
