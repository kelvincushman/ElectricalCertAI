-- Drop and recreate the add_credits function with proper permissions
DROP FUNCTION IF EXISTS add_credits CASCADE;

CREATE OR REPLACE FUNCTION add_credits(
    p_user_id UUID,
    p_amount INTEGER,
    p_description TEXT,
    p_transaction_type TEXT DEFAULT 'purchase',
    p_credit_package_id TEXT DEFAULT NULL,
    p_stripe_payment_id TEXT DEFAULT NULL
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER  -- This allows the function to bypass RLS
AS $$
DECLARE
    v_new_balance INTEGER;
BEGIN
    -- Update user credits
    UPDATE user_credits
    SET 
        balance = balance + p_amount,
        total_purchased = CASE 
            WHEN p_transaction_type = 'purchase' THEN total_purchased + p_amount
            ELSE total_purchased
        END,
        updated_at = NOW()
    WHERE user_id = p_user_id
    RETURNING balance INTO v_new_balance;
    
    -- If no rows updated, create initial credit record
    IF v_new_balance IS NULL THEN
        INSERT INTO user_credits (user_id, balance, total_purchased, total_used)
        VALUES (p_user_id, p_amount, 
                CASE WHEN p_transaction_type = 'purchase' THEN p_amount ELSE 0 END, 
                0)
        RETURNING balance INTO v_new_balance;
    END IF;
    
    -- Record the transaction
    INSERT INTO credit_transactions (
        user_id,
        amount,
        balance_after,
        description,
        transaction_type,
        credit_package_id,
        stripe_payment_id
    ) VALUES (
        p_user_id,
        p_amount,
        v_new_balance,
        p_description,
        p_transaction_type,
        p_credit_package_id,
        p_stripe_payment_id
    );
    
    RETURN v_new_balance;
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION add_credits TO authenticated;

-- Also ensure the RLS policies are correct
-- Fix RLS policies for credit_transactions table
DROP POLICY IF EXISTS "Users can view own credit transactions" ON credit_transactions;
DROP POLICY IF EXISTS "Users can insert own credit transactions" ON credit_transactions;

-- Create new policies
CREATE POLICY "Users can view own credit transactions" 
ON credit_transactions FOR SELECT 
TO authenticated 
USING (user_id = auth.uid());

-- Allow the function to insert transactions (not direct user inserts)
CREATE POLICY "System can insert credit transactions" 
ON credit_transactions FOR INSERT 
TO authenticated 
WITH CHECK (false);  -- Users can't insert directly, only through functions

-- Update user_credits policies
DROP POLICY IF EXISTS "Users can view own credits" ON user_credits;
DROP POLICY IF EXISTS "Users can update own credits" ON user_credits;
DROP POLICY IF EXISTS "Users can insert own credits" ON user_credits;

CREATE POLICY "Users can view own credits" 
ON user_credits FOR SELECT 
TO authenticated 
USING (user_id = auth.uid());

-- Users can't directly modify credits, only through functions
CREATE POLICY "System can update user credits" 
ON user_credits FOR UPDATE 
TO authenticated 
USING (false)
WITH CHECK (false);

CREATE POLICY "System can insert user credits" 
ON user_credits FOR INSERT 
TO authenticated 
WITH CHECK (false);