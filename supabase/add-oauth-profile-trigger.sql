-- =====================================================
-- ADD AUTOMATIC PROFILE CREATION FOR OAUTH USERS
-- =====================================================
-- Run this in Supabase SQL Editor to add the missing trigger
-- This fixes the issue where OAuth users don't get profiles automatically

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- Function to handle new user registration
-- Automatically creates a profile when a user signs up
-- Works for both email/password AND OAuth (Google, GitHub, etc.)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert new profile with data from auth.users
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (
    NEW.id,                                                           -- Same ID as auth.users
    NEW.email,                                                        -- Email from signup
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',                          -- Google provides 'full_name'
      NEW.raw_user_meta_data->>'name',                               -- Some providers use 'name'
      ''                                                              -- Default to empty if not provided
    ),
    NEW.raw_user_meta_data->>'avatar_url',                           -- Profile picture from OAuth provider
    'customer'                                                        -- Default role (can be upgraded to 'admin' later)
  );
  RETURN NEW;
EXCEPTION
  WHEN unique_violation THEN
    -- If profile already exists (shouldn't happen, but just in case), do nothing
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger that fires when new user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW 
  EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- VERIFICATION
-- =====================================================
-- Check if trigger was created successfully
SELECT 
    trigger_name,
    event_object_table,
    action_statement
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';

-- Check if function was created successfully
SELECT 
    proname as function_name,
    prosrc as function_code
FROM pg_proc
WHERE proname = 'handle_new_user';

-- =====================================================
-- TEST THE TRIGGER (Optional)
-- =====================================================
-- If you want to test, you can manually insert a test user in Supabase Dashboard
-- Go to: Authentication → Users → Add User
-- After creating the user, check if profile was created:

-- SELECT 
--     u.id,
--     u.email,
--     u.provider,
--     p.full_name,
--     p.avatar_url,
--     p.role,
--     p.created_at
-- FROM auth.users u
-- LEFT JOIN profiles p ON p.id = u.id
-- WHERE u.email = 'test@example.com';

-- =====================================================
-- NOTES
-- =====================================================
-- After running this:
-- 1. New email/password signups will automatically get profiles
-- 2. New Google OAuth logins will automatically get profiles
-- 3. New GitHub OAuth logins will automatically get profiles
-- 4. All users start with role = 'customer'
-- 5. To make someone admin: UPDATE profiles SET role = 'admin' WHERE email = '...'
-- =====================================================
