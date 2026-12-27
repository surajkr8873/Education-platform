import { download } from "../services/store";

export function downloadCertificate(certificate, studentName) {
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&apos;",
        })[char],
    );
  const text = (value, y, size, color = "#242438") =>
    `<text x="600" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${size}" fill="${color}">${escape(value)}</text>`;
  const document = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="#faf9ff"/><rect x="24" y="24" width="1152" height="752" rx="6" fill="none" stroke="#9586ba" stroke-width="2"/>
    <rect x="35" y="35" width="1130" height="730" fill="none" stroke="#d6d0e5"/>
    ${text("EduPath", 112, 34, "#2454ff")}${text("SAMPLE CERTIFICATE", 162, 17, "#77668d")}
    ${text("Certificate of completion", 286, 53)}${text("Awarded to", 351, 22)}
    ${text(studentName, 430, 48)}${text("for completing", 496, 22)}${text(certificate.title, 552, 32)}
    <path d="M500 610h200" stroke="#9586ba"/>${text(certificate.date, 666, 20)}${text(certificate.id, 715, 16, "#66677b")}
  </svg>`;
  download(certificate.id + ".svg", document, "image/svg+xml");
}
