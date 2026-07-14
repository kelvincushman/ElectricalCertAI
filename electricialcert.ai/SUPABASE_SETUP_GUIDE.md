# Supabase Setup Guide for ElectricalCertAI

## Step 1: Run the Database Setup

1. **Open your Supabase Dashboard**
   - Go to https://app.supabase.com
   - Select your project

2. **Navigate to SQL Editor**
   - Click on the SQL Editor icon in the left sidebar (it looks like a terminal/command prompt)

3. **Create a New Query**
   - Click on "New query" button

4. **Run the Setup Script**
   - Copy the entire contents of `/supabase/setup-all-tables.sql`
   - Paste it into the SQL editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

5. **Verify Success**
   - You should see "Database setup completed successfully!" in the results
   - Check for any errors in red text

## Step 2: Verify Your Environment Variables

Make sure your `.env.local` file has the correct Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

You can find these in your Supabase Dashboard:
- Go to Settings → API
- Copy the Project URL and anon/public key

## Step 3: Test the Setup

1. **Restart your development server**
   ```bash
   # Stop the server (Ctrl+C) and restart
   npm run dev
   ```

2. **Try to sign up**
   - Go to http://localhost:5175/signup
   - Create a new account
   - You should be redirected to the dashboard after successful signup

## Step 4: Verify Tables Were Created

In Supabase Dashboard:
1. Go to Table Editor (database icon in sidebar)
2. You should see these tables:
   - `user_profiles`
   - `certificates`
   - `clients`
   - `installations`
   - `certificate_templates`

## Troubleshooting

### "user_profiles table not found" error
- Make sure you ran the entire SQL script
- Check that there were no errors when running it
- Try refreshing your Supabase Dashboard

### Authentication errors
- Verify your environment variables are correct
- Make sure you're using the anon/public key, not the service key
- Check that your Supabase project is not paused

### Row Level Security (RLS) errors
- The script enables RLS on all tables for security
- Make sure you're logged in when accessing data
- Check the SQL editor for any policy creation errors

### "Permission denied" errors
- Run this in SQL editor to grant permissions:
  ```sql
  GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
  GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
  ```

## What Gets Created

1. **Tables**:
   - `user_profiles`: Stores additional user information
   - `certificates`: Stores electrical certificates
   - `clients`: Stores client information
   - `installations`: Stores installation locations
   - `certificate_templates`: Stores reusable certificate templates

2. **Security**:
   - Row Level Security (RLS) enabled on all tables
   - Users can only see/edit their own data
   - Automatic profile creation when users sign up

3. **Automation**:
   - Trigger to create user profile on signup
   - Automatic timestamp updates
   - Indexes for better performance

## Next Steps

Once everything is set up:
1. Create your account at `/signup`
2. Log in and explore the dashboard
3. Start creating certificates
4. Add clients and installations
5. Use the AI voice assistant for help

## Need Help?

If you encounter issues:
1. Check the browser console for errors
2. Look at the Supabase logs (in Dashboard → Logs)
3. Verify all environment variables are set correctly
4. Make sure your Supabase project is active (not paused)