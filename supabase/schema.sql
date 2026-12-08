-- DJ MEN'S PG - Supabase Schema Preparation
-- Run this SQL in your Supabase SQL Editor when connecting a live backend.

create extension if not exists "pgcrypto";

-- 1. Room Enquiries Table
create table if not exists public.room_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  mobile_number text not null,
  preferred_location text not null check (preferred_location in ('Velachery', 'Tharamani', 'Barathinagar')),
  room_type text not null,
  food_preference text not null,
  expected_joining_date date not null,
  additional_message text,
  status text not null default 'pending_owner_confirmation',
  created_at timestamptz not null default now()
);

alter table public.room_enquiries enable row level security;

create policy "Allow public insert on room_enquiries"
  on public.room_enquiries
  for insert
  to anon
  with check (true);

-- 2. Gallery Images Table (for easy photo updates without redeployment)
create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null,
  category text not null check (category in ('Bedrooms', 'Room Interiors', 'Food & Dining', 'Common Areas', 'PG Facilities')),
  image_url text not null,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.gallery_images enable row level security;

create policy "Allow public read on active gallery_images"
  on public.gallery_images
  for select
  to anon
  using (is_active = true);

-- 3. Room Availability Table (managed by PG Owner Arun Kumar)
create table if not exists public.room_availability (
  id uuid primary key default gen_random_uuid(),
  location text not null check (location in ('Velachery', 'Tharamani', 'Barathinagar')),
  room_type text not null,
  beds_available int not null default 0 check (beds_available >= 0),
  updated_at timestamptz not null default now(),
  unique (location, room_type)
);

alter table public.room_availability enable row level security;

create policy "Allow public read on room_availability"
  on public.room_availability
  for select
  to anon
  using (true);
