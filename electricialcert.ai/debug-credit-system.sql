-- Check current credit state
SELECT * FROM user_credits WHERE user_id = auth.uid();

-- Check credit transactions
SELECT * FROM credit_transactions WHERE user_id = auth.uid() ORDER BY created_at DESC LIMIT 10;

-- Check credit costs
SELECT * FROM credit_costs;

-- Fix any data inconsistencies
UPDATE user_credits 
SET total_purchased = balance + total_used 
WHERE user_id = auth.uid() AND total_purchased = 0;

-- Test the deduct_credits function directly
SELECT deduct_credits(
    auth.uid(),
    1,
    'Test deduction',
    'certificate_generation',
    'test-id-123'
);

-- Check balance after test
SELECT * FROM user_credits WHERE user_id = auth.uid();