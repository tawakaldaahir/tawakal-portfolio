create table public.admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('owner','admin')),
  permissions text[] not null default '{}'
    check (permissions <@ array['profile','social_links','skills','projects','certificates'])
);
create unique index one_owner on public.admins(role) where role = 'owner';

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  headline_en text, headline_so text,
  bio_en text, bio_so text,
  education jsonb not null default '[]',
  avatar_path text, cv_path text,
  is_published boolean not null default false
);

create table public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null check (url ~ '^(https://|mailto:|tel:)'),
  sort_order int not null default 0,
  is_published boolean not null default false
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('networking','network_security','cybersecurity','security_operations','tools')),
  name text not null,
  sort_order int not null default 0,
  is_published boolean not null default false,
  unique (category, name)
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title_en text not null, title_so text,
  description_en text, description_so text,
  objectives_en text, objectives_so text,
  implementation_en text, implementation_so text,
  results_en text, results_so text,
  technologies text[] not null default '{}',
  github_url text check (github_url ~ '^https://github\.com/'),
  status text not null default 'in_progress' check (status in ('completed','in_progress')),
  sort_order int not null default 0,
  is_published boolean not null default false
);

create table public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  storage_path text not null,
  alt_en text, alt_so text,
  sort_order int not null default 0
);
create index on public.project_media(project_id);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  issuer text not null,
  issue_date date not null,
  credential_id text,
  verification_url text check (verification_url ~ '^https://'),
  file_path text,
  description_en text, description_so text,
  is_published boolean not null default false
);

-- Helper functions (schema qarsoon)
create schema if not exists private;
grant usage on schema private to authenticated;

create function private.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid() and role = 'owner')
$$;

create function private.has_permission(perm text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins
    where user_id = auth.uid() and (role = 'owner' or perm = any(permissions)))
$$;

create function private.touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

-- Timestamps, RLS, grants
do $$
declare t text;
begin
  foreach t in array array['admins','profiles','social_links','skills','projects','project_media','certificates'] loop
    execute format('alter table public.%I add column created_at timestamptz not null default now(), add column updated_at timestamptz not null default now()', t);
    execute format('create trigger touch before update on public.%I for each row execute function private.touch()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    if t <> 'admins' then
      execute format('grant select on public.%I to anon', t);
    end if;
  end loop;

  -- Public: published keliya. Admin: permission-kiisa keliya.
  foreach t in array array['profiles','social_links','skills','projects','certificates'] loop
    execute format('create policy public_read on public.%I for select to anon, authenticated using (is_published)', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (private.has_permission(%L)) with check (private.has_permission(%L))',
      t, case t when 'profiles' then 'profile' else t end, case t when 'profiles' then 'profile' else t end);
  end loop;
end $$;

create policy public_read on public.project_media for select to anon, authenticated
  using (exists (select 1 from public.projects p where p.id = project_id and p.is_published));
create policy admin_all on public.project_media for all to authenticated
  using (private.has_permission('projects')) with check (private.has_permission('projects'));

-- Admins: owner keliya ayaa maamula; owner row-ga API lagama beddeli karo
create policy read_admins on public.admins for select to authenticated
  using (user_id = auth.uid() or private.is_owner());
create policy owner_insert on public.admins for insert to authenticated
  with check (private.is_owner() and role = 'admin');
create policy owner_update on public.admins for update to authenticated
  using (private.is_owner() and role = 'admin') with check (private.is_owner() and role = 'admin');
create policy owner_delete on public.admins for delete to authenticated
  using (private.is_owner() and role = 'admin');
