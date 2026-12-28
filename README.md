# ETHAN FORM
GitHub-ready backend/API source for https://form.ethandigitals.org.

Stack: Vercel Node.js Functions + PostgreSQL (Neon-compatible).

Includes creator register/login/logout, form create/update/publish/archive, public form lookup and submission (no respondent account or email verification), owner-only response listing, and a PostgreSQL schema.

## Deploy
1. Set Vercel project root to repository root; framework Other; build command blank; output directory `.`.
2. Set `DATABASE_URL` to the Neon PostgreSQL connection string (keep secret). Optional `DATABASE_SSL=true`.
3. Run `database/schema.sql` once in Neon SQL Editor.
4. Deploy and test registration, form publishing and respondent submission.

API routes: `/api/auth`, `/api/forms`, `/api/public?slug=...`, `/api/submit`, `/api/submissions?form=...`.

This backend source package does not include the original full visual builder UI. End-to-end and security testing are required before production use.