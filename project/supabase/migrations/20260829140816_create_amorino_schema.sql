/*
# Amorino Cafe & Restaurant — Full Schema

## Overview
Creates the complete database schema for the Amorino Cafe & Restaurant website:
- **admins**: Authentication table for admin users (uses Supabase auth.users)
- **categories**: Menu categories (e.g. Breakfast, Coffee, Main Course)
- **menu_items**: Individual dishes/drinks with bilingual content
- **restaurant_settings**: Single-row table for all editable restaurant info

## Tables

### categories
- `id` (uuid PK)
- `name` (text, not null) — category name
- `sort_order` (int, default 0) — drag & drop ordering
- `is_visible` (boolean, default true) — show/hide on public menu
- `created_at`, `updated_at` (timestamps)

### menu_items
- `id` (uuid PK)
- `category_id` (uuid FK → categories, ON DELETE CASCADE)
- `english_name` (text, not null)
- `swahili_name` (text)
- `english_description` (text)
- `swahili_description` (text)
- `price` (numeric(10,2), not null) — in KSh
- `image_url` (text) — food/drink photo
- `is_published` (boolean, default false) — visible on /menu
- `is_available` (boolean, default true) — in stock today
- `is_popular` (boolean, default false) — popular badge
- `is_new` (boolean, default false) — new badge
- `is_featured` (boolean, default false) — appears in Favorites carousel
- `sort_order` (int, default 0) — drag & drop ordering within category
- `created_at`, `updated_at` (timestamps)

### restaurant_settings
- `id` (uuid PK, default fixed UUID so single-row)
- `restaurant_name` (text)
- `tagline` (text)
- `description` (text)
- `phone` (text)
- `whatsapp` (text)
- `address` (text)
- `google_maps_url` (text)
- `opening_hours` (jsonb) — structured hours per day
- `instagram_url` (text)
- `facebook_url` (text)
- `story` (text) — Our Story section content
- `enable_call_button` (boolean, default true)
- `enable_whatsapp_button` (boolean, default true)
- `enable_directions_button` (boolean, default true)
- `updated_at` (timestamp)

## Security (RLS)

### Public reads (no login required)
- `categories`: anon + authenticated can SELECT visible categories
- `menu_items`: anon + authenticated can SELECT published items
- `restaurant_settings`: anon + authenticated can SELECT

### Admin writes (authenticated only)
- All CRUD on categories, menu_items, restaurant_settings is restricted to authenticated users.
  Since only admin accounts exist in auth.users, any authenticated user is an admin.
- INSERT/UPDATE/DELETE policies use `TO authenticated` with `auth.uid() IS NOT NULL`.

## Notes
1. The restaurant_settings table uses a fixed default UUID so there is always exactly one row.
2. A trigger function auto-updates `updated_at` on every row update for categories and menu_items.
3. Seed data is inserted in a separate migration for clarity.
*/

-- ============================================================
-- CATEGORIES
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Public read for visible categories
DROP POLICY IF EXISTS "public_read_categories" ON categories;
CREATE POLICY "public_read_categories"
  ON categories FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Admin full CRUD
DROP POLICY IF EXISTS "admin_insert_categories" ON categories;
CREATE POLICY "admin_insert_categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "admin_update_categories" ON categories;
CREATE POLICY "admin_update_categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "admin_delete_categories" ON categories;
CREATE POLICY "admin_delete_categories"
  ON categories FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- ============================================================
-- MENU ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  english_name text NOT NULL,
  swahili_name text,
  english_description text,
  swahili_description text,
  price numeric(10,2) NOT NULL DEFAULT 0,
  image_url text,
  is_published boolean NOT NULL DEFAULT false,
  is_available boolean NOT NULL DEFAULT true,
  is_popular boolean NOT NULL DEFAULT false,
  is_new boolean NOT NULL DEFAULT false,
  is_featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;

-- Public read for published items
DROP POLICY IF EXISTS "public_read_menu_items" ON menu_items;
CREATE POLICY "public_read_menu_items"
  ON menu_items FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Admin full CRUD
