import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Download,
  ExternalLink,
  FileText,
  NotebookPen,
  X,
} from "lucide-react";
import { staticPreview } from "../utils/runtime";

export const STUDY_NOTE_PDFS = {
  // === 01. COMPUTER FUNDAMENTALS ===
  "basic-computer-knowledge": {
    number: "01",
    skillSlug: "basic-computer-knowledge",
    sectionId: "computer-fundamentals",
    folder: "EduPath_Computer_Fundamentals",
    title: "Basic Computer Knowledge",
    fileName: "EduPath_01_Basic_Computer_Knowledge.pdf",
    author: "Suraj Kumar",
    subtitle: "Computer Fundamentals · Course 01 Study Notes (PDF)",
  },
  "computer-hardware-and-software": {
    number: "02",
    skillSlug: "computer-hardware-and-software",
    sectionId: "computer-fundamentals",
    folder: "EduPath_Computer_Fundamentals",
    title: "Computer Hardware & Software",
    fileName: "EduPath_02_Computer_Hardware_and_Software.pdf",
    author: "Suraj Kumar",
    subtitle: "Computer Fundamentals · Course 02 Study Notes (PDF)",
  },
  "windows-operating-system": {
    number: "03",
    skillSlug: "windows-operating-system",
    sectionId: "computer-fundamentals",
    folder: "EduPath_Computer_Fundamentals",
    title: "Windows Operating System",
    fileName: "EduPath_03_Windows_Operating_System.pdf",
    author: "Suraj Kumar",
    subtitle: "Computer Fundamentals · Course 03 Study Notes (PDF)",
  },
  "linux-operating-system": {
    number: "04",
    skillSlug: "linux-operating-system",
    sectionId: "computer-fundamentals",
    folder: "EduPath_Computer_Fundamentals",
    title: "Linux Operating System",
    fileName: "EduPath_04_Linux_Operating_System.pdf",
    author: "Suraj Kumar",
    subtitle: "Computer Fundamentals · Course 04 Study Notes (PDF)",
  },
  "file-and-folder-management": {
    number: "05",
    skillSlug: "file-and-folder-management",
    sectionId: "computer-fundamentals",
    folder: "EduPath_Computer_Fundamentals",
    title: "File & Folder Management",
    fileName: "EduPath_05_File_and_Folder_Management.pdf",
    author: "Suraj Kumar",
    subtitle: "Computer Fundamentals · Course 05 Study Notes (PDF)",
  },
  "internet-and-email": {
    number: "06",
    skillSlug: "internet-and-email",
    sectionId: "computer-fundamentals",
    folder: "EduPath_Computer_Fundamentals",
    title: "Internet & Email",
    fileName: "EduPath_06_Internet_and_Email.pdf",
    author: "Suraj Kumar",
    subtitle: "Computer Fundamentals · Course 06 Study Notes (PDF)",
  },
  "networking-fundamentals": {
    number: "08",
    skillSlug: "networking-fundamentals",
    sectionId: "computer-fundamentals",
    folder: "EduPath_Computer_Fundamentals",
    title: "Networking Fundamentals",
    fileName: "EduPath_08_Networking_Fundamentals.pdf",
    author: "Suraj Kumar",
    subtitle: "Computer Fundamentals · Course 08 Study Notes (PDF)",
  },

  // === 02. OFFICE & PRODUCTIVITY TOOLS ===
  "microsoft-word": {
    number: "01",
    skillSlug: "microsoft-word",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Microsoft Word",
    fileName: "EduPath_01_Microsoft_Word.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 01 Study Notes (PDF)",
  },
  "microsoft-excel-basic-to-advanced": {
    number: "02",
    skillSlug: "microsoft-excel-basic-to-advanced",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Microsoft Excel (Basic to Advanced)",
    fileName: "EduPath_02_Microsoft_Excel_Basic_to_Advanced.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 02 Study Notes (PDF)",
  },
  "microsoft-powerpoint": {
    number: "03",
    skillSlug: "microsoft-powerpoint",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Microsoft PowerPoint",
    fileName: "EduPath_03_Microsoft_PowerPoint.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 03 Study Notes (PDF)",
  },
  "microsoft-access": {
    number: "04",
    skillSlug: "microsoft-access",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Microsoft Access",
    fileName: "EduPath_04_Microsoft_Access.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 04 Study Notes (PDF)",
  },
  "google-docs": {
    number: "05",
    skillSlug: "google-docs",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Google Docs",
    fileName: "EduPath_05_Google_Docs.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 05 Study Notes (PDF)",
  },
  "google-sheets": {
    number: "06",
    skillSlug: "google-sheets",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Google Sheets",
    fileName: "EduPath_06_Google_Sheets.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 06 Study Notes (PDF)",
  },
  "google-slides": {
    number: "07",
    skillSlug: "google-slides",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Google Slides",
    fileName: "EduPath_07_Google_Slides.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 07 Study Notes (PDF)",
  },
  "google-forms": {
    number: "08",
    skillSlug: "google-forms",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Google Forms",
    fileName: "EduPath_08_Google_Forms.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 08 Study Notes (PDF)",
  },
  libreoffice: {
    number: "09",
    skillSlug: "libreoffice",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "LibreOffice",
    fileName: "EduPath_09_LibreOffice.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 09 Study Notes (PDF)",
  },
  "data-entry": {
    number: "10",
    skillSlug: "data-entry",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Data Entry",
    fileName: "EduPath_10_Data_Entry.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 10 Study Notes (PDF)",
  },
  "tally-and-gst-fundamentals": {
    number: "11",
    skillSlug: "tally-and-gst-fundamentals",
    sectionId: "office-and-productivity-tools",
    folder: "Office_and_Productivity_Tools",
    title: "Tally & GST Fundamentals",
    fileName: "EduPath_11_Tally_and_GST_Fundamentals.pdf",
    author: "Suraj Kumar",
    subtitle: "Office & Productivity Tools · Course 11 Study Notes (PDF)",
  },

  // === 03. PROGRAMMING LANGUAGES ===
  c: {
    number: "01",
    skillSlug: "c",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "C",
    fileName: "EduPath_01_C_Programming.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 01 Study Notes (PDF)",
  },
  "c-plus-plus": {
    number: "02",
    skillSlug: "c-plus-plus",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "C++",
    fileName: "EduPath_02_CPP_Programming.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 02 Study Notes (PDF)",
  },
  python: {
    number: "03",
    skillSlug: "python",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Python",
    fileName: "EduPath_03_Python.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 03 Study Notes (PDF)",
  },
  java: {
    number: "04",
    skillSlug: "java",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Java",
    fileName: "EduPath_04_Java.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 04 Study Notes (PDF)",
  },
  javascript: {
    number: "05",
    skillSlug: "javascript",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "JavaScript",
    fileName: "EduPath_05_JavaScript.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 05 Study Notes (PDF)",
  },
  typescript: {
    number: "06",
    skillSlug: "typescript",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "TypeScript",
    fileName: "EduPath_06_TypeScript.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 06 Study Notes (PDF)",
  },
  "c-sharp": {
    number: "07",
    skillSlug: "c-sharp",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "C#",
    fileName: "EduPath_07_CSharp.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 07 Study Notes (PDF)",
  },
  go: {
    number: "08",
    skillSlug: "go",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Go",
    fileName: "EduPath_08_Go.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 08 Study Notes (PDF)",
  },
  rust: {
    number: "09",
    skillSlug: "rust",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Rust",
    fileName: "EduPath_09_Rust.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 09 Study Notes (PDF)",
  },
  kotlin: {
    number: "10",
    skillSlug: "kotlin",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Kotlin",
    fileName: "EduPath_10_Kotlin.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 10 Study Notes (PDF)",
  },
  swift: {
    number: "11",
    skillSlug: "swift",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Swift",
    fileName: "EduPath_11_Swift.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 11 Study Notes (PDF)",
  },
  dart: {
    number: "12",
    skillSlug: "dart",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Dart",
    fileName: "EduPath_12_Dart.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 12 Study Notes (PDF)",
  },
  flutter: {
    number: "13",
    skillSlug: "flutter",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Flutter",
    fileName: "EduPath_13_Flutter.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 13 Study Notes (PDF)",
  },
  php: {
    number: "14",
    skillSlug: "php",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "PHP",
    fileName: "EduPath_14_PHP.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 14 Study Notes (PDF)",
  },
  ruby: {
    number: "15",
    skillSlug: "ruby",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Ruby",
    fileName: "EduPath_15_Ruby.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 15 Study Notes (PDF)",
  },
  r: {
    number: "16",
    skillSlug: "r",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "R",
    fileName: "EduPath_16_R.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 16 Study Notes (PDF)",
  },
  scala: {
    number: "17",
    skillSlug: "scala",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Scala",
    fileName: "EduPath_17_Scala.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 17 Study Notes (PDF)",
  },
  "bash-and-shell": {
    number: "18",
    skillSlug: "bash-and-shell",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Bash & Shell",
    fileName: "EduPath_18_Bash_and_Shell.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 18 Study Notes (PDF)",
  },
  solidity: {
    number: "19",
    skillSlug: "solidity",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Solidity",
    fileName: "EduPath_19_Solidity.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 19 Study Notes (PDF)",
  },
  blood: {
    number: "20",
    skillSlug: "blood",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Blood",
    fileName: "EduPath_20_Blood.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 20 Study Notes (PDF)",
  },
  rattle: {
    number: "21",
    skillSlug: "rattle",
    sectionId: "programming-languages",
    folder: "EduPath_Programming_and_Development",
    title: "Rattle",
    fileName: "EduPath_21_Rattle.pdf",
    author: "Suraj Kumar",
    subtitle: "Programming Languages · Course 21 Study Notes (PDF)",
  },

  // === 04. DATA STRUCTURES & ALGORITHMS ===
  "programming-logic": {
    number: "01",
    skillSlug: "programming-logic",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Programming Logic",
    fileName: "EduPath_DSA_01_Programming_Logic.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 01 Study Notes (PDF)",
  },
  "time-and-space-complexity": {
    number: "02",
    skillSlug: "time-and-space-complexity",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Time & Space Complexity",
    fileName: "EduPath_DSA_02_Time_and_Space_Complexity.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 02 Study Notes (PDF)",
  },
  "arrays-and-strings": {
    number: "03",
    skillSlug: "arrays-and-strings",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Arrays & Strings",
    fileName: "EduPath_DSA_03_Arrays_and_Strings.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 03 Study Notes (PDF)",
  },
  "searching-and-sorting": {
    number: "04",
    skillSlug: "searching-and-sorting",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Searching & Sorting",
    fileName: "EduPath_DSA_04_Searching_and_Sorting.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 04 Study Notes (PDF)",
  },
  "linked-lists": {
    number: "05",
    skillSlug: "linked-lists",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Linked Lists",
    fileName: "EduPath_DSA_05_Linked_Lists.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 05 Study Notes (PDF)",
  },
  "stack-and-queue": {
    number: "06",
    skillSlug: "stack-and-queue",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Stack & Queue",
    fileName: "EduPath_DSA_06_Stack_and_Queue.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 06 Study Notes (PDF)",
  },
  hashing: {
    number: "07",
    skillSlug: "hashing",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Hashing",
    fileName: "EduPath_DSA_07_Hashing.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 07 Study Notes (PDF)",
  },
  recursion: {
    number: "08",
    skillSlug: "recursion",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Recursion",
    fileName: "EduPath_DSA_08_Recursion.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 08 Study Notes (PDF)",
  },
  "trees-and-graphs": {
    number: "09",
    skillSlug: "trees-and-graphs",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Trees & Graphs",
    fileName: "EduPath_DSA_09_Trees_and_Graphs.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 09 Study Notes (PDF)",
  },
  "greedy-algorithms": {
    number: "10",
    skillSlug: "greedy-algorithms",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Greedy Algorithms",
    fileName: "EduPath_DSA_10_Greedy_Algorithms.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 10 Study Notes (PDF)",
  },
  "dynamic-programming": {
    number: "11",
    skillSlug: "dynamic-programming",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Dynamic Programming",
    fileName: "EduPath_DSA_11_Dynamic_Programming.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 11 Study Notes (PDF)",
  },
  "coding-challenges": {
    number: "12",
    skillSlug: "coding-challenges",
    sectionId: "data-structures-and-algorithms",
    folder: "EduPath_DSA_Basic_to_Advanced",
    title: "Coding Challenges",
    fileName: "EduPath_DSA_12_Coding_Challenges.pdf",
    author: "Suraj Kumar",
    subtitle: "Data Structures & Algorithms · Topic 12 Study Notes (PDF)",
  },
};

