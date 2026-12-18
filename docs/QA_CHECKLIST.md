# QA checklist (manual)

Owner: **Lynze** (with Nataniel for the security section).
Run this after every change to SQL, services, or auth. Record the date, who tested, and the result.
Log bugs as GitHub Issues with steps to reproduce.

Use **two real accounts** — call them **User A** and **User B** — in two different browsers (or one normal + one private window).

## 1. Setup

- [ ] `npm install`, `.env` filled in, `npm run dev` starts
- [ ] `npm run lint` and `npm run build` both succeed
- [ ] With `.env` removed or empty, the app shows the setup screen (not a blank page)
- [ ] All three SQL migrations ran with no errors
- [ ] Bucket `memories` is **Private**

## 2. Accounts

- [ ] Register A; the email confirmation (if enabled) arrives; log in works
- [ ] A row for A exists in `profiles` with the right `display_name`
- [ ] Wrong password shows a clear error
- [ ] Log out returns to `/login`
- [ ] While logged out, opening `/`, `/upload`, or `/section/family` redirects to `/login`
- [ ] Refreshing the page while logged in keeps you logged in

## 3. Core flow (as User A)

- [ ] Dashboard shows Family, Friends, Me
- [ ] Each section shows an empty state for a brand-new account
- [ ] Create "Mama" in Family, "College Friends" in Friends, "College" in Me
- [ ] Creating "mama" again in Family is rejected with a clear message
- [ ] An empty name is not accepted
- [ ] Upload page with no categories would show the "Create a category first" state (test with a fresh account)
- [ ] Upload a JPG with a caption and date, ticking **two** categories
- [ ] The photo appears in **both** categories
- [ ] Storage shows **one** file for that photo (not two)
- [ ] Gallery groups photos under month headings, newest first; a photo with no date appears under "No date yet"
- [ ] Choosing a `.txt`, `.pdf`, or >10 MB file shows a clear error and nothing is uploaded
- [ ] Turning off the network and uploading shows an error (the failure is not silent)
- [ ] The image URL contains `/object/sign/` and **not** `/object/public/`

## 4. Two-account privacy test (most important)

Do these with **User B** after User A has categories and photos. Note A's category id, media id, and a file path.

- [ ] B's dashboard and sections are empty — none of A's categories appear
- [ ] B opens `/category/<A's category id>` → "Category not found" (no photos, no name)
- [ ] B cannot create a signed URL for A's file path (try in the browser console or the Supabase client; expect an error / no URL)
- [ ] Opening A's old signed URL while logged in as B behaves as documented (works until expiry — it is a bearer link; confirm it fails after expiry)
- [ ] B cannot read A's rows via the API: `supabase.from('media').select('*')` returns only B's rows (none yet)
- [ ] B cannot insert a `media_categories` row linking B's media to **A's** category (must fail)
- [ ] B cannot insert a `media` row with `user_id` = A's id (must fail)
- [ ] B cannot upload to a path starting with A's id (must fail)
- [ ] B cannot update or delete A's categories or media
- [ ] A logged-out (anon) request to the REST API returns no rows for every table
- [ ] A's data is unchanged after all of B's attempts

## 5. Mobile (real phone, plus browser dev-tools device mode)

- [ ] Bottom tab bar is visible and every tab is easy to tap
- [ ] Forms are usable with the on-screen keyboard
- [ ] Photo picker works (camera roll); note what happens with an iPhone HEIC photo
- [ ] Gallery is readable at ~375 px wide; no sideways scrolling
- [ ] Keyboard Tab key shows a visible focus outline on every control

## 6. Before deploying

- [ ] `.env` is not in `git status`, and no key appears in the repository history
- [ ] Production environment variables use the **anon** key only
- [ ] Deployed site URL is added in Supabase Auth URL settings
- [ ] Refreshing `/section/family` on the deployed site does not give a 404
