// Keep the large, independent content collections out of the application bundle.
export function manualChunks(id) {
  if (id.includes("/node_modules/")) return "vendor";
  if (id.includes("/studio/skillPacks")) return "skills";
  if (id.includes("/studio/pdfQuickChecks")) return "checks";
  if (id.endsWith("/studio/examCatalog.js")) return "exams";
}
