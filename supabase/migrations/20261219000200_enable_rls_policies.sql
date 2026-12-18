-- =============================================================================
-- Memento — Row Level Security (RLS) for all MVP tables
-- Owner: Nataniel (review + test) with Lynze (storage-related checks)
--
-- RULE: a signed-in user may only touch rows that belong to them.
-- ASSUMPTIONS:
--   * MVP is single-owner. Sharing (Phase 3) will need NEW policies on top of these.
--   * We use "(select auth.uid())" instead of "auth.uid()" so Postgres evaluates it
--     once per query (a documented Supabase performance tip).
--   * Anonymous (logged-out) visitors get NO access at all.
--
-- !! These policies have NOT been tested against a real project yet.
-- !! Do not call this production-ready until docs/QA_CHECKLIST.md passes with two accounts.
-- =============================================================================

-- Defense in depth: logged-out visitors should not even have table privileges.
revoke all on public.profiles, public.categories, public.media, public.media_categories from anon;

alter table public.profiles         enable row level security;
alter table public.categories       enable row level security;
alter table public.media            enable row level security;
alter table public.media_categories enable row level security;

-- -----------------------------------------------------------------------------
-- profiles  (no INSERT policy needed: the signup trigger creates the row.
--            No DELETE policy: account deletion is a Phase 4 workflow.)
-- -----------------------------------------------------------------------------
create policy "profiles: read own"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "profiles: update own"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- -----------------------------------------------------------------------------
-- media
-- -----------------------------------------------------------------------------
create policy "media: read own"
  on public.media for select to authenticated
  using (user_id = (select auth.uid()));

create policy "media: insert own"
  on public.media for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "media: update own"
  on public.media for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "media: delete own"
  on public.media for delete to authenticated
  using (user_id = (select auth.uid()));

-- -----------------------------------------------------------------------------
-- categories
-- The cover photo (if set) must also belong to the same user, otherwise someone
-- could point their category at another user's photo id.
-- -----------------------------------------------------------------------------
create policy "categories: read own"
  on public.categories for select to authenticated
  using (user_id = (select auth.uid()));

create policy "categories: insert own"
  on public.categories for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      cover_photo_id is null
      or exists (
        select 1 from public.media m
        where m.id = cover_photo_id and m.user_id = (select auth.uid())
      )
    )
  );

create policy "categories: update own"
  on public.categories for update to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and (
      cover_photo_id is null
      or exists (
        select 1 from public.media m
        where m.id = cover_photo_id and m.user_id = (select auth.uid())
      )
    )
  );

create policy "categories: delete own"
  on public.categories for delete to authenticated
  using (user_id = (select auth.uid()));

-- -----------------------------------------------------------------------------
-- media_categories (join table has no user_id, so ownership is checked through
-- BOTH linked records: the media row AND the category row must be the user's.)
-- There is intentionally NO update policy: a link is created or deleted, never edited.
-- -----------------------------------------------------------------------------
create policy "media_categories: read own"
  on public.media_categories for select to authenticated
  using (
    exists (select 1 from public.media m
            where m.id = media_id and m.user_id = (select auth.uid()))
    and exists (select 1 from public.categories c
                where c.id = category_id and c.user_id = (select auth.uid()))
  );

create policy "media_categories: insert own"
  on public.media_categories for insert to authenticated
  with check (
    exists (select 1 from public.media m
            where m.id = media_id and m.user_id = (select auth.uid()))
    and exists (select 1 from public.categories c
                where c.id = category_id and c.user_id = (select auth.uid()))
  );

create policy "media_categories: delete own"
  on public.media_categories for delete to authenticated
  using (
    exists (select 1 from public.media m
            where m.id = media_id and m.user_id = (select auth.uid()))
    and exists (select 1 from public.categories c
                where c.id = category_id and c.user_id = (select auth.uid()))
  );
