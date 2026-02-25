-- Aceso Peptides — Initial Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ================================================================
-- CATEGORIES
-- ================================================================
create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  created_at timestamptz not null default now()
);

-- Seed categories
insert into categories (name, slug, description) values
  ('BPC Peptides', 'bpc', 'Body Protective Compound peptides'),
  ('TB Peptides', 'tb-500', 'Thymosin Beta peptides'),
  ('Sermorelin / GHRHs', 'sermorelin', 'Growth Hormone Releasing Hormone analogues'),
  ('GHRPs', 'ghrps', 'Growth Hormone Releasing Peptides')
on conflict (slug) do nothing;

-- ================================================================
-- PRODUCTS
-- ================================================================
create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  product_id text not null unique,           -- e.g. ACE-001
  name text not null,
  slug text not null unique,
  category_id uuid references categories(id),
  description text not null,
  short_description text not null,
  purity text not null,                      -- e.g. "99.1%"
  molecular_weight text,
  molecular_formula text,
  cas_number text,
  sequence text,
  batch_number text not null,
  coa_url text,
  image_url text,
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ================================================================
-- VARIANTS (sizes / concentrations)
-- ================================================================
create table if not exists variants (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  name text not null,                        -- e.g. "5mg", "10mg"
  sku text not null unique,
  price integer not null,                    -- in pence (GBP)
  stock_quantity integer not null default 0,
  low_stock_threshold integer not null default 10,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ================================================================
-- COUPONS
-- ================================================================
create table if not exists coupons (
  id uuid primary key default uuid_generate_v4(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  discount_value integer not null,           -- % or pence
  min_order_amount integer,                  -- pence
  max_uses integer,
  used_count integer not null default 0,
  expires_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ================================================================
-- ORDERS
-- ================================================================
create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id),
  guest_email text,
  status text not null default 'pending' check (
    status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')
  ),
  stripe_payment_intent_id text,
  stripe_session_id text,
  subtotal integer not null,                 -- pence
  shipping integer not null default 0,       -- pence
  discount integer not null default 0,       -- pence
  total integer not null,                    -- pence
  currency text not null default 'GBP',
  shipping_name text not null,
  shipping_address_line1 text not null,
  shipping_address_line2 text,
  shipping_city text not null,
  shipping_county text,
  shipping_postcode text not null,
  shipping_country text not null default 'GB',
  coupon_code text,
  notes text,
  created_at timestamptz not null default now()
);

-- ================================================================
-- ORDER ITEMS
-- ================================================================
create table if not exists order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references orders(id) on delete cascade,
  variant_id uuid references variants(id),
  product_name text not null,
  variant_name text not null,
  sku text not null,
  quantity integer not null,
  unit_price integer not null,               -- pence
  total_price integer not null,              -- pence
  created_at timestamptz not null default now()
);

-- ================================================================
-- USER PROFILES (extends auth.users)
-- ================================================================
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ================================================================
-- ROW LEVEL SECURITY
-- ================================================================

-- Categories: public read
alter table categories enable row level security;
create policy "Categories are publicly readable"
  on categories for select to anon, authenticated using (true);

-- Products: public read (active only for anon)
alter table products enable row level security;
create policy "Active products are publicly readable"
  on products for select to anon, authenticated using (active = true);

-- Variants: public read (active only for anon)
alter table variants enable row level security;
create policy "Active variants are publicly readable"
  on variants for select to anon, authenticated using (active = true);

-- Orders: users see their own orders; service role sees all
alter table orders enable row level security;
create policy "Users can view their own orders"
  on orders for select to authenticated
  using (auth.uid() = user_id);
create policy "Users can insert their own orders"
  on orders for insert to authenticated, anon
  with check (true);  -- Stripe webhook inserts via service role

-- Order items: readable if user owns the order
alter table order_items enable row level security;
create policy "Users can view their own order items"
  on order_items for select to authenticated
  using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );
create policy "Order items can be inserted by service"
  on order_items for insert to anon, authenticated
  with check (true);

-- Profiles: users manage their own profile
alter table profiles enable row level security;
create policy "Users can view their own profile"
  on profiles for select to authenticated
  using (auth.uid() = id);
create policy "Users can update their own profile"
  on profiles for update to authenticated
  using (auth.uid() = id);

-- Coupons: public can check codes (read only on code field)
alter table coupons enable row level security;
create policy "Active coupons readable by anon for validation"
  on coupons for select to anon, authenticated
  using (active = true);

-- ================================================================
-- INDEXES
-- ================================================================
create index if not exists idx_products_slug on products(slug);
create index if not exists idx_products_active on products(active);
create index if not exists idx_products_featured on products(featured);
create index if not exists idx_variants_product_id on variants(product_id);
create index if not exists idx_orders_user_id on orders(user_id);
create index if not exists idx_orders_stripe_session on orders(stripe_session_id);
create index if not exists idx_order_items_order_id on order_items(order_id);
create index if not exists idx_coupons_code on coupons(code);

-- ================================================================
-- SEED PRODUCTS
-- ================================================================
-- (Run after schema creation)
-- See seed_products.sql for full product seed data
