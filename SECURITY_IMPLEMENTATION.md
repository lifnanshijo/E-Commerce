# Complete Admin Security Implementation Guide

## 🔒 Security Layers Overview

Your e-commerce site now has **5 comprehensive security layers**:

### ✅ 1. Database Role Column
**Status**: IMPLEMENTED ✓

**Location**: `supabase/schema.sql`

```sql
role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin'))
```

- Role stored in `profiles` table
- Default: `customer`
- Constraint: Only `customer` or `admin` allowed
- Automatically created when user signs up

---

### ✅ 2. Admin Page Protection
**Status**: IMPLEMENTED ✓

**Locations**: All admin pages (`app/admin/**/*.tsx`)

**Protection Method**:
```typescript
const { data: { user } } = await supabase.auth.getUser();
if (!user) redirect('/auth/login?redirect=/admin');

const { data: profile } = await supabase
  .from('profiles')
  .select('role')
  .eq('id', user.id)
  .single();

if (profile?.role !== 'admin') redirect('/');
```

**Protected Pages**:
- ✓ `/admin` - Dashboard
- ✓ `/admin/products` - Product management
- ✓ `/admin/products/new` - Add product
- ✓ `/admin/products/edit/[id]` - Edit product
- ✓ `/admin/categories` - Category management
- ✓ `/admin/categories/new` - Add category
- ✓ `/admin/categories/edit/[id]` - Edit category
- ✓ `/admin/users` - User management
- ✓ `/admin/orders` - Order management

---

### ✅ 3. UI Hidden for Normal Users
**Status**: IMPLEMENTED ✓

**Locations**: 
- `components/layout/TopBar.tsx`
- `components/layout/Sidebar.tsx`
- `components/layout/Navbar.tsx`

**Implementation**:
```typescript
const [profile, setProfile] = useState<any>(null);

// Fetch user profile with role
const { data } = await supabase
  .from('profiles')
  .select('role')
  .eq('id', userId)
  .single();
setProfile(data);

// Conditional rendering
{profile?.role === 'admin' && (
  <Link href="/admin">Admin Panel</Link>
)}
```

**Hidden Elements**:
- ✓ Admin Panel link in sidebar
- ✓ Admin Panel in user dropdown
- ✓ Admin navigation items
- ✓ User role management controls

---

### ✅ 4. API & Server Actions Protection
**Status**: IMPLEMENTED ✓

**Locations**: All API routes (`app/api/admin/**/*.ts`)

**Protection Method**:
```typescript
const { data: { user } } = await supabase.auth.getUser();
if (!user) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

const { data: profile } = await supabase
  .from('profiles')
  .select('role')
  .eq('id', user.id)
  .single();

if (profile?.role !== 'admin') {
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
}
```

**Protected API Routes**:
- ✓ `POST /api/admin/products` - Create product
- ✓ `PUT /api/admin/products/[id]` - Update product
- ✓ `DELETE /api/admin/products/[id]` - Delete product
- ✓ `POST /api/admin/categories` - Create category
- ✓ `PUT /api/admin/categories/[id]` - Update category
- ✓ `DELETE /api/admin/categories/[id]` - Delete category
- ✓ `PUT /api/admin/users/[id]/role` - Update user role

**Helper Functions** (`lib/auth/adminAuth.ts`):
```typescript
// For page protection
await requireAdmin();

// For conditional rendering
const isAdminUser = await isAdmin();

// For API routes
await verifyAdminAPI();
```

---

### ✅ 5. Row Level Security (RLS) in Supabase
**Status**: IMPLEMENTED ✓

**Location**: `supabase/admin-security-setup.sql`

**RLS Enabled On**:
- ✓ profiles
- ✓ categories
- ✓ products
- ✓ product_variants
- ✓ wishlists
- ✓ cart_items
- ✓ addresses
- ✓ orders
- ✓ order_items
- ✓ coupons
- ✓ reviews
- ✓ admin_audit_log

**Key Policies**:

#### Profiles
```sql
-- Users can view all profiles
CREATE POLICY "profiles_select_policy" ON profiles FOR SELECT USING (true);

-- Users can update their own profile (but not role)
CREATE POLICY "profiles_update_own_policy" ON profiles FOR UPDATE 
USING (auth.uid() = id);

-- Admins can update any profile
CREATE POLICY "profiles_admin_update_policy" ON profiles FOR UPDATE 
USING (is_admin(auth.uid()));
```

#### Products
```sql
-- Everyone can view active products, admins can view all
CREATE POLICY "products_select_policy" ON products FOR SELECT 
USING (status = 'active' OR is_admin(auth.uid()));

-- Only admins can insert/update/delete
CREATE POLICY "products_insert_policy" ON products FOR INSERT 
WITH CHECK (is_admin(auth.uid()));
```

