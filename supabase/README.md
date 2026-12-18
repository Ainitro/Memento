# Supabase setup

Owners: **Nataniel** (database + RLS) and **Lynze** (storage). No separate server is needed.

## 1. Create the project

1. <https://supabase.com> → New project. Save the database password in a password manager (not in this repo).
2. **Project Settings → API**: copy the Project URL and the `anon` key into your local `.env`.
   Ignore the `service_role` key — it must never reach the browser or this repo.

## 2. Run the migrations (in order)

Open **SQL Editor → New query**, paste each file's contents, and run them one at a time **in this order**:

| # | File | What it does |
| --- | --- | --- |
| 1 | `migrations/20261219000100_create_mvp_tables.sql` | `profiles`, `media`, `categories`, `media_categories`, indexes, signup trigger |
| 2 | `migrations/20261219000200_enable_rls_policies.sql` | Turns on RLS and adds the "own rows only" policies |
| 3 | `migrations/20261219000300_storage_bucket_and_policies.sql` | Private `memories` bucket + Storage policies |

If you use the Supabase CLI later (`supabase db push`), the same files work as-is.
Never edit a migration after someone has run it — add a new numbered file.

## 3. Auth settings

**Authentication → Providers → Email**: email + password sign-in is on by default.
"Confirm email" is on by default too: new users must click a link in their email before logging in.
That's the safer default; for quick local testing you can turn it off in a dev project only.

## Data model

Base columns come from the team roadmap. Additions are listed so nothing is silently redesigned.

| Table | Roadmap columns | Added (and why) |
| --- | --- | --- |
| `profiles` | `id`, `display_name`, `created_at` | — (a trigger creates the row at signup) |
| `categories` | `id`, `user_id`, `section`, `name`, `cover_photo_id` | `created_at`; CHECK on `section` (`family`/`friends`/`me`); name length CHECK; unique name per user+section (case-insensitive) |
| `media` | `id`, `user_id`, `file_path`, `caption`, `story`, `taken_at`, `location`, `created_at` | UNIQUE `file_path`; CHECK that `file_path` starts with `<user_id>/`; caption ≤ 500 chars |
| `media_categories` | `media_id`, `category_id` | Composite primary key; `created_at`; cascade deletes |

Phase 2 (`albums`, `album_media`) and Phase 3 (`shares`) are **not** created yet.

### Assumptions (change by adding a new migration)

- `taken_at` is a `date`, not a timestamp — enough for "organize by date" in the MVP.
- Deleting a user deletes all their rows (cascade). A proper account-deletion workflow is Phase 4.
- Deleting a `media` row does **not** delete the file in Storage automatically; the app removes the file separately.
- Users who signed up *before* the signup trigger existed have no `profiles` row and must be backfilled by hand.
- Bucket limits: 10 MB, JPEG/PNG/WebP/GIF. HEIC (iPhone "High Efficiency") is not allowed yet because browsers can't display it.

## Security-sensitive decisions to review and TEST

None of the following has been run against a real Supabase project. Treat all of it as a draft until the
two-account tests in [`docs/QA_CHECKLIST.md`](../docs/QA_CHECKLIST.md) pass.

**Nataniel**

1. Every policy is `to authenticated` and compares to `(select auth.uid())`; `anon` has all table privileges revoked. Confirm a logged-out request returns nothing.
2. `media_categories` has no `user_id`, so policies check ownership through **both** the linked `media` row and the linked `categories` row. Try inserting a link between your media and *someone else's* category — it must fail.
3. `categories` insert/update verifies that `cover_photo_id` (if set) is the user's own media.
4. `handle_new_user()` is `SECURITY DEFINER` with `search_path = ''`. Review that it only inserts the new user's own profile.
5. There is intentionally **no** INSERT or DELETE policy on `profiles`, and no UPDATE policy on `media_categories`. Confirm those operations are rejected.
6. Uploading is three requests (file → media row → links), not a transaction. Consider a Postgres function (RPC) later.

**Lynze**

1. Bucket `memories` must show **Private**. Never switch it to public.
2. Storage policies require the first folder of the object path to equal the user's id. Confirm user B cannot read, sign, or upload into `<user A id>/…`.
3. Signed URLs last 1 hour (`SIGNED_URL_SECONDS` in `storageService.js`). Confirm an expired or modified URL fails.
4. Bucket-level `file_size_limit` and `allowed_mime_types` are the real validation; the client check is only a convenience. Test by uploading a `.txt` renamed to `.jpg`, and a file over 10 MB.
5. Confirm there is no UPDATE policy so existing files can't be overwritten.
