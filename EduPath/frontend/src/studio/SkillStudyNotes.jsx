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

  // === 05. WEB DEVELOPMENT (FRONTEND · BACKEND · FULL STACK) ===
  html: {
    number: "01",
    skillSlug: "html",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "HTML",
    fileName: "EduPath_01_HTML.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 01 Study Notes (PDF)",
  },
  css: {
    number: "02",
    skillSlug: "css",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "CSS",
    fileName: "EduPath_02_CSS.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 02 Study Notes (PDF)",
  },
  "web-development::javascript": {
    number: "03",
    skillSlug: "javascript",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "JavaScript (Web Frontend)",
    fileName: "EduPath_03_JavaScript.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 03 Study Notes (PDF)",
  },
  bootstrap: {
    number: "04",
    skillSlug: "bootstrap",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "Bootstrap",
    fileName: "EduPath_04_Bootstrap.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 04 Study Notes (PDF)",
  },
  "tailwind-css": {
    number: "05",
    skillSlug: "tailwind-css",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "Tailwind CSS",
    fileName: "EduPath_05_Tailwind_CSS.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 05 Study Notes (PDF)",
  },
  "react-js": {
    number: "06",
    skillSlug: "react-js",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "React.js",
    fileName: "EduPath_06_React_js.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 06 Study Notes (PDF)",
  },
  "next-js": {
    number: "07",
    skillSlug: "next-js",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "Next.js",
    fileName: "EduPath_07_Next_js.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 07 Study Notes (PDF)",
  },
  angular: {
    number: "08",
    skillSlug: "angular",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "Angular",
    fileName: "EduPath_08_Angular.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 08 Study Notes (PDF)",
  },
  "vue-js": {
    number: "09",
    skillSlug: "vue-js",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/01_Frontend",
    title: "Vue.js",
    fileName: "EduPath_09_Vue_js.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Frontend 09 Study Notes (PDF)",
  },
  "node-js": {
    number: "10",
    skillSlug: "node-js",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "Node.js",
    fileName: "EduPath_10_Node_js.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 10 Study Notes (PDF)",
  },
  "express-js": {
    number: "11",
    skillSlug: "express-js",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "Express.js",
    fileName: "EduPath_11_Express_js.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 11 Study Notes (PDF)",
  },
  django: {
    number: "12",
    skillSlug: "django",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "Django",
    fileName: "EduPath_12_Django.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 12 Study Notes (PDF)",
  },
  flask: {
    number: "13",
    skillSlug: "flask",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "Flask",
    fileName: "EduPath_13_Flask.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 13 Study Notes (PDF)",
  },
  fastapi: {
    number: "14",
    skillSlug: "fastapi",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "FastAPI",
    fileName: "EduPath_14_FastAPI.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 14 Study Notes (PDF)",
  },
  "web-development::php": {
    number: "15",
    skillSlug: "php",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "PHP (Web Backend)",
    fileName: "EduPath_15_PHP.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 15 Study Notes (PDF)",
  },
  laravel: {
    number: "16",
    skillSlug: "laravel",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "Laravel",
    fileName: "EduPath_16_Laravel.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 16 Study Notes (PDF)",
  },
  "rest-api": {
    number: "17",
    skillSlug: "rest-api",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "REST API",
    fileName: "EduPath_17_REST_API.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 17 Study Notes (PDF)",
  },
  "authentication-and-authorization": {
    number: "18",
    skillSlug: "authentication-and-authorization",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/02_Backend",
    title: "Authentication & Authorization",
    fileName: "EduPath_18_Authentication_Authorization.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Backend 18 Study Notes (PDF)",
  },
  "mern-stack": {
    number: "19",
    skillSlug: "mern-stack",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/03_Full_Stack",
    title: "MERN Stack",
    fileName: "EduPath_19_MERN_Stack.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Full Stack 19 Study Notes (PDF)",
  },
  "mean-stack": {
    number: "20",
    skillSlug: "mean-stack",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/03_Full_Stack",
    title: "MEAN Stack",
    fileName: "EduPath_20_MEAN_Stack.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Full Stack 20 Study Notes (PDF)",
  },
  "python-full-stack": {
    number: "21",
    skillSlug: "python-full-stack",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/03_Full_Stack",
    title: "Python Full Stack",
    fileName: "EduPath_21_Python_Full_Stack.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Full Stack 21 Study Notes (PDF)",
  },
  "website-hosting-and-deployment": {
    number: "22",
    skillSlug: "website-hosting-and-deployment",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/03_Full_Stack",
    title: "Website Hosting & Deployment",
    fileName: "EduPath_22_Website_Hosting_and_Deployment.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Full Stack 22 Study Notes (PDF)",
  },
  "real-world-projects": {
    number: "23",
    skillSlug: "real-world-projects",
    sectionId: "web-development",
    folder: "EduPath_Web_Development_Basic_to_Advanced_Detailed/03_Full_Stack",
    title: "Real-world Projects",
    fileName: "EduPath_23_Real_World_Projects.pdf",
    author: "Suraj Kumar",
    subtitle: "Web Development · Full Stack 23 Study Notes (PDF)",
  },

  // === 06. APP DEVELOPMENT (12 PDFs) ===
  "android-development": {
    number: "01",
    skillSlug: "android-development",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "Android Development",
    fileName: "EduPath_01_Android_Development.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 01 Study Notes (PDF)",
  },
  "java-and-kotlin": {
    number: "02",
    skillSlug: "java-and-kotlin",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "Java & Kotlin",
    fileName: "EduPath_02_Java_and_Kotlin.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 02 Study Notes (PDF)",
    tabLabel: "Java & Kotlin (App Dev)",
    extraPdfs: [
      {
        number: "04",
        folder: "EduPath_Programming_and_Development",
        title: "Java (Language Notes)",
        tabLabel: "Java (Language PDF)",
        fileName: "EduPath_04_Java.pdf",
        author: "Suraj Kumar",
      },
      {
        number: "10",
        folder: "EduPath_Programming_and_Development",
        title: "Kotlin (Language Notes)",
        tabLabel: "Kotlin (Language PDF)",
        fileName: "EduPath_10_Kotlin.pdf",
        author: "Suraj Kumar",
      },
    ],
  },
  "android-studio": {
    number: "03",
    skillSlug: "android-studio",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "Android Studio",
    fileName: "EduPath_03_Android_Studio.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 03 Study Notes (PDF)",
  },
  "ios-development": {
    number: "04",
    skillSlug: "ios-development",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "iOS Development",
    fileName: "EduPath_04_iOS_Development.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 04 Study Notes (PDF)",
  },
  "swift-and-swiftui": {
    number: "05",
    skillSlug: "swift-and-swiftui",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "Swift & SwiftUI",
    fileName: "EduPath_05_Swift_and_SwiftUI.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 05 Study Notes (PDF)",
    tabLabel: "Swift & SwiftUI (App Dev)",
    extraPdfs: [
      {
        number: "11",
        folder: "EduPath_Programming_and_Development",
        title: "Swift (Language Notes)",
        tabLabel: "Swift (Language PDF)",
        fileName: "EduPath_11_Swift.pdf",
        author: "Suraj Kumar",
      },
    ],
  },
  "flutter-and-dart": {
    number: "06",
    skillSlug: "flutter-and-dart",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "Flutter & Dart",
    fileName: "EduPath_06_Flutter_and_Dart.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 06 Study Notes (PDF)",
    tabLabel: "Flutter & Dart (App Dev)",
    extraPdfs: [
      {
        number: "13",
        folder: "EduPath_Programming_and_Development",
        title: "Flutter (Language Notes)",
        tabLabel: "Flutter (PDF)",
        fileName: "EduPath_13_Flutter.pdf",
        author: "Suraj Kumar",
      },
      {
        number: "12",
        folder: "EduPath_Programming_and_Development",
        title: "Dart (Language Notes)",
        tabLabel: "Dart (PDF)",
        fileName: "EduPath_12_Dart.pdf",
        author: "Suraj Kumar",
      },
    ],
  },
  "react-native": {
    number: "07",
    skillSlug: "react-native",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "React Native",
    fileName: "EduPath_07_React_Native.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 07 Study Notes (PDF)",
  },
  "firebase-integration": {
    number: "08",
    skillSlug: "firebase-integration",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "Firebase Integration",
    fileName: "EduPath_08_Firebase_Integration.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 08 Study Notes (PDF)",
  },
  "mobile-app-ui-ux": {
    number: "09",
    skillSlug: "mobile-app-ui-ux",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "Mobile App UI/UX",
    fileName: "EduPath_09_Mobile_App_UI_UX.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 09 Study Notes (PDF)",
  },
  "api-integration": {
    number: "10",
    skillSlug: "api-integration",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "API Integration",
    fileName: "EduPath_10_API_Integration.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 10 Study Notes (PDF)",
  },
  "app-testing": {
    number: "11",
    skillSlug: "app-testing",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "App Testing",
    fileName: "EduPath_11_App_Testing.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 11 Study Notes (PDF)",
  },
  "app-publishing": {
    number: "12",
    skillSlug: "app-publishing",
    sectionId: "app-development",
    folder: "EduPath_Mobile_App_Development_Basic_to_Advanced",
    title: "App Publishing",
    fileName: "EduPath_12_App_Publishing.pdf",
    author: "Suraj Kumar",
    subtitle: "App Development · Course 12 Study Notes (PDF)",
  },

  // === 07. CYBERSECURITY & ETHICAL HACKING (16 PDFs) ===
  "cybersecurity-fundamentals": {
    number: "01",
    skillSlug: "cybersecurity-fundamentals",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Cybersecurity Fundamentals",
    fileName: "EduPath_01_Cybersecurity_Fundamentals.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 01 Study Notes (PDF)",
  },
  "computer-networking": {
    number: "02",
    skillSlug: "computer-networking",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Computer Networking",
    fileName: "EduPath_02_Computer_Networking.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 02 Study Notes (PDF)",
  },
  "linux-fundamentals": {
    number: "03",
    skillSlug: "linux-fundamentals",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Linux Fundamentals",
    fileName: "EduPath_03_Linux_Fundamentals.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 03 Study Notes (PDF)",
  },
  cryptography: {
    number: "04",
    skillSlug: "cryptography",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Cryptography",
    fileName: "EduPath_04_Cryptography.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 04 Study Notes (PDF)",
  },
  "network-security": {
    number: "05",
    skillSlug: "network-security",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Network Security",
    fileName: "EduPath_05_Network_Security.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 05 Study Notes (PDF)",
  },
  "web-application-security": {
    number: "06",
    skillSlug: "web-application-security",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Web Application Security",
    fileName: "EduPath_06_Web_Application_Security.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 06 Study Notes (PDF)",
  },
  "ethical-hacking-fundamentals": {
    number: "07",
    skillSlug: "ethical-hacking-fundamentals",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Ethical Hacking Fundamentals",
    fileName: "EduPath_07_Ethical_Hacking_Fundamentals.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 07 Study Notes (PDF)",
  },
  "authorized-penetration-testing": {
    number: "08",
    skillSlug: "authorized-penetration-testing",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Authorized Penetration Testing",
    fileName: "EduPath_08_Authorized_Penetration_Testing.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 08 Study Notes (PDF)",
  },
  "vulnerability-assessment": {
    number: "09",
    skillSlug: "vulnerability-assessment",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Vulnerability Assessment",
    fileName: "EduPath_09_Vulnerability_Assessment.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 09 Study Notes (PDF)",
  },
  "digital-forensics": {
    number: "10",
    skillSlug: "digital-forensics",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Digital Forensics",
    fileName: "EduPath_10_Digital_Forensics.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 10 Study Notes (PDF)",
  },
  "soc-analyst-training": {
    number: "11",
    skillSlug: "soc-analyst-training",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "SOC Analyst Training",
    fileName: "EduPath_11_SOC_Analyst_Training.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 11 Study Notes (PDF)",
  },
  "cloud-security": {
    number: "12",
    skillSlug: "cloud-security",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Cloud Security",
    fileName: "EduPath_12_Cloud_Security.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 12 Study Notes (PDF)",
  },
  "incident-response": {
    number: "13",
    skillSlug: "incident-response",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Incident Response",
    fileName: "EduPath_13_Incident_Response.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 13 Study Notes (PDF)",
  },
  "security-practice-labs": {
    number: "14",
    skillSlug: "security-practice-labs",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Security Practice Labs",
    fileName: "EduPath_14_Security_Practice_Labs.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 14 Study Notes (PDF)",
  },
  "ctf-challenges": {
    number: "15",
    skillSlug: "ctf-challenges",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "CTF Challenges",
    fileName: "EduPath_15_CTF_Challenges.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 15 Study Notes (PDF)",
  },
  "cyber-laws-and-ethics": {
    number: "16",
    skillSlug: "cyber-laws-and-ethics",
    sectionId: "cybersecurity-and-ethical-hacking",
    folder: "EduPath_Cybersecurity_and_Ethical_Hacking_Basic_to_Advanced",
    title: "Cyber Laws & Ethics",
    fileName: "EduPath_16_Cyber_Laws_and_Ethics.pdf",
    author: "Suraj Kumar",
    subtitle: "Cybersecurity & Ethical Hacking · Course 16 Study Notes (PDF)",
  },
};

