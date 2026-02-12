-- =====================================================
-- COMPLETE ADMIN SECURITY SETUP FOR E-COMMERCE SITE
-- =====================================================
-- This script ensures all security layers are properly configured
-- Run this in your Supabase SQL Editor

-- =====================================================
-- 1. VERIFY ROLE COLUMN EXISTS
-- =====================================================
-- Check if role column exists in profiles table
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'profiles' AND column_name = 'role'
    ) THEN
        ALTER TABLE profiles ADD COLUMN role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin'));
        RAISE NOTICE 'Role column added to profiles table';
    ELSE
        RAISE NOTICE 'Role column already exists';
    END IF;
END$$;

-- =====================================================
-- 2. CREATE ADMIN CHECK FUNCTION
-- =====================================================
-- Reusable function to check if a user is an admin
CREATE OR REPLACE FUNCTION is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM profiles 
        WHERE id = user_id AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- 3. ENABLE ROW LEVEL SECURITY ON ALL TABLES
-- =====================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 4. DROP EXISTING POLICIES (for clean slate)
-- =====================================================
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can update any profile role" ON profiles;
DROP POLICY IF EXISTS "Admins can update any profile" ON profiles;

DROP POLICY IF EXISTS "Categories are viewable by everyone" ON categories;
DROP POLICY IF EXISTS "Only admins can insert categories" ON categories;
DROP POLICY IF EXISTS "Only admins can update categories" ON categories;
DROP POLICY IF EXISTS "Only admins can delete categories" ON categories;

DROP POLICY IF EXISTS "Active products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Only admins can insert products" ON products;
DROP POLICY IF EXISTS "Only admins can update products" ON products;
DROP POLICY IF EXISTS "Only admins can delete products" ON products;

DROP POLICY IF EXISTS "Product variants are viewable by everyone" ON product_variants;
DROP POLICY IF EXISTS "Only admins can manage product variants" ON product_variants;

-- =====================================================
-- 5. PROFILES TABLE POLICIES
-- =====================================================
-- Everyone can view all profiles
CREATE POLICY "profiles_select_policy" ON profiles FOR SELECT USING (true);

-- Users can insert their own profile
CREATE POLICY "profiles_insert_policy" ON profiles FOR INSERT 
WITH CHECK (auth.uid() = id);

-- Users can update their own profile (excluding role)
CREATE POLICY "profiles_update_own_policy" ON profiles FOR UPDATE 
USING (auth.uid() = id)
WITH CHECK (
    auth.uid() = id 
    AND CASE 
        WHEN is_admin(auth.uid()) THEN true  -- Admins can change their own role
        ELSE role = (SELECT role FROM profiles WHERE id = auth.uid())  -- Regular users cannot change role
    END
);

-- Admins can update any profile including roles
CREATE POLICY "profiles_admin_update_policy" ON profiles FOR UPDATE 
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- =====================================================
-- 6. CATEGORIES TABLE POLICIES
-- =====================================================
-- Everyone can view categories
CREATE POLICY "categories_select_policy" ON categories FOR SELECT USING (true);

-- Only admins can insert categories
CREATE POLICY "categories_insert_policy" ON categories FOR INSERT 
WITH CHECK (is_admin(auth.uid()));

-- Only admins can update categories
CREATE POLICY "categories_update_policy" ON categories FOR UPDATE 
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Only admins can delete categories
CREATE POLICY "categories_delete_policy" ON categories FOR DELETE 
USING (is_admin(auth.uid()));

-- =====================================================
-- 7. PRODUCTS TABLE POLICIES
-- =====================================================
-- Everyone can view active products, admins can view all
CREATE POLICY "products_select_policy" ON products FOR SELECT 
USING (
    status = 'active' 
    OR is_admin(auth.uid())
);

-- Only admins can insert products
CREATE POLICY "products_insert_policy" ON products FOR INSERT 
WITH CHECK (is_admin(auth.uid()));

-- Only admins can update products
CREATE POLICY "products_update_policy" ON products FOR UPDATE 
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Only admins can delete products
CREATE POLICY "products_delete_policy" ON products FOR DELETE 
USING (is_admin(auth.uid()));

-- =====================================================
-- 8. PRODUCT VARIANTS TABLE POLICIES
-- =====================================================
-- Everyone can view product variants
CREATE POLICY "product_variants_select_policy" ON product_variants FOR SELECT USING (true);

-- Only admins can manage product variants
CREATE POLICY "product_variants_admin_policy" ON product_variants FOR ALL 
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- =====================================================
-- 9. ORDERS TABLE POLICIES (Enhanced Admin Access)
-- =====================================================
DROP POLICY IF EXISTS "Users can view own orders" ON orders;
DROP POLICY IF EXISTS "Users can create own orders" ON orders;
DROP POLICY IF EXISTS "Only admins can update orders" ON orders;
DROP POLICY IF EXISTS "Admins can view all orders" ON orders;

