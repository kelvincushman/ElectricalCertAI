# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy the environment template and configure your API keys:
   `cp .env.example .env.local`
   
   Then edit `.env.local` and add your API keys:
   - `GEMINI_API_KEY`: Get from https://makersuite.google.com/app/apikey
   - `SUPABASE_URL` and `SUPABASE_ANON_KEY`: Get from your Supabase project settings
   - `GOOGLE_MAPS_API_KEY`: Get from Google Cloud Console (enable Places API)
   - `ELEVENLABS_API_KEY`: Get from https://elevenlabs.io/app/settings/api-keys (for voice responses)
3. Run the app:
   `npm run dev`