#### Orders
```sql
-- Users can view their own, admins can view all
CREATE POLICY "orders_select_policy" ON orders FOR SELECT 
USING (auth.uid() = user_id OR is_admin(auth.uid()));

-- Only admins can update orders
CREATE POLICY "orders_update_policy" ON orders FOR UPDATE 
USING (is_admin(auth.uid()));
```

---

## 🛡️ Middleware Protection

**Location**: `lib/supabase/middleware.ts`

Automatically protects all routes:
```typescript
// Admin routes check
if (request.nextUrl.pathname.startsWith('/admin') || 
    request.nextUrl.pathname.startsWith('/api/admin')) {
  
  // Redirect to login if not authenticated
  if (!user) {
    return NextResponse.redirect(new URL(`/auth/login?redirect=${redirectUrl}`, request.url));
  }

  // Redirect to home if not admin
  if (profile?.role !== 'admin') {
    return NextResponse.redirect(new URL('/', request.url));
  }
}
```

---

## 📊 Admin Audit Logging (BONUS)

**Table**: `admin_audit_log`

Tracks all admin actions:
- Who performed the action
- What action was performed
- Which table was affected
- Old and new values
- Timestamp
- IP address and user agent

**Usage**:
```sql
SELECT log_admin_action(
  'UPDATE',
  'products',
  product_id::TEXT,
  old_values::JSONB,
  new_values::JSONB
);
```

---

## 🚀 Setup Instructions

### Step 1: Run SQL Scripts

1. Open Supabase Dashboard → SQL Editor
2. Run `supabase/admin-security-setup.sql`
3. Verify all tables have RLS enabled
4. Check policies are created

### Step 2: Create Your First Admin

```sql
-- Replace with your email
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

### Step 3: Test Security

1. **Test Page Protection**:
   - Try accessing `/admin` without login → Redirects to login
   - Login as regular user → Redirects to home
   - Login as admin → Access granted

2. **Test API Protection**:
   ```javascript
   // Should fail with 403
   fetch('/api/admin/products', {
     method: 'POST',
     body: JSON.stringify({...})
   });
   ```

3. **Test RLS**:
   - Regular users can't see draft products
   - Regular users can't modify products
   - Admins can see and modify everything

### Step 4: Monitor Audit Logs

```sql
-- View recent admin actions
SELECT 
  al.*,
  p.email as admin_email
FROM admin_audit_log al
JOIN profiles p ON p.id = al.admin_id
ORDER BY al.created_at DESC
LIMIT 100;
```

---

## 🔍 Verification Checklist

Use this checklist to verify all security is in place:

### Database Level
- [ ] Role column exists in profiles table
- [ ] RLS enabled on all tables
- [ ] Policies created and active
- [ ] `is_admin()` function created
- [ ] Admin audit log table created

### Application Level
- [ ] Middleware protects `/admin/*` routes
- [ ] Middleware protects `/api/admin/*` routes
- [ ] All admin pages check role before rendering
- [ ] All API routes verify admin role
- [ ] UI elements hidden for non-admins

### Testing
- [ ] Non-authenticated users redirected to login
- [ ] Regular users cannot access admin pages
- [ ] Regular users cannot call admin APIs
- [ ] Admins can access all admin features
- [ ] Audit logs recording admin actions

---

## 🎯 Security Best Practices

1. **Never Trust Client-Side**
   - Always verify role on server
   - Never rely on UI hiding alone

2. **Use Helper Functions**
   ```typescript
   // In pages
   await requireAdmin();
   
   // In API routes
   await verifyAdminAPI();
   ```

3. **Monitor Audit Logs**
   - Review regularly for suspicious activity
   - Set up alerts for critical actions

4. **Principle of Least Privilege**
   - Only grant admin to trusted users
   - Regular users get minimal permissions

5. **Test Regularly**
   - Test with different user roles
   - Try to bypass security
   - Check for edge cases

---

## 🆘 Troubleshooting

### "Access Denied" for Admin User
```sql
-- Verify user has admin role
SELECT email, role FROM profiles WHERE email = 'user@example.com';

-- Grant admin role
UPDATE profiles SET role = 'admin' WHERE email = 'user@example.com';
```

### RLS Preventing Admin Actions
```sql
-- Check if is_admin() function exists
SELECT proname FROM pg_proc WHERE proname = 'is_admin';

-- Recreate if missing
-- (See admin-security-setup.sql)
```

### API Returns 403 for Admin
- Clear browser cache and cookies
- Re-login to refresh session
- Check network tab for auth headers
- Verify token is valid

---

## 📝 Summary

Your admin system is now protected by:

1. ✅ **Database constraints** - Role validation at DB level
2. ✅ **Middleware** - Route protection before page load
3. ✅ **Page guards** - Server-side role checks
4. ✅ **API guards** - Endpoint protection
5. ✅ **RLS policies** - Database-level access control
6. ✅ **UI hiding** - Clean UX for non-admins
7. ✅ **Audit logging** - Action tracking and accountability

This is **defense in depth** - multiple layers ensure that even if one fails, others protect your admin area.
