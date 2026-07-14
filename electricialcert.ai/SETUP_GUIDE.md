# 🚀 Quick Setup Guide for ElectricalCertAI

## The Problem
You're seeing "Failed to fetch" because your Supabase credentials aren't configured yet.

## The Solution
You need to set up your API keys in the `.env.local` file.

## Step 1: Get Your Supabase Credentials

1. **Go to Supabase**: https://supabase.com/dashboard
2. **Create a new project** (if you don't have one):
   - Click "New Project"
   - Choose an organization
   - Enter project name: "ElectricalCertAI"
   - Enter database password (save this!)
   - Choose region closest to you
   - Click "Create new project"

3. **Get your API credentials**:
   - Go to Settings → API
   - Copy the "Project URL" (looks like: `https://abcdefgh.supabase.co`)
   - Copy the "anon public" key (long string starting with `eyJ...`)

## Step 2: Configure Your Environment

Edit the file: `/Users/apple/Desktop/ElectricalCertAI/electricialcert.ai/.env.local`

Replace the empty values with your actual credentials:

```bash
# Google Gemini AI API Key
GEMINI_API_KEY=your_gemini_key_here

# Supabase Configuration
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...

# Google Maps API Key (optional for now)
GOOGLE_MAPS_API_KEY=
```

## Step 3: Get Google Gemini API Key (Optional for testing auth)

1. Go to: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key and add it to `.env.local`

## Step 4: Restart the Development Server

```bash
# Stop the current server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

## Step 5: Test the Login

- Try creating an account with your email
- Check your email for confirmation (if signup email confirmation is enabled)
- Or try signing in if you already have an account

## 🔧 Troubleshooting

### Still getting "Failed to fetch"?
1. Double-check your Supabase URL format: `https://your-project-id.supabase.co`
2. Make sure there are no extra spaces in your `.env.local` file
3. Restart the dev server after making changes
4. Check the browser console for specific error messages

### Need help with Supabase setup?
1. Make sure your project is fully deployed (can take a few minutes)
2. Check that your project is active in the Supabase dashboard
3. Verify you're using the correct API keys from the right project

### Want to test without full setup?
You can temporarily disable authentication by modifying the code, but you'll need Supabase for the full app functionality.
