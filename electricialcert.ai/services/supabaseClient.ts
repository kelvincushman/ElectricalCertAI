
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    // This will stop the application from loading, but it provides a clear error message
    // in the developer console, which is more helpful than a generic "Failed to fetch"
    // error that occurs later during an API call.
    throw new Error("Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) are not set. The application requires these to connect to the database. Please ensure they are configured in your environment.");
}

// Create and export the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Supabase JS V2+ uses localStorage by default, which is suitable for this app.
    // It will automatically persist the user's session.
    persistSession: true,
    autoRefreshToken: true,
  },
});
