# Admin Access Setup Guide

Your e-commerce site now has a comprehensive admin system for managing products, categories, and user roles.

## Features

### 1. **Product Management**
- Create, edit, and delete products
- Upload product images
- Set pricing and inventory
- Mark products as featured, trending, or new arrivals
- Set product status (active, draft, archived)

### 2. **Category Management**
- Create, edit, and delete categories
- Add category images and descriptions
- Organize products by category

### 3. **User Role Management**
- View all users
- Promote users to admin or demote to customer
- Manage user permissions

### 4. **Order Management**
- View and manage customer orders
- Track order status

## Admin Routes

- `/admin` - Admin dashboard with statistics
- `/admin/products` - Manage products
- `/admin/products/new` - Add new product
- `/admin/products/edit/[id]` - Edit product
- `/admin/categories` - Manage categories
- `/admin/categories/new` - Add new category
- `/admin/categories/edit/[id]` - Edit category
- `/admin/users` - Manage user roles
- `/admin/orders` - Manage orders

## Creating Your First Admin User

Since the database has Row Level Security enabled, you need to create your first admin user. Here are two methods:

### Method 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **Table Editor** → **profiles**
3. Find your user's profile (use your email to identify it)
4. Click on the `role` field and change it from `customer` to `admin`
5. Save the changes

### Method 2: Using SQL

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Run the following query (replace `YOUR_EMAIL` with your actual email):

```sql
UPDATE profiles
SET role = 'admin'
WHERE email = 'YOUR_EMAIL@example.com';
```

### Method 3: Create Admin Automatically on Signup

You can modify the signup process to automatically make the first user an admin. Add this to your signup logic:

```typescript
// Check if this is the first user
const { count } = await supabase
  .from('profiles')
  .select('*', { count: 'exact', head: true });

const role = count === 0 ? 'admin' : 'customer';

// Create profile with appropriate role
await supabase
  .from('profiles')
  .insert([{
    id: user.id,
    email: user.email,
    role: role
  }]);
```

## Security Features

### Middleware Protection
All admin routes (`/admin/*` and `/api/admin/*`) are protected by middleware that:
- Checks if the user is authenticated
- Verifies the user has an admin role
- Redirects unauthorized users to login or home page

### Database Security
Row Level Security (RLS) policies ensure:
- Only admins can create, update, or delete products and categories
- Only admins can update user roles
- Only admins can view draft/archived products
- Only admins can update order statuses

## API Endpoints

### Products
- `POST /api/admin/products` - Create product
- `GET /api/admin/products` - List products
- `GET /api/admin/products/[id]` - Get product
- `PUT /api/admin/products/[id]` - Update product
- `DELETE /api/admin/products/[id]` - Delete product

### Categories
- `POST /api/admin/categories` - Create category
- `GET /api/admin/categories` - List categories
- `GET /api/admin/categories/[id]` - Get category
- `PUT /api/admin/categories/[id]` - Update category
- `DELETE /api/admin/categories/[id]` - Delete category

### Users
- `PUT /api/admin/users/[id]/role` - Update user role

## Using the Admin Panel

### Adding Products
1. Navigate to `/admin/products`
2. Click "Add New Product"
3. Fill in product details:
   - Name and slug (auto-generated)
   - Description
   - Category
   - Price and compare-at price
   - SKU and stock quantity
   - Image URLs
   - Featured/trending/new arrival flags
   - Status (draft/active/archived)
4. Click "Create Product"

### Managing User Roles
1. Navigate to `/admin/users`
2. Find the user you want to promote/demote
3. Use the role dropdown to change between "customer" and "admin"
4. Changes are saved immediately

### Managing Categories
1. Navigate to `/admin/categories`
2. Click "Add New Category" to create
3. Fill in category name, slug, description, and image URL
4. Click "Create Category"

## Important Notes

- **First Admin**: Make sure to create your first admin user using one of the methods above before accessing the admin panel
- **Role Changes**: Be careful when changing your own role from admin to customer, as you'll lose access to the admin panel
- **Database Updates**: After making changes to the schema or policies, run the SQL files in your Supabase project:
  - Run `supabase/schema.sql` (if not already done)
  - Run `supabase/policies.sql` to apply RLS policies

## Troubleshooting

### Can't access admin panel
- Verify your user has `role = 'admin'` in the profiles table
- Clear your browser cache and cookies
- Try logging out and logging back in

### Can't create/edit products
- Check Supabase RLS policies are enabled
- Verify your admin role is set correctly
- Check browser console for error messages

### Images not displaying
- Ensure image URLs are publicly accessible
- Check CORS settings if using external image hosts
- Verify URLs are valid and properly formatted
