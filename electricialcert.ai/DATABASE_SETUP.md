# Database Setup Instructions

## Quick Setup

To set up the required database tables in Supabase, you need to run the SQL migrations.

### Option 1: Manual Setup (Recommended)

1. Go to your Supabase Dashboard: https://app.supabase.com
2. Select your project
3. Navigate to the SQL Editor (SQL icon in the sidebar)
4. Create a new query
5. Copy and paste the contents of each file in order:
   - First: `supabase/migrations/001_create_user_profiles.sql`
   - Second: `supabase/migrations/002_create_certificates.sql`
6. Run each migration by clicking "Run"

### Option 2: Using the Setup Script

1. Add your Supabase service key to `.env.local`:
   ```
   SUPABASE_SERVICE_KEY=your-service-key-here
   ```

2. Run the setup script:
   ```bash
   node setup-database.js
   ```

## Required Tables

### 1. user_profiles
Stores additional user information beyond authentication:
- `id`: Unique identifier
- `user_id`: Links to Supabase auth.users
- `full_name`: User's full name
- `company_name`: Company name (optional)
- `phone`: Phone number (optional)
- `email`: Email address

### 2. certificates
Stores electrical certificates:
- `id`: Unique identifier
- `user_id`: Owner of the certificate
- `certificate_no`: Certificate number
- `type`: Certificate type (EICR, EICS, MW, etc.)
- `client_name`: Client name
- `address`: Installation address
- `status`: draft, completed, or review
- `data`: JSON data for certificate details
- `created_at`: Creation timestamp
- `modified_date`: Last modification timestamp

## Troubleshooting

### "user_profiles table not found" error
This means the migrations haven't been run yet. Follow the setup instructions above.

### Authentication errors
Make sure your Supabase URL and Anon Key are correctly set in `.env.local`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Row Level Security (RLS) errors
The migrations include RLS policies that ensure users can only access their own data. If you're having issues, check that:
1. RLS is enabled on the tables
2. The policies are correctly applied
3. You're authenticated when making requests

## Testing the Setup

After running the migrations, you should be able to:
1. Sign up for a new account at `/signup`
2. Log in at `/login`
3. View the dashboard at `/dashboard`
4. Create and manage certificates

## Next Steps

Once the database is set up, you can:
- Create your first account
- Start creating electrical certificates
- Use the AI voice assistant for help
- Manage clients and installations