# Memento

> Every memory deserves a place.

Memento is a **private personal digital memory archive**. It is not a generic photo drive:
memories are organized around the people, relationships, and chapters of your life.

- **Family** — categories for relatives and occasions (Mama, Papa, Nanay, Tita, Ates, Kuya, Family gatherings…)
- **Friends** — friend circles and life stages (Childhood Friends, OG Friends, SHS Friends, College Friends, Work Friends…)
- **Me** — a personal timeline of chapters (Childhood, Elementary, Junior High, Senior High, College, Adult Life, Present…)

One photo can be tagged to several categories **without uploading it twice**.

## Tech stack

| Part | Choice |
| --- | --- |
| Frontend | React 19 + Vite 8, JavaScript |
| Routing | React Router |
| Styling | Tailwind CSS v4 (via the official Vite plugin — no `tailwind.config.js`) |
| Auth, database, photo storage | Supabase (Auth, Postgres + Row Level Security, private Storage bucket) |
| Version control | Git + GitHub |
| Hosting target | Cloudflare Pages (see [Deployment](#deployment)) |
| Package manager | npm |

There is **no separate backend server**. The browser talks directly to Supabase, and
**Row Level Security (RLS)** in the database is what keeps each user's data private.
Cloudflare R2 is intentionally *not* used for the MVP — Supabase Storage keeps us on one service.

## Prerequisites

- **Node.js 22 LTS** (Vite 8 needs Node 20.19+ or 22.12+) — check with `node -v`
- **Git** and a **GitHub** account
- A free **Supabase** account → <https://supabase.com>

## Setup (first time)

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env          # Windows PowerShell: Copy-Item .env.example .env

# 3. Open .env and paste your Supabase URL + anon key (see next section)

# 4. Start the app
npm run dev
```

Open the address Vite prints (usually <http://localhost:5173>).

If you skip step 2–3 the app shows a **setup screen** instead of crashing. That's expected.

### Connect your Supabase project (without sharing secrets)

Each teammate can use the team's shared dev project **or** their own free project.

1. In the Supabase dashboard open **Project Settings → API**.
2. Copy the **Project URL** into `VITE_SUPABASE_URL` in your local `.env`.
3. Copy the **anon / public** key into `VITE_SUPABASE_ANON_KEY`.
4. **Never** copy the `service_role` key into this project, and never paste keys into chat,
   issues, screenshots, or commits. Share keys privately (e.g. a password manager), not in Git.
5. Set up the database and bucket: follow [`supabase/README.md`](supabase/README.md)
   and [`docs/STORAGE_SETUP.md`](docs/STORAGE_SETUP.md).
6. Restart `npm run dev` after editing `.env` (Vite only reads it at startup).

### Environment variables

| Variable | Meaning |
| --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | The public anon key (safe for the browser *only because RLS is on*) |
| `VITE_SUPABASE_BUCKET` | Private bucket name, default `memories` |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check code for problems with ESLint |

## MVP scope

**Goal:** a visitor can register, log in, and log out; every user gets a private archive; they can create
categories in Family / Friends / Me; upload photos to private storage with a caption and date; tag one photo
to several categories without duplicating the file; browse a category's gallery organized by date; and
**never** see another user's memories.

| Status | Item |
| --- | --- |
| ✅ Implemented (needs real-project testing) | Register / log in / log out, protected routes, setup screen when `.env` is missing |
| ✅ Implemented (needs real-project testing) | Three sections, create categories, category pages, upload form, month-grouped gallery, signed URLs |
| ✅ Written, **not yet run** on a real Supabase project | SQL tables, indexes, RLS policies, private bucket + Storage policies |
| 🟡 Placeholder / basic | Visual design (temporary tokens), dashboard, text wordmark instead of a logo |
| ⏭ Deferred (extension points exist) | Edit/delete memories and categories, cover photos (column exists), `story` and `location` inputs (columns exist) |
| ⏭ Phase 2 | Timelines, richer stories, Random Memory, This Day in the Past, search/filters, custom albums |
| ⏭ Phase 3 | Invitations, shared albums, viewer/contributor roles, collaborative uploads, sharing permissions |
| ⏭ Phase 4 | Backups/restore, export, account deletion, monitoring, launch prep, payments |
| ⏭ Later ideas | Video, voice recordings, future letters, memory map, shared family space, mobile app |

## Team and suggested ownership

Ownership is a **guide to reduce merge conflicts, not a wall** — anyone can help anywhere. Tell the owner and open a pull request.

| Who | Role | Mostly works in |
| --- | --- | --- |
| **Ben** | UI/UX design + styling | `src/styles/`, `src/assets/`, `public/`, `src/layouts/Wordmark.jsx`, Tailwind classes in components |
| **Juhnlie** | Frontend lead | `src/pages/`, `src/components/`, `src/layouts/`, `src/features/*/*.jsx`, `src/app/`, `src/hooks/` |
| **Nataniel** | Backend + database | `supabase/migrations/`, `src/services/authService.js`, `categoryService.js`, `mediaService.js`, RLS review |
| **Lynze** | Storage, testing, deployment | `src/services/storageService.js`, `src/features/memories/uploadMemory.js`, `docs/STORAGE_SETUP.md`, `docs/QA_CHECKLIST.md`, deployment |

## Folder structure

```text
memento/
├── public/                  Static files served as-is (favicon)
├── src/
│   ├── main.jsx             App entry point
│   ├── app/                 App.jsx: router + providers + route table
│   ├── assets/              Images imported by components (logo, illustrations)
│   ├── components/          Small reusable UI pieces (Button, TextField, EmptyState…)
│   ├── features/            Code grouped by topic; each folder holds one feature
│   │   ├── auth/            Auth context/provider, login+register form, route guards
│   │   ├── categories/      Create-category form, category grid
│   │   └── memories/        Upload form + flow, gallery, photo card
│   ├── hooks/               Reusable React hooks (useAuth, useCategories…)
│   ├── layouts/             Page frames: AppLayout (signed in), AuthLayout (logged out)
│   ├── lib/                 supabaseClient.js — the one place the client is created
│   ├── pages/               One file per route (thin: they assemble components)
│   ├── services/            ALL Supabase calls (auth, categories, media, storage)
│   ├── styles/              theme.css (temporary design tokens) + index.css
│   └── utils/               Plain helper functions (sections config, dates, file checks)
├── supabase/
│   ├── migrations/          SQL: tables, RLS policies, private bucket
│   └── README.md            How to run the SQL + what to review
├── docs/
│   ├── STORAGE_SETUP.md     Private bucket + signed URL guide
│   └── QA_CHECKLIST.md      Manual test checklist (incl. two-account test)
├── .env.example             Placeholder variable names only
├── index.html
├── vite.config.js
└── package.json
```

**Why `features/` and `services/` both exist:** `services/` talks to Supabase (no React).
`features/` holds the React pieces for one topic. Components never call Supabase directly —
they call hooks/services — which makes it clear who owns what and keeps queries easy to review.

**Rule of thumb for where new code goes:**
a new screen → `pages/` · a reusable button/card → `components/` ·
something only one feature uses → `features/<name>/` ·
a database or storage call → `services/` · a table or policy change → a *new* file in `supabase/migrations/`.

## Security rules for everyone

- Never commit `.env`. Never put the `service_role` key, a database password, or any private key in code, docs, or screenshots.
- Never make the `memories` bucket public. Photos are shown with short-lived signed URLs only.
- Store the file **path** in `media.file_path`, never a URL.
- Every user-owned table has RLS. Any new table needs RLS **in the same migration** that creates it.
- Don't edit an old migration after teammates have run it; add a new one.
- The RLS policies are written but **not proven**. Don't call this production-ready until `docs/QA_CHECKLIST.md` passes.

## Deployment

Target: **Cloudflare Pages** (Lynze owns this).

1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the GitHub repo.
2. Build command: `npm run build` · Build output directory: `dist` · Node version: set `NODE_VERSION=22`.
3. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SUPABASE_BUCKET` as environment variables (anon key only).
4. In Supabase → Authentication → URL Configuration, add the deployed site URL as the Site URL / redirect URL.
5. Pages serves `index.html` for unknown paths when there is no `404.html`, so React Router links like `/section/family` work on refresh. Verify this after the first deploy.

Vercel would work too (build `npm run build`, output `dist`), but **configure only one** host.

## Working with Git

```bash
git checkout -b feature/short-description   # never work directly on main
git add .
git commit -m "Add category form validation"
git push -u origin feature/short-description
# then open a Pull Request on GitHub
```
