# Tutorly

A voice AI tutor SaaS. Create a tutor for any subject, talk to it out loud, ask questions about your own notes, and get a summary after every session.

Users sign up, pick a plan and get a monthly allowance of voice minutes. The free plan has a small limit, and Pro raises it. Billing is handled with Stripe.

**Status:** in development. Planned release mid-December 2026.

- [x] Auth (sign up, email confirmation, sign in, password reset, protected routes)
- [ ] Create and browse tutors
- [ ] Voice sessions with Vapi
- [ ] Questions answered from your own notes (RAG with pgvector)
- [ ] AI session summaries
- [ ] Stripe subscriptions (Free and Pro) with monthly voice minute limits
- [ ] Usage tracking per user
- [ ] Tests and CI
- [ ] Live demo

## Tech
Next.js 16, TypeScript, Supabase (Auth, Postgres, RLS, Storage, pgvector), Vapi, Stripe, Tailwind, shadcn/ui
