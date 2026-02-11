# OAuth Setup Guide

The error you're seeing means OAuth providers (Google, GitHub) are not enabled in your Supabase project. Follow these steps to fix it:

## 🔧 How to Enable OAuth Providers in Supabase

### Option 1: Enable Google OAuth

1. **Go to Google Cloud Console**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Google+ API**
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it

3. **Create OAuth Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client ID"
   - Application type: Web application
   - Add Authorized redirect URI:
     ```
     https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback
     ```
   - Copy your Client ID and Client Secret

4. **Configure in Supabase**
   - Go to your Supabase Dashboard
   - Navigate to Authentication > Providers
   - Find "Google" and toggle it ON
   - Paste your Client ID and Client Secret
   - Click Save

### Option 2: Enable GitHub OAuth

1. **Go to GitHub Settings**
   - Visit [GitHub Developer Settings](https://github.com/settings/developers)
   - Click "New OAuth App"

2. **Register OAuth Application**
   - Application name: Your app name
   - Homepage URL: `http://localhost:3000` (or your domain)
   - Authorization callback URL:
     ```
     https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback
     ```
   - Click "Register application"
   - Copy your Client ID and generate a Client Secret

3. **Configure in Supabase**
   - Go to your Supabase Dashboard
   - Navigate to Authentication > Providers
   - Find "GitHub" and toggle it ON
   - Paste your Client ID and Client Secret
   - Click Save

### Option 3: Use Email/Password Only (Simplest)

If you don't want to set up OAuth right now, you can:

1. **Just use email/password authentication**
   - The login and signup forms already support email/password
   - This works without any additional configuration
   - OAuth buttons will show a friendly message if clicked

2. **Remove OAuth buttons (Optional)**
   - If you don't plan to use OAuth, you can remove the Google/GitHub buttons from:
     - `app/auth/login/page.tsx`
     - `app/auth/signup/page.tsx`

## ✅ Current Status

- ✅ **Email/Password Auth**: Working (no setup needed)
- ⚠️ **Google OAuth**: Needs setup (optional)
- ⚠️ **GitHub OAuth**: Needs setup (optional)

## 🧪 Testing

After enabling OAuth:

1. Restart your dev server: `npm run dev`
2. Go to login/signup page
3. Click "Continue with Google" or "Continue with GitHub"
4. You should be redirected to the OAuth provider
5. After authorization, you'll be redirected back and signed in

## 📌 Important Notes

- OAuth setup is **optional** - email/password works without it
- The app now shows user-friendly error messages if OAuth isn't configured
- Users can always fall back to email/password authentication

## 🆘 Need Help?

If you continue to have issues:
1. Check your `.env.local` file has correct Supabase credentials
2. Verify your Supabase project is active
3. Make sure you're using the correct callback URL
4. Check browser console for detailed error messages
