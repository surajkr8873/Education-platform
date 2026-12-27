# EduPath

EduPath is a responsive, browser-local learning platform built with React 18, Vite, React Router, Tailwind CSS, Lucide, Recharts, and Monaco Editor. The app includes local artwork, Inter fonts, and 48 original lesson walkthroughs at two resolutions.

## Open the built frontend

The repository root contains a ready-to-open `index.html` and the matching `edupath-app/` assets. This build uses hash navigation for local files and simple static servers. Running `npm run build` refreshes both the root preview and the regular Vite distribution. The development server uses standard URL paths. Each browser origin has its own local workspace.

## Run locally

Use Node.js 22 and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The default route opens the student dashboard. The public website starts at `/home`.

```sh
npm run build
npm run preview
```

Deploy the generated `EduPath/frontend/dist` directory to static hosting. Configure a fallback to `index.html` for client-side routes.

## Workspace guide

| Area | Entry points |
| --- | --- |
| Public | `/home`, `/all-courses`, `/programs`, `/pricing`, `/about`, `/contact`, `/help`, `/privacy`, `/terms` |
| Accounts | `/register`, `/login`, `/google`, `/verify-email`, `/forgot-password`, `/reset-password`, `/onboarding` |
| Study | `/`, `/courses`, `/courses/1`, `/learning`, `/classroom/1`, `/roadmaps`, `/live` |
| Practice | `/coding`, `/assistant`, `/notes`, `/exams`, `/assignments`, `/projects`, `/planner` |
| Personal | `/community`, `/analytics`, `/certificates`, `/verify`, `/career`, `/settings`, `/billing` |
| Management | `/instructor`, `/admin` |

Use Ctrl+K or Cmd+K to search pages and courses. Sidebar groups collapse independently. The appearance control and Settings support light and dark themes. Dialogs support Escape and keyboard focus containment.

## Demo workflows

- Enroll in a course, open its classroom, and complete lessons. Completion updates My Learning and unlocks a sample certificate.
- Create notes, save lesson bookmarks, submit practice quizzes, track project stages, schedule study tasks, and record local conversations.
- Use Monaco to edit Python, JavaScript, C++, Java, or HTML/CSS. Run and Submit calculate reference outputs for the selected challenge. They simulate execution. Submitted source code is never executed.
- Instructor and admin records share browser storage. Published courses, quizzes, assignments, and scheduled workshops appear in student tools. Contact submissions appear in admin tickets. Reports appear in moderation. Demo checkout generates invoices and payment history.
- Verification uses the displayed demo code 123456. Authentication is an interface simulation. Passwords are never persisted. Role workspaces are accessible for evaluation.
- AI replies use local templates. Voice dictation depends on browser speech-recognition support and microphone permission. Reference attachments and assignment uploads retain filenames. PDF previews read user-selected local files.
- The 12 sample courses include 48 chapter-specific, silent slide videos, worked examples, practice tasks, and downloadable worksheets. Select 720p or 480p in the classroom. Custom lessons use the introductory learning-cycle clip. Course hours represent estimated study and project time. Live rooms, attendance, reminders, testimonials, statistics, listings, payments, and certificates use demo data. The activity chart begins with sample history and records subsequent lesson playback and completions. In-app reminders respect the notification switches in Settings.

## Code organization

- `src/pages` contains dashboards, course pages, account flows, and public pages.
- `src/features` contains the classroom-adjacent tools, practice editor, and student workflows.
- `src/layouts` and `src/components` contain the navigation shell, dialogs, cards, and shared controls.
- `src/data` contains the initial catalog and navigation model.
- `src/hooks` connects pages to the local repository and managed course catalog.
- `src/services/store.js` is the browser persistence boundary for a future API adapter. Keys use the `edupath:` prefix.
- `src/styles` contains responsive layout, theme tokens, and Tailwind utilities.
- `public` contains locally served learning media. The sibling `backend` directory is reserved for future services.

Clear this site's browser data to restore the sample workspace. A production integration would provide server-side authentication, authorization, media storage, grading, payments, messaging, and AI inference through a separate backend.
