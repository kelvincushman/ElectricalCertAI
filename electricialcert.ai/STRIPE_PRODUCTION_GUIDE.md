# Stripe Production Setup Guide

## Overview
This guide will help you convert from Stripe test mode to production mode for accepting real payments.

## Prerequisites
- Stripe account activated for production
- Business details verified in Stripe
- Bank account connected for payouts

## Step 1: Deploy Edge Functions (if not already done)

### Using Supabase CLI:
```bash
# Install Supabase CLI if needed
brew install supabase/tap/supabase

# Link your project
supabase link --project-ref khuzdeuwqdrjhxgzbgjr

# Deploy functions
supabase functions deploy create-checkout-session
supabase functions deploy handle-payment-success
supabase functions deploy stripe-webhook
```

### Set TEST environment variables first:
```bash
# Set your TEST Stripe secret key
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_STRIPE_TEST_KEY
```

## Step 2: Get Production Stripe Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Toggle from "Test mode" to "Live mode" in the top right
3. Go to Developers → API keys
4. Copy your production keys:
   - Publishable key: `pk_live_...`
   - Secret key: `sk_live_...`

⚠️ **IMPORTANT**: Keep your secret key secure! Never commit it to git or expose it publicly.

## Step 3: Create Production Products in Stripe

In LIVE mode on Stripe Dashboard:

1. Go to Products → Add product
2. Create your credit packages:

### Starter Pack
- Name: "Starter Pack - 10 Credits"
- Price: £10.00 (one-time)
- Product ID: Save the price ID (price_...)

### Professional Pack
- Name: "Professional Pack - 50 Credits"
- Price: £40.00 (one-time)
- Product ID: Save the price ID

### Business Pack
- Name: "Business Pack - 100 Credits"
- Price: £70.00 (one-time)
- Product ID: Save the price ID

### Enterprise Pack
- Name: "Enterprise Pack - 500 Credits"
- Price: £300.00 (one-time)
- Product ID: Save the price ID

## Step 4: Update Database with Production Price IDs

Run this SQL in Supabase:

```sql
-- Update credit packages with production Stripe price IDs
UPDATE credit_packages SET stripe_price_id = 'price_YOUR_STARTER_PRICE_ID' WHERE id = 'pack_starter';
UPDATE credit_packages SET stripe_price_id = 'price_YOUR_PROFESSIONAL_PRICE_ID' WHERE id = 'pack_professional';
UPDATE credit_packages SET stripe_price_id = 'price_YOUR_BUSINESS_PRICE_ID' WHERE id = 'pack_business';
UPDATE credit_packages SET stripe_price_id = 'price_YOUR_ENTERPRISE_PRICE_ID' WHERE id = 'pack_enterprise';
```

## Step 5: Set Production Environment Variables

### For Supabase Edge Functions:
```bash
# Set production Stripe secret key
supabase secrets set STRIPE_SECRET_KEY=sk_live_YOUR_LIVE_SECRET_KEY
```

### For your .env file:
```env
# Production Stripe Keys
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_YOUR_LIVE_PUBLISHABLE_KEY
VITE_STRIPE_MODE=production
```

## Step 6: Configure Production Webhook

1. Go to Stripe Dashboard (in LIVE mode)
2. Go to Developers → Webhooks
3. Add endpoint:
   - URL: `https://khuzdeuwqdrjhxgzbgjr.supabase.co/functions/v1/stripe-webhook`
   - Events: 
     - `checkout.session.completed`
     - `payment_intent.succeeded`
     - `payment_intent.payment_failed`
4. Copy the signing secret (whsec_...)
5. Set it in Supabase:
   ```bash
   supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET
   ```

## Step 7: Update Your Code

### 1. Create environment config file:
```typescript
// services/config.ts
export const config = {
  stripe: {
    publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 
      'pk_test_51RpUUfJiXou1DJJ4AwB4PypcKrDmtuQvPGgPxaQytWqmb7B2bFzaeN3knV38Ol0GwBKjp1Buwos7MOJbsKT5cTLH005M0J8Tlu',
    mode: import.meta.env.VITE_STRIPE_MODE || 'test'
  }
};
```

### 2. Update stripeService.ts to use production key:
```typescript
import { loadStripe } from '@stripe/stripe-js';
import { config } from './config';

const stripePromise = loadStripe(config.stripe.publishableKey);
```

### 3. Switch from mockStripeService to stripeService:

In `pages/BuyCredits.tsx`:
```typescript
// Change line 9 from:
const paymentService = mockStripeService;
// To:
const paymentService = stripeService;
```

In `pages/PaymentSuccess.tsx`:
```typescript
// Change line 9 from:
const paymentService = mockStripeService;
// To:
const paymentService = stripeService;
```

## Step 8: Testing Production Setup

### Test with REAL card (small amount):
1. Make a small test purchase (£10 starter pack)
2. Use a real credit/debit card
3. Verify:
   - Payment appears in Stripe Dashboard (Live mode)
   - Credits are added to user account
   - Receipt email is sent

### Production Checklist:
- [ ] Edge Functions deployed
- [ ] Production Stripe keys set in Supabase secrets
- [ ] Production price IDs in database
- [ ] Webhook configured and tested
- [ ] Code updated to use stripeService
- [ ] SSL certificate valid (https://)
- [ ] Error handling tested
- [ ] Refund process documented

## Step 9: Security Considerations

1. **Environment Variables**: Never commit production keys to git
2. **CORS**: Ensure Edge Functions only accept requests from your domain
3. **Rate Limiting**: Consider implementing rate limits
4. **Monitoring**: Set up Stripe radar for fraud protection
5. **PCI Compliance**: Using Stripe Checkout handles this for you

## Step 10: Going Live Checklist

Before accepting real payments:

1. **Legal Requirements**:
   - [ ] Terms of Service updated
   - [ ] Privacy Policy updated
   - [ ] Refund policy defined
   - [ ] VAT/Tax handling configured

2. **Technical Requirements**:
   - [ ] SSL certificate active
   - [ ] Error monitoring in place
   - [ ] Database backups configured
   - [ ] Customer support email ready

3. **Stripe Settings**:
   - [ ] Business details verified
   - [ ] Bank account connected
   - [ ] Tax settings configured
   - [ ] Receipt emails customized

## Rollback Plan

If you need to switch back to test mode:

1. Update environment variables back to test keys
2. Revert code changes in BuyCredits.tsx and PaymentSuccess.tsx
3. Update Supabase secrets back to test keys

## Support

- Stripe Support: https://support.stripe.com
- Supabase Support: https://supabase.com/support
- Your app support: support@electricalcert.ai

## Important Notes

1. **Keep both test and production environments**: Use test mode for development
2. **Monitor early transactions**: Watch the first few real payments closely
3. **Have a support plan**: Be ready to handle customer inquiries
4. **Document everything**: Keep records of all transactions

Remember: Once in production, real money is involved. Double-check everything!