# Syrians in Germany – Connect

A respectful community connection/matchmaking platform built with Next.js (App Router), Clerk authentication, and Supabase Postgres with RLS.

## Architecture overview
- **Next.js App Router** for server-first rendering and routing.
- **Clerk** handles email/password authentication + email verification.
- **Supabase Postgres** stores profiles, contact requests, blocks, reports, and admin users with RLS on every table.
- **Contact requests** replace direct chat; Telegram usernames are only shown after acceptance.
- **Admin moderation** lets admins review reports and disable profiles.

## Features (MVP)
- Sign up, sign in, sign out (Clerk)
- Profile creation/edit with 18+ enforcement
- Browse/search profiles with filters (city/state/age range)
- Contact requests (send/accept/reject)
- Block + report users
- Admin moderation (view reports + disable profiles)
- Community Guidelines + Terms/Privacy/Impressum placeholders

## Environment variables
Create a `.env.local` file and add:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/profiles
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/profile

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Supabase setup
1. Create a Supabase project.
2. Open the SQL editor and run `db/migrations/001_init.sql`.
3. Add your admin user IDs to the `admin_users` table.

## Development
```bash
npm install
npm run dev
```

## Deployment (Vercel)
1. Push the repository to GitHub.
2. Create a new Vercel project and import the repo.
3. Add the environment variables listed above.
4. Deploy.
5. In Clerk, set the production frontend URL to your Vercel domain.

## Notes
- Ensure RLS stays enabled for all tables.
- Update Terms/Privacy/Impressum pages with legal text.
