import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@13.11.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') as string, {
  apiVersion: '2023-10-16',
})

const supabaseUrl = Deno.env.get('SUPABASE_URL') as string
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') as string

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { sessionId } = await req.json()

    // Retrieve the session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.payment_status !== 'paid') {
      throw new Error('Payment not completed')
    }

    // Create Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    const userId = session.metadata?.user_id
    const creditPackageId = session.metadata?.credit_package_id
    const credits = parseInt(session.metadata?.credits || '0')

    if (!userId || !creditPackageId || !credits) {
      throw new Error('Missing metadata in session')
    }

    // Record the payment
    const { error: paymentError } = await supabase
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

    if (paymentError) {
      console.error('Error recording payment:', paymentError)
      throw paymentError
    }

    // Add credits to user account using the add_credits function
    const { data, error: creditsError } = await supabase.rpc('add_credits', {
      p_user_id: userId,
      p_amount: credits,
      p_description: `Purchased ${credits} credits`,
      p_reference_type: 'purchase',
      p_reference_id: creditPackageId,
      p_stripe_payment_intent_id: session.payment_intent as string,
    })

    if (creditsError) {
      console.error('Error adding credits:', creditsError)
      throw creditsError
    }

    return new Response(
      JSON.stringify({ success: true, newBalance: data }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )
  } catch (error) {
    console.error('Error handling payment success:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    )
  }
})