DROP POLICY IF EXISTS "admin_insert_menu_items" ON menu_items;
CREATE POLICY "admin_insert_menu_items"
  ON menu_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "admin_update_menu_items" ON menu_items;
CREATE POLICY "admin_update_menu_items"
  ON menu_items FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "admin_delete_menu_items" ON menu_items;
CREATE POLICY "admin_delete_menu_items"
  ON menu_items FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- Index for common queries
CREATE INDEX IF NOT EXISTS idx_menu_items_category_id ON menu_items(category_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_published ON menu_items(is_published);
CREATE INDEX IF NOT EXISTS idx_menu_items_featured ON menu_items(is_featured);
CREATE INDEX IF NOT EXISTS idx_categories_sort_order ON categories(sort_order);

-- ============================================================
-- RESTAURANT SETTINGS (single-row)
-- ============================================================
CREATE TABLE IF NOT EXISTS restaurant_settings (
  id uuid PRIMARY KEY DEFAULT '00000000-0000-0000-0000-000000000001',
  restaurant_name text NOT NULL DEFAULT 'Amorino Cafe & Restaurant',
  tagline text NOT NULL DEFAULT 'Eat. Drink. Love.',
  description text,
  phone text,
  whatsapp text,
  address text,
  google_maps_url text,
  opening_hours jsonb,
  instagram_url text,
  facebook_url text,
  story text,
  enable_call_button boolean NOT NULL DEFAULT true,
  enable_whatsapp_button boolean NOT NULL DEFAULT true,
  enable_directions_button boolean NOT NULL DEFAULT true,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE restaurant_settings ENABLE ROW LEVEL SECURITY;

-- Public read
DROP POLICY IF EXISTS "public_read_restaurant_settings" ON restaurant_settings;
CREATE POLICY "public_read_restaurant_settings"
  ON restaurant_settings FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin update
DROP POLICY IF EXISTS "admin_update_restaurant_settings" ON restaurant_settings;
CREATE POLICY "admin_update_restaurant_settings"
  ON restaurant_settings FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- Admin insert (in case row doesn't exist)
DROP POLICY IF EXISTS "admin_insert_restaurant_settings" ON restaurant_settings;
CREATE POLICY "admin_insert_restaurant_settings"
  ON restaurant_settings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_categories_updated_at ON categories;
CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_menu_items_updated_at ON menu_items;
CREATE TRIGGER update_menu_items_updated_at
  BEFORE UPDATE ON menu_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_restaurant_settings_updated_at ON restaurant_settings;
CREATE TRIGGER update_restaurant_settings_updated_at
  BEFORE UPDATE ON restaurant_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Ensure the single settings row exists
INSERT INTO restaurant_settings (id, restaurant_name, tagline, description, phone, whatsapp, address, google_maps_url, opening_hours, instagram_url, facebook_url, story)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Amorino Cafe & Restaurant',
  'Eat. Drink. Love.',
  'A luxury cafe and restaurant in the heart of Mombasa, serving breakfast, coffee, fresh juices, and authentic Kenyan and international cuisine with warm coastal hospitality.',
  '+254700000000',
  '+254700000000',
  'Mombasa, Kenya',
  'https://maps.google.com/?q=Mombasa,Kenya',
  '{"monday":"7:00 AM - 10:00 PM","tuesday":"7:00 AM - 10:00 PM","wednesday":"7:00 AM - 10:00 PM","thursday":"7:00 AM - 10:00 PM","friday":"7:00 AM - 11:00 PM","saturday":"8:00 AM - 11:00 PM","sunday":"8:00 AM - 10:00 PM"}'::jsonb,
  'https://instagram.com',
  'https://facebook.com',
  'Born from a love of great food and warm hospitality, Amorino Cafe & Restaurant opened its doors in Mombasa with a simple mission: to serve delicious meals that bring people together. Our kitchen blends the rich flavors of Kenyan coastal cuisine with international favorites, all prepared with fresh, locally-sourced ingredients. Whether you join us for morning coffee, a family lunch, or an evening meal, we treat every guest like family. Eat. Drink. Love.'
) ON CONFLICT (id) DO NOTHING;
