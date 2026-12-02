-- UNCP ACM student chapter site schema.
-- Run in Supabase SQL Editor. Review this file before production deployment.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('super_admin','admin','editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  image_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  github_url text,
  category text,
  technologies text[] not null default '{}',
  image_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.officers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  position text,
  email text,
  image_url text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  url text,
  category text,
  image_url text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.membership_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  major text,
  year_of_study text,
  message text,
  status text not null default 'new' check (status in ('new','reviewed','contacted','closed')),
  created_at timestamptz not null default now()
);

-- Security-definer helpers avoid recursive RLS checks on admin_users.
create or replace function public.current_admin_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.admin_users where user_id = (select auth.uid()) limit 1;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_admin_role() = 'super_admin', false);
$$;

create or replace function public.can_manage_content()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_admin_role() in ('super_admin','admin','editor'), false);
$$;

create or replace function public.can_manage_inquiries()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_admin_role() in ('super_admin','admin'), false);
$$;

grant execute on function public.current_admin_role() to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_super_admin() to authenticated;
grant execute on function public.can_manage_content() to authenticated;
grant execute on function public.can_manage_inquiries() to authenticated;

-- Enable RLS.
alter table public.admin_users enable row level security;
alter table public.events enable row level security;
alter table public.projects enable row level security;
alter table public.announcements enable row level security;
alter table public.officers enable row level security;
alter table public.resources enable row level security;
alter table public.membership_inquiries enable row level security;

-- Remove policies if this schema is re-run.
drop policy if exists "admins read own admin record" on public.admin_users;
drop policy if exists "super admins manage admin records" on public.admin_users;

create policy "admins read own admin record" on public.admin_users
for select to authenticated using (user_id = (select auth.uid()));

create policy "super admins manage admin records" on public.admin_users
for all to authenticated using (public.is_super_admin()) with check (public.is_super_admin());

-- Public can read published content; authorized editors can read all and manage it.
do $$
declare t text;
begin
  foreach t in array array['events','projects','announcements','officers','resources']
  loop
    execute format('drop policy if exists "public read published %I" on public.%I', t, t);
    execute format('drop policy if exists "admins read all %I" on public.%I', t, t);
    execute format('drop policy if exists "editors insert %I" on public.%I', t, t);
    execute format('drop policy if exists "editors update %I" on public.%I', t, t);
    execute format('drop policy if exists "editors delete %I" on public.%I', t, t);
    execute format('create policy "public read published %I" on public.%I for select to anon, authenticated using (published = true)', t, t);
    execute format('create policy "admins read all %I" on public.%I for select to authenticated using (public.can_manage_content())', t, t);
    execute format('create policy "editors insert %I" on public.%I for insert to authenticated with check (public.can_manage_content())', t, t);
    execute format('create policy "editors update %I" on public.%I for update to authenticated using (public.can_manage_content()) with check (public.can_manage_content())', t, t);
    execute format('create policy "editors delete %I" on public.%I for delete to authenticated using (public.can_manage_content())', t, t);
  end loop;
end $$;

-- Public can submit inquiries, but cannot read them.
drop policy if exists "public submit membership inquiries" on public.membership_inquiries;
drop policy if exists "admins read membership inquiries" on public.membership_inquiries;
drop policy if exists "admins update membership inquiries" on public.membership_inquiries;
drop policy if exists "super admins delete membership inquiries" on public.membership_inquiries;

create policy "public submit membership inquiries" on public.membership_inquiries
for insert to anon, authenticated
with check (
  char_length(trim(name)) between 2 and 100
  and char_length(trim(email)) between 5 and 254
  and (major is null or char_length(major) <= 100)
  and (year_of_study is null or char_length(year_of_study) <= 50)
  and (message is null or char_length(message) <= 2000)
  and status = 'new'
);

create policy "admins read membership inquiries" on public.membership_inquiries
for select to authenticated using (public.can_manage_inquiries());

create policy "admins update membership inquiries" on public.membership_inquiries
for update to authenticated using (public.can_manage_inquiries()) with check (public.can_manage_inquiries());

create policy "super admins delete membership inquiries" on public.membership_inquiries
for delete to authenticated using (public.is_super_admin());

-- Explicit grants: RLS still determines which rows are accessible.
grant select on public.events, public.projects, public.announcements, public.officers, public.resources to anon, authenticated;
grant insert, update, delete on public.events, public.projects, public.announcements, public.officers, public.resources to authenticated;
grant select, insert, update, delete on public.membership_inquiries to authenticated;
grant insert on public.membership_inquiries to anon;
revoke all on public.admin_users from anon;
grant select, insert, update, delete on public.admin_users to authenticated;

-- Storage bucket for public chapter images.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('chapter-media', 'chapter-media', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "public view chapter media" on storage.objects;
drop policy if exists "admins upload chapter media" on storage.objects;
drop policy if exists "admins update chapter media" on storage.objects;
drop policy if exists "admins delete chapter media" on storage.objects;

create policy "public view chapter media" on storage.objects
for select to anon, authenticated using (bucket_id = 'chapter-media');

create policy "admins upload chapter media" on storage.objects
for insert to authenticated with check (bucket_id = 'chapter-media' and public.can_manage_content());

create policy "admins update chapter media" on storage.objects
for update to authenticated using (bucket_id = 'chapter-media' and public.can_manage_content())
with check (bucket_id = 'chapter-media' and public.can_manage_content());

create policy "admins delete chapter media" on storage.objects
for delete to authenticated using (bucket_id = 'chapter-media' and public.can_manage_content());
