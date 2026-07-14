# Supabase Edge Functions for Stripe Integration

## Setup Instructions

### 1. Deploy the Edge Functions

Deploy each function to your Supabase project:

```bash
# Deploy create-checkout-session function
supabase functions deploy create-checkout-session

# Deploy handle-payment-success function  
supabase functions deploy handle-payment-success

# Deploy stripe-webhook function
supabase functions deploy stripe-webhook
```

### 2. Set Environment Variables

Set the required environment variables for your functions:

```bash
# Set your Stripe secret key (use test key for development)
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_STRIPE_TEST_KEY

# After creating the webhook in Stripe dashboard, set the webhook secret
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

### 3. Configure Stripe Webhook

1. Go to your Stripe Dashboard → Developers → Webhooks
2. Click "Add endpoint"
3. Set the endpoint URL to: `https://khuzdeuwqdrjhxgzbgjr.supabase.co/functions/v1/stripe-webhook`
4. Select events to listen to:
   - `checkout.session.completed`
   - `payment_intent.payment_failed`
5. Copy the webhook signing secret and set it as `STRIPE_WEBHOOK_SECRET`

### 4. Test the Integration

1. Use Stripe test cards for testing:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`

2. Monitor function logs:
```bash
supabase functions logs create-checkout-session
supabase functions logs handle-payment-success
supabase functions logs stripe-webhook
```

## Function Descriptions

### create-checkout-session
- Creates a Stripe Checkout session for purchasing credits
- Creates or retrieves Stripe customer
- Returns session ID for redirect

### handle-payment-success
- Called after successful payment redirect
- Verifies payment completion
- Adds credits to user account
- Records payment in database

### stripe-webhook
- Handles Stripe webhook events
- Processes successful payments automatically
- Provides backup for payment processing

## Security Notes

- Never expose the Stripe secret key in client code
- Always verify webhook signatures
- Use Row Level Security (RLS) on database tables
- Test thoroughly with Stripe test mode before going live