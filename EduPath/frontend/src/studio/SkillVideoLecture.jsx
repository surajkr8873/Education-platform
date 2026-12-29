import { accountStorage } from "./session";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Link2,
  ListVideo,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
  SkipBack,
  SkipForward,
  Trash2,
  VideoOff,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { curriculum } from "./curriculum";
import { getSkillConcepts } from "./skillQuizEngine";
import { DSA_SKILL_VIDEOS } from "./dsaVideos";

const CUSTOM_VIDEOS_KEY = "edupath_custom_videos_v1";
export const VIDEO_PROGRESS_KEY = "edupath_video_progress_v1";

function ytVideo(videoId, watchUrl, title) {
  return {
    type: "youtube",
    videoId,
    embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0`,
    watchUrl,
    title,
  };
}

function ytPlaylist(playlistId, watchUrl, title) {
  return {
    type: "youtube-playlist",
    playlistId,
    embedUrl: `https://www.youtube.com/embed/videoseries?list=${playlistId}&rel=0`,
    watchUrl,
    title,
  };
}

export const DEFAULT_SKILL_VIDEOS = {
  // === 01. COMPUTER FUNDAMENTALS ===
  "basic-computer-knowledge": ytVideo(
    "agaLaSafbwc",
    "https://youtu.be/agaLaSafbwc?si=rSH3pdwGVGIamTry",
    "Basic Computer Knowledge — Full Video Lecture",
  ),
  "computer-hardware-and-software": ytVideo(
    "WwUGvFVREkE",
    "https://youtu.be/WwUGvFVREkE?si=5ao1jXzcaCa7o_y_",
    "Computer Hardware & Software — Full Video Lecture",
  ),
  "windows-operating-system": ytVideo(
    "Q3MyOsXnQ6E",
    "https://youtu.be/Q3MyOsXnQ6E?si=Gip7Ivbbm4OeWono",
    "Windows Operating System — Full Video Lecture",
  ),
  "linux-operating-system": ytVideo(
    "XwMulKXIa8E",
    "https://youtu.be/XwMulKXIa8E?si=tC1rkwqZneXsC_Ml",
    "Linux Operating System — Full Video Lecture",
  ),
  "file-and-folder-management": ytVideo(
    "oVzRQGXfKtk",
    "https://youtu.be/oVzRQGXfKtk?si=KvzJUoNeDVE-CAda",
    "File & Folder Management — Full Video Lecture",
  ),
  "internet-and-email": ytVideo(
    "Su4XdzqW09w",
    "https://youtu.be/Su4XdzqW09w?si=8LNX1of3-vSD5tZQ",
    "Internet & Email — Full Video Lecture",
  ),
  "networking-fundamentals": ytVideo(
    "O5JKH8BcB0g",
    "https://youtu.be/O5JKH8BcB0g?si=8xq2m0BC0FDa_Z_q",
    "Networking Fundamentals — Full Video Lecture",
  ),

  // === 02. OFFICE & PRODUCTIVITY TOOLS ===
  "microsoft-word": ytVideo(
    "KCfwX98EWIc",
    "https://youtu.be/KCfwX98EWIc?si=78eyXLbOtzdYBZw0",
    "Microsoft Word — Full Video Lecture",
  ),
  "microsoft-excel-basic-to-advanced": ytVideo(
    "Kjz_DDO4Fzs",
    "https://youtu.be/Kjz_DDO4Fzs?si=UANRbJUDA7PUyffI",
    "Microsoft Excel (Basic to Advanced) — Full Video Lecture",
  ),
  "microsoft-powerpoint": ytVideo(
    "oRz108pc_eE",
    "https://youtu.be/oRz108pc_eE?si=svN1U-4CUSEUL_mC",
    "Microsoft PowerPoint — Full Video Lecture",
  ),
  "microsoft-access": ytVideo(
    "aQEAslCCfc0",
    "https://youtu.be/aQEAslCCfc0?si=RhAqDesx_NW7vq3Q",
    "Microsoft Access — Full Video Lecture",
  ),
  "google-docs": ytVideo(
    "tqXEfgff7E0",
    "https://youtu.be/tqXEfgff7E0?si=ubPLe8Dq-KCVwvTY",
    "Google Docs — Full Video Lecture",
  ),
  "google-sheets": ytVideo(
    "maoPzvHlZpY",
    "https://youtu.be/maoPzvHlZpY?si=4L0Lw448XQsYJmfm",
    "Google Sheets — Full Video Lecture",
  ),
  "google-slides": ytVideo(
    "OhshNXJtpkE",
    "https://youtu.be/OhshNXJtpkE?si=3SifSx-WCwszdavO",
    "Google Slides — Full Video Lecture",
  ),
  "google-forms": ytVideo(
    "Fq4cE6SKfyY",
    "https://youtu.be/Fq4cE6SKfyY?si=OIyhLG-9wZ5JBjBT",
    "Google Forms — Full Video Lecture",
  ),
  libreoffice: ytVideo(
    "8qS3_tSRENs",
    "https://youtu.be/8qS3_tSRENs?si=ssYHbDX4Qi7clEo2",
    "LibreOffice — Full Video Lecture",
  ),
  "data-entry": ytVideo(
    "IXVS9tQVFUQ",
    "https://youtu.be/IXVS9tQVFUQ?si=Wc7kxJk-dvC6xvND",
    "Data Entry — Full Video Lecture",
  ),
  "tally-and-gst-fundamentals": ytVideo(
    "0D7lSlhspog",
    "https://youtu.be/0D7lSlhspog?si=TqCRCEXkfnSBRWWM",
    "Tally & GST Fundamentals — Full Video Lecture",
  ),

  // === 03. PROGRAMMING LANGUAGES ===
  c: ytVideo(
    "irqbmMNs2Bo",
    "https://youtu.be/irqbmMNs2Bo?si=Vsb8H1lOQRJdQOZv",
    "C Language — Full Video Lecture",
  ),
  "c-plus-plus": ytVideo(
    "e7sAf4SbS_g",
    "https://youtu.be/e7sAf4SbS_g?si=ujMFkOsqtrcgV5I9",
    "C++ — Full Video Lecture",
  ),
  python: ytVideo(
    "ERCMXc8x7mc",
    "https://youtu.be/ERCMXc8x7mc?si=mq9g07yn28o80HY0",
    "Python — Full Video Lecture",
  ),
  java: ytVideo(
    "xTtL8E4LzTQ",
    "https://youtu.be/xTtL8E4LzTQ?si=V_R0w7lhoIiwUXyC",
    "Java — Full Video Lecture",
  ),
  javascript: ytVideo(
    "VlPiVmYuoqw",
    "https://youtu.be/VlPiVmYuoqw?si=5qLf_BfUuJk23wLs",
    "JavaScript — Full Video Lecture",
  ),
  typescript: ytVideo(
    "kvP6hDXWy88",
    "https://youtu.be/kvP6hDXWy88?si=6EhS2YsebcVU7K02",
    "TypeScript — Full Video Lecture",
  ),
  "c-sharp": ytVideo(
    "ZPxrO1F5JZg",
    "https://youtu.be/ZPxrO1F5JZg?si=I7zNb6G269JWdxn1",
    "C# — Full Video Lecture",
  ),
  go: ytVideo(
    "yZgwW6Yuc_E",
    "https://youtu.be/yZgwW6Yuc_E?si=ZaZFurACWREm1Z1a",
    "Go — Full Video Lecture",
  ),
  rust: ytVideo(
    "Jcbh07P0jHU",
    "https://youtu.be/Jcbh07P0jHU?si=r9PRCdg5U8oTXG24",
    "Rust — Full Video Lecture",
  ),
  kotlin: ytVideo(
    "FlBhpm9aRUg",
    "https://youtu.be/FlBhpm9aRUg?si=nof3oYaoAx2VW-hK",
    "Kotlin — Full Video Lecture",
  ),
  swift: ytPlaylist(
    "PLFhuYVkr0uHuK0vDiL9_R6VzhE6KCjvpf",
    "https://youtube.com/playlist?list=PLFhuYVkr0uHuK0vDiL9_R6VzhE6KCjvpf&si=Tdb6y-erxaDrisHC",
    "Swift — Full Video Playlist",
  ),
  dart: {
    type: "youtube-series",
    title: "Dart — 2-Part Video Series",
    watchUrl: "https://youtu.be/2Dv28R7p70o?si=Wf5T7FGiP-wxmZ-k",
    videos: [
      {
        id: "2Dv28R7p70o",
        dur: "Part 1",
        title: "Dart Fundamentals — Lecture 1",
      },
      {
        id: "NftHOCT04Pk",
        dur: "Part 2",
        title: "Dart Continued & Advanced — Lecture 2",
      },
    ],
  },
  flutter: ytVideo(
    "j-LOab_PzzU",
    "https://youtu.be/j-LOab_PzzU?si=ZhqqEZ9wa8YP8To3",
    "Flutter — Full Video Lecture",
  ),
  php: ytVideo(
    "1SnPKhCdlsU",
    "https://youtu.be/1SnPKhCdlsU?si=IbCBfyooNXkC9B4X",
    "PHP — Full Video Lecture",
  ),
  ruby: ytPlaylist(
    "PLSfx1NJkuWPWlVjFy5datW4Y-54ltIFw7",
    "https://youtube.com/playlist?list=PLSfx1NJkuWPWlVjFy5datW4Y-54ltIFw7&si=5z0bzSPJYtEth7iU",
    "Ruby — Full Video Playlist",
  ),
  r: ytVideo(
    "NDto4BVHz4s",
    "https://youtu.be/NDto4BVHz4s?si=-iXwrXr0fHSPu1zn",
    "R — Full Video Lecture",
  ),
  scala: ytPlaylist(
    "PLS1QulWo1RIagob5D6kMIAvu7DQC5VTh3",
    "https://youtube.com/playlist?list=PLS1QulWo1RIagob5D6kMIAvu7DQC5VTh3&si=BvQwK_iuZDwRZsEo",
    "Scala — Full Video Playlist",
  ),
  "bash-and-shell": ytVideo(
    "UpmAN6TNUB0",
    "https://youtu.be/UpmAN6TNUB0?si=x123bh2xrDhbHgNe",
    "Bash & Shell — Full Video Lecture",
  ),
  solidity: ytVideo(
    "kveerTqw1Tg",
    "https://youtu.be/kveerTqw1Tg?si=YH9iaj2KHwoPbWc5",
    "Solidity — Full Video Lecture",
  ),
  blood: {
    type: "unavailable",
    title: "Blood — Video Lecture Not Available",
    message:
      "Video lecture is not available for Blood yet. You can study using the official Blood Study Notes (PDF) and practice the 100-question Blood quiz.",
  },
  rattle: ytPlaylist(
    "PLHtoPNzEHI4I",
    "https://youtube.com/playlist?list=PLHtoPNzEHI4I&si=F-K8gD4Pg_eJgSZj",
    "Rattle — Full Video Playlist",
  ),

  // === 04. DATA STRUCTURES & ALGORITHMS ===
  ...DSA_SKILL_VIDEOS,

  // === 05. WEB DEVELOPMENT ===
  // (javascript & php are shared with Section 03 above: VlPiVmYuoqw & 1SnPKhCdlsU)
  html: ytVideo(
    "HcOc7P5BMi4",
    "https://youtu.be/HcOc7P5BMi4?si=ZBK1AYxGeaq1vzz-",
    "HTML — Full Video Lecture",
  ),
  css: ytVideo(
    "ESnrn1kAD4E",
    "https://youtu.be/ESnrn1kAD4E?si=wXweqRSuxMNPr4-7",
    "CSS — Full Video Lecture",
  ),
  bootstrap: ytVideo(
    "wDKJpfhiyLo",
    "https://youtu.be/wDKJpfhiyLo?si=jcBM2RwPZG0MhdX5",
    "Bootstrap — Full Video Lecture",
  ),
  "tailwind-css": ytVideo(
    "_9mTJ84uL1Q",
    "https://youtu.be/_9mTJ84uL1Q?si=iEWilaoZ1FbTxVAg",
    "Tailwind CSS — Full Video Lecture",
  ),
  "react-js": ytVideo(
    "3LRZRSIh_KE",
    "https://youtu.be/3LRZRSIh_KE?si=VYPidDL-CD0Fb9fp",
    "React.js — Full Video Lecture",
  ),
  "next-js": ytVideo(
    "aEo95gIYYv4",
    "https://youtu.be/aEo95gIYYv4?si=dRu7gQme-eLHMSb_",
    "Next.js — Full Video Lecture",
  ),
  angular: ytVideo(
    "t7oFCUmBJO0",
    "https://youtu.be/t7oFCUmBJO0?si=nhMmrIZ4lYpoBq4H",
    "Angular — Full Video Lecture",
  ),
  "vue-js": ytVideo(
    "ENwezIHCIxA",
    "https://youtu.be/ENwezIHCIxA?si=51-qDj93J-5OugcY",
    "Vue.js — Full Video Lecture",
  ),
  "node-js": ytVideo(
    "51PdLHoWeVA",
    "https://youtu.be/51PdLHoWeVA?si=5hyeh38-CFrQPetF",
    "Node.js — Full Video Lecture",
  ),
  "express-js": ytVideo(
    "pKJ4GGyDgJo",
    "https://youtu.be/pKJ4GGyDgJo?si=RfMv8gRGuh-C4mvN",
    "Express.js — Full Video Lecture",
  ),
  django: ytVideo(
    "6tdfhlIoxOw",
    "https://youtu.be/6tdfhlIoxOw?si=6_KxUKNyISiNCVBc",
    "Django — Full Video Lecture",
  ),
  flask: ytVideo(
    "FSHrOUkV_js",
    "https://youtu.be/FSHrOUkV_js?si=pfzhGoKWtqMpVWTd",
    "Flask — Full Video Lecture",
  ),
  laravel: ytVideo(
    "bixnv3xHccs",
    "https://youtu.be/bixnv3xHccs?si=k5iBb1DZ98rZ8Px0",
    "Laravel — Full Video Lecture",
  ),
  fastapi: ytVideo(
    "fxRCoEUmq8s",
    "https://youtu.be/fxRCoEUmq8s?si=Ax7DtUFfOLymMenq",
    "FastAPI — Full Video Lecture",
  ),
  "rest-api": ytVideo(
    "-58TX3yCHI4",
    "https://www.youtube.com/live/-58TX3yCHI4?si=xFx4h9Mj6FmJP8Kx",
    "REST API — Full Video Lecture",
  ),
  "authentication-and-authorization": {
    type: "youtube-series",
    title: "Authentication & Authorization — 2-Part Video Series",
    watchUrl: "https://youtu.be/pkKn8q5AvsY?si=1H8oTzN4_aKJEAIY",
    videos: [
      {
        id: "pkKn8q5AvsY",
        dur: "Part 1",
        title: "Authentication & Authorization — Lecture 1",
      },
      {
        id: "A95rliroC8Q",
        dur: "Part 2",
        title: "Authentication & Authorization — Lecture 2",
      },
    ],
  },
  "mern-stack": ytPlaylist(
    "PLbtI3_MArDOk_A-GnYHPOiHSxlK2Vd3Zn",
    "https://youtube.com/playlist?list=PLbtI3_MArDOk_A-GnYHPOiHSxlK2Vd3Zn&si=_2oM6wYVL0pg6Hpk",
    "MERN Stack — Full Video Playlist",
  ),
  "mean-stack": {
    type: "unavailable",
    title: "MEAN Stack — Video Lecture Not Available",
    message:
      "Video lecture is not available for MEAN Stack yet. You can study using the official MEAN Stack Study Notes (PDF) and practice the 100-question MEAN Stack quiz.",
  },
  "real-world-projects": {
    type: "unavailable",
    title: "Real-world Projects — Video Lecture Not Available",
    message:
      "Video lecture is not available for Real-world Projects. Open the official Study Notes (PDF) for 10 hands-on Real-World Project Ideas you can build yourself!",
  },

  // === 06. APP DEVELOPMENT ===
  "android-development": ytVideo(
    "NMOdEHyMXBo",
    "https://youtu.be/NMOdEHyMXBo?si=hMSIY0TTyWgCNyya",
    "Android Development — Full Video Lecture",
  ),
  "java-and-kotlin": {
    type: "youtube-series",
    title: "Java & Kotlin — 2-Part Video Series",
    watchUrl: "https://youtu.be/xTtL8E4LzTQ?si=V_R0w7lhoIiwUXyC",
    videos: [
      {
        id: "xTtL8E4LzTQ",
        dur: "Java",
        title: "Java — Full Video Lecture",
      },
      {
        id: "FlBhpm9aRUg",
        dur: "Kotlin",
        title: "Kotlin — Full Video Lecture",
      },
    ],
  },
  "android-studio": ytVideo(
    "ubwEU7gZAgg",
    "https://youtu.be/ubwEU7gZAgg?si=ukSvM6FLvODinyfZ",
    "Android Studio — Full Video Lecture",
  ),
  "ios-development": ytPlaylist(
    "PLtCBuHKmdxOcmrDx2pM4qNvzWF2NI_Qlo",
    "https://youtube.com/playlist?list=PLtCBuHKmdxOcmrDx2pM4qNvzWF2NI_Qlo&si=6Wx9xA7R9lqr1e5n",
    "iOS Development — Full Video Playlist",
  ),
  "swift-and-swiftui": {
    type: "youtube-multi-playlist",
    title: "Swift & SwiftUI — Full Video Playlists",
    playlists: [
      {
        label: "Swift Playlist",
        ...ytPlaylist(
          "PLFhuYVkr0uHuK0vDiL9_R6VzhE6KCjvpf",
          "https://youtube.com/playlist?list=PLFhuYVkr0uHuK0vDiL9_R6VzhE6KCjvpf&si=Tdb6y-erxaDrisHC",
          "Swift — Full Video Playlist",
        ),
      },
      {
        label: "SwiftUI Playlist",
        ...ytPlaylist(
          "PLb5R4QC2DtFuRFJ35uPMhpY90s0VMNR-i",
          "https://youtube.com/playlist?list=PLb5R4QC2DtFuRFJ35uPMhpY90s0VMNR-i&si=uml8dn86-RVunL4a",
          "SwiftUI — Full Video Playlist",
        ),
      },
    ],
  },
  "flutter-and-dart": {
    type: "youtube-series",
    title: "Flutter & Dart — 3-Part Video Series",
    watchUrl: "https://youtu.be/j-LOab_PzzU?si=ZhqqEZ9wa8YP8To3",
    videos: [
      {
        id: "j-LOab_PzzU",
        dur: "Flutter",
        title: "Flutter — Full Video Lecture",
      },
      {
        id: "2Dv28R7p70o",
        dur: "Dart 1",
        title: "Dart Fundamentals — Part 1",
      },
      {
        id: "NftHOCT04Pk",
        dur: "Dart 2",
        title: "Dart Continued & Advanced — Part 2",
      },
    ],
  },
  "react-native": ytVideo(
    "JKccS9k56_I",
    "https://youtu.be/JKccS9k56_I?si=EnqGyg9h7z_wRLqH",
    "React Native — Full Video Lecture",
  ),
  "firebase-integration": ytVideo(
    "4m-Wm3JsG84",
    "https://youtu.be/4m-Wm3JsG84?si=6DSSWw1qz8sMbR4I",
    "Firebase Integration — Full Video Lecture",
  ),
  "mobile-app-ui-ux": ytPlaylist(
    "PLcfaF9xpcRDDPkDhwb1lEZkDUHKklfipL",
    "https://youtube.com/playlist?list=PLcfaF9xpcRDDPkDhwb1lEZkDUHKklfipL&si=95TDwdSe1-DPgABM",
    "Mobile App UI/UX — Full Video Playlist",
  ),
  "api-integration": ytVideo(
    "rkPIftzu1pQ",
    "https://youtu.be/rkPIftzu1pQ?si=3OVHy9OEZ2v9nvuO",
    "API Integration — Full Video Lecture",
  ),
  "app-publishing": ytVideo(
    "2JbdGXxh1V0",
    "https://youtu.be/2JbdGXxh1V0?si=NQdG-0OOMppgSArq",
    "App Publishing — Full Video Lecture",
  ),

  // === 07. CYBERSECURITY & ETHICAL HACKING ===
  "cybersecurity-fundamentals": ytVideo(
    "GxFK7miFTLI",
    "https://youtu.be/GxFK7miFTLI?si=RuIYDmm0U9O12trl",
    "Cybersecurity Fundamentals — Full Video Lecture",
  ),
  "computer-networking": ytVideo(
    "vGjH9leVXaM",
    "https://youtu.be/vGjH9leVXaM?si=MdkAewRySOwfa4LY",
    "Computer Networking — Full Video Lecture",
  ),
  "linux-fundamentals": ytPlaylist(
    "PL0tP8lerTbX3eUtBFS0Ir4_aFqKuXWjYZ",
    "https://youtube.com/playlist?list=PL0tP8lerTbX3eUtBFS0Ir4_aFqKuXWjYZ&si=G19RhgFfeZV-MAgR",
    "Linux Fundamentals — Full Video Playlist",
  ),
  cryptography: ytVideo(
    "t8WlHvrDMm4",
    "https://www.youtube.com/live/t8WlHvrDMm4?si=txzzhPde9uQwVhrO",
    "Cryptography — Full Video Lecture",
  ),
  "network-security": ytVideo(
    "i9Rncv1JU-k",
    "https://www.youtube.com/live/i9Rncv1JU-k?si=hXauHPnVPaivZp0z",
    "Network Security — Full Video Lecture",
  ),
  "web-application-security": {
    type: "youtube-series",
    title: "Web Application Security — 2-Part Video Series",
    watchUrl: "https://youtu.be/pG2wDIG3Kww?si=deG8NEOOYK-bQhre",
    videos: [
      {
        id: "pG2wDIG3Kww",
        dur: "Part 1",
        title: "Web Application Security — Lecture 1",
      },
      {
        id: "mVCPqDo2wiM",
        dur: "Part 2",
        title: "Web Application Security — Lecture 2",
      },
    ],
  },
  "ethical-hacking-fundamentals": ytVideo(
    "JkvZGc6fKBs",
    "https://youtu.be/JkvZGc6fKBs?si=saogELReM2_uOt1O",
    "Ethical Hacking Fundamentals — Full Video Lecture",
  ),
  "authorized-penetration-testing": ytVideo(
    "NGCy2P-4bPk",
    "https://www.youtube.com/live/NGCy2P-4bPk?si=OpBJ3XXj_xRLCbLt",
    "Authorized Penetration Testing — Full Video Lecture",
  ),
  "vulnerability-assessment": ytVideo(
    "nYOQoy_2m-I",
    "https://youtu.be/nYOQoy_2m-I?si=Tt9nbPumSij3OOi8",
    "Vulnerability Assessment — Full Video Lecture",
  ),
  "digital-forensics": ytVideo(
    "vD7uJ8aP0zA",
    "https://youtu.be/vD7uJ8aP0zA?si=gdY4lwPuldsGd8ea",
    "Digital Forensics — Full Video Lecture",
  ),
  "soc-analyst-training": {
    type: "youtube-series",
    title: "SOC Analyst Training — 2-Part Video Series",
    watchUrl: "https://www.youtube.com/live/41ue56PyYc8?si=IK7YxIRLMLjzQjJE",
    videos: [
      {
        id: "41ue56PyYc8",
        dur: "Part 1",
        title: "SOC Analyst Training — Lecture 1",
      },
      {
        id: "Jf6VXKoMyvs",
        dur: "Part 2",
        title: "SOC Analyst Training — Lecture 2",
      },
    ],
  },
  "cloud-security": ytPlaylist(
    "PLxlnw7Sfbtf89Pt8njWGOVAGRYQIhxMob",
    "https://youtube.com/playlist?list=PLxlnw7Sfbtf89Pt8njWGOVAGRYQIhxMob&si=Bc44vBww4FvH0N4T",
    "Cloud Security — Full Video Playlist",
  ),
  "incident-response": ytPlaylist(
    "PLi04cDmxUX2tyKB87n1wsBtYEGgmmrTrg",
    "https://youtube.com/playlist?list=PLi04cDmxUX2tyKB87n1wsBtYEGgmmrTrg&si=zSpfVrjXtotb15D8",
    "Incident Response — Full Video Playlist",
  ),
  "security-practice-labs": ytPlaylist(
    "PL3ljjyal211AbTqlxSo6CGBiVqsXw8wrp",
    "https://youtube.com/playlist?list=PL3ljjyal211AbTqlxSo6CGBiVqsXw8wrp&si=boNbhcAVHWDmHawv",
    "Security Practice Labs — Full Video Playlist",
  ),
  "ctf-challenges": ytVideo(
    "R1gKXzxYypw",
    "https://www.youtube.com/live/R1gKXzxYypw?si=nEjySlAkC7VwmGPO",
    "CTF Challenges — Full Video Lecture",
  ),
  "cyber-laws-and-ethics": ytPlaylist(
    "PLriuNQ2Ay5VWU_Y54CYivds7YUeZ6Q7lW",
    "https://youtube.com/playlist?list=PLriuNQ2Ay5VWU_Y54CYivds7YUeZ6Q7lW&si=j5rTXKGw6sCI-d2Y",
    "Cyber Laws & Ethics — Full Video Playlist",
  ),
};

