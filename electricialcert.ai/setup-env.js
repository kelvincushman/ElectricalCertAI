#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔧 ElectricalCertAI Environment Setup');
console.log('=====================================\n');

const envPath = path.join(__dirname, '.env.local');

async function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

async function setupEnvironment() {
  console.log('This script will help you set up your environment variables.\n');
  console.log('You can skip any field by pressing Enter (leave it empty for now).\n');

  const geminiKey = await askQuestion('Enter your Google Gemini API Key (from https://makersuite.google.com/app/apikey): ');
  const supabaseUrl = await askQuestion('Enter your Supabase URL (e.g., https://your-project.supabase.co): ');
  const supabaseKey = await askQuestion('Enter your Supabase Anon Key: ');
  const googleMapsKey = await askQuestion('Enter your Google Maps API Key (optional): ');

  const envContent = `# Google Gemini AI API Key
# Get your API key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY=${geminiKey}

# Supabase Configuration
# Get these from your Supabase project settings: https://supabase.com/dashboard
SUPABASE_URL=${supabaseUrl}
SUPABASE_ANON_KEY=${supabaseKey}

# Google Maps API Key (for address autocomplete)
# Get your API key from: https://console.cloud.google.com/apis/credentials
# Make sure to enable the Places API
GOOGLE_MAPS_API_KEY=${googleMapsKey}
`;

  fs.writeFileSync(envPath, envContent);
  
  console.log('\n✅ Environment file created successfully!');
  console.log(`📁 File location: ${envPath}`);
  
  if (!geminiKey || !supabaseUrl || !supabaseKey) {
    console.log('\n⚠️  Some API keys are missing. You can:');
    console.log('1. Run this script again: node setup-env.js');
    console.log('2. Edit .env.local manually');
    console.log('3. The app will show connection errors until all keys are configured');
  } else {
    console.log('\n🚀 All required keys configured! You can now run: npm run dev');
  }
  
  rl.close();
}

setupEnvironment().catch(console.error);
