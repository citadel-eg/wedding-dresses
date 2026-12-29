-- ============================================================================
-- Wedding Dresses — Supabase Schema (Catalog, Branches & Storage)
-- Strictly matches the 4 Figma designs (Catalog, Branch Catalog, Dress Details)
-- ============================================================================

-- 1. Branches Table
create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_name text not null,
  city text not null,
  category text not null check (category in ('soiree', 'wedding', 'tailoring')),
  address text not null,
  phone text not null,
  whatsapp text not null,
  hours text not null default 'يومياً من 1م حتى 10 م',
  google_maps_url text not null,
  lat double precision,
  lng double precision,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Dresses Table
create table if not exists public.dresses (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  category text not null check (category in ('soiree', 'wedding')),
  description text not null default '',
  weight_min integer not null check (weight_min > 0),
  weight_max integer not null check (weight_max >= weight_min),
  price numeric(10, 2) not null default 0 check (price >= 0),
  stand text not null default '',
  hanger text not null default '',
  branch_id uuid not null references public.branches(id) on delete restrict,
  images text[] not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Indexes for fast filtering, sorting, and joins
create index if not exists idx_branches_category on public.branches (category);
create index if not exists idx_branches_slug on public.branches (slug);

create index if not exists idx_dresses_branch_id on public.dresses (branch_id);
create index if not exists idx_dresses_category on public.dresses (category);
create index if not exists idx_dresses_weight_range on public.dresses (weight_min, weight_max);
create index if not exists idx_dresses_price on public.dresses (price);
create index if not exists idx_dresses_active_created on public.dresses (is_active, created_at desc);

-- 4. Auto-update updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_dresses_updated_at on public.dresses;
create trigger trg_dresses_updated_at
  before update on public.dresses
  for each row
  execute function public.set_updated_at();

-- 5. Enable Row Level Security (RLS)
alter table public.branches enable row level security;
alter table public.dresses enable row level security;

-- 6. Public Read Grants & Policies (Admin write policies will be added with Admin Gate)
grant select on public.branches to anon, authenticated;
grant select on public.dresses to anon, authenticated;

drop policy if exists "Public can view active branches" on public.branches;
create policy "Public can view active branches"
  on public.branches
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can view active dresses" on public.dresses;
create policy "Public can view active dresses"
  on public.dresses
  for select
  to anon, authenticated
  using (is_active = true);

-- 7. Supabase Storage Bucket for Dress Photos
insert into storage.buckets (id, name, public)
values ('dresses', 'dresses', true)
on conflict (id) do nothing;

drop policy if exists "Public can view dress images" on storage.objects;
create policy "Public can view dress images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'dresses');