export const STUDY_NOTE_PDF_LIST = Object.values(STUDY_NOTE_PDFS);

export function getStudyNotePdf(skillSlug) {
  return STUDY_NOTE_PDFS[skillSlug] || null;
}

export function studyNotePdfCandidates(notePdf) {
  if (!notePdf) return [];
  const folder = notePdf.folder || "EduPath_Computer_Fundamentals";
  const fileName = notePdf.fileName || "";
  if (!fileName) return [];
  const rel = `${encodeURIComponent(folder)}/${encodeURIComponent(fileName)}`;
  const isFileProtocol =
    typeof window !== "undefined" && window.location.protocol === "file:";
  if (staticPreview) {
    if (isFileProtocol) {
      return [new URL("./assets/" + rel, document.baseURI).href];
    }
    return ["/assets/" + rel, "/notes-pdf/" + rel];
  }
  return ["/notes-pdf/" + rel, "/assets/" + rel];
}

export function studyNotePdfUrl(notePdf) {
  return studyNotePdfCandidates(notePdf)[0] || "";
}

export default function SkillStudyNotes({
  notePdf,
  accent = "lime",
  onClose,
}) {
  const candidates = studyNotePdfCandidates(notePdf);
  const primaryHref = candidates[0] || "";
  const [resolvedHref, setResolvedHref] = useState(primaryHref);

  useEffect(() => {
    setResolvedHref(primaryHref);
    if (
      !primaryHref ||
      candidates.length < 2 ||
      typeof window === "undefined" ||
      window.location.protocol === "file:"
    ) {
      return;
    }
    let active = true;
    (async () => {
      for (const candidate of candidates) {
        try {
          const res = await fetch(candidate, { method: "HEAD" });
          const ct = (res.headers.get("content-type") || "").toLowerCase();
          if (res.ok && !ct.includes("text/html")) {
            if (active) setResolvedHref(candidate);
            return;
          }
        } catch {
          // try next candidate
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [primaryHref]);

  if (!notePdf) return null;
  const pdfHref = resolvedHref || primaryHref;

  return (
    <section
      className="study-notes-shell panel"
      data-accent={accent}
      aria-label={`${notePdf.title} Study Notes PDF`}
    >
      <div className="sn-header">
        <div className="sn-header-copy">
          <span className="eyebrow">
            <span className="dash" />
            OFFICIAL STUDY NOTES · PDF {notePdf.number} · BY{" "}
            {notePdf.author.toUpperCase()}
          </span>
          <h2>{notePdf.title} — Study Notes</h2>
        </div>

        <div className="sn-header-actions">
          <a
            className="primary vl-sm-btn"
            href={pdfHref}
            download={notePdf.fileName}
          >
            <Download size={14} /> Download PDF
          </a>
          <a
            className="secondary vl-sm-btn"
            href={pdfHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={14} /> Open Fullscreen
          </a>
          <Link className="secondary vl-sm-btn" to="/notes">
            <NotebookPen size={14} /> My Notebook
          </Link>
          {onClose && (
            <button
              type="button"
              className="secondary vl-close-btn"
              aria-label="Close study notes"
              onClick={onClose}
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="sn-viewer-wrap">
        <iframe
          className="sn-viewer-frame"
          title={`${notePdf.title} Study Notes PDF`}
          src={`${pdfHref}#toolbar=1&navpanes=0&view=FitH`}
        />
      </div>

      <div className="sn-footer">
        <span>
          <FileText size={14} /> {notePdf.fileName}
        </span>
        <a
          className="text-link"
          href={pdfHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          Not loading inside preview? Open PDF in new tab{" "}
          <ExternalLink size={13} />
        </a>
      </div>
    </section>
  );
}
