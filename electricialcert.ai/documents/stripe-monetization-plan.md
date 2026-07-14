# ElectricalCertAI Monetization Plan

## Overview

This document outlines the implementation plan for monetizing ElectricalCertAI using Stripe as the payment processor. The primary monetization strategy includes a subscription model for "AISparky" premium features with an additional per-certificate charge.

## Market Analysis

### Competitor Pricing (Certificate Credits)
All prices below are exclusive of VAT:

| Credits | Price Per Credit | Notes |
|---------|-----------------|-------|
| 10      | £1.10 each      | Credits never expire |
| 25      | £1.05 each      | Credits never expire |
| 100     | £0.99 each      | Credits never expire |
| 250     | £0.96 each      | Credits never expire |
| 500     | £0.94 each      | Credits never expire |
| 1000    | £0.88 each      | Credits never expire |

### Proposed ElectricalCertAI Pricing Strategy

#### Credit-Based System
| Credits | Price Per Credit | Discount vs. Base Rate | Notes |
|---------|-----------------|------------------------|-------|
| 10      | £0.99 each      | 0%                     | Base rate, credits never expire |
| 25      | £0.95 each      | 4%                     | Credits never expire |
| 100     | £0.89 each      | 10%                    | Credits never expire |
| 250     | £0.85 each      | 14%                    | Credits never expire |
| 500     | £0.80 each      | 19%                    | Credits never expire |
| 1000    | £0.75 each      | 24%                    | Credits never expire |

#### Subscription Model
| Plan     | Monthly Cost | Features                                              | Certificate Cost |
|----------|-------------|-------------------------------------------------------|------------------|
| Standard | £0          | Basic certificate generation                          | £1.20 per certificate |
| Premium  | £9.99       | Access to AISparky AI assistant                       | £0.85 per certificate |
| Pro      | £19.99      | AISparky AI + priority support + advanced analytics   | £0.65 per certificate |

#### Competitive Advantages
- **Slightly lower per-certificate pricing** than competitors for bulk purchases
- **Subscription model** offering additional value beyond just certificates
- **AISparky AI assistant** as a unique differentiator
- **Flexible hybrid model** allowing customers to choose between pay-as-you-go or subscription

## Subscription Features

### AISparky Subscription
- **Base subscription**: Access to AI-powered "Ask Sparky" assistant
- **Additional cost**: £0.50 per certificate generated
- **Payment processor**: Stripe
- **Billing cycle**: Monthly/Annual options

## Implementation Requirements

### 1. Stripe Integration

#### Backend Requirements
- Stripe SDK installation
- Environment variables for Stripe API keys
- Secure webhook handling for payment events
- Database schema updates for:
  - User subscription status
  - Payment history
  - Usage tracking

#### API Endpoints Needed
- `/api/create-checkout-session` - Initiate subscription checkout
- `/api/create-portal-session` - Access customer billing portal
- `/api/webhooks` - Handle Stripe events
- `/api/certificate-billing` - Handle per-certificate charges

#### Frontend Components
- Subscription toggle in user settings
- Payment method management UI
- Usage statistics and billing history
- Subscription status indicators

### 2. Certificate Layout & PDF Generation

#### Requirements
- Consistent, professional certificate layout
- Conversion of HTML/React components to PDF
- Support for different certificate types
- Digital signature embedding
- Company branding/logo placement

#### Implementation Options
- React-PDF for PDF generation
- HTML-to-PDF conversion library (jsPDF, pdfmake)
- Server-side PDF generation (if needed for complex layouts)

### 3. Email Integration

#### Requirements
- Automated email sending after certificate generation
- PDF certificate attachment
- Customizable email templates
- Email delivery tracking
- Recipient management

#### Implementation Options
- Email service provider integration (SendGrid, Amazon SES)
- HTML email templates with branding
- Email scheduling and retry logic
- Email delivery confirmation

## Technical Implementation Plan

### Phase 1: Stripe Integration Setup
1. Install required packages:
   ```bash
   npm install @stripe/stripe-js @stripe/react-stripe-js stripe
   ```
2. Set up environment variables:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```
3. Create subscription product and price in Stripe dashboard
4. Implement user subscription status in database schema
5. Build checkout flow for subscription sign-up

### Phase 2: Per-Certificate Billing
1. Implement usage tracking for certificate generation
2. Create metering functionality to track certificate counts
3. Build payment capture system for per-certificate charges
4. Implement usage caps and alerts

### Phase 3: Certificate Layout & PDF Generation
1. Design standardized certificate templates
2. Implement React-to-PDF conversion system
3. Add certificate preview functionality
4. Ensure mobile responsiveness of generated PDFs

### Phase 4: Email Integration
1. Set up email service provider integration
2. Create email templates for certificate delivery
3. Implement email sending on certificate completion
4. Add email tracking and delivery confirmation

## User Experience

### Subscription Flow
1. User navigates to Settings/Subscription
2. User selects subscription plan
3. User completes Stripe checkout
4. AISparky features are immediately enabled
5. Per-certificate charges are applied automatically

### Certificate Generation Flow
1. User creates/completes a certificate
2. System checks subscription status
3. Certificate is generated with professional layout
4. PDF is automatically created
5. Email with PDF attachment is sent to specified recipient
6. User is charged £0.50 (if subscribed)

## Testing Strategy

### Payment Testing
- Use Stripe test mode for development
- Test successful subscription flows
- Test failed payment scenarios
- Test subscription cancellation

### PDF Generation Testing
- Test across different certificate types
- Verify layout consistency
- Test large certificates with many entries
- Test on different devices and screen sizes

### Email Testing
- Verify email delivery
- Test attachment handling
- Test various recipient scenarios
- Test email template rendering

## Rollout Plan

### Phase 1 (2 weeks)
- Basic Stripe integration
- Subscription management

### Phase 2 (2 weeks)
- Per-certificate billing
- Usage tracking

### Phase 3 (1 week)
- PDF generation
- Certificate layout finalization

### Phase 4 (1 week)
- Email integration
- Final testing and deployment

## Future Considerations

- Volume discounts for high-usage customers
- Additional premium features
- Bundle pricing options
- White-label reseller options