export const STUDY_NOTE_PDF_LIST = Object.values(STUDY_NOTE_PDFS);

export function getStudyNotePdf(skillSlug, sectionId = "") {
  if (sectionId && STUDY_NOTE_PDFS[`${sectionId}::${skillSlug}`]) {
    return STUDY_NOTE_PDFS[`${sectionId}::${skillSlug}`];
  }
  return STUDY_NOTE_PDFS[skillSlug] || null;
}

export function studyNotePdfCandidates(notePdf) {
  if (!notePdf) return [];
  const folder = notePdf.folder || "EduPath_Computer_Fundamentals";
  const fileName = notePdf.fileName || "";
  if (!fileName) return [];
  const encodedFolder = folder
    .split("/")
    .filter(Boolean)
    .map(encodeURIComponent)
    .join("/");
  const rel = `${encodedFolder}/${encodeURIComponent(fileName)}`;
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
  const pdfList = notePdf
    ? [notePdf, ...(Array.isArray(notePdf.extraPdfs) ? notePdf.extraPdfs : [])]
    : [];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [notePdf?.fileName, notePdf?.skillSlug]);

  const currentPdf = pdfList[activeIdx] || notePdf;
  const candidates = studyNotePdfCandidates(currentPdf);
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

  if (!currentPdf) return null;
  const pdfHref = resolvedHref || primaryHref;

  return (
    <section
      className="study-notes-shell panel"
      data-accent={accent}
      aria-label={`${currentPdf.title} Study Notes PDF`}
    >
      <div className="sn-header">
        <div className="sn-header-copy">
          <span className="eyebrow">
            <span className="dash" />
            OFFICIAL STUDY NOTES · PDF {currentPdf.number} · BY{" "}
            {(currentPdf.author || "Suraj Kumar").toUpperCase()}
          </span>
          <h2>{currentPdf.title} — Study Notes</h2>
        </div>

        <div className="sn-header-actions">
          <a
            className="primary vl-sm-btn"
            href={pdfHref}
            download={currentPdf.fileName}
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

      {pdfList.length > 1 && (
        <div
          className="sn-pdf-tabs"
          role="tablist"
          aria-label="Included study note PDFs"
          style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
        >
          {pdfList.map((item, idx) => (
            <button
              key={`${item.folder}/${item.fileName}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={
                idx === activeIdx ? "primary vl-sm-btn" : "secondary vl-sm-btn"
              }
              onClick={() => setActiveIdx(idx)}
            >
              <FileText size={13} /> {item.tabLabel || item.title}
            </button>
          ))}
        </div>
      )}

      <div className="sn-viewer-wrap">
        <iframe
          key={pdfHref}
          className="sn-viewer-frame"
          title={`${currentPdf.title} Study Notes PDF`}
          src={`${pdfHref}#toolbar=1&navpanes=0&view=FitH`}
        />
      </div>

      <div className="sn-footer">
        <span>
          <FileText size={14} /> {currentPdf.fileName}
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
