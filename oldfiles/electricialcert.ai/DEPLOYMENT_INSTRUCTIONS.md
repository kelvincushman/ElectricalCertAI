# Edge Functions Deployment Instructions

## Option 1: Using Supabase CLI (Recommended)

1. Install Supabase CLI if not already installed:
   ```bash
   brew install supabase/tap/supabase
   ```

2. Link your project:
   ```bash
   supabase link --project-ref khuzdeuwqdrjhxgzbgjr
   ```

3. Run the deployment script:
   ```bash
   ./deploy-edge-functions.sh
   ```

## Option 2: Manual Deployment via Dashboard

1. **Go to your Supabase Dashboard**
   - Navigate to: https://app.supabase.com/project/khuzdeuwqdrjhxgzbgjr/functions

2. **Create the functions one by one:**

   ### Function 1: create-checkout-session
   - Click "New Function"
   - Name: `create-checkout-session`
   - Copy the code from: `/supabase/functions/create-checkout-session/index.ts`
   - Click "Deploy"

   ### Function 2: handle-payment-success
   - Click "New Function"
   - Name: `handle-payment-success`
   - Copy the code from: `/supabase/functions/handle-payment-success/index.ts`
   - Click "Deploy"

   ### Function 3: stripe-webhook
   - Click "New Function"
   - Name: `stripe-webhook`
   - Copy the code from: `/supabase/functions/stripe-webhook/index.ts`
   - Click "Deploy"

3. **Set Environment Variables**
   - Go to Settings → Edge Functions
   - Add the following secrets:
     ```
     STRIPE_SECRET_KEY = sk_test_YOUR_STRIPE_TEST_KEY
     ```

## Configure Stripe Webhook

1. **Go to Stripe Dashboard**
   - Navigate to: https://dashboard.stripe.com/test/webhooks

2. **Add endpoint**
   - Click "Add endpoint"
   - Endpoint URL: `https://khuzdeuwqdrjhxgzbgjr.supabase.co/functions/v1/stripe-webhook`
   - Events to send:
     - `checkout.session.completed`
     - `payment_intent.payment_failed`

3. **Copy the signing secret**
   - After creating the webhook, copy the signing secret (starts with `whsec_`)
   - Add it to Supabase:
     ```bash
     supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your_secret_here
     ```

## Switch from Mock to Real Stripe Service

Once the Edge Functions are deployed, update your code:

1. Edit `/pages/BuyCredits.tsx`:
   ```typescript
   // Change line 9 from:
   const paymentService = mockStripeService;
   // To:
   const paymentService = stripeService;
   ```

2. Edit `/pages/PaymentSuccess.tsx`:
   ```typescript
   // Change line 9 from:
   const paymentService = mockStripeService;
   // To:
   const paymentService = stripeService;
   ```

## Testing

1. Try purchasing credits again
2. You should be redirected to the real Stripe checkout page
3. Use test card: `4242 4242 4242 4242`
4. After successful payment, credits should be added to your account

## Troubleshooting

If you still get errors:

1. Check function logs:
   ```bash
   supabase functions logs create-checkout-session
   ```

2. Verify environment variables are set:
   ```bash
   supabase secrets list
   ```

3. Test the function directly:
   ```bash
   curl -i --location --request POST 'https://khuzdeuwqdrjhxgzbgjr.supabase.co/functions/v1/create-checkout-session' \
     --header 'Authorization: Bearer YOUR_ANON_KEY' \
     --header 'Content-Type: application/json' \
     --data '{"creditPackageId": "pack_starter"}'
   ```