-- =====================================================
-- SECURITY VERIFICATION SCRIPT
-- =====================================================
-- Run this to verify all security measures are in place

-- =====================================================
-- 1. CHECK DATABASE SCHEMA
-- =====================================================
\echo '=== CHECKING DATABASE SCHEMA ==='

-- Verify profiles table has role column with correct constraints
SELECT 
    column_name,
    data_type,
    column_default,
    is_nullable
FROM information_schema.columns
WHERE table_name = 'profiles' AND column_name = 'role';

-- Check role constraint
SELECT 
    con.conname as constraint_name,
    pg_get_constraintdef(con.oid) as constraint_definition
FROM pg_constraint con
JOIN pg_class rel ON rel.oid = con.conrelid
WHERE rel.relname = 'profiles'
AND pg_get_constraintdef(con.oid) LIKE '%role%';

-- =====================================================
-- 2. CHECK ROW LEVEL SECURITY STATUS
-- =====================================================
\echo '=== CHECKING RLS STATUS ==='

SELECT 
    schemaname,
    tablename,
    CASE WHEN rowsecurity THEN '✓ ENABLED' ELSE '✗ DISABLED' END as rls_status
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN (
    'profiles', 'categories', 'products', 'product_variants',
    'wishlists', 'cart_items', 'addresses', 'orders', 
    'order_items', 'coupons', 'reviews'
)
ORDER BY tablename;

-- =====================================================
-- 3. CHECK SECURITY POLICIES
-- =====================================================
\echo '=== CHECKING SECURITY POLICIES ==='

-- Count policies per table
SELECT 
    tablename,
    COUNT(*) as policy_count
FROM pg_policies 
WHERE schemaname = 'public'
GROUP BY tablename
ORDER BY tablename;

-- List all policies
SELECT 
    tablename,
    policyname,
    cmd as operation,
    CASE 
        WHEN qual IS NOT NULL THEN '✓' 
        ELSE '✗' 
    END as has_using_clause,
    CASE 
        WHEN with_check IS NOT NULL THEN '✓' 
        ELSE '✗' 
    END as has_check_clause
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- =====================================================
-- 4. CHECK ADMIN FUNCTION
-- =====================================================

SELECT 
    p.proname as function_name,
    pg_get_functiondef(p.oid) as function_definition
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
AND p.proname = 'is_admin';

-- =====================================================
-- 5. CHECK ADMIN USERS
-- =====================================================

-- List all admin users
SELECT 
    id,
    email,
    full_name,
    role,
    created_at
FROM profiles 
WHERE role = 'admin'
ORDER BY created_at;

-- Count users by role
SELECT 
    role,
    COUNT(*) as user_count
FROM profiles 
GROUP BY role;

-- =====================================================
-- 6. CHECK AUDIT LOG TABLE (if exists)
-- =====================================================
\echo '=== CHECKING AUDIT LOG ==='

SELECT 
    table_name,
    CASE WHEN EXISTS (
        SELECT 1 FROM information_schema.tables 
        WHERE table_name = 'admin_audit_log'
    ) THEN '✓ EXISTS' ELSE '✗ NOT FOUND' END as status
FROM (SELECT 'admin_audit_log' as table_name) t;

-- Recent audit log entries (if table exists)
SELECT 
    al.*,
    p.email as admin_email
FROM admin_audit_log al
LEFT JOIN profiles p ON p.id = al.admin_id
ORDER BY al.created_at DESC
LIMIT 10;

-- =====================================================
-- 7. TEST SECURITY WITH SAMPLE QUERIES
-- =====================================================
\echo '=== SECURITY TEST QUERIES ==='

-- Test 1: Can anonymous users see draft products? (should be 0 or empty)
SELECT COUNT(*) as draft_products_visible_to_public
FROM products 
WHERE status = 'draft';

-- Test 2: Check admin-only tables
SELECT 
    'coupons' as table_name,
    COUNT(*) as total_records
FROM coupons
UNION ALL
SELECT 
    'admin_audit_log' as table_name,
    COUNT(*) as total_records
FROM admin_audit_log;

-- =====================================================
-- 8. SECURITY CHECKLIST SUMMARY
-- =====================================================
\echo '=== SECURITY CHECKLIST SUMMARY ==='

SELECT 
    'Role Column Exists' as check_item,
    CASE WHEN EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'profiles' AND column_name = 'role'
    ) THEN '✓ PASS' ELSE '✗ FAIL' END as status
UNION ALL
SELECT 
    'RLS Enabled on Profiles' as check_item,
    CASE WHEN EXISTS (
        SELECT 1 FROM pg_tables 
        WHERE tablename = 'profiles' AND rowsecurity = true
    ) THEN '✓ PASS' ELSE '✗ FAIL' END as status
UNION ALL
SELECT 
    'is_admin() Function Exists' as check_item,
    CASE WHEN EXISTS (
        SELECT 1 FROM pg_proc 
        WHERE proname = 'is_admin'
    ) THEN '✓ PASS' ELSE '✗ FAIL' END as status
UNION ALL
SELECT 
    'Admin Users Exist' as check_item,
    CASE WHEN EXISTS (
        SELECT 1 FROM profiles WHERE role = 'admin'
    ) THEN '✓ PASS' ELSE '✗ FAIL' END as status
UNION ALL
SELECT 
    'Profiles Policies Exist' as check_item,
    CASE WHEN EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'profiles'
    ) THEN '✓ PASS' ELSE '✗ FAIL' END as status
UNION ALL
SELECT 
    'Products Policies Exist' as check_item,
    CASE WHEN EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'products'
    ) THEN '✓ PASS' ELSE '✗ FAIL' END as status
UNION ALL
SELECT 
    'Categories Policies Exist' as check_item,
    CASE WHEN EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'categories'
    ) THEN '✓ PASS' ELSE '✗ FAIL' END as status;

-- =====================================================
-- 9. RECOMMENDATIONS
-- =====================================================
\echo '=== RECOMMENDATIONS ==='

-- Check for users without profiles
SELECT 
    'Users without profiles' as issue,
    COUNT(*) as count
FROM auth.users au
WHERE NOT EXISTS (
    SELECT 1 FROM profiles p 
    WHERE p.id = au.id
);

-- Check for profiles without role
SELECT 
    'Profiles without role' as issue,
    COUNT(*) as count
FROM profiles
WHERE role IS NULL;

-- =====================================================
-- END OF VERIFICATION
-- =====================================================
\echo '=== VERIFICATION COMPLETE ==='
\echo 'Review the results above to ensure all security measures are in place.'
\echo 'All checks should show ✓ PASS status.'
