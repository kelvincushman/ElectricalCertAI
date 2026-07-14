import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      plugins: [react()],
      define: {
        // Google Gemini API
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        
        // Supabase
        'process.env.SUPABASE_URL': JSON.stringify(env.SUPABASE_URL),
        'process.env.SUPABASE_ANON_KEY': JSON.stringify(env.SUPABASE_ANON_KEY),
        
        // Google Maps (for address autocomplete)
        'process.env.GOOGLE_MAPS_API_KEY': JSON.stringify(env.GOOGLE_MAPS_API_KEY),
        
        // ElevenLabs (for text-to-speech)
        'process.env.ELEVENLABS_API_KEY': JSON.stringify(env.ELEVENLABS_API_KEY),
        
        // Langflow (AI Brain)
        'process.env.LANGFLOW_URL': JSON.stringify(env.LANGFLOW_URL),
        'process.env.LANGFLOW_API_KEY': JSON.stringify(env.LANGFLOW_API_KEY),
        'process.env.LANGFLOW_FLOW_ID': JSON.stringify(env.LANGFLOW_FLOW_ID)
      },
      resolve: {
        alias: {
          '@': path.resolve(import.meta.dirname || '.', '.'),
        }
      }
    };
});