-- Users can view their own orders, admins can view all
CREATE POLICY "orders_select_policy" ON orders FOR SELECT 
USING (
    auth.uid() = user_id 
    OR is_admin(auth.uid())
);

-- Users can create their own orders
CREATE POLICY "orders_insert_policy" ON orders FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Only admins can update orders
CREATE POLICY "orders_update_policy" ON orders FOR UPDATE 
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Only admins can delete orders
CREATE POLICY "orders_delete_policy" ON orders FOR DELETE 
USING (is_admin(auth.uid()));

-- =====================================================
-- 10. COUPONS TABLE POLICIES (Admin Only Management)
-- =====================================================
DROP POLICY IF EXISTS "Active coupons are viewable by everyone" ON coupons;
DROP POLICY IF EXISTS "Only admins can manage coupons" ON coupons;

-- Everyone can view active coupons
CREATE POLICY "coupons_select_policy" ON coupons FOR SELECT 
USING (is_active = true OR is_admin(auth.uid()));

-- Only admins can create coupons
CREATE POLICY "coupons_insert_policy" ON coupons FOR INSERT 
WITH CHECK (is_admin(auth.uid()));

-- Only admins can update coupons
CREATE POLICY "coupons_update_policy" ON coupons FOR UPDATE 
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Only admins can delete coupons
CREATE POLICY "coupons_delete_policy" ON coupons FOR DELETE 
USING (is_admin(auth.uid()));

-- =====================================================
-- 11. CREATE ADMIN AUDIT LOG TABLE (Optional but Recommended)
-- =====================================================
CREATE TABLE IF NOT EXISTS admin_audit_log (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    admin_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    table_name TEXT NOT NULL,
    record_id TEXT,
    old_values JSONB,
    new_values JSONB,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS on audit log
ALTER TABLE admin_audit_log ENABLE ROW LEVEL SECURITY;

-- Only admins can view audit logs
CREATE POLICY "audit_log_select_policy" ON admin_audit_log FOR SELECT 
USING (is_admin(auth.uid()));

-- Only admins can insert audit logs
CREATE POLICY "audit_log_insert_policy" ON admin_audit_log FOR INSERT 
WITH CHECK (is_admin(auth.uid()));

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_audit_log_admin_id ON admin_audit_log(admin_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_created_at ON admin_audit_log(created_at);

-- =====================================================
-- 12. CREATE FUNCTION TO LOG ADMIN ACTIONS
-- =====================================================
CREATE OR REPLACE FUNCTION log_admin_action(
    p_action TEXT,
    p_table_name TEXT,
    p_record_id TEXT DEFAULT NULL,
    p_old_values JSONB DEFAULT NULL,
    p_new_values JSONB DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    log_id UUID;
BEGIN
    INSERT INTO admin_audit_log (
        admin_id,
        action,
        table_name,
        record_id,
        old_values,
        new_values
    ) VALUES (
        auth.uid(),
        p_action,
        p_table_name,
        p_record_id,
        p_old_values,
        p_new_values
    ) RETURNING id INTO log_id;
    
    RETURN log_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- 13. VERIFICATION QUERIES
-- =====================================================
-- Run these to verify setup

-- Check if RLS is enabled on all tables
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN (
    'profiles', 'categories', 'products', 'product_variants',
    'wishlists', 'cart_items', 'addresses', 'orders', 
    'order_items', 'coupons', 'reviews', 'admin_audit_log'
);

-- Check all policies
SELECT schemaname, tablename, policyname 
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Count admin users
SELECT COUNT(*) as admin_count FROM profiles WHERE role = 'admin';

-- =====================================================
-- 14. GRANT PERMISSIONS
-- =====================================================
-- Grant necessary permissions to authenticated users
GRANT SELECT ON profiles TO authenticated;
GRANT INSERT, UPDATE ON profiles TO authenticated;

GRANT SELECT ON categories TO authenticated, anon;
GRANT INSERT, UPDATE, DELETE ON categories TO authenticated;

GRANT SELECT ON products TO authenticated, anon;
GRANT INSERT, UPDATE, DELETE ON products TO authenticated;

GRANT SELECT ON admin_audit_log TO authenticated;
GRANT INSERT ON admin_audit_log TO authenticated;

-- =====================================================
-- SETUP COMPLETE
-- =====================================================
-- All security policies are now in place!
-- 
-- Next Steps:
-- 1. Create your first admin user (see below)
-- 2. Test admin access
-- 3. Monitor audit logs
--
-- Create First Admin User:
-- UPDATE profiles SET role = 'admin' WHERE email = 'your-email@example.com';
