-- =============================================================================
-- Memento — MVP tables (Phase 0 / Phase 1)
-- Owner: Nataniel (Backend + Database Lead)
--
-- Base columns come from the team roadmap. Every addition is marked "ADDED:"
-- so nothing about the data model is silently redesigned.
-- Not included yet (later phases): albums, album_media (Phase 2), shares (Phase 3).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- profiles — one row per Supabase Auth user (same UUID as auth.users.id)
-- -----------------------------------------------------------------------------
create table public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at   timestamptz not null default now()
);

comment on table public.profiles is
  'One row per user. id is the same UUID as the Supabase Auth user.';

-- -----------------------------------------------------------------------------
-- media — one row per uploaded photo (the file itself lives in Storage)
-- -----------------------------------------------------------------------------
create table public.media (
  id         uuid primary key default gen_random_uuid(),   -- ADDED: primary key
  user_id    uuid not null references public.profiles (id) on delete cascade,
  file_path  text not null,                                -- path inside the private bucket, NOT a URL
  caption    text,
  story      text,                                         -- Phase 2 uses this more; column exists now
  taken_at   date,                                         -- ASSUMPTION: a calendar date is enough for MVP
  location   text,
  created_at timestamptz not null default now(),

  -- ADDED: a path must be unique so one stored file == one media row.
  constraint media_file_path_unique unique (file_path),

  -- ADDED: file must live inside the owner's own folder: "<user_id>/<file>".
  -- This matches the Storage policies in the storage migration.
  constraint media_file_path_in_owner_folder
    check (file_path like user_id::text || '/%'),

  constraint media_caption_length check (caption is null or char_length(caption) <= 500)
);

comment on column public.media.file_path is
  'Object path inside the private "memories" bucket, e.g. "<user_id>/<uuid>.jpg". Never store public URLs here.';

-- -----------------------------------------------------------------------------
-- categories — user-created groupings inside Family / Friends / Me
-- -----------------------------------------------------------------------------
create table public.categories (
  id             uuid primary key default gen_random_uuid(), -- ADDED: primary key
  user_id        uuid not null references public.profiles (id) on delete cascade,
  section        text not null,
  name           text not null,
  cover_photo_id uuid references public.media (id) on delete set null,
  created_at     timestamptz not null default now(),         -- ADDED: timestamp

  constraint categories_section_valid check (section in ('family', 'friends', 'me')),
  constraint categories_name_not_blank check (char_length(btrim(name)) between 1 and 80)
);

-- ADDED: no duplicate category names within the same section for one user
-- (case-insensitive: "Mama" and "mama" count as the same).
create unique index categories_unique_name_per_section
  on public.categories (user_id, section, lower(btrim(name)));

-- -----------------------------------------------------------------------------
-- media_categories — many-to-many tagging (one photo, many categories,
-- zero duplicate files)
-- -----------------------------------------------------------------------------
create table public.media_categories (
  media_id    uuid not null references public.media (id) on delete cascade,
  category_id uuid not null references public.categories (id) on delete cascade,
  created_at  timestamptz not null default now(),            -- ADDED: timestamp

  primary key (media_id, category_id)
);

-- -----------------------------------------------------------------------------
-- Indexes (foreign keys are not indexed automatically in Postgres)
-- -----------------------------------------------------------------------------
create index categories_user_section_idx on public.categories (user_id, section);
create index categories_cover_photo_idx  on public.categories (cover_photo_id);
create index media_user_taken_at_idx     on public.media (user_id, taken_at desc nulls last, created_at desc);
create index media_categories_category_idx on public.media_categories (category_id);
-- (media_categories primary key already covers lookups by media_id)

-- -----------------------------------------------------------------------------
-- Auto-create a profile when someone signs up
-- -----------------------------------------------------------------------------
-- SECURITY DEFINER lets the trigger insert into profiles even though the new user
-- has no session yet. search_path is pinned to '' so it cannot be hijacked.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
