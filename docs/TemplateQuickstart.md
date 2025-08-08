# Template Quickstart

This repository can be shared as a GitHub Template so others can spin up their own copy.

## 1) Make this repo a template (one-time)
- GitHub → Repository → Settings → General → Template repository → Enable
- Add topics and description so people discover it

## 2) Consumers: Create your copy
- Click Use this template → Create a new repository
- Clone locally and install deps:
  ```bash
  npm install
  npm run dev
  ```

## 3) Supabase setup
This project uses Supabase for data. Create a free project at supabase.com, then:

- In Supabase Dashboard → SQL Editor, run the SQL from this project’s migrations to create tables and functions
- Or start minimal and only use the public site (read-only) by pointing to your Supabase URL/anon key

Project Supabase client locations to update with your own URL/anon key:
- src/lib/supabase.ts (admin app)
- public-site/src/lib/supabase.ts (public site)

You can find the SQL editor here:
- https://supabase.com/dashboard/project/YOUR_PROJECT_ID/sql/new

## 4) Local apps
- Admin app (this folder): `npm run dev` (Vite on port 8080)
- Public site: `cd public-site && npm install && npm run dev`

## 5) Deploying
- Option A: Use Lovable’s Publish to host the admin app
- Option B: Deploy each app (admin and public-site) to Vercel/Netlify; set the Supabase URL/anon key in code or via your host’s env manager

## 6) Updating the template
- Keep docs up to date
- Tag releases for stable template versions
- Optional: add a GitHub Action to run lint/build checks on PRs

## Notes
- This codebase includes example data models (dresses, rentals, requests, customer_intel). Use only what you need.
- Avoid committing private keys. Only the Supabase anon key (publishable) should be in client code.
