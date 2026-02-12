# 🔐 Google OAuth Authentication Flow

## How Google OAuth Works with Your Database

When a user signs in with Google OAuth, here's what happens:

### 1. User Clicks "Continue with Google"
```typescript
// In app/auth/login/page.tsx
const { error } = await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: {
    redirectTo: `${window.location.origin}/auth/callback`,
  },
});
```

### 2. Supabase Handles OAuth Flow
- User is redirected to Google login
- User authorizes your app
- Google sends user data back to Supabase
- **Supabase AUTOMATICALLY creates a record in `auth.users` table**

### 3. Database Tables Involved

#### `auth.users` (Managed by Supabase)
```
This table is automatically populated by Supabase when:
- User signs up with email/password
- User logs in with OAuth (Google, GitHub, etc.)

Contains:
- id (UUID)
- email
- provider (google, email, github, etc.)
- user_metadata (full name, avatar from Google)
```

#### `public.profiles` (Your Custom Table)
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### 4. ⚠️ CRITICAL ISSUE: Missing Profile Creation

**PROBLEM**: Your database is missing a trigger to automatically create profiles!

When a user signs in with Google OAuth:
- ✅ Record created in `auth.users` 
- ❌ NO record created in `profiles`
- ❌ This causes errors when app tries to access user profile

### 5. The Missing Trigger

You need to add this to your `schema.sql`:

```sql
-- Function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url',
    'customer'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create profile when user signs up
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### 6. What This Trigger Does

1. **AFTER INSERT ON auth.users** - Fires when Supabase creates a new user
2. **Automatically creates a profile record** with:
   - Same `id` as auth.users (links them together)
   - Email from Google account
   - Full name from Google profile (`user_metadata`)
   - Avatar URL from Google profile
   - Default role: `'customer'`

### 7. Complete OAuth Flow (With Trigger)

```
┌─────────────────────────────────────────────────────────┐
│ 1. User clicks "Continue with Google"                  │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 2. Redirected to Google                                 │
│    - User logs in with Google                           │
│    - Authorizes your app                                │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 3. Google sends data to Supabase                        │
│    {                                                     │
│      email: "user@gmail.com",                           │
│      full_name: "John Doe",                             │
│      avatar_url: "https://..."                          │
│    }                                                     │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 4. Supabase creates record in auth.users               │
│    INSERT INTO auth.users (id, email, provider...)     │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 5. TRIGGER FIRES: on_auth_user_created                 │
│    └─> handle_new_user() function executes             │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 6. Profile automatically created                        │
│    INSERT INTO profiles (id, email, full_name...)      │
│    - id: same as auth.users.id                          │
│    - email: user@gmail.com                              │
│    - full_name: John Doe                                │
│    - avatar_url: from Google                            │
│    - role: 'customer' (default)                         │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 7. User redirected to /auth/callback                   │
│    Then to homepage (/)                                 │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 8. App can now access user data                        │
│    - auth.users.id (from Supabase Auth)                 │
│    - profiles.role (from your database)                 │
│    - profiles.full_name, avatar, etc.                   │
└─────────────────────────────────────────────────────────┘
```

### 8. Making Google OAuth User an Admin

After a user signs in with Google OAuth, their profile is created with `role = 'customer'`. To make them admin:

```sql
-- Find the user by email
SELECT id, email, full_name, role 
FROM profiles 
WHERE email = 'user@gmail.com';

-- Update to admin
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'user@gmail.com';
```

### 9. Email/Password vs OAuth - Same Process

**Both methods** end up the same:
1. Record in `auth.users` (provider = 'email' or 'google')
2. Record in `profiles` (created by trigger)
3. User can log in and access the app
4. Role management works identically

### 10. Current Status of Your Database

❌ **Missing the trigger** - profiles won't be created automatically for OAuth users

To fix this, you need to:
1. Add the trigger to `schema.sql`
2. Run it in Supabase SQL Editor
3. Test with Google OAuth login

Would you like me to add this trigger to your schema file?

## Summary

**Google OAuth Login:**
- ✅ Supabase handles the OAuth flow
- ✅ Creates record in `auth.users` automatically
- ⚠️ Needs trigger to create record in `profiles`
- ✅ User data (name, avatar) from Google is stored
- ✅ Default role is 'customer'
- ✅ Can be upgraded to 'admin' via SQL update

**Your Next Step:** Add the missing trigger so OAuth users get profiles automatically!
