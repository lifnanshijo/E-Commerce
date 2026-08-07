-- =====================================================
-- PRODUCT IMAGE STORAGE SETUP
-- =====================================================
-- Run this in the Supabase SQL editor.
--
-- NOTE: Uploads are performed server-side using the service role key
-- (see /app/api/admin/images/route.ts), which bypasses RLS. The bucket is
-- created automatically on first upload. The policies below additionally
-- allow admin-only access from the browser client as defense in depth.

-- 1. Create the public bucket (5MB max file size, image mime types only)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  5242880,
  ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif', 'image/svg+xml']
)
ON CONFLICT (id) DO UPDATE
  SET public = true,
      file_size_limit = 5242880,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 2. Admin-only Storage policies (bucket_id = 'product-images')
-- The helper function public.is_admin() is defined in policies.sql.
-- These are optional when using server-side (service role) uploads.

DROP POLICY IF EXISTS "Admins can upload product images" ON storage.objects;
CREATE POLICY "Admins can upload product images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-images' AND public.is_admin(auth.uid()));

DROP POLICY IF EXISTS "Admins can update product images" ON storage.objects;
CREATE POLICY "Admins can update product images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images' AND public.is_admin(auth.uid()));

DROP POLICY IF EXISTS "Admins can delete product images" ON storage.objects;
CREATE POLICY "Admins can delete product images" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'product-images' AND public.is_admin(auth.uid()));