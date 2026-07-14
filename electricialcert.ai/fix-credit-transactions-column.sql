-- Add missing transaction_type column to credit_transactions table
ALTER TABLE credit_transactions 
ADD COLUMN IF NOT EXISTS transaction_type TEXT DEFAULT 'purchase';

-- Update the column to use the correct enum values
UPDATE credit_transactions 
SET transaction_type = 
  CASE 
    WHEN type = 'purchase' THEN 'purchase'
    WHEN type = 'deduction' THEN 'deduction' 
    WHEN type = 'refund' THEN 'refund'
    WHEN type = 'bonus' THEN 'bonus'
    ELSE 'purchase'
  END
WHERE transaction_type IS NULL;

-- Add constraints
ALTER TABLE credit_transactions 
ADD CONSTRAINT transaction_type_check 
CHECK (transaction_type IN ('purchase', 'deduction', 'refund', 'bonus', 'admin_adjustment'));

-- Also add missing columns if they don't exist
ALTER TABLE credit_transactions 
ADD COLUMN IF NOT EXISTS credit_package_id TEXT,
ADD COLUMN IF NOT EXISTS stripe_payment_id TEXT;

-- Update the add_credits function to use the correct column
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
SECURITY DEFINER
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
    
    -- Record the transaction with all columns
    INSERT INTO credit_transactions (
        user_id,
        type,  -- Keep the original type column
        transaction_type,  -- Add the new transaction_type column
        amount,
        balance_after,
        description,
        credit_package_id,
        stripe_payment_id
    ) VALUES (
        p_user_id,
        CASE  -- Map transaction_type to type enum
            WHEN p_transaction_type = 'admin_adjustment' THEN 'bonus'
            ELSE p_transaction_type
        END,
        p_transaction_type,
        p_amount,
        v_new_balance,
        p_description,
        p_credit_package_id,
        p_stripe_payment_id
    );
    
    RETURN v_new_balance;
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION add_credits TO authenticated;