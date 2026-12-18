# Storage setup — private photo bucket

Owner: **Lynze**. Reviewer: Nataniel.

Memento keeps photos in a **private** Supabase Storage bucket named `memories`.
Nobody can open a photo by guessing its URL. Photos are shown only through
**signed URLs**: temporary links the app creates for a signed-in owner.

## Create the bucket

**Easiest:** run `supabase/migrations/20261219000300_storage_bucket_and_policies.sql` in the SQL Editor.
It creates the bucket as private, sets limits, and adds the access policies.

**Check it worked** (Dashboard → Storage → `memories`): the bucket shows a **Private** badge (not "Public"),
and under Storage → Policies you can see three policies on `storage.objects` for the `memories` bucket (read / upload / delete own files).

> Creating the bucket by clicking in the dashboard also works — keep **"Public bucket" OFF** — but you must still run the policies from the SQL file.

## How files are stored

- Path format: `<user_id>/<random-uuid>.<ext>` — for example `3f2a…/9b1c….jpg`
- The app saves that **path** in `media.file_path`. It never saves a public URL.
- The extension comes from the verified MIME type, not from the user's file name.
- The same file can appear in many categories through `media_categories`; it is stored once.

## File validation

| Check | Where | Value |
| --- | --- | --- |
| Allowed types | Bucket `allowed_mime_types` (real enforcement) + `src/utils/files.js` (friendly message) | JPEG, PNG, WebP, GIF |
| Max size | Bucket `file_size_limit` (real enforcement) + `src/utils/files.js` | 10 MB |

Keep the SQL and `files.js` in sync if you change either.
**HEIC** (default iPhone camera format) is not supported yet — browsers can't display it. Many iPhones
convert to JPEG when choosing from the photo picker, but test on a real device and decide with the team whether to add
conversion later.

## Test signed URLs

1. Sign in, upload a photo, and open its category. The image should show.
2. Right-click the image → **Open image in new tab**. The URL should contain `/object/sign/memories/…?token=…`.
   It must **not** contain `/object/public/`.
3. Copy that URL, log out, and paste it in a private window. It works until it expires (1 hour) — that is the expected,
   documented behavior of a signed URL. Anyone who has the link can use it until then, so don't share it.
4. Try the same path *without* the token, e.g. `…/storage/v1/object/memories/<path>` — it must return an error, not the image.
5. To test expiry quickly, temporarily set `SIGNED_URL_SECONDS` in `src/services/storageService.js` to `10`, reload, wait 15 seconds, and reload the same image URL. It should fail. **Set it back to `60 * 60` afterwards.**
6. With a second account, confirm it cannot create a signed URL for the first account's path (see QA checklist).

## Notes

- Images stop loading if a page stays open longer than the URL lifetime; a refresh fixes it. Automatic refreshing is a later improvement.
- Deleting a memory later must remove both the `media` row **and** the file in Storage.
