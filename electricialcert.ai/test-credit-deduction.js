// Test script to debug credit deduction
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://khuzdeuwqdrjhxgzbgjr.supabase.co';
const supabaseAnonKey = 'REDACTED_JWT';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testCreditDeduction() {
  console.log('Testing credit deduction...\n');

  try {
    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      console.error('Error getting user:', userError);
      return;
    }
    console.log('User ID:', user.id);

    // Check current balance
    const { data: credits, error: creditsError } = await supabase
      .from('user_credits')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (creditsError) {
      console.error('Error getting credits:', creditsError);
      return;
    }
    console.log('Current credits:', credits);

    // Test the RPC function directly
    console.log('\nTesting RPC deduct_credits...');
    const { data: rpcResult, error: rpcError } = await supabase.rpc('deduct_credits', {
      p_user_id: user.id,
      p_amount: 1,
      p_description: 'Test deduction',
      p_reference_type: 'certificate_generation',
      p_reference_id: 'test-123'
    });

    console.log('RPC result:', { data: rpcResult, error: rpcError });

    // Check balance after
    const { data: creditsAfter, error: creditsAfterError } = await supabase
      .from('user_credits')
      .select('*')
      .eq('user_id', user.id)
      .single();

    console.log('\nCredits after deduction:', creditsAfter);

    // Check transaction history
    const { data: transactions, error: transError } = await supabase
      .from('credit_transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5);

    console.log('\nRecent transactions:', transactions);

  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

// Run the test
testCreditDeduction();