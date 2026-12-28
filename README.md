# ETHAN FORM — application source

GitHub-ready starter for ETHAN FORM.

**Live domain:** https://form.ethandigitals.org  
**Stack:** Vercel Serverless Functions, Node.js, PostgreSQL / Neon.

## Included
- Creator registration, login and logout
- Form CRUD and draft/published status
- Public form definition and public submission endpoints
- Required-field validation and basic per-IP submission rate limiting
- Owner-only response retrieval endpoint
- PostgreSQL schema

## Deploy
1. Create a GitHub repository named `ethan-form`.
2. Extract this ZIP and upload the files/folders inside it to the repository root. Do not upload the ZIP itself.
3. Import the repository into Vercel. Framework: Other; build command blank; output directory `.`.
4. Add Vercel environment variable `DATABASE_URL` with your Neon PostgreSQL connection string. Optionally set `DATABASE_SSL=true`.
5. Run `database/schema.sql` once in the Neon SQL editor.
6. Deploy, then test creator registration/login, form creation, publish, public response submission and response retrieval.

## Environment
- `DATABASE_URL` — private PostgreSQL connection string.
- `DATABASE_SSL` — defaults to SSL enabled. Set `false` only for a trusted local database.

Never commit `.env`, passwords, database URLs or private keys.

## API
- `GET/POST /api/auth`
- `GET/POST/PATCH/DELETE /api/forms`
- `GET /api/public?slug=FORM_SLUG`
- `POST /api/submit`
- `GET /api/submissions?form=FORM_ID`

Respondents do not need accounts, login or email verification.

## Scope note
This is a clean, GitHub-ready backend source reconstruction of the Ethan Form application, prepared as a separate source package. It includes the API and database layer. The full visual form-builder interface from the live deployment is not reproduced in this package; connect a frontend to these endpoints or ask for the UI source to be added. Before real production use, perform end-to-end and security testing.
