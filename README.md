# EduPath

EduPath is an open-access learning workspace with courses, video lectures, official study note PDFs, practice quizzes, a typing studio, a personal notebook, and verifiable certificates. Anyone can open and use every feature directly with no login, sign-up, or personal details required.

## How storage works

- **No login required**: Every page, course, PDF, quiz, typing test, notebook, and certificate works immediately out of the box.
- **Automatic browser workspace**: When connected to the EduPath backend (Node SQLite, Cloudflare Workers Durable Object, or Vercel PostgreSQL), each browser automatically receives an anonymous visitor cookie to isolate its notebook, progress, and database-verified QR certificates.
- **Offline / local mode**: If no backend database is configured (such as a static deployment or Vercel without PostgreSQL), EduPath seamlessly runs in local browser mode using `localStorage`, `IndexedDB` (for notebook notes & file attachments), and client-side QR generation.
- **Optional certificate name**: Learners never have to provide any personal information. They can optionally set a display name in Settings or right when generating a certificate; otherwise certificates default to `EduPath Learner`.

## Run locally

Use Node.js 22.13 or a later 22.x release with npm.

```sh
npm ci
npm run dev
```

For the production Node server:

```sh
npm run build
npm start
```

The default port is `3000`.

| Variable | Node server setting |
| --- | --- |
| PORT | Listening port |
| HOST | Listening address, defaults to 0.0.0.0 |
| EDUPATH_DB | SQLite path, defaults to EduPath/backend/data/learning.sqlite |
| EDUPATH_ORIGIN | Public origin for form checks and certificate QR codes |
| EDUPATH_HTTPS | Set to 1 behind an HTTPS reverse proxy for secure cookies |

## Deploy to Vercel

1. Import the repository in Vercel with **Root Directory** set to `./`.
2. Deploy right away — the entire app, courses, and PDFs work immediately even without a database.
3. Optional: connect a PostgreSQL database (such as Neon Postgres) under **Storage** and redeploy if you want server-side notebook sync and cross-device certificate verification via `/verify/:code`.

## Tests

```sh
npm test
```

Set `EDUPATH_TEST_DATABASE_URL` to a disposable PostgreSQL database to run the same suite against PostgreSQL.

## Cloudflare Workers

Run `npm run dev:cloudflare` for a local preview or `npm run deploy -- --dry-run` to check the package.