function readJson(key, fallback) {
  try {
    const raw = accountStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    accountStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds || 0));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function readAllVideoProgress() {
  return readJson(VIDEO_PROGRESS_KEY, {});
}

export function clearVideoProgress() {
  try {
    accountStorage.removeItem(VIDEO_PROGRESS_KEY);
    accountStorage.removeItem("edupath_watched_lectures_v1");
    window.dispatchEvent(new Event("edupath-progress-updated"));
  } catch {
    // ignore
  }
}

function saveVideoProgressRecord({
  storageKey,
  sectionId,
  sectionTitle,
  sectionAccent,
  skillSlug,
  skillName,
  watchedSeconds,
  addSeconds = 0,
  durationSeconds,
  percent,
  lastPosition,
  playlistWatchedIndices,
  playlistTotal,
  playlistCurrentIndex,
  forceOverwrite = false,
}) {
  const all = readAllVideoProgress();
  const prev = all[storageKey] || {};

  const nextDuration = Math.max(
    0,
    Math.round(durationSeconds || prev.durationSeconds || 0),
  );
  const rawWatched =
    addSeconds > 0
      ? (prev.watchedSeconds || 0) + addSeconds
      : Math.max(0, Math.round(watchedSeconds ?? prev.watchedSeconds ?? 0));
  const nextWatched = forceOverwrite
    ? rawWatched
    : Math.max(prev.watchedSeconds || 0, rawWatched);

  const nextPlaylistTotal = Math.max(
    0,
    playlistTotal ?? prev.playlistTotal ?? 0,
  );
  const nextPlaylistWatched = Array.isArray(playlistWatchedIndices)
    ? [...new Set(playlistWatchedIndices)].sort((a, b) => a - b)
    : prev.playlistWatchedIndices || [];
  const nextPlaylistIdx =
    playlistCurrentIndex !== undefined
      ? playlistCurrentIndex
      : prev.playlistCurrentIndex || 0;

  let computedPct =
    percent !== undefined
      ? Math.max(0, Math.min(100, Math.round(percent)))
      : nextPlaylistTotal > 0
        ? Math.min(
            100,
            Math.round((nextPlaylistWatched.length / nextPlaylistTotal) * 100),
          )
        : nextDuration > 0
          ? Math.min(100, Math.round((nextWatched / nextDuration) * 100))
          : prev.percent || 0;

  if (!forceOverwrite) {
    computedPct = Math.max(prev.percent || 0, computedPct);
  }
  if (computedPct >= 95) computedPct = 100;

  const nextPos =
    lastPosition !== undefined
      ? Math.max(0, Math.round(lastPosition))
      : prev.lastPosition || 0;

  if (forceOverwrite && computedPct === 0 && nextWatched === 0) {
    delete all[storageKey];
  } else {
    all[storageKey] = {
      skillKey: storageKey,
      sectionId,
      sectionTitle,
      sectionAccent,
      skillSlug,
      skillName,
      watchedSeconds: nextWatched,
      durationSeconds: nextDuration,
      lastPosition: nextPos,
      playlistWatchedIndices: nextPlaylistWatched,
      playlistTotal: nextPlaylistTotal,
      playlistCurrentIndex: nextPlaylistIdx,
      percent: computedPct,
      completed: computedPct >= 100,
      updatedAt: new Date().toISOString(),
    };
  }
  writeJson(VIDEO_PROGRESS_KEY, all);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("edupath-progress-updated"));
  }
  return (
    all[storageKey] || {
      watchedSeconds: 0,
      durationSeconds: nextDuration,
      lastPosition: 0,
      playlistWatchedIndices: [],
      playlistTotal: nextPlaylistTotal,
      playlistCurrentIndex: 0,
      percent: 0,
      completed: false,
    }
  );
}

