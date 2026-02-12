-- =====================================================
-- QUICK ADMIN USER SETUP
-- =====================================================
-- Run this in Supabase SQL Editor to create your first admin user

-- =====================================================
-- RECOMMENDED: CREATE DEMO ADMIN (matches login page)
-- =====================================================
-- This matches the "Admin Quick Login" button on the login page
-- Email: lifnirabiya@gmail.com | Password: lifni@2002
-- First, create the user account at: https://your-project.supabase.co/auth
-- Then run this to make them an admin:

UPDATE profiles 
SET role = 'admin' 
WHERE email = 'lifnirabiya@gmail.com';

-- Verify the update
SELECT email, role, created_at 
FROM profiles 
WHERE email = 'lifnirabiya@gmail.com';

-- =====================================================
-- OPTION 1: CREATE ADMIN BY EMAIL
-- =====================================================
-- Replace 'your-email@example.com' with your actual email
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'your-email@example.com';

-- Verify the update
SELECT email, role, created_at 
FROM profiles 
WHERE email = 'your-email@example.com';

-- =====================================================
-- OPTION 2: CREATE ADMIN BY USER ID
-- =====================================================
-- If you know the user ID
-- UPDATE profiles 
-- SET role = 'admin' 
-- WHERE id = 'your-user-id-here';

-- =====================================================
-- OPTION 3: MAKE FIRST USER AN ADMIN
-- =====================================================
-- Make the very first user in the system an admin
-- UPDATE profiles 
-- SET role = 'admin' 
-- WHERE created_at = (SELECT MIN(created_at) FROM profiles);

-- =====================================================
-- OPTION 4: CREATE ADMIN FOR MULTIPLE USERS
-- =====================================================
-- UPDATE profiles 
-- SET role = 'admin' 
-- WHERE email IN (
--     'admin1@example.com',
--     'admin2@example.com',
--     'admin3@example.com'
-- );

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- List all admin users
SELECT id, email, full_name, role, created_at 
FROM profiles 
WHERE role = 'admin'
ORDER BY created_at DESC;

-- Count users by role
SELECT role, COUNT(*) as count 
FROM profiles 
GROUP BY role;

-- Check if RLS is enabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('profiles', 'products', 'categories', 'orders');

-- View all policies for admin-related tables
SELECT tablename, policyname, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public'
AND tablename IN ('profiles', 'products', 'categories', 'orders')
ORDER BY tablename, policyname;

-- Test is_admin function
-- SELECT is_admin('your-user-id-here');

-- =====================================================
-- TROUBLESHOOTING
-- =====================================================

-- If admin role is not applying, check constraints
SELECT 
    con.conname as constraint_name,
    con.contype as constraint_type,
    pg_get_constraintdef(con.oid) as constraint_definition
FROM pg_constraint con
JOIN pg_class rel ON rel.oid = con.conrelid
WHERE rel.relname = 'profiles'
AND con.conname LIKE '%role%';

-- If you need to recreate the role column
-- ALTER TABLE profiles DROP COLUMN role;
-- ALTER TABLE profiles ADD COLUMN role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin'));
-- UPDATE profiles SET role = 'customer' WHERE role IS NULL;

-- =====================================================
-- REMOVE ADMIN ROLE (if needed)
-- =====================================================
-- UPDATE profiles 
-- SET role = 'customer' 
-- WHERE email = 'user-email@example.com';

-- =====================================================
-- NOTES
-- =====================================================
-- After creating admin user:
-- 1. Log out and log back in
-- 2. Navigate to /admin
-- 3. You should see the admin dashboard
-- 4. Check that admin panel link appears in navigation
