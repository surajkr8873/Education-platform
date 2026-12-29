import QRCode from "./qrcode/index.js";

export function buildQrSvg(value) {
  try {
    const qr = new QRCode(-1, 0);
    qr.addData(String(value || ""));
    qr.make();
    const size = qr.getModuleCount();
    const cells = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (qr.isDark(r, c)) cells.push(`M${c + 4} ${r + 4}h1v1h-1z`);
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 8} ${size + 8}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fbf9ef"/><path fill="#15130b" d="${cells.join("")}"/></svg>`;
  } catch {
    return "";
  }
}

export function buildVerifyUrlForCode(code) {
  const clean = String(code || "").trim().toUpperCase();
  const path = `/verify/${encodeURIComponent(clean)}`;
  if (typeof window === "undefined") return path;
  if (window.location.protocol === "file:") {
    return `EDUPATH-CERT:${clean}`;
  }
  return new URL(path, window.location.origin).href;
}