export function getVideoProgressSummary() {
  const raw = readAllVideoProgress();
  const records = Object.values(raw)
    .filter((r) => r && ((r.percent || 0) > 0 || (r.watchedSeconds || 0) > 0))
    .sort((a, b) =>
      String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")),
    );

  const totalCatalogSkills = curriculum.reduce(
    (sum, s) => sum + s.topics.length,
    0,
  );
  let videosCompleted = 0;
  let totalWatchSeconds = 0;
  let percentSum = 0;

  for (const r of records) {
    const pct = Math.min(100, Math.max(0, Number(r.percent) || 0));
    if (pct >= 100 || r.completed) videosCompleted += 1;
    totalWatchSeconds += Number(r.watchedSeconds) || 0;
    percentSum += pct;
  }

  const avgCompletion = records.length
    ? Math.round(percentSum / records.length)
    : 0;

  return {
    records,
    skillsWatched: records.length,
    videosCompleted,
    lecturesCompleted: videosCompleted,
    totalCatalogSkills,
    totalWatchSeconds,
    avgCompletion,
    latestVideo: records[0] || null,
  };
}

function parseVideoUrl(rawUrl) {
  const clean = String(rawUrl || "").trim();
  if (!clean) return null;
  // Detect YouTube playlist URL first (e.g. youtube.com/playlist?list=PL...)
  const listMatch = clean.match(/[?&]list=([A-Za-z0-9_-]+)/);
  if (listMatch && /youtube\.com\/playlist/i.test(clean)) {
    return ytPlaylist(listMatch[1], clean, "Custom YouTube Playlist");
  }
  const ytMatch = clean.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );
  if (ytMatch) {
    return ytVideo(ytMatch[1], clean, "Custom YouTube Lecture");
  }
  if (listMatch) {
    return ytPlaylist(listMatch[1], clean, "Custom YouTube Playlist");
  }
  if (/^https?:\/\/.+\.(mp4|webm|ogg)(\?.*)?$/i.test(clean)) {
    return { type: "video", embedUrl: clean, watchUrl: clean, raw: clean };
  }
  return null;
}

