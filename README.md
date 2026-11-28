# Isuzu Motors — East African Vehicle Marketplace

Mobile-first vehicle marketplace and brokerage platform for East Africa, operated from Kenya.

## Stack
- Next.js 16 App Router + TypeScript
- Supabase Postgres, Auth and Storage
- Vercel hosting

## Local setup
1. Install Node.js 22 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Isuzu Supabase project URL and publishable key.
5. Run `npm run dev`.

## Environment
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Only the publishable key belongs in the browser. Never commit a Supabase secret/service-role key.

## Backend
This project uses its own Supabase project, separate from Swan Tickets. RLS is enabled on every application table. Public visitors can read published vehicles and submit enquiries or sourcing requests; only provisioned admins can manage inventory and view leads.

## First admin
Create the first user in Supabase Authentication, then insert that user's UUID into `public.admin_users` using the SQL Editor. Do not grant admin access through user-editable metadata or public sign-up.

## Current build
Public home, inventory list/detail, vehicle sourcing form, contact form and protected admin overview are included. Inventory CRUD, media management, lead management and final business contact details are the next build tasks.