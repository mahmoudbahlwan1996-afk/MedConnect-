create extension if not exists "uuid-ossp";

create table if not exists public.admin_users (
  id uuid primary key default uuid_generate_v4(),
  user_id text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id text not null unique,
  display_name text not null,
  age integer not null check (age >= 18),
  gender text,
  city text not null,
  state text not null,
  bio text not null,
  intentions text not null,
  telegram_username text,
  created_at timestamptz not null default now(),
  is_banned boolean not null default false
);

create table if not exists public.contact_requests (
  id uuid primary key default uuid_generate_v4(),
  requester_user_id text not null,
  receiver_user_id text not null,
  status text not null check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  unique (requester_user_id, receiver_user_id)
);

create table if not exists public.blocks (
  id uuid primary key default uuid_generate_v4(),
  blocker_user_id text not null,
  blocked_user_id text not null,
  created_at timestamptz not null default now(),
  unique (blocker_user_id, blocked_user_id)
);

create table if not exists public.reports (
  id uuid primary key default uuid_generate_v4(),
  reporter_user_id text not null,
  reported_user_id text not null,
  reason text not null,
  message text,
  created_at timestamptz not null default now(),
  status text not null default 'open' check (status in ('open', 'reviewed', 'actioned'))
);

create index if not exists profiles_city_state_age_idx on public.profiles (city, state, age);
create index if not exists contact_requests_requester_idx on public.contact_requests (requester_user_id);
create index if not exists contact_requests_receiver_idx on public.contact_requests (receiver_user_id);
create index if not exists blocks_blocker_idx on public.blocks (blocker_user_id);
create index if not exists blocks_blocked_idx on public.blocks (blocked_user_id);
create index if not exists reports_reported_idx on public.reports (reported_user_id);

alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.contact_requests enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;

create or replace function public.is_admin(user_id text)
returns boolean
language sql
stable
as $$
  select exists (select 1 from public.admin_users where admin_users.user_id = user_id);
$$;

-- Profiles policies
create policy "Profiles are readable by signed-in users"
  on public.profiles
  for select
  to authenticated
  using (
    is_banned = false
    and not exists (
      select 1 from public.blocks
      where (blocks.blocker_user_id = auth.uid() and blocks.blocked_user_id = profiles.user_id)
         or (blocks.blocker_user_id = profiles.user_id and blocks.blocked_user_id = auth.uid())
    )
  );

create policy "Users can insert their profile"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Contact requests policies
create policy "Users can view their requests"
  on public.contact_requests
  for select
  to authenticated
  using (auth.uid() = requester_user_id or auth.uid() = receiver_user_id);

create policy "Users can create requests"
  on public.contact_requests
  for insert
  to authenticated
  with check (auth.uid() = requester_user_id);

create policy "Receivers can update status"
  on public.contact_requests
  for update
  to authenticated
  using (auth.uid() = receiver_user_id)
  with check (auth.uid() = receiver_user_id);

-- Blocks policies
create policy "Users can view their blocks"
  on public.blocks
  for select
  to authenticated
  using (auth.uid() = blocker_user_id);

create policy "Users can create blocks"
  on public.blocks
  for insert
  to authenticated
  with check (auth.uid() = blocker_user_id);

create policy "Users can delete blocks"
  on public.blocks
  for delete
  to authenticated
  using (auth.uid() = blocker_user_id);

-- Reports policies
create policy "Users can create reports"
  on public.reports
  for insert
  to authenticated
  with check (auth.uid() = reporter_user_id);

create policy "Users can view their reports"
  on public.reports
  for select
  to authenticated
  using (auth.uid() = reporter_user_id or public.is_admin(auth.uid()));

create policy "Admins can update reports"
  on public.reports
  for update
  to authenticated
  using (public.is_admin(auth.uid()));

create policy "Admins can manage profiles"
  on public.profiles
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));