// Singleton loader for official YouTube IFrame Player API
let ytApiPromise = null;
function loadYouTubeIframeApi() {
  if (typeof window === "undefined")
    return Promise.reject(new Error("no-window"));
  if (window.location.protocol === "file:") {
    return Promise.reject(new Error("file-protocol"));
  }
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      reject(new Error("yt-api-timeout"));
    }, 4500);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeout);
      if (typeof prevReady === "function") prevReady();
      resolve(window.YT);
    };

    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => {
        clearTimeout(timeout);
        reject(new Error("yt-api-load-error"));
      };
      document.head.appendChild(tag);
    }
  });
  return ytApiPromise;
}

export default function SkillVideoLecture({
  sectionId,
  sectionTitle,
  skillSlug,
  skillName,
  accent = "lime",
  onClose,
}) {
  const storageKey = `${sectionId}::${skillSlug}`;
  const slides = useMemo(
    () => getSkillConcepts(skillSlug, skillName, sectionTitle, sectionId),
    [skillSlug, skillName, sectionTitle, sectionId],
  );

  const [customVideos, setCustomVideos] = useState(() =>
    readJson(CUSTOM_VIDEOS_KEY, {}),
  );
  const [showUrlForm, setShowUrlForm] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [urlErr, setUrlErr] = useState("");

  const defaultVideo = DEFAULT_SKILL_VIDEOS[skillSlug] || null;
  const savedCustom = customVideos[storageKey] || null;
  const rawActiveVideo = savedCustom || defaultVideo;
  const isMultiPlaylist = rawActiveVideo?.type === "youtube-multi-playlist";
  const multiPlaylists = isMultiPlaylist ? rawActiveVideo.playlists || [] : [];
  const [activePlaylistTab, setActivePlaylistTab] = useState(0);
  const activeVideo =
    isMultiPlaylist && multiPlaylists.length
      ? multiPlaylists[Math.min(activePlaylistTab, multiPlaylists.length - 1)]
      : rawActiveVideo;
  const isUnavailable = activeVideo?.type === "unavailable";
  const isSeries = activeVideo?.type === "youtube-series";
  const isPlaylist =
    activeVideo?.type === "youtube-playlist" || isSeries;
  const seriesVideos = isSeries ? activeVideo.videos || [] : [];

  const [playerMode, setPlayerMode] = useState(() =>
    readJson(CUSTOM_VIDEOS_KEY, {})[storageKey] ||
    DEFAULT_SKILL_VIDEOS[skillSlug]
      ? "video"
      : "interactive",
  );

  const [progress, setProgress] = useState(() => {
    const rec = readAllVideoProgress()[storageKey];
    return (
      rec || {
        watchedSeconds: 0,
        durationSeconds: 0,
        lastPosition: 0,
        playlistWatchedIndices: [],
        playlistTotal: 0,
        playlistCurrentIndex: 0,
        percent: 0,
        completed: false,
      }
    );
  });

  const [ytStatus, setYtStatus] = useState("idle"); // idle | ready | playing | paused | ended | fallback
  const [liveTime, setLiveTime] = useState(0);
  const [currentEpDur, setCurrentEpDur] = useState(0);
  const [playlistIds, setPlaylistIds] = useState([]);
  const [activeEpIdx, setActiveEpIdx] = useState(0);

  // Interactive slides state (fallback for skills without video yet)
  const [slideIdx, setSlideIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [voiceOn, setVoiceOn] = useState(false);

  const ytMountRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const speechActiveRef = useRef(false);
  const activeEpIdxRef = useRef(0);
  activeEpIdxRef.current = activeEpIdx;

  const activeSlide =
    slides[Math.min(slideIdx, slides.length - 1)] || slides[0];

  // Reset cleanly on skill change
  useEffect(() => {
    const rec = readAllVideoProgress()[storageKey] || {
      watchedSeconds: 0,
      durationSeconds: 0,
      lastPosition: 0,
      playlistWatchedIndices: [],
      playlistTotal: 0,
      playlistCurrentIndex: 0,
      percent: 0,
      completed: false,
    };
    setProgress(rec);
    setLiveTime(rec.lastPosition || 0);
    setCurrentEpDur(0);
    setPlaylistIds(
      activeVideo?.type === "youtube-series"
        ? (activeVideo.videos || []).map((v) => v.id)
        : [],
    );
    const maxStartIdx =
      activeVideo?.type === "youtube-series"
        ? Math.max(0, (activeVideo.videos || []).length - 1)
        : 999;
    setActiveEpIdx(Math.min(rec.playlistCurrentIndex || 0, maxStartIdx));
    setSlideIdx(0);
    setPlaying(false);
    setSlideProgress(0);
    setShowUrlForm(false);
    setUrlErr("");
    setYtStatus("idle");
    setActivePlaylistTab(0);
    const curSaved = readJson(CUSTOM_VIDEOS_KEY, {})[storageKey];
    const curDefault = DEFAULT_SKILL_VIDEOS[skillSlug];
    setPlayerMode(curSaved || curDefault ? "video" : "interactive");
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, [storageKey, skillSlug]);

  // Mount YouTube IFrame API player for single videos, YouTube playlists, AND curated video series!
  useEffect(() => {
    const isYtSingle = activeVideo?.type === "youtube";
    const isYtList = activeVideo?.type === "youtube-playlist";
    const isYtSeries = activeVideo?.type === "youtube-series";
    if (playerMode !== "video" || (!isYtSingle && !isYtList && !isYtSeries)) {
      return;
    }
    let cancelled = false;
    let pollId = null;
    let player = null;
    const seriesList = isYtSeries ? activeVideo.videos || [] : [];
    const initialSeriesIdx = Math.min(
      activeEpIdxRef.current || 0,
      Math.max(0, seriesList.length - 1),
    );
    const initialVideoId = isYtSeries
      ? seriesList[initialSeriesIdx]?.id
      : isYtSingle
        ? activeVideo.videoId
        : undefined;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !ytMountRef.current) return;
        ytMountRef.current.innerHTML = "";
        const hostDiv = document.createElement("div");
        ytMountRef.current.appendChild(hostDiv);

        const config = {
          width: "100%",
          height: "100%",
          playerVars: {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            origin: window.location.origin,
            ...(isYtList
              ? { listType: "playlist", list: activeVideo.playlistId }
              : {}),
          },
          ...(initialVideoId ? { videoId: initialVideoId } : {}),
          events: {
            onReady(ev) {
              if (cancelled) return;
              ytPlayerRef.current = ev.target;
              setYtStatus("ready");
              if (isYtSeries) {
                setPlaylistIds(seriesList.map((v) => v.id));
                const updated = saveVideoProgressRecord({
                  storageKey,
                  sectionId,
                  sectionTitle,
                  sectionAccent: accent,
                  skillSlug,
                  skillName,
                  playlistTotal: seriesList.length,
                  playlistCurrentIndex: initialSeriesIdx,
                });
                setProgress(updated);
              } else if (isYtList) {
                const ids = ev.target.getPlaylist?.() || [];
                const idx = ev.target.getPlaylistIndex?.() || 0;
                if (ids.length) {
                  setPlaylistIds(ids);
                  setActiveEpIdx(idx);
                  const updated = saveVideoProgressRecord({
                    storageKey,
                    sectionId,
                    sectionTitle,
                    sectionAccent: accent,
                    skillSlug,
                    skillName,
                    playlistTotal: ids.length,
                    playlistCurrentIndex: idx,
                  });
                  setProgress(updated);
                }
              } else {
                const dur = Math.round(ev.target.getDuration?.() || 0);
                if (dur > 0) {
                  const updated = saveVideoProgressRecord({
                    storageKey,
                    sectionId,
                    sectionTitle,
                    sectionAccent: accent,
                    skillSlug,
                    skillName,
                    durationSeconds: dur,
                  });
                  setProgress(updated);
                }
              }
            },
            onStateChange(ev) {
              if (cancelled) return;
              const state = ev.data;
              if (pollId) {
                clearInterval(pollId);
                pollId = null;
              }

              if (isYtSeries) {
                const totalEps = Math.max(1, seriesList.length);
                if (state === YT.PlayerState.PLAYING) {
                  setYtStatus("playing");
                  pollId = setInterval(() => {
                    try {
                      const cur = ev.target.getCurrentTime?.() || 0;
                      const dur = ev.target.getDuration?.() || 0;
                      const curIdx = activeEpIdxRef.current;
                      setLiveTime(cur);
                      setCurrentEpDur(dur);

                      const existingRec =
                        readAllVideoProgress()[storageKey] || {};
                      const watchedSet = new Set(
                        existingRec.playlistWatchedIndices || [],
                      );
                      const epFraction = dur > 0 ? Math.min(1, cur / dur) : 0;
                      if (epFraction >= 0.85) watchedSet.add(curIdx);
                      const effectiveDone = watchedSet.has(curIdx)
                        ? watchedSet.size
                        : watchedSet.size + epFraction;
                      const overallPct = Math.min(
                        100,
                        Math.round((effectiveDone / totalEps) * 100),
                      );

                      const updated = saveVideoProgressRecord({
                        storageKey,
                        sectionId,
                        sectionTitle,
                        sectionAccent: accent,
                        skillSlug,
                        skillName,
                        addSeconds: 1,
                        lastPosition: cur,
                        playlistWatchedIndices: [...watchedSet],
                        playlistTotal: seriesList.length,
                        playlistCurrentIndex: curIdx,
                        percent: overallPct,
                      });
                      setProgress(updated);
                    } catch {
                      // ignore
                    }
                  }, 1000);
                } else if (state === YT.PlayerState.PAUSED) {
                  setYtStatus("paused");
                } else if (state === YT.PlayerState.ENDED) {
                  setYtStatus("ended");
                  const curIdx = activeEpIdxRef.current;
                  const existingRec = readAllVideoProgress()[storageKey] || {};
                  const watchedSet = new Set(
                    existingRec.playlistWatchedIndices || [],
                  );
                  watchedSet.add(curIdx);
                  const nextIdx =
                    curIdx < seriesList.length - 1 ? curIdx + 1 : curIdx;
                  const updated = saveVideoProgressRecord({
                    storageKey,
                    sectionId,
                    sectionTitle,
                    sectionAccent: accent,
                    skillSlug,
                    skillName,
                    playlistWatchedIndices: [...watchedSet],
                    playlistTotal: seriesList.length,
                    playlistCurrentIndex: nextIdx,
                    percent: Math.min(
                      100,
                      Math.round((watchedSet.size / totalEps) * 100),
                    ),
                  });
                  setProgress(updated);
                  if (curIdx < seriesList.length - 1) {
                    setActiveEpIdx(nextIdx);
                    try {
                      ev.target.loadVideoById(seriesList[nextIdx].id);
                    } catch {
                      // ignore
                    }
                  }
                }
                return;
              }

              if (isYtList) {
                const ids = ev.target.getPlaylist?.() || [];
                const idx = Math.max(0, ev.target.getPlaylistIndex?.() || 0);
                if (ids.length) setPlaylistIds(ids);
                setActiveEpIdx(idx);

                if (state === YT.PlayerState.PLAYING) {
                  setYtStatus("playing");
                  pollId = setInterval(() => {
                    try {
                      const cur = ev.target.getCurrentTime?.() || 0;
                      const dur = ev.target.getDuration?.() || 0;
                      const curIdx = Math.max(
                        0,
                        ev.target.getPlaylistIndex?.() || 0,
                      );
                      const listNow = ev.target.getPlaylist?.() || ids;
                      setLiveTime(cur);
                      setCurrentEpDur(dur);
                      setActiveEpIdx(curIdx);
                      if (listNow.length) setPlaylistIds(listNow);

                      const existingRec =
                        readAllVideoProgress()[storageKey] || {};
                      const watchedSet = new Set(
                        existingRec.playlistWatchedIndices || [],
                      );
                      const epFraction = dur > 0 ? Math.min(1, cur / dur) : 0;
                      if (epFraction >= 0.85) watchedSet.add(curIdx);
                      const totalEps = Math.max(1, listNow.length || 1);
                      const effectiveDone = watchedSet.has(curIdx)
                        ? watchedSet.size
                        : watchedSet.size + epFraction;
                      const overallPct = Math.min(
                        100,
                        Math.round((effectiveDone / totalEps) * 100),
                      );

                      const updated = saveVideoProgressRecord({
                        storageKey,
                        sectionId,
                        sectionTitle,
                        sectionAccent: accent,
                        skillSlug,
                        skillName,
                        addSeconds: 1,
                        lastPosition: cur,
                        playlistWatchedIndices: [...watchedSet],
                        playlistTotal: listNow.length,
                        playlistCurrentIndex: curIdx,
                        percent: overallPct,
                      });
                      setProgress(updated);
                    } catch {
                      // ignore transient YT read errors
                    }
                  }, 1000);
                } else if (state === YT.PlayerState.PAUSED) {
                  setYtStatus("paused");
                } else if (state === YT.PlayerState.ENDED) {
                  setYtStatus("ended");
                  const existingRec = readAllVideoProgress()[storageKey] || {};
                  const watchedSet = new Set(
                    existingRec.playlistWatchedIndices || [],
                  );
                  watchedSet.add(idx);
                  const totalEps = Math.max(1, ids.length || 1);
                  const updated = saveVideoProgressRecord({
                    storageKey,
                    sectionId,
                    sectionTitle,
                    sectionAccent: accent,
                    skillSlug,
                    skillName,
                    playlistWatchedIndices: [...watchedSet],
                    playlistTotal: ids.length,
                    playlistCurrentIndex: idx,
                    percent: Math.min(
                      100,
                      Math.round((watchedSet.size / totalEps) * 100),
                    ),
                  });
                  setProgress(updated);
                }
                return;
              }

              // Single YouTube Video tracking
              if (state === YT.PlayerState.PLAYING) {
                setYtStatus("playing");
                pollId = setInterval(() => {
                  try {
                    const cur = ev.target.getCurrentTime?.() || 0;
                    const dur = ev.target.getDuration?.() || 0;
                    setLiveTime(cur);
                    if (dur > 0) {
                      const pct = Math.min(100, Math.round((cur / dur) * 100));
                      const updated = saveVideoProgressRecord({
                        storageKey,
                        sectionId,
                        sectionTitle,
                        sectionAccent: accent,
                        skillSlug,
                        skillName,
                        watchedSeconds: cur,
                        durationSeconds: dur,
                        lastPosition: cur,
                        percent: pct,
                      });
                      setProgress(updated);
                    }
                  } catch {
                    // ignore
                  }
                }, 1000);
              } else if (state === YT.PlayerState.PAUSED) {
                setYtStatus("paused");
                try {
                  const cur = ev.target.getCurrentTime?.() || 0;
                  const dur = ev.target.getDuration?.() || 0;
                  setLiveTime(cur);
                  if (dur > 0) {
                    const updated = saveVideoProgressRecord({
                      storageKey,
                      sectionId,
                      sectionTitle,
                      sectionAccent: accent,
                      skillSlug,
                      skillName,
                      watchedSeconds: cur,
                      durationSeconds: dur,
                      lastPosition: cur,
                      percent: Math.min(100, Math.round((cur / dur) * 100)),
                    });
                    setProgress(updated);
                  }
                } catch {
                  // ignore
                }
              } else if (state === YT.PlayerState.ENDED) {
                setYtStatus("ended");
                const dur = Math.round(ev.target.getDuration?.() || 0);
                const updated = saveVideoProgressRecord({
                  storageKey,
                  sectionId,
                  sectionTitle,
                  sectionAccent: accent,
                  skillSlug,
                  skillName,
                  watchedSeconds: dur || progress.watchedSeconds,
                  durationSeconds: dur,
                  lastPosition: dur,
                  percent: 100,
                });
                setProgress(updated);
              }
            },
          },
        };

        player = new YT.Player(hostDiv, config);
      })
      .catch(() => {
        if (!cancelled) setYtStatus("fallback");
      });

    return () => {
      cancelled = true;
      if (pollId) clearInterval(pollId);
      ytPlayerRef.current = null;
      try {
        player?.destroy?.();
      } catch {
        // ignore
      }
    };
  }, [
    playerMode,
    activeVideo?.type,
    activeVideo?.videoId,
    activeVideo?.playlistId,
    storageKey,
    sectionId,
    sectionTitle,
    accent,
    skillSlug,
    skillName,
  ]);

  // Interactive slides playback timer
  useEffect(() => {
    if (!playing || playerMode !== "interactive") return;
    const msPerSlide = Math.round(7000 / speed);
    const stepMs = 100;
    const increment = (stepMs / msPerSlide) * 100;

    const timer = setInterval(() => {
      setSlideProgress((prev) => {
        if (prev + increment >= 100) {
          const nextIdx = slideIdx + 1;
          const pct = Math.min(
            100,
            Math.round((Math.min(nextIdx, slides.length) / slides.length) * 100),
          );
          const updated = saveVideoProgressRecord({
            storageKey,
            sectionId,
            sectionTitle,
            sectionAccent: accent,
            skillSlug,
            skillName,
            watchedSeconds: (progress.watchedSeconds || 0) + 7,
            durationSeconds: slides.length * 7,
            percent: pct,
          });
          setProgress(updated);

          if (slideIdx < slides.length - 1) {
            setSlideIdx(nextIdx);
            return 0;
          }
          setPlaying(false);
          return 100;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [
    playing,
    playerMode,
    speed,
    slideIdx,
    slides.length,
    storageKey,
    sectionId,
    sectionTitle,
    accent,
    skillSlug,
    skillName,
  ]);

  // Optional Voice Narration for Guided Slides
  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    speechActiveRef.current = false;

    if (!playing || !voiceOn || playerMode !== "interactive" || !activeSlide) {
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(
        `${activeSlide.title}. It ${activeSlide.summary}.`,
      );
      utter.rate = Math.min(2, Math.max(0.8, speed));
      speechActiveRef.current = true;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore
    }
    return () => {
      if (speechActiveRef.current && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [playing, voiceOn, playerMode, activeSlide, speed]);

  function handleManualPercent(nextPct) {
    const clamped = Math.max(0, Math.min(100, Math.round(nextPct)));
    const dur = progress.durationSeconds || 0;
    const estWatched = dur > 0 ? Math.round((clamped / 100) * dur) : clamped * 6;
    const totalEps = playlistIds.length || progress.playlistTotal || 0;
    const watchedEps =
      isPlaylist && totalEps > 0
        ? Array.from(
            { length: Math.round((clamped / 100) * totalEps) },
            (_, i) => i,
          )
        : progress.playlistWatchedIndices || [];

    const updated = saveVideoProgressRecord({
      storageKey,
      sectionId,
      sectionTitle,
      sectionAccent: accent,
      skillSlug,
      skillName,
      watchedSeconds: estWatched,
      durationSeconds: dur,
      lastPosition: estWatched,
      playlistWatchedIndices: watchedEps,
      playlistTotal: totalEps,
      percent: clamped,
      forceOverwrite: true,
    });
    setProgress(updated);
    setLiveTime(estWatched);
    if (!isPlaylist && ytPlayerRef.current?.seekTo && dur > 0) {
      try {
        ytPlayerRef.current.seekTo(estWatched, true);
      } catch {
        // ignore
      }
    }
  }

  function togglePlaylistEpisodeWatched(epIdx) {
    const totalEps = Math.max(1, playlistIds.length || progress.playlistTotal || 1);
    const currentSet = new Set(progress.playlistWatchedIndices || []);
    if (currentSet.has(epIdx)) currentSet.delete(epIdx);
    else currentSet.add(epIdx);
    const nextArr = [...currentSet].sort((a, b) => a - b);
    const nextPct = Math.min(100, Math.round((nextArr.length / totalEps) * 100));
    const updated = saveVideoProgressRecord({
      storageKey,
      sectionId,
      sectionTitle,
      sectionAccent: accent,
      skillSlug,
      skillName,
      playlistWatchedIndices: nextArr,
      playlistTotal: totalEps,
      playlistCurrentIndex: activeEpIdx,
      percent: nextPct,
      forceOverwrite: true,
    });
    setProgress(updated);
  }

  function playPlaylistIndex(idx) {
    setActiveEpIdx(idx);
    try {
      if (isSeries) {
        const nextVid = seriesVideos[idx];
        if (nextVid) ytPlayerRef.current?.loadVideoById?.(nextVid.id);
      } else {
        ytPlayerRef.current?.playVideoAt?.(idx);
      }
    } catch {
      // ignore
    }
  }

  function handleSaveCustomUrl(e) {
    e.preventDefault();
    const parsed = parseVideoUrl(urlInput);
    if (!parsed) {
      setUrlErr(
        "Paste a valid YouTube video/playlist link or direct .mp4 URL.",
      );
      return;
    }
    const next = { ...customVideos, [storageKey]: parsed };
    setCustomVideos(next);
    writeJson(CUSTOM_VIDEOS_KEY, next);
    setPlayerMode("video");
    setPlaying(false);
    setShowUrlForm(false);
    setUrlInput("");
    setUrlErr("");
  }

  function handleRemoveCustomUrl() {
    const next = { ...customVideos };
    delete next[storageKey];
    setCustomVideos(next);
    writeJson(CUSTOM_VIDEOS_KEY, next);
    setPlayerMode(defaultVideo ? "video" : "interactive");
  }

  const ytEnglishUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${skillName} full tutorial`,
  )}`;
  const ytHindiUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${skillName} full tutorial in hindi`,
  )}`;

  const totalSlideProgress =
    ((slideIdx + slideProgress / 100) / Math.max(1, slides.length)) * 100;

  const pct = Math.max(0, Math.min(100, Number(progress.percent) || 0));
  const ringR = 50;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc - (pct / 100) * ringCirc;
  const remainingSec =
    progress.durationSeconds > 0
      ? Math.max(0, progress.durationSeconds - (progress.watchedSeconds || 0))
      : 0;
  const watchedEpList = progress.playlistWatchedIndices || [];
  const totalPlaylistEps = playlistIds.length || progress.playlistTotal || 0;

  const statusText =
    pct >= 100
      ? "Completed"
      : ytStatus === "playing" || playing
        ? "Playing · Live tracking"
        : ytStatus === "paused"
          ? "Paused"
          : pct > 0
            ? "In Progress"
            : "Not started yet";

  // Reusable Progress Graph Card (placed on RIGHT for single video, BELOW for playlist!)
  function renderProgressCard(horizontal = false) {
    return (
      <aside
        className={
          horizontal ? "vl-progress-card is-horizontal" : "vl-progress-card"
        }
        aria-label="Video watch progress"
      >
        <div className="vl-prog-ring-col">
          {!horizontal && (
            <div className="vl-prog-head">
              <span className="eyebrow">VIDEO PROGRESS</span>
              <span className={pct >= 100 ? "passed-pill" : "level-pill"}>
                {statusText}
              </span>
            </div>
          )}
          <div className="vl-ring-wrap">
            <svg viewBox="0 0 124 124" aria-hidden="true">
              <circle className="vl-ring-track" cx="62" cy="62" r={ringR} />
              <circle
                className="vl-ring-fill"
                cx="62"
                cy="62"
                r={ringR}
                strokeDasharray={ringCirc}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <div className="vl-ring-center">
              <strong>{pct}%</strong>
              <span>Watched</span>
            </div>
          </div>
        </div>

        <div className="vl-prog-main-col">
          {horizontal && (
            <div className="vl-prog-head">
              <span className="eyebrow">PLAYLIST WATCH PROGRESS</span>
              <span className={pct >= 100 ? "passed-pill" : "level-pill"}>
                {statusText}
              </span>
            </div>
          )}

          <div className="vl-prog-bar-block">
            <div className="dash-row-bar-labels">
              <span>
                {isPlaylist && totalPlaylistEps > 0
                  ? `Playlist completion (${watchedEpList.length} / ${totalPlaylistEps} videos)`
                  : "Video completion"}
              </span>
              <strong>{pct}%</strong>
            </div>
            <div className="dash-bar-track">
              <div className="dash-bar-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div
            className={
              horizontal ? "vl-prog-stats is-grid" : "vl-prog-stats"
            }
          >
            <div className="vl-prog-stat-row">
              <span>
                <Clock size={13} /> Watched
              </span>
              <strong>
                {formatClock(progress.watchedSeconds || liveTime)}
                {!isPlaylist && progress.durationSeconds > 0
                  ? ` / ${formatClock(progress.durationSeconds)}`
                  : isPlaylist && currentEpDur > 0
                    ? ` (Ep ${formatClock(liveTime)}/${formatClock(currentEpDur)})`
                    : ""}
              </strong>
            </div>
            <div className="vl-prog-stat-row">
              <span>{isPlaylist ? "Videos Done" : "Remaining"}</span>
              <strong>
                {isPlaylist
                  ? totalPlaylistEps > 0
                    ? `${watchedEpList.length} / ${totalPlaylistEps}`
                    : `${pct}%`
                  : pct >= 100
                    ? "Done ✓"
                    : progress.durationSeconds > 0
                      ? formatClock(remainingSec)
                      : `${100 - pct}% left`}
              </strong>
            </div>
            <div className="vl-prog-stat-row">
              <span>Dashboard Sync</span>
              <strong className="good">Auto-saved</strong>
            </div>
          </div>

          {!isPlaylist &&
            ytPlayerRef.current &&
            progress.lastPosition > 5 &&
            pct < 98 &&
            ytStatus !== "playing" && (
              <button
                type="button"
                className="secondary vl-full-btn"
                onClick={() => {
                  try {
                    ytPlayerRef.current.seekTo(progress.lastPosition, true);
                    ytPlayerRef.current.playVideo();
                  } catch {
                    // ignore
                  }
                }}
              >
                <Play size={14} /> Resume from{" "}
                {formatClock(progress.lastPosition)}
              </button>
            )}

          <div className="vl-prog-bottom-controls">
            <label className="vl-slider-label">
              <span>Adjust / log progress ({pct}%)</span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={pct}
                onChange={(e) => handleManualPercent(Number(e.target.value))}
              />
            </label>

            <div className="vl-prog-actions">
              <button
                type="button"
                className={
                  pct >= 100 ? "secondary vl-sm-btn" : "primary vl-sm-btn"
                }
                onClick={() => handleManualPercent(100)}
              >
                <CheckCircle2 size={14} />{" "}
                {pct >= 100 ? "100% Completed" : "Mark 100%"}
              </button>
              {pct > 0 && (
                <button
                  type="button"
                  className="secondary vl-sm-btn"
                  onClick={() => handleManualPercent(0)}
                >
                  <RotateCcw size={13} /> Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <section
      className="video-lecture-shell panel"
      data-accent={accent}
      aria-label={`${skillName} Video Lecture`}
    >
      <div className="vl-header">
        <div>
          <span className="eyebrow">
            <span className="dash" />
            {isPlaylist ? "VIDEO PLAYLIST STUDIO" : "VIDEO LECTURE STUDIO"} ·{" "}
            {pct}% WATCHED
          </span>
          <h2>
            {skillName} {isPlaylist ? "Video Playlist" : "Video Lecture"}
          </h2>
        </div>

        <div className="vl-header-actions">
          {activeVideo && !isUnavailable && (
            <button
              type="button"
              className={
                playerMode === "interactive"
                  ? "primary vl-sm-btn"
                  : "secondary vl-sm-btn"
              }
              onClick={() =>
                setPlayerMode((m) => (m === "video" ? "interactive" : "video"))
              }
            >
              {playerMode === "video"
                ? "Switch to Guided Slides"
                : isPlaylist
                  ? "Play Playlist"
                  : "Play Video Lecture"}
            </button>
          )}
          <button
            type="button"
            className="secondary vl-sm-btn"
            onClick={() => {
              setShowUrlForm((v) => !v);
              setUrlErr("");
            }}
          >
            <Link2 size={14} />{" "}
            {savedCustom ? "Change Custom URL" : "Add Custom Video URL"}
          </button>
          {onClose && (
            <button
              type="button"
              className="secondary vl-close-btn"
              aria-label="Close video lecture"
              onClick={onClose}
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {showUrlForm && (
        <form className="vl-url-form" onSubmit={handleSaveCustomUrl}>
          <input
            type="url"
            required
            placeholder="Paste YouTube video / playlist link or .mp4 URL"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              if (urlErr) setUrlErr("");
            }}
          />
          <button type="submit" className="primary vl-sm-btn">
            Embed Video
          </button>
          {savedCustom && (
            <button
              type="button"
              className="secondary vl-sm-btn"
              onClick={handleRemoveCustomUrl}
            >
              <Trash2 size={14} /> Remove
            </button>
          )}
          {urlErr && (
            <small className="try vl-url-err" role="alert">
              {urlErr}
            </small>
          )}
        </form>
      )}

      {isUnavailable && playerMode === "video" ? (
        <div className="vl-unavailable-box">
          <span className="vl-unavail-icon">
            <VideoOff size={28} />
          </span>
          <h3>Video Lecture Not Available</h3>
          <p>{activeVideo.message}</p>
          <div className="actions">
            <button
              type="button"
              className="secondary vl-sm-btn"
              onClick={() => setPlayerMode("interactive")}
            >
              <Play size={14} /> Open Guided Concept Slides
            </button>
            <button
              type="button"
              className="secondary vl-sm-btn"
              onClick={() => setShowUrlForm(true)}
            >
              <Link2 size={14} /> Add Custom Video URL
            </button>
          </div>
        </div>
      ) : (
        <div className="vl-layout">
        {/* Main 16:9 Video / Playlist Player */}
        <div className="vl-player-col">
          {playerMode === "video" && activeVideo ? (
            <div className="vl-stage vl-stage-embed">
              {activeVideo.type === "youtube" ||
              activeVideo.type === "youtube-playlist" ||
              activeVideo.type === "youtube-series" ? (
                ytStatus === "fallback" ? (
                  <iframe
                    title={
                      (isSeries && seriesVideos[activeEpIdx]?.title) ||
                      activeVideo.title ||
                      `${skillName} Video Lecture`
                    }
                    src={
                      isSeries && seriesVideos[activeEpIdx]
                        ? `https://www.youtube.com/embed/${seriesVideos[activeEpIdx].id}?rel=0`
                        : activeVideo.embedUrl
                    }
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div className="vl-yt-host" ref={ytMountRef} />
                )
              ) : (
                <video
                  src={activeVideo.embedUrl}
                  controls
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (!v.duration) return;
                    setLiveTime(v.currentTime);
                    const updated = saveVideoProgressRecord({
                      storageKey,
                      sectionId,
                      sectionTitle,
                      sectionAccent: accent,
                      skillSlug,
                      skillName,
                      watchedSeconds: v.currentTime,
                      durationSeconds: v.duration,
                      lastPosition: v.currentTime,
                      percent: Math.round((v.currentTime / v.duration) * 100),
                    });
                    setProgress(updated);
                  }}
                  onEnded={(e) => {
                    const dur = Math.round(e.currentTarget.duration || 0);
                    const updated = saveVideoProgressRecord({
                      storageKey,
                      sectionId,
                      sectionTitle,
                      sectionAccent: accent,
                      skillSlug,
                      skillName,
                      watchedSeconds: dur,
                      durationSeconds: dur,
                      lastPosition: dur,
                      percent: 100,
                    });
                    setProgress(updated);
                  }}
                />
              )}
            </div>
          ) : (
            <div className="vl-stage">
              <div className="vl-stage-top">
                <span className="vl-chapter-badge">
                  GUIDED LECTURE · SLIDE {slideIdx + 1}/{slides.length}
                </span>
                <span className="vl-live-pill">
                  {playing ? "Playing" : "Paused"} · {speed}x
                </span>
              </div>

              <div className="vl-slide-body">
                <h3>{activeSlide.title}</h3>
                <p>
                  <strong>{activeSlide.title}</strong> {activeSlide.summary}.
                </p>
                {activeSlide.snippet && (
                  <pre className="vl-code-box">
                    <code>{activeSlide.snippet}</code>
                  </pre>
                )}
              </div>

              <div className="vl-controls-wrap">
                <div
                  className="vl-scrubber"
                  role="progressbar"
                  aria-valuenow={Math.round(totalSlideProgress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = Math.max(
                      0,
                      Math.min(1, (e.clientX - rect.left) / rect.width),
                    );
                    const exact = ratio * slides.length;
                    const idx = Math.min(slides.length - 1, Math.floor(exact));
                    setSlideIdx(idx);
                    setSlideProgress((exact % 1) * 100);
                    const updated = saveVideoProgressRecord({
                      storageKey,
                      sectionId,
                      sectionTitle,
                      sectionAccent: accent,
                      skillSlug,
                      skillName,
                      percent: Math.round(ratio * 100),
                    });
                    setProgress(updated);
                  }}
                >
                  <div
                    className="vl-scrubber-fill"
                    style={{ width: `${Math.min(100, totalSlideProgress)}%` }}
                  />
                </div>

                <div className="vl-controls-row">
                  <div className="vl-ctrl-left">
                    <button
                      type="button"
                      className="vl-play-btn"
                      onClick={() => setPlaying((p) => !p)}
                      aria-label={playing ? "Pause lecture" : "Play lecture"}
                    >
                      {playing ? <Pause size={16} /> : <Play size={16} />}
                      <span>{playing ? "Pause" : "Play Lecture"}</span>
                    </button>

                    <button
                      type="button"
                      className="vl-icon-btn"
                      aria-label="Previous slide"
                      disabled={slideIdx === 0}
                      onClick={() => {
                        setSlideProgress(0);
                        setSlideIdx((s) => Math.max(0, s - 1));
                      }}
                    >
                      <SkipBack size={15} />
                    </button>
                    <button
                      type="button"
                      className="vl-icon-btn"
                      aria-label="Next slide"
                      disabled={slideIdx >= slides.length - 1}
                      onClick={() => {
                        setSlideProgress(0);
                        const next = Math.min(slides.length - 1, slideIdx + 1);
                        setSlideIdx(next);
                        const updated = saveVideoProgressRecord({
                          storageKey,
                          sectionId,
                          sectionTitle,
                          sectionAccent: accent,
                          skillSlug,
                          skillName,
                          percent: Math.round(((next + 1) / slides.length) * 100),
                        });
                        setProgress(updated);
                      }}
                    >
                      <SkipForward size={15} />
                    </button>
                  </div>

                  <div className="vl-ctrl-right">
                    <button
                      type="button"
                      className={voiceOn ? "vl-icon-btn is-on" : "vl-icon-btn"}
                      title={
                        voiceOn
                          ? "Mute voice narration"
                          : "Turn on voice narration"
                      }
                      onClick={() => setVoiceOn((v) => !v)}
                    >
                      {voiceOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                    </button>
                    <button
                      type="button"
                      className="vl-speed-btn"
                      onClick={() => {
                        const speeds = [1, 1.25, 1.5, 2];
                        setSpeed(
                          speeds[(speeds.indexOf(speed) + 1) % speeds.length],
                        );
                      }}
                    >
                      {speed}x
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Direct YouTube Links */}
          <div className="vl-external-bar">
            <span>
              {activeVideo?.watchUrl
                ? isPlaylist
                  ? "Browse playlist videos on the right or open directly on YouTube:"
                  : "Watch inside EduPath or open directly on YouTube:"
                : `Search full YouTube lectures for ${skillName}:`}
            </span>
            <div className="vl-ext-links">
              {activeVideo?.watchUrl && (
                <a
                  className="secondary vl-sm-btn"
                  href={activeVideo.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayCircle size={14} />{" "}
                  {isPlaylist ? "Open Playlist" : "Watch on YouTube"}{" "}
                  <ExternalLink size={12} />
                </a>
              )}
              <a
                className="secondary vl-sm-btn"
                href={ytHindiUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PlayCircle size={14} /> Hindi <ExternalLink size={12} />
              </a>
              <a
                className="secondary vl-sm-btn"
                href={ytEnglishUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PlayCircle size={14} /> English <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Playlist Panel (for Playlists) OR Watch Progress Graph (for Single Videos) */}
        {isPlaylist && playerMode === "video" ? (
          <aside className="vl-yt-playlist-panel" aria-label="YouTube playlist">
            <div className="vl-yt-pl-head">
              <div>
                <span className="eyebrow">
                  <ListVideo size={13} /> PLAYLIST
                </span>
                <strong>
                  {isMultiPlaylist && activeVideo?.label
                    ? `${skillName} · ${activeVideo.label}`
                    : `${skillName} Course Series`}
                </strong>
              </div>
              <span className="level-pill">
                {(isSeries ? seriesVideos.length : playlistIds.length) > 0
                  ? `${activeEpIdx + 1} / ${isSeries ? seriesVideos.length : playlistIds.length}`
                  : "YouTube Series"}
              </span>
            </div>

            {isMultiPlaylist && multiPlaylists.length > 1 && (
              <div
                className="vl-yt-pl-nav"
                role="tablist"
                aria-label="Choose course playlist"
              >
                {multiPlaylists.map((pl, idx) => (
                  <button
                    key={pl.playlistId}
                    type="button"
                    role="tab"
                    aria-selected={idx === activePlaylistTab}
                    className={
                      idx === activePlaylistTab
                        ? "primary vl-sm-btn"
                        : "secondary vl-sm-btn"
                    }
                    onClick={() => {
                      setActivePlaylistTab(idx);
                      setActiveEpIdx(0);
                      setPlaylistIds([]);
                      setYtStatus("idle");
                    }}
                  >
                    <ListVideo size={13} /> {pl.label}
                  </button>
                ))}
              </div>
            )}

            {(isSeries ? seriesVideos.length : playlistIds.length) > 0 && (
              <div className="vl-yt-pl-nav">
                <button
                  type="button"
                  className="secondary vl-sm-btn"
                  disabled={activeEpIdx <= 0}
                  onClick={() => playPlaylistIndex(Math.max(0, activeEpIdx - 1))}
                >
                  <SkipBack size={13} /> Prev Video
                </button>
                <button
                  type="button"
                  className="secondary vl-sm-btn"
                  disabled={
                    activeEpIdx >=
                    (isSeries ? seriesVideos.length : playlistIds.length) - 1
                  }
                  onClick={() =>
                    playPlaylistIndex(
                      Math.min(
                        (isSeries ? seriesVideos.length : playlistIds.length) -
                          1,
                        activeEpIdx + 1,
                      ),
                    )
                  }
                >
                  Next Video <SkipForward size={13} />
                </button>
              </div>
            )}

            <div className="vl-yt-pl-scroll">
              {(isSeries ? seriesVideos : playlistIds).length > 0 ? (
                (isSeries
                  ? seriesVideos
                  : playlistIds.map((vid, idx) => ({
                      id: vid,
                      dur: "",
                      title: `${skillName} — Lecture ${idx + 1}`,
                    }))
                ).map((item, idx) => {
                  const isCurrent = idx === activeEpIdx;
                  const isDone = watchedEpList.includes(idx);
                  return (
                    <div
                      key={`${item.id}-${idx}`}
                      className={
                        isCurrent ? "vl-yt-pl-item is-active" : "vl-yt-pl-item"
                      }
                    >
                      <button
                        type="button"
                        className="vl-yt-pl-btn"
                        onClick={() => playPlaylistIndex(idx)}
                      >
                        <span className="vl-pl-index">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <img
                          className="vl-pl-thumb"
                          src={`https://i.ytimg.com/vi/${item.id}/default.jpg`}
                          alt=""
                          loading="lazy"
                        />
                        <div className="vl-pl-meta">
                          <strong>{item.title}</strong>
                          <small>
                            {item.dur ? `${item.dur} · ` : ""}
                            {isCurrent
                              ? ytStatus === "playing"
                                ? "Playing now"
                                : "Selected"
                              : isDone
                                ? "Watched ✓"
                                : "Click to play"}
                          </small>
                        </div>
                      </button>
                      <button
                        type="button"
                        className={
                          isDone ? "vl-watch-toggle is-done" : "vl-watch-toggle"
                        }
                        title={isDone ? "Watched" : "Mark watched"}
                        aria-label={`Toggle ${item.title} watched`}
                        onClick={() => togglePlaylistEpisodeWatched(idx)}
                      >
                        <CheckCircle2 size={15} />
                      </button>
                    </div>
                  );
                })
              ) : (
                <div className="vl-yt-pl-empty">
                  <ListVideo size={22} className="accent" />
                  <p>
                    <strong>{skillName} YouTube Playlist</strong> is loaded in
                    the player. Press Play or use the playlist menu icon inside
                    the video player to jump between lectures.
                  </p>
                  <a
                    className="secondary vl-sm-btn"
                    href={activeVideo.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Full Playlist on YouTube <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>
          </aside>
        ) : (
          renderProgressCard(false)
        )}
      </div>
      )}

      {/* FOR PLAYLISTS: Full-Width Video Progress Graph sits cleanly BELOW the player & playlist! */}
      {!isUnavailable && isPlaylist && playerMode === "video" && renderProgressCard(true)}
    </section>
  );
}
