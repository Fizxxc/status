create extension if not exists pgcrypto;

create table if not exists public.status_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  status text not null check (status in ('operational', 'maintenance', 'degraded', 'incident')),
  published boolean not null default true,
  author_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_status_posts_updated_at on public.status_posts;
create trigger trg_status_posts_updated_at
before update on public.status_posts
for each row
execute function public.set_updated_at();

alter table public.status_posts enable row level security;

create policy "Public can read published status posts"
on public.status_posts
for select
using (published = true);

create policy "Authenticated admins can read all status posts"
on public.status_posts
for select
to authenticated
using (true);

create policy "Authenticated users can insert status posts"
on public.status_posts
for insert
to authenticated
with check (true);

create policy "Authenticated users can delete status posts"
on public.status_posts
for delete
to authenticated
using (true);

comment on table public.status_posts is 'Status info untuk halaman publik KOGRAPH.';
