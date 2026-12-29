# EduPath

EduPath opens on a dark home page. The course library groups 209 topics into 16 curriculum sections. Choosing a topic opens a reading page reserved for future content. The original 15 courses are still available through their existing lesson links, practice questions and online tests. Learners can read and practise as guests. An account keeps a notebook available across devices and supplies the name for certificates.

## Run locally

Use Node.js 22.13 or newer with npm.

```sh
npm ci
npm run dev
```

Open the address Vite prints. The development server includes the SQLite API. For the production build, run:

```sh
npm run build
npm start
```

The production server serves both the site and the API on port 3000. The build copies study PDFs from `assets/` into `EduPath/frontend/dist/notes-pdf/`. If you host the frontend separately, publish the entire `EduPath/frontend/dist/` directory at the site root so links under `/notes-pdf/` work.

Opening the repository's index.html directly also opens the home page. In that preview, readings and quizzes work offline, progress is stored in the browser, and IndexedDB keeps notes and attachments. Online exams, accounts and the public certificate registry use the server.

## Publish with persistent storage

Run the production command as a long-running Node service behind HTTPS. Mount a persistent volume for the database. The service creates the database on its first API request. These environment variables configure the deployment:

| Variable | Setting |
| --- | --- |
| PORT | Listening port (default 3000) |
| HOST | Listening address (default 0.0.0.0) |
| EDUPATH_DB | Full SQLite file path on a writable, persistent volume. Defaults to EduPath/backend/data/learning.sqlite |
| EDUPATH_ORIGIN | Public site origin, for example https://learn.example.org. This sets the address encoded in certificate QR codes |
| EDUPATH_HTTPS | Set to 1 behind an HTTPS reverse proxy to mark session cookies Secure |

Preserve the database across builds and restarts. Back it up using the SQLite backup command against the live database, or stop the service before copying the database directory. The database includes notes, attachment bytes, password hashes, progress, exam attempts and issued certificates. Guest work is linked to the browser session. Register or sign in on that browser to keep access from other devices. Offline file-preview storage belongs to its own browser origin.

## Exams and certificates

Each course has three objective questions and a practical worksheet. The server grades both parts and stores the result. A learner passes with at least two correct objective answers and every practical blank correct. Guests may take the test and sign in afterwards to claim it. A named certificate has a unique registration number, issue date, course, and QR code pointing to its public verification page. The print view supports saving a PDF. The public registry returns certificate fields for the supplied number.

## Deploy the frontend to Vercel

Set the Vercel project's Root Directory to the repository root (`./`) so the build can read the shared `assets/` folder. The root `vercel.json` runs `npm run build` and publishes `EduPath/frontend/dist`. Course links load the React app on refresh, and Vercel serves `/notes-pdf/` files directly. This frontend deployment does not run the SQLite API.

To check a deployment, open `/courses/section/programming-languages/python`, refresh the page and select **Open study notes (PDF)**. The direct PDF link is `/notes-pdf/EduPath_Programming_and_Development/EduPath_03_Python.pdf`.

## Deploy to Cloudflare Workers

From the repository root, install dependencies with `npm ci` and run the following commands.

```sh
npx wrangler login
npm run deploy
```

Approve Wrangler in the browser. The deploy command builds the frontend and study PDFs, deploys the API and creates the SQLite-backed Durable Object on the first deployment. Wrangler prints the public Workers URL. The Worker name is `edupath-learning` in `wrangler.jsonc`. Keep the same Worker and database binding on subsequent deployments to keep using the same records.

- Run `npm run dev:cloudflare` for a local preview with separate local data.
- Run `npm run deploy -- --dry-run` to check the package without publishing it.
- The Cloudflare database starts empty. Deployment excludes the local Node database, including existing accounts and notes.
- Cloudflare uses email and password sign-in. The Node demo's simulated Google login and password reset are disabled on Cloudflare because they do not verify ownership of the email address.
