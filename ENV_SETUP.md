# ENVIRONMENT SETUP GUIDE

## Quick Start

1. **Copy the example file:**
   ```bash
   cp .env.local.example .env.local
   ```

2. **Get your Supabase credentials:**
   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Select your project
   - Go to Settings > API
   - Copy the following:
     - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
     - anon/public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - service_role key → `SUPABASE_SERVICE_ROLE_KEY`

3. **Get your Stripe credentials (for payments):**
   - Go to [Stripe Dashboard](https://dashboard.stripe.com)
   - Create account or sign in
   - Switch to **Test Mode** (toggle in dashboard)
   - Go to Developers > API keys
   - Copy the following:
     - Publishable key (starts with `pk_test_`) → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
     - Secret key (starts with `sk_test_`) → `STRIPE_SECRET_KEY`
   - For webhook (optional for now):
     - Go to Developers > Webhooks
     - Add endpoint: `http://localhost:3000/api/webhook`
     - Copy signing secret → `STRIPE_WEBHOOK_SECRET`

4. **Update .env.local with your values**

5. **Restart your dev server:**
   ```bash
   npm run dev
   ```

## Environment Variables

### Required Variables

| Variable | Description | Where to get it |
|----------|-------------|-----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Supabase Dashboard > Settings > API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (secret!) | Supabase Dashboard > Settings > API |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Stripe Dashboard > API keys |
| `STRIPE_SECRET_KEY` | Stripe secret key (secret!) | Stripe Dashboard > API keys |
| `NEXT_PUBLIC_APP_URL` | Your app URL | `http://localhost:3000` (development) |

### Optional Variables

| Variable | Description |
|----------|-------------|
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (for payment confirmations) |

## Important Notes

⚠️ **Never commit `.env.local` to git!** - It's already in `.gitignore`

⚠️ **Use TEST keys in development** - Start with `pk_test_` and `sk_test_`

⚠️ **Keep secret keys secret** - Never share `STRIPE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY`

## Troubleshooting

### "Invalid API Key" Error
- Check that you copied the full key (no extra spaces)
- Make sure you're using TEST keys (not live keys)
- Ensure keys are in `.env.local` (not `.env.local.example`)
- Restart your dev server after changing env variables

### Stripe Payment Issues
- Verify you're in **Test Mode** in Stripe Dashboard
- Use test card numbers: `4242 4242 4242 4242`
- Any future expiry date and any CVC will work
- See [Stripe Test Cards](https://stripe.com/docs/testing)

### Supabase Connection Issues
- Check your project is active in Supabase Dashboard
- Verify the URL format: `https://xxxxx.supabase.co`
- Make sure RLS policies are set up (run SQL migrations)
