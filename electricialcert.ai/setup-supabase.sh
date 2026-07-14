#!/bin/bash

echo "🔧 Setting up Supabase credentials for ElectricalCertAI"
echo "======================================================"

# Your Supabase project details
SUPABASE_URL="https://khuzdeuwqdrjhxgzbgjr.supabase.co"
SUPABASE_ANON_KEY="REDACTED_JWT"

# Create or update .env.local
cat > .env.local << EOF
# Google Gemini AI API Key
# Get your API key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY=

# Supabase Configuration - ElectricalCertAI Project
SUPABASE_URL=${SUPABASE_URL}
SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}

# Google Maps API Key (for address autocomplete)
# Get your API key from: https://console.cloud.google.com/apis/credentials
# Make sure to enable the Places API
GOOGLE_MAPS_API_KEY=
EOF

echo "✅ Supabase credentials configured successfully!"
echo ""
echo "📋 Your Supabase project details:"
echo "   Project: ElectricalCertAI"
echo "   URL: ${SUPABASE_URL}"
echo "   Status: ACTIVE_HEALTHY"
echo ""
echo "⚠️  Still need to configure:"
echo "   - GEMINI_API_KEY (get from https://makersuite.google.com/app/apikey)"
echo "   - GOOGLE_MAPS_API_KEY (optional, for address autocomplete)"
echo ""
echo "🚀 You can now test the authentication!"
