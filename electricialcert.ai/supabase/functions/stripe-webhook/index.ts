import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@13.11.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') as string, {
  apiVersion: '2023-10-16',
})

const supabaseUrl = Deno.env.get('SUPABASE_URL') as string
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') as string
const endpointSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') as string

serve(async (req) => {
  const signature = req.headers.get('stripe-signature')

  if (!signature) {
    return new Response('No signature', { status: 400 })
  }

  try {
    const body = await req.text()
    const event = stripe.webhooks.constructEvent(body, signature, endpointSecret)

    // Create Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session

        if (session.payment_status === 'paid') {
          const userId = session.metadata?.user_id
          const creditPackageId = session.metadata?.credit_package_id
          const credits = parseInt(session.metadata?.credits || '0')

          if (userId && creditPackageId && credits) {
            // Record the payment
            await supabase
              .from('stripe_payments')
              .insert({
                user_id: userId,
                stripe_payment_intent_id: session.payment_intent as string,
                stripe_customer_id: session.customer as string,
                credit_package_id: creditPackageId,
                amount_pence: session.amount_total || 0,
                currency: session.currency || 'gbp',
                status: 'completed',
                credits_granted: credits,
                metadata: session.metadata,
              })

            // Add credits to user account
            await supabase.rpc('add_credits', {
              p_user_id: userId,
              p_amount: credits,
              p_description: `Purchased ${credits} credits`,
              p_reference_type: 'purchase',
              p_reference_id: creditPackageId,
              p_stripe_payment_intent_id: session.payment_intent as string,
            })
          }
        }
        break
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        
        // Log failed payment attempt
        console.error('Payment failed:', paymentIntent.id)
        
        // You could update a payment record here if needed
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    console.error('Webhook error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400 }
    )
  }
})