# Neurolearn AI - Phase 2 Task List

- [x] Configure `@supabase/supabase-js` v2.39.0 (compatibility with Node 16).
- [x] Create database schema migration (`init_schema.sql`):
  - [x] Profiles table
  - [x] Subjects/Topics/Questions tables
  - [x] Student Answers/Weak Topics
  - [x] Learning Resources & Chat History
  - [x] RLS policies and `pgvector` extension
- [x] Create `.env.local` for Supabase credentials (placeholder keys).
- [x] Create `src/lib/supabaseClient.js` logic wrapper.
- [x] Refactor UI authentication components (`Login.jsx`, `Register.jsx`) to use `supabase.auth`.
- [/] Apply migrations to remote database (Awaiting DB password).
- [ ] Connect backend queries to Dashboard and Assessment pages.
