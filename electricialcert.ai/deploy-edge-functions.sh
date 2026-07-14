#!/bin/bash

# Deploy Edge Functions to Supabase
# Run this script from the project root directory

echo "🚀 Deploying Edge Functions to Supabase..."

# Check if supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI not found. Please install it first:"
    echo "brew install supabase/tap/supabase"
    exit 1
fi

# Deploy each function
echo "📦 Deploying create-checkout-session..."
supabase functions deploy create-checkout-session

echo "📦 Deploying handle-payment-success..."
supabase functions deploy handle-payment-success

echo "📦 Deploying stripe-webhook..."
supabase functions deploy stripe-webhook

# Set environment variables
echo "🔐 Setting environment variables..."
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_STRIPE_TEST_KEY

echo "✅ Edge Functions deployed successfully!"
echo ""
echo "Next steps:"
echo "1. Go to Stripe Dashboard → Developers → Webhooks"
echo "2. Add webhook endpoint: https://khuzdeuwqdrjhxgzbgjr.supabase.co/functions/v1/stripe-webhook"
echo "3. Select events: checkout.session.completed, payment_intent.payment_failed"
echo "4. Copy the webhook signing secret"
echo "5. Run: supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here"
echo ""
echo "6. Update your code to use stripeService instead of mockStripeService:"
echo "   - Edit pages/BuyCredits.tsx line 9"
echo "   - Edit pages/PaymentSuccess.tsx line 9"