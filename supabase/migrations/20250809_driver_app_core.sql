-- Core tables for Driver App (no-ops if they already exist)
create extension if not exists pgcrypto;

create table if not exists public.driver_assignments (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null,
  order_id uuid not null,
  role text not null check (role in ('pickup','dropoff')),
  shift_date date not null,
  sequence int not null default 0,
  assigned_by uuid,
  status text not null default 'assigned' check (status in ('assigned','in_progress','done')),
  created_at timestamptz not null default now()
);

create table if not exists public.route_plans (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null,
  shift_date date not null,
  polyline text,
  stops jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.scans (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null,
  driver_id uuid not null,
  type text not null check (type in ('pickup_verify','facility_arrival','preload_verify','delivery_verify')),
  ok boolean not null default true,
  meta jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.pod (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null,
  driver_id uuid not null,
  photo_url text,
  signature_url text,
  delivered_at timestamptz,
  note text
);

create table if not exists public.driver_locations (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null,
  lat numeric not null,
  lng numeric not null,
  heading numeric,
  speed numeric,
  recorded_at timestamptz not null default now()
);

create table if not exists public.app_queue (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  payload jsonb not null,
  status text not null default 'pending' check (status in ('pending','synced','error')),
  created_at timestamptz not null default now(),
  error text
);

-- Indexes to speed up driver-centric queries
create index if not exists idx_driver_assignments_driver_shift on public.driver_assignments(driver_id, shift_date);
create index if not exists idx_route_plans_driver_shift on public.route_plans(driver_id, shift_date);
create index if not exists idx_scans_order on public.scans(order_id);
create index if not exists idx_driver_locations_driver_time on public.driver_locations(driver_id, recorded_at desc);


