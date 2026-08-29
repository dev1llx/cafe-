/*
# Storage Policies for menu-images bucket

## Overview
Sets RLS policies on the `menu-images` storage bucket so:
- Anyone (anon) can READ uploaded images (public menu needs them)
- Only authenticated admin users can UPLOAD/DELETE images

## Policies
1. Public read: `SELECT` on storage.objects for bucket `menu-images` → anon + authenticated
2. Admin upload: `INSERT` on storage.objects for bucket `menu-images` → authenticated only
3. Admin update: `UPDATE` on storage.objects for bucket `menu-images` → authenticated only
4. Admin delete: `DELETE` on storage.objects for bucket `menu-images` → authenticated only
*/

-- Public read
DROP POLICY IF EXISTS "public_read_menu_images" ON storage.objects;
CREATE POLICY "public_read_menu_images"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'menu-images');

-- Admin insert
DROP POLICY IF EXISTS "admin_insert_menu_images" ON storage.objects;
CREATE POLICY "admin_insert_menu_images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'menu-images' AND auth.uid() IS NOT NULL);

-- Admin update
DROP POLICY IF EXISTS "admin_update_menu_images" ON storage.objects;
CREATE POLICY "admin_update_menu_images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'menu-images' AND auth.uid() IS NOT NULL)
  WITH CHECK (bucket_id = 'menu-images' AND auth.uid() IS NOT NULL);

-- Admin delete
DROP POLICY IF EXISTS "admin_delete_menu_images" ON storage.objects;
CREATE POLICY "admin_delete_menu_images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'menu-images' AND auth.uid() IS NOT NULL);
