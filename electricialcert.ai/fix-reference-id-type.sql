-- Change reference_id to TEXT type to accept certificate IDs
ALTER TABLE credit_transactions 
ALTER COLUMN reference_id TYPE TEXT USING reference_id::TEXT;

-- Option 2: If you prefer to keep UUID, update the function to cast properly
-- But this would only work if reference_id is always a valid UUID

-- Also update the deduct_credits function to handle the type properly
DROP FUNCTION IF EXISTS deduct_credits CASCADE;

CREATE OR REPLACE FUNCTION deduct_credits(
    p_user_id UUID,
    p_amount INTEGER,
    p_description TEXT,
    p_reference_type TEXT DEFAULT NULL,
    p_reference_id TEXT DEFAULT NULL  -- Changed to TEXT
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_current_balance INTEGER;
    v_new_balance INTEGER;
BEGIN
    -- Lock the row to prevent concurrent modifications
    SELECT balance INTO v_current_balance
    FROM user_credits
    WHERE user_id = p_user_id
    FOR UPDATE;
    
    -- Check if user has sufficient credits
    IF v_current_balance IS NULL OR v_current_balance < p_amount THEN
        RETURN FALSE;
    END IF;
    
    -- Update the balance
    UPDATE user_credits
    SET 
        balance = balance - p_amount,
        total_used = total_used + p_amount,
        updated_at = NOW()
    WHERE user_id = p_user_id
    RETURNING balance INTO v_new_balance;
    
    -- Record the transaction
    INSERT INTO credit_transactions (
        user_id,
        type,
        transaction_type,
        amount,
        balance_after,
        description,
        reference_type,
        reference_id
    ) VALUES (
        p_user_id,
        'deduction',
        'deduction',
        -p_amount, -- Negative amount for deductions
        v_new_balance,
        p_description,
        p_reference_type,
        p_reference_id  -- No casting needed if column is TEXT
    );
    
    RETURN TRUE;
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION deduct_credits TO authenticated;