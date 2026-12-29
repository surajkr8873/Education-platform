# EduPath

EduPath requires a server session to open the learning workspace, courses, PDFs, quizzes, notebook, attachments and certificate verification. A saved course link opens after login. Accounts require a name, phone, email and password. Learners can log in with either their email or phone and the password.

## Deploy to Vercel

1. Import the repository in Vercel or use its existing project. Set **Root Directory** to the repository root (`./`). Remove any old dashboard overrides for Build Command and Output Directory. The root `vercel.json` runs `npm run build:vercel` and serves `EduPath/frontend/dist-vercel`.
2. Under **Storage**, connect [Neon Postgres](https://neon.com/docs/guides/vercel-managed-integration) with password credentials. Keep the default environment variable names. Alternatively set **DATABASE_URL** to the pooled connection string for an existing PostgreSQL database. The function also accepts **POSTGRES_URL**. Use server-side variables only. Enable the connection for Production and use a separate test database or branch for Preview.
3. Deploy or redeploy after connecting the database. The first database request creates the `edupath` schema and tables automatically. Use a role with schema creation permissions. Keep the same database connection for later deployments.

The [Vercel Function](api/edupath.mjs) handles API requests and authenticated downloads. The public output contains the login shell, shared dependencies, styles and artwork. Publishing the full `dist` folder, the repository, or study assets on another static host would expose course files. Keep the source repository private if the materials are private. Retire previously published guest sites and old public asset links separately.

Local SQLite and Cloudflare data stay in their respective databases. They do not automatically transfer to PostgreSQL. No credentials or local database files belong in Git.

### Deployment check

Open `/courses/section/programming-languages/python` in a private window. Create an account, open the PDF and refresh. Sign out, then log in with the phone number and the same password. To see registrations, use the database SQL editor.

```sql
SELECT id, name, email, phone FROM edupath.users;
```

## Run locally

Use Node.js 22.13 or a later 22.x release with npm.

```sh
npm ci
npm run dev
```

Open the address Vite prints. The dev and preview servers use SQLite. Opening an HTML file directly cannot authenticate. For the production Node server run `npm run build` then `npm start`. The default port is 3000.

| Variable | Node server setting |
| --- | --- |
| PORT | Listening port |
| HOST | Listening address, defaults to 0.0.0.0 |
| EDUPATH_DB | SQLite path, defaults to EduPath/backend/data/learning.sqlite |
| EDUPATH_ORIGIN | Public origin for form checks and certificate QR codes |
| EDUPATH_HTTPS | Set to 1 behind an HTTPS reverse proxy for secure cookies |

Use HTTPS in production and keep SQLite on a persistent volume. Back up the database before upgrading. On the first upgrade, existing sessions are invalidated. Password accounts keep their details, notes, progress and certificates. If two legacy accounts share a phone number, use email login and update the number in Settings.

## Account behavior

- Indian numbers support 10 digits with or without +91. Include a country code with + for international numbers.
- Passwords use salted scrypt hashes. New passwords require 8–256 characters. Email and phone serve as login identifiers. The app does not verify ownership via email or SMS. The simulated Google login and demo password recovery have been removed.
- **Keep me logged in** defaults to 180 days on this browser. Uncheck it for a browser session with a 24-hour server limit. Sign out on shared devices. Changing a password signs out other sessions.
- The API stores accounts, sessions, notes, files, lesson progress and issued certificates. Browser preferences and practice history are scoped to the signed-in account. Legacy unassigned browser data is not automatically claimed.
- Run `npm test` for isolated SQLite checks. Set `EDUPATH_TEST_DATABASE_URL` to a disposable PostgreSQL database to run the same tests there.

## Cloudflare Workers

Run `npm run dev:cloudflare` for a local preview or `npm run deploy -- --dry-run` to check the package. With an authorized Wrangler login, `npm run deploy` publishes the Worker and its SQLite-backed Durable Object. Keep the same Worker and database binding to retain accounts.
