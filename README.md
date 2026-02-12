# Reshmiz Collection - E-Commerce Platform

A full-featured fashion and lifestyle e-commerce platform built with Next.js 14, Supabase, and Stripe for payment processing.

## 🚀 Features

### Customer Features
- **Authentication**: Email/Password and OAuth (Google, GitHub)
- **Product Browsing**: View products by category, trending, new arrivals, and offers
- **Product Search**: Search and filter products
- **Shopping Cart**: Add, update, and remove items
- **Wishlist**: Save products for later
- **Checkout**: Secure checkout with Stripe
- **Order Management**: Track orders and view order history
- **User Profile**: Manage account details and addresses
- **Coupons**: Apply discount codes at checkout

### Admin Features
- **Dashboard**: Overview of sales, orders, and products
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and update order status
- **Category Management**: Organize products into categories
- **Coupon Management**: Create and manage discount coupons
- **User Management**: View customer information

### Support Features
- Order tracking
- Returns and refunds
- FAQ page
- Contact form
- About page
- Terms of Service
- Privacy Policy

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (Email, OAuth)
- **Payment**: Stripe
- **Styling**: Tailwind CSS
- **State Management**: Zustand (optional)
- **Icons**: React Icons
- **Notifications**: React Hot Toast
- **Language**: TypeScript

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account
- Stripe account

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema:
   - Execute `supabase/schema.sql` (includes auto-profile creation for OAuth)
   - Execute `supabase/policies.sql`
3. Enable authentication providers (Email is required, OAuth is optional):
   - Go to Authentication > Providers
   - **Email provider**: Should be enabled by default
   - **Google OAuth** (optional): See [SETUP_OAUTH.md](SETUP_OAUTH.md) for setup instructions
   - **GitHub OAuth** (optional): See [SETUP_OAUTH.md](SETUP_OAUTH.md) for setup instructions
4. Get your project credentials from Settings > API

**Important:** The schema includes a trigger that automatically creates user profiles for both email/password AND OAuth signups. See [OAUTH_DATABASE_FLOW.md](OAUTH_DATABASE_FLOW.md) for details on how OAuth authentication works with the database.

**Note:** Email/password authentication works out of the box. Google and GitHub OAuth are optional features that require additional setup. See [SETUP_OAUTH.md](SETUP_OAUTH.md) for details.

### 3. Set Up Stripe

1. Create account at [stripe.com](https://stripe.com)
2. Get your API keys from Developers > API keys
3. Set up webhook endpoint:
   - URL: `https://yourdomain.com/api/webhook`
   - Events: `checkout.session.completed`, `payment_intent.payment_failed`

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Create Admin Account

To access admin features:

1. **Quick Demo Method**: 
   - Go to Supabase Dashboard → Authentication → Users
   - Create user with email: `lifnirabiya@gmail.com` and password: `lifni@2002`
   - Run SQL: `UPDATE profiles SET role = 'admin' WHERE email = 'lifnirabiya@gmail.com';`
   - Use the **"Fill Admin Credentials"** button on the login page
   
2. **Custom Admin**: See [ADMIN_DEMO_SETUP.md](ADMIN_DEMO_SETUP.md) for detailed instructions

The admin dashboard will be available at `/admin` after login.

## 📁 Project Structure

```
├── app/                      # Next.js app directory
│   ├── (pages)/             # Customer-facing pages
│   ├── admin/               # Admin dashboard
│   ├── api/                 # API routes
│   ├── auth/                # Authentication pages
│   └── layout.tsx           # Root layout
├── components/              # Reusable components
│   ├── layout/              # Layout components
│   └── products/            # Product components
├── lib/                     # Utilities and helpers
│   ├── supabase/            # Supabase clients
│   └── types.ts             # TypeScript types
├── supabase/                # Database schema and policies
│   ├── schema.sql           # Database schema
│   └── policies.sql         # Row Level Security policies
└── public/                  # Static files
```

## 🗄️ Database Schema

The database includes the following tables:

- `profiles` - User profiles
- `categories` - Product categories
- `products` - Product catalog
- `product_variants` - Product variations (size, color)
- `cart_items` - Shopping cart
- `wishlists` - User wishlists
- `addresses` - Shipping addresses
- `orders` - Order records
- `order_items` - Order line items
- `coupons` - Discount coupons
- `reviews` - Product reviews

## 🔐 Authentication

The app supports multiple authentication methods:

1. **Email/Password**: Traditional signup/login (✅ Works out of the box)
2. **Google OAuth**: Sign in with Google (⚠️ Requires setup - see [SETUP_OAUTH.md](SETUP_OAUTH.md))
3. **GitHub OAuth**: Sign in with GitHub (⚠️ Requires setup - see [SETUP_OAUTH.md](SETUP_OAUTH.md))

**Quick Start:** You can use the app immediately with email/password authentication. OAuth providers are optional and can be added later.

To set up OAuth providers, follow the detailed instructions in [SETUP_OAUTH.md](SETUP_OAUTH.md).

## 💳 Payment Integration

Stripe handles all payment processing:

1. Customer enters shipping info at checkout
2. Stripe Checkout session is created
3. Customer completes payment on Stripe
4. Webhook confirms payment
5. Order status is updated
6. Cart is cleared

## 👨‍💼 Admin Access

To make a user an admin:

1. Go to Supabase Dashboard > Table Editor
2. Find the user in `profiles` table
3. Set `role` to `admin`

Admin users can access `/admin` dashboard.

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Configure Stripe Webhook

After deployment, update Stripe webhook URL to your production domain.

## 📝 Sample Data

To add sample products:

1. Log in as admin
2. Go to Admin Dashboard
3. Click "Add Product"
4. Fill in product details

Or insert directly via SQL in Supabase.

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- Authentication required for user-specific operations
- Admin role required for management operations
- Payment processing handled by Stripe (PCI compliant)
- Environment variables for sensitive data

## 📧 Support

For issues or questions:
- Email: support@estore.com
- Phone: 1-800-ESTORE-1

## 📄 License

This project is for educational/portfolio purposes.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for backend infrastructure
- Stripe for payment processing
- Tailwind CSS for styling utilities

---

**Happy Coding! 🎉**
