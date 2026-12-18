-- =============================================================================
-- Memento — private Storage bucket + Storage policies
-- Owner: Lynze (Storage) with Nataniel reviewing
--
-- The bucket is PRIVATE (public = false). Photos are shown only through
-- short-lived signed URLs created by an authenticated user. NEVER flip this
-- bucket to public to make images easier to display.
--
-- Path convention:  <user_id>/<random-uuid>.<ext>
-- The first folder is the owner's user id; policies below enforce it.
--
-- ASSUMPTION: MVP allows JPEG, PNG, WebP, GIF up to 10 MB. HEIC (iPhone) is not
-- allowed yet because browsers can't display it; see docs/STORAGE_SETUP.md.
--
-- !! Not tested against a real project yet — run the storage checks in docs/QA_CHECKLIST.md.
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'memories',
  'memories',
  false,
  10485760, -- 10 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Storage policies live on storage.objects. (storage.foldername(name))[1] is the
-- first folder in the object path, which must equal the caller's user id.
-- No UPDATE policy: files are replaced by uploading a new one, never overwritten.

drop policy if exists "memories bucket: read own files" on storage.objects;
create policy "memories bucket: read own files"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'memories'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "memories bucket: upload to own folder" on storage.objects;
create policy "memories bucket: upload to own folder"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'memories'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "memories bucket: delete own files" on storage.objects;
create policy "memories bucket: delete own files"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'memories'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

