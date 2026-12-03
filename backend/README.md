# Backend

There is no backend process to run yet. The app is a frontend in demo mode, so no Python or Java code was added (a placeholder would only be dead code).

## Before a public launch
Paid content and payment approval must be enforced on a server. Recommended: Supabase (Auth, Postgres with row-level security, storage for payment proofs).

1. Create tables: students, job_roles, prep_sets, questions, orders, payments, entitlements, bookmarks, progress.
2. Allow reading `questions` answers only when the student has an approved entitlement.
3. Let only admin accounts update `orders.status`.
4. Replace the in-memory logic in `frontend/src/services/` and `frontend/src/context/AppContext.jsx` with Supabase calls. Pages do not need to change.

If you later need a custom API, add it in its own folder (for example `backend/api/`) and run it separately from the frontend.